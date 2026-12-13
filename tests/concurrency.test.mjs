import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID as id } from "node:crypto";

delete process.env.PGHOST;
delete process.env.DATABASE_URL;
process.env.LOCAL_DB = "memory://";
const pgUrl = process.env.PORTAL_TEST_POSTGRES;
let legacy;
if (pgUrl) {
  // A fresh schema per process keeps opt-in tests separate from existing portal tables.
  const { Client } = await import("pg");
  const schema = "b04_" + id().replaceAll("-", "");
  const admin = new Client({ connectionString: pgUrl });
  await admin.connect();
  await admin.query("CREATE SCHEMA " + schema);
  test.after(async () => {
    try {
      await admin.query("DROP SCHEMA " + schema + " CASCADE");
    } finally {
      await admin.end();
    }
  });
  const url = new URL(pgUrl);
  url.searchParams.set("options", "-c search_path=" + schema);
  process.env.DATABASE_URL = url.href;
  await admin.query(`CREATE TABLE ${schema}.turns (
    owner_id uuid NOT NULL, persona text NOT NULL, conversation uuid NOT NULL,
    seq integer NOT NULL, request_id uuid NOT NULL, created timestamptz NOT NULL DEFAULT now(),
    snapshot jsonb NOT NULL, metrics jsonb, PRIMARY KEY(owner_id,persona,conversation,seq),
    UNIQUE(owner_id,request_id))`);
  const owner = id();
  const old = id();
  const chosen = id();
  for (const [conversation, seq, created] of [
    [old, 8, "2026-01-01"],
    [chosen, 0, "2026-01-02"],
    [chosen, 1, "2026-01-02"],
  ]) {
    const snapshot = { conversation, seq, caseDraft: { state: "sent" } };
    await admin.query(
      `INSERT INTO ${schema}.turns VALUES ($1,'tomas',$2,$3,$4,$5,$6,null)`,
      [owner, conversation, seq, id(), created, snapshot],
    );
  }
  legacy = { owner, chosen };
}

const [store, peer] = await Promise.all([
  import("../backend/store.ts"),
  pgUrl ? import("../backend/store.ts?peer") : import("../backend/store.ts"),
]);
if (legacy) {
  const { owner, chosen } = legacy;
  test("concurrent startup selects the legacy revision and preserves all rows", async () => {
    assert.equal((await store.latest(owner, "tomas")).conversation, chosen);
    assert.equal((await peer.latest(owner, "tomas")).seq, 1);
    assert.equal(
      (await store.query("SELECT seq FROM turns WHERE owner_id=$1", [owner]))
        .length,
      3,
    );
  });
}
const next = (state) => ({ ...state, seq: state.seq + 1 });

test("parallel first views share a single initial snapshot", async () => {
  const owner = id();
  const results = await Promise.all(
    Array.from({ length: 16 }, (_, i) =>
      (i % 2 ? store : peer).getOrCreate(owner, "tomas"),
    ),
  );
  assert.equal(new Set(results.map((s) => s.conversation)).size, 1);
  assert.deepEqual(await peer.latest(owner, "tomas"), results[0]);
  assert.equal(
    (await store.query("SELECT seq FROM turns WHERE owner_id=$1", [owner]))
      .length,
    1,
  );
});

test("only one successor commits and duplicate request IDs cannot advance the pointer", async () => {
  const owner = id();
  const state = await store.getOrCreate(owner, "tomas");
  const ids = [id(), id()];
  const saved = await Promise.all(
    [store, peer].map((s, i) =>
      s.save(
        owner,
        { ...next(state), platform: i ? "o11" : "odc" },
        ids[i],
        null,
      ),
    ),
  );
  assert.equal(saved.filter(Boolean).length, 1);
  const current = await store.latest(owner, "tomas");
  assert.equal(current.seq, 1);
  assert.equal(current.platform, saved[1] ? "o11" : "odc");
  assert.equal(
    await peer.save(owner, next(current), ids[saved.indexOf(true)], null),
    false,
  );
  assert.equal(await store.save(owner, next(next(current)), id(), null), false);
  assert.deepEqual(await peer.latest(owner, "tomas"), current);
});

test("a delayed turn cannot reverse a fresh start even when old timestamps are later", async () => {
  const owner = id();
  const old = await store.getOrCreate(owner, "tomas");
  const other = await store.getOrCreate(owner, "ines");
  await store.query("UPDATE turns SET created='2099-01-01' WHERE owner_id=$1", [
    owner,
  ]);
  const active = await peer.reset(owner, "tomas", false);
  assert.notEqual(active.conversation, old.conversation);
  assert.equal(await store.save(owner, next(old), id(), null), false);
  assert.deepEqual(await store.latest(owner, "tomas"), active);
  assert.deepEqual(await peer.latest(owner, "ines"), other);
  assert.equal(
    (await store.query("SELECT seq FROM turns WHERE owner_id=$1", [owner]))
      .length,
    3,
  );
});

test("reset all rejects delayed writes for both personas and leaves another owner alone", async () => {
  const owner = id(),
    other = id();
  const before = await Promise.all(
    ["tomas", "ines"].map((p) => store.getOrCreate(owner, p)),
  );
  const untouched = await peer.getOrCreate(other, "tomas");
  const active = await peer.reset(owner, "ines", true);
  for (const stale of before)
    assert.equal(await store.save(owner, next(stale), id(), null), false);
  assert.equal(await peer.latest(owner, "tomas"), undefined);
  assert.deepEqual(await store.latest(owner, "ines"), active);
  assert.deepEqual(await store.latest(other, "tomas"), untouched);
  assert.equal(
    (await store.query("SELECT seq FROM turns WHERE owner_id=$1", [owner]))
      .length,
    1,
  );
});

test("replacement failure rolls back the entire owner reset", async () => {
  const owner = id();
  const before = await Promise.all(
    ["tomas", "ines"].map((p) => store.getOrCreate(owner, p)),
  );
  await store.query(
    "ALTER TABLE turns ADD CONSTRAINT reject_insert CHECK (seq < 0) NOT VALID",
  );
  try {
    await assert.rejects(peer.reset(owner, "tomas", true), { code: "23514" });
  } finally {
    await store.query("ALTER TABLE turns DROP CONSTRAINT reject_insert");
  }
  for (const prior of before)
    assert.deepEqual(await store.latest(owner, prior.persona), prior);
  assert.equal(await store.save(owner, next(before[0]), id(), null), true);
});
