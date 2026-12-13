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
await query(`CREATE TABLE IF NOT EXISTS turns(
 owner_id uuid NOT NULL, persona text NOT NULL, conversation uuid NOT NULL,
 seq integer NOT NULL, request_id uuid NOT NULL, created timestamptz NOT NULL DEFAULT now(),
 snapshot jsonb NOT NULL, metrics jsonb, PRIMARY KEY(owner_id,persona,conversation,seq),
 UNIQUE(owner_id,request_id))`);

export type Persona = "tomas" | "ines";
type Field = {
  value: string;
  status: string;
  display?: string;
  source: string;
};
export type Checkpoint = {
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
export async function latest(owner: string, persona: Persona) {
  const [row] = await query<{ snapshot: State }>(
    "SELECT snapshot FROM turns WHERE owner_id=$1 AND persona=$2 ORDER BY created DESC,seq DESC LIMIT 1",
    [owner, persona],
  );
  if (row) restoreReport(row.snapshot);
  return row?.snapshot;
}
export async function save(
  owner: string,
  state: State,
  request: string,
  metrics: object | null,
) {
  const rows = await query(
    "INSERT INTO turns(owner_id,persona,conversation,seq,request_id,snapshot,metrics) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT DO NOTHING RETURNING seq",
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
  return rows.length > 0;
}
