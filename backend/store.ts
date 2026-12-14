import { restoreReport } from "./draft.ts";
import { Pool } from "pg";
import { PGlite } from "@electric-sql/pglite";
import type { Resource, Reply } from "./model.ts";

const db =
  process.env.PGHOST || process.env.DATABASE_URL
    ? new Pool({ connectionString: process.env.DATABASE_URL })
    : new PGlite(process.env.LOCAL_DB || "./.portal-db");
export async function query<T extends object>(
  sql: string,
  args: unknown[] = [],
): Promise<T[]> {
  if (db instanceof Pool) return (await db.query<T>(sql, args)).rows;
  return (await db.query<T>(sql, args)).rows;
}
type Query = typeof query;

/** Serialize owner mutations across workers. PGlite serializes its transactions locally. */
async function transaction<T>(
  owner: string | null,
  work: (run: Query) => Promise<T>,
): Promise<T> {
  if (db instanceof PGlite) {
    return db.transaction(async (tx) => {
      const run: Query = async <R extends object>(
        sql: string,
        args: unknown[] = [],
      ) => (await tx.query<R>(sql, args)).rows;
      return work(run);
    });
  }
  const client = await db.connect();
  let discard = false;
  try {
    await client.query("BEGIN ISOLATION LEVEL READ COMMITTED");
    if (owner === null) {
      // Concurrent first boots must not race table creation or legacy selection.
      await client.query("SELECT pg_advisory_xact_lock(4100, 1)");
    } else {
      await client.query(
        "SELECT pg_advisory_xact_lock(hashtextextended($1::uuid::text, 0))",
        [owner],
      );
    }
    const run: Query = async <R extends object>(
      sql: string,
      args: unknown[] = [],
    ) => (await client.query<R>(sql, args)).rows;
    const value = await work(run);
    await client.query("COMMIT");
    return value;
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      discard = true;
      throw new AggregateError(
        [error, rollbackError],
        "Transaction rollback failed",
      );
    }
    throw error;
  } finally {
    client.release(discard);
  }
}

await transaction(null, async (run) => {
  await run(`CREATE TABLE IF NOT EXISTS turns(
 owner_id uuid NOT NULL, persona text NOT NULL, conversation uuid NOT NULL,
 seq integer NOT NULL, request_id uuid NOT NULL, created timestamptz NOT NULL DEFAULT now(),
 snapshot jsonb NOT NULL, metrics jsonb, PRIMARY KEY(owner_id,persona,conversation,seq),
 UNIQUE(owner_id,request_id))`);
  const [table] = await run<{ exists: boolean }>(
    "SELECT to_regclass('active_conversations') IS NOT NULL AS exists",
  );
  if (table.exists) return;
  await run(`CREATE TABLE active_conversations (
    owner_id uuid NOT NULL, persona text NOT NULL, conversation uuid NOT NULL, seq integer NOT NULL,
    PRIMARY KEY (owner_id, persona),
    FOREIGN KEY (owner_id, persona, conversation, seq)
      REFERENCES turns (owner_id, persona, conversation, seq) ON DELETE CASCADE
  )`);
  // Preserve the legacy latest ordering once, with a stable tie break.
  await run(`INSERT INTO active_conversations (owner_id, persona, conversation, seq)
    SELECT DISTINCT ON (owner_id, persona) owner_id, persona, conversation, seq
    FROM turns ORDER BY owner_id, persona, created DESC, seq DESC, conversation DESC`);
});

export type Persona = "tomas" | "ines";
type Field = {
  value: string;
  status: string;
  display?: string;
  source: string;
};
export type Checkpoint = {
  bundleRevision?: string;
  responseId: string;
  model: string;
  platform: string | null;
  evidence: { path: string; text: string }[];
};
export type State = {
  checkpoint?: Checkpoint;
  persona: Persona;
  conversation: string;
  seq: number;
  started: boolean;
  page: Record<string, unknown> | null;
  guidance?: object;
  resources: Resource[];
  messages: {
    role: string;
    text: string;
    responseId?: string;
    reads?: string[];
  }[];
  platform?: string;
  findings?: Reply["findings"];
  caseDraft: {
    type?: string;
    fields: Record<string, Field>;
    state: string;
    caseId?: string;
    submittedAt?: number;
    summary?: string;
    missing: string[];
    tried: { what: string; result: string }[];
    unknowns: string[];
    asks: string[];
  };
};
export function fresh(persona: Persona, conversation: string): State {
  return {
    persona,
    conversation,
    seq: 0,
    started: false,
    page: null,
    messages: [],
    resources: [],
    caseDraft: {
      fields: {},
      state: "draft",
      missing: [],
      tried: [],
      unknowns: [],
      asks: [],
    },
  };
}
/** Read the committed revision, including the legacy in-memory report repair. */
export async function latest(
  owner: string,
  persona: Persona,
  run: Query = query,
) {
  const [row] = await run<{ snapshot: State }>(
    `SELECT snapshot FROM active_conversations JOIN turns USING (owner_id, persona, conversation, seq)
     WHERE owner_id=$1 AND persona=$2`,
    [owner, persona],
  );
  if (row) restoreReport(row.snapshot);
  return row?.snapshot;
}

async function append(
  run: Query,
  owner: string,
  state: State,
  request: string,
  metrics: object | null,
) {
  const rows = await run(
    `INSERT INTO turns(owner_id,persona,conversation,seq,request_id,snapshot,metrics)
     VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT DO NOTHING RETURNING seq`,
    [
      owner,
      state.persona,
      state.conversation,
      state.seq,
      request,
      JSON.stringify(state),
      metrics ? JSON.stringify(metrics) : null,
    ],
  );
  if (!rows.length) return false;
  await run(
    `INSERT INTO active_conversations(owner_id,persona,conversation,seq) VALUES($1,$2,$3,$4)
    ON CONFLICT(owner_id,persona) DO UPDATE SET conversation=EXCLUDED.conversation, seq=EXCLUDED.seq`,
    [owner, state.persona, state.conversation, state.seq],
  );
  return true;
}

async function start(run: Query, owner: string, persona: Persona) {
  const state = fresh(persona, crypto.randomUUID());
  if (!(await append(run, owner, state, crypto.randomUUID(), null)))
    throw Error("Conversation creation conflict");
  return state;
}

/** Only the first missing view creates a conversation, even across processes. */
export async function getOrCreate(owner: string, persona: Persona) {
  const state = await latest(owner, persona);
  if (state) return state;
  return transaction(
    owner,
    async (run) =>
      (await latest(owner, persona, run)) ?? start(run, owner, persona),
  );
}

/** A reset replaces the selected revision atomically with any owner-wide deletion. */
export async function reset(owner: string, persona: Persona, all: boolean) {
  return transaction(owner, async (run) => {
    if (all) await run("DELETE FROM turns WHERE owner_id=$1", [owner]);
    return start(run, owner, persona);
  });
}

/** Only the immediate successor of the active revision may commit. */
export async function save(
  owner: string,
  state: State,
  request: string,
  metrics: object | null,
) {
  return transaction(owner, async (run) => {
    const current = await run(
      `SELECT 1 FROM active_conversations
       WHERE owner_id=$1 AND persona=$2 AND conversation=$3 AND seq=$4`,
      [owner, state.persona, state.conversation, state.seq - 1],
    );
    return current.length > 0 && append(run, owner, state, request, metrics);
  });
}
