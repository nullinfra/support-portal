import test from "node:test";
import assert from "node:assert/strict";
process.env.MODEL_MODE = "mock";
process.env.LOCAL_DB = "memory://";
delete process.env.PGHOST;
delete process.env.DATABASE_URL;
const { validate } = await import("../backend/model.ts");
const { fresh, getOrCreate, save, latest } = await import("../backend/store.ts");
const { turn, visible } = await import("../backend/portal.ts");
const create = () => fresh("tomas", crypto.randomUUID());
const send = (s, t, submit = false) =>
  turn(s, t, submit, new AbortController().signal, () => {});
test("expanded platform choices confirm the platform and filter resumed evidence", async () => {
  for (const [label, expected] of [
    ["O11 (OutSystems 11)", "o11"],
    ["OutSystems 11 (O11)", "o11"],
    ["ODC (OutSystems Developer Cloud)", "odc"],
    ["OutSystems Developer Cloud (ODC)", "odc"],
    ["O11 or ODC", undefined],
    ["O11 (not sure)", undefined],
  ]) {
    const state = create();
    await send(state, "VPN drops every hour");
    const metrics = await send(state, label);
    assert.equal(state.platform, expected);
    assert.equal(state.checkpoint.platform, expected ?? null);
    assert.equal(metrics.resumedReads, expected === "odc" ? 0 : 1);
    assert.equal(state.messages.at(-2).text, label);
    assert.equal(state.caseDraft.fields.description.value, "VPN drops every hour");
  }
});

test("saved evidence from a previous bundle revision cannot override updated instructions", async () => {
  const state = create();
  await send(state, "VPN drops every hour");
  delete state.checkpoint.bundleRevision;
  state.checkpoint.evidence[0].text = "Obsolete procedure";
  const metrics = await send(state, "O11");
  assert.equal(metrics.resumedReads, 0);
  assert.ok(state.checkpoint.evidence[0].text.includes("VPN"));
});

test("reject invalid or unauthorized model actions", () => {
  const response = { answer: "Check this", page: null, sources: [] };
  for (const extra of [
    { page: { kind: "submit", title: "Submit" } },
    { sources: ["/missing.md"] },
    { caseId: "123" },
    {
      page: {
        kind: "guidance",
        title: "Check",
        verify: "Result?",
        steps: [{ text: "Step", cite: "/fake.md" }],
      },
    },
  ]) {
    assert.throws(() =>
      validate(JSON.stringify({ ...response, ...extra }), new Set()),
    );
  }
});
test("real v7 key, incident page, follow-up, and undocumented key", async () => {
  const state = create();
  const metrics = await send(state, "OS-APPS-40017");
  assert.equal(metrics.timeline.length, 5);
  assert.equal(state.page.kind, "guidance");
  assert.ok(
    state.resources.some((r) => r.path.endsWith("im-2950.md") && r.publicUrl),
  );
  await send(state, "What about that one?");
  assert.equal(state.page.kind, "guidance");
  await send(state, "OS-APPS-49999");
  assert.equal(state.page, null);
  assert.equal(state.resources.length, 2);
});
test("VPN review requires explicit submission and survives persistence", async () => {
  const owner = crypto.randomUUID();
  const state = await getOrCreate(owner, "tomas");
  async function message(text) {
    await send(state, text);
    assert.equal(await save(owner, state, crypto.randomUUID(), null), true);
  }
  await message("My VPN drops every hour");
  assert.equal(state.page.kind, "choice");
  await message("DEMO-0201");
  assert.equal(state.page.kind, "choice");
  await message("IKEv2");
  assert.equal(state.platform, "o11");
  await message("Still broken");
  assert.equal(state.caseDraft.state, "review");
  await message("What happens if I press Send?");
  assert.equal(state.caseDraft.state, "draft");
  await assert.rejects(send(structuredClone(state), "Send", true));
  await message("Review my case");
  await send(state, "Send", true);
  state.caseDraft.submittedAt -= 12000;
  assert.ok(visible(state).engineer.length > 0);
  const id = crypto.randomUUID();
  assert.equal(await save(owner, state, id, null), true);
  assert.equal(await save(owner, state, id, null), false);
  assert.equal(
    (await latest(owner, "tomas")).caseDraft.caseId,
    state.caseDraft.caseId,
  );
  assert.equal(await latest(owner, "ines"), undefined);
  assert.equal(await latest(crypto.randomUUID(), "tomas"), undefined);
});
test("persona-specific infrastructure choices", async () => {
  const state = fresh("ines", crypto.randomUUID());
  await send(state, "VPN, select demo infrastructure");
  assert.deepEqual(
    state.page.infrastructures.map((i) => i.code),
    ["DEMO-0001"],
  );
});

test("training and platform change use their own review steps", async () => {
  const training = create();
  for (const text of ["Bootcamp or exam", "Bootcamp", "Unable to register"])
    await send(training, text);
  assert.equal(training.caseDraft.type, "training");
  assert.equal(training.page.kind, "review");
  const change = create();
  for (const text of [
    "I want to change my platform settings.",
    "DEMO-0201",
    "Add a route",
  ])
    await send(change, text);
  assert.equal(change.page.kind, "schedule");
  await send(change, "Preferred schedule: Tuesday");
  assert.equal(change.caseDraft.type, "configure");
  assert.equal(change.page.kind, "review");
});

test("BUG-003 hourly VPN collects missing facts and resumes after reload", async () => {
  const owner = crypto.randomUUID();
  const state = await getOrCreate(owner, "tomas");
  const run = await send(state, "VPN drops every hour");
  assert.ok(
    run.timeline.some((e) => e.name.endsWith("vpn-troubleshooting-guide.md")),
  );
  assert.equal(state.page.kind, "choice");
  assert.equal(await save(owner, state, crypto.randomUUID(), null), true);
  const restored = await latest(owner, "tomas");
  await send(restored, "DEMO-0201");
  assert.deepEqual(
    restored.page.options.map((o) => o.label),
    ["IKEv2", "IKEv1", "I don't know"],
  );
  await send(restored, "I don't know");
  assert.equal(restored.page.kind, "choice");
  assert.equal(restored.guidance, undefined);
  await send(restored, "IKEv1");
  assert.equal(restored.page.options[0].label, "Review my case");
  assert.equal(restored.guidance, undefined);
  assert.equal(
    restored.caseDraft.fields.description.value,
    "VPN drops every hour",
  );
  assert.deepEqual(restored.caseDraft.tried, []);
});
test("resume VPN from the final response after reload without another tool call", async () => {
  const owner = crypto.randomUUID();
  const state = await getOrCreate(owner, "tomas");
  await send(state, "VPN drops every hour");
  const id = state.checkpoint.responseId;
  assert.ok(id);
  assert.equal(state.messages.at(-1).responseId, id);
  assert.equal("checkpoint" in visible(state), false);
  assert.equal("responseId" in visible(state).messages.at(-1), false);
  assert.equal(await save(owner, state, crypto.randomUUID(), null), true);
  const restored = await latest(owner, "tomas");
  for (const answer of ["O11", "IKEv2"]) {
    const metrics = await send(restored, answer);
    assert.equal(metrics.resumedReads, 1);
    assert.deepEqual(
      metrics.timeline.map((e) => e.name),
      ["Model"],
    );
  }
  assert.notEqual(restored.checkpoint.responseId, id);
  assert.equal(restored.page.kind, "guidance");
  assert.equal(
    restored.page.steps[0].cite,
    "/o11/outsystems-cloud/vpn-troubleshooting-guide.md",
  );
  await send(restored, "It works now");
  assert.equal(restored.checkpoint, undefined);
});

test("a stale or absent response link falls back to regular traversal", async () => {
  const state = create();
  await send(state, "VPN drops every hour");
  state.messages.at(-1).responseId = "unrelated";
  const retry = await send(state, "O11");
  assert.equal(retry.resumedReads, 0);
  assert.ok(
    retry.timeline.some((e) => e.name.endsWith("vpn-troubleshooting-guide.md")),
  );
  delete state.checkpoint;
  assert.equal((await send(state, "IKEv2")).resumedReads, 0);
  assert.equal(state.page.kind, "guidance");
});

test("BUG-003 ODC never gets the O11 VPN guide", async () => {
  const state = create();
  await send(state, "VPN disconnects every 60 minutes");
  const corrected = await send(state, "DEMO-0102");
  assert.equal(corrected.resumedReads, 0);
  assert.deepEqual(state.checkpoint.evidence, []);
  assert.equal(state.platform, "odc");
  assert.equal(state.page.kind, "text");
  assert.equal(state.guidance, undefined);
});
test("BUG-003 known IKEv2 skips repeat question and case requests bypass troubleshooting", async () => {
  const state = create();
  await send(state, "My VPN drops every hour and we use IKEv2");
  await send(state, "DEMO-0201");
  assert.equal(state.page.kind, "guidance");
  assert.equal(
    state.page.steps[0].cite,
    "/o11/outsystems-cloud/vpn-troubleshooting-guide.md",
  );
  const direct = create();
  await send(direct, "Open a case, VPN drops every hour");
  assert.equal(direct.page.kind, "review");
});

test("findings require opened evidence and reported observations, survive reload and can be withdrawn", async () => {
  const { updateDraft } = await import("../backend/draft.ts");
  const owner = crypto.randomUUID(),
    state = await getOrCreate(owner, "tomas"),
    cite = "/both/page.md",
    text = "The log shows a timeout";
  const cause = {
    title: "Connection issue",
    stance: "possible",
    cite,
    reasons: [{ text: "a timeout" }],
  };
  const proposal = {
    answer: "Check the log.",
    page: { kind: "confirm", title: "Is it still happening?" },
    sources: [],
    findings: {
      summary: "Checking connectivity",
      unknowns: ["Timing"],
      causes: [cause],
    },
    draft: {
      asks: ["Investigate"],
      unknowns: ["Timing"],
      details: { symptoms: "timeout" },
    },
  };
  const parse = (paths, quotes) =>
    validate(JSON.stringify(proposal), new Set(paths), quotes);
  assert.throws(() => parse([], [text]), /unverified_source/);
  assert.throws(() => parse([cite], ["hello"]), /missing_customer_quote/);
  const reply = parse([cite], [text]);
  assert.deepEqual(reply.sources, [cite]);
  updateDraft(state, text, reply, false);
  state.seq++;
  assert.equal(await save(owner, state, crypto.randomUUID(), null), true);
  const saved = await latest(owner, "tomas");
  assert.deepEqual(saved.findings, proposal.findings);
  assert.equal(saved.caseDraft.fields.symptoms.source, "person");
  assert.deepEqual(saved.caseDraft.asks, ["Investigate"]);
  updateDraft(
    saved,
    "Correction",
    { ...reply, findings: null, draft: { unknowns: [] } },
    false,
  );
  assert.equal(saved.findings, null);
  assert.deepEqual(saved.caseDraft.unknowns, []);
});
test("independent inputs and multi-select have bounded unambiguous fields", () => {
  const field = { name: "version", label: "Version" };
  const parse = (page) =>
    validate(
      JSON.stringify({
        answer: "Details",
        page: { title: "Provide details", ...page },
        sources: [],
      }),
      new Set(),
    );
  for (const kind of ["form", "versions"]) {
    assert.equal(parse({ kind, fields: [field] }).page.kind, kind);
    assert.throws(() => parse({ kind, fields: [field, field] }));
    assert.throws(() => parse({ kind, fields: [] }));
  }
  assert.equal(
    parse({ kind: "multi", options: ["A", "B"] }).page.kind,
    "multi",
  );
  assert.throws(() => parse({ kind: "multi", options: ["A"] }));
});
