import test from "node:test";
import assert from "node:assert/strict";
process.env.MODEL_MODE = "mock";
process.env.LOCAL_DB = "memory://";
delete process.env.PGHOST;
delete process.env.DATABASE_URL;
const { fresh, getOrCreate, save, latest } = await import("../backend/store.ts");
const { turn } = await import("../backend/portal.ts");
const create = () => fresh("tomas", crypto.randomUUID());
const send = (s, t) =>
  turn(s, t, false, new AbortController().signal, () => {});
const message = "I'm getting OS-AISA-40001. What does it mean?";
test("BUG-002 a guide with no model draft still captures the report and keeps suggested work separate", async () => {
  const owner = crypto.randomUUID();
  const state = await getOrCreate(owner, "tomas");
  await send(state, message);
  const { fields, tried } = state.caseDraft;
  assert.equal(fields.type?.value, "issue");
  assert.equal(fields.type.status, "inferred");
  assert.equal(fields.description.value, message);
  assert.equal(fields.description.source, "person");
  assert.equal(fields.error_codes.value, "OS-AISA-40001");
  assert.equal(fields.infrastructure, undefined);
  assert.equal(fields.environments, undefined);
  assert.equal(state.page.kind, "guidance");
  assert.deepEqual(tried, []);
  assert.equal(state.platform, undefined);
  assert.deepEqual(state.resources[0].platforms, ["odc"]);
  assert.equal(await save(owner, state, crypto.randomUUID(), null), true);
  assert.deepEqual((await latest(owner, "tomas")).caseDraft, state.caseDraft);
  await send(state, "It works now");
  assert.equal(state.caseDraft.state, "resolved");
  assert.equal(state.caseDraft.tried.length, 1);
  assert.equal(state.caseDraft.fields.description.value, message);
  assert.equal(state.caseDraft.caseId, undefined);
});
test("an earlier empty saved draft is reconstructed without another model request", async () => {
  const owner = crypto.randomUUID();
  const state = await getOrCreate(owner, "tomas");
  state.seq = 1;
  assert.equal(await save(owner, state, crypto.randomUUID(), null), true);
  state.started = true;
  state.messages = [
    { role: "user", text: "hello" },
    { role: "assistant", text: "Hi" },
    { role: "user", text: message },
    {
      role: "assistant",
      text: "Check the guide",
      reads: ["/keys/os-aisa-40001.md"],
    },
  ];
  state.page = { kind: "guidance", title: "Restart the Mentor conversation" };
  state.seq = 2;
  assert.equal(await save(owner, state, crypto.randomUUID(), null), true);
  const loaded = await latest(owner, "tomas");
  assert.equal(loaded.caseDraft.fields.description?.value, message);
  assert.equal(loaded.caseDraft.fields.type?.value, "issue");
  assert.equal(loaded.seq, 2);
});

const { updateDraft, restoreReport } = await import("../backend/draft.ts");
const { details, caseSummary, investigationStatus } =
  await import("../frontend/src/caseSummary.js");
test("greeting stays empty, picker retains the initial report, and feedback records one attempt", async () => {
  const state = create();
  await send(state, "hello");
  assert.equal(caseSummary(state), null);
  await send(state, "My VPN drops every hour");
  assert.equal(caseSummary(state), "My VPN drops every hour");
  await send(state, "DEMO-0201");
  assert.equal(state.page.kind, "choice");
  await send(state, "IKEv2");
  assert.equal(
    state.caseDraft.fields.description.value,
    "My VPN drops every hour",
  );
  assert.equal(state.caseDraft.fields.infrastructure.value, "DEMO-0201");
  assert.equal(investigationStatus(state), "Awaiting your result");
  await send(state, "Still broken");
  assert.equal(state.caseDraft.tried.length, 1);
  assert.equal(investigationStatus(state), "Ready for review");
  assert.equal(
    state.caseDraft.fields.description.value,
    "My VPN drops every hour",
  );
});
test("new details can be corrected and unsupported attempts are discarded", () => {
  const state = create();
  const apply = (text, draft) =>
    updateDraft(
      state,
      text,
      { page: null, answer: "OK", sources: [], draft },
      false,
    );
  apply("Production gives me network errors", {
    type: "issue",
    environment: "Production",
    product: "Cloud",
    attempt: { quote: "Restart database", result: "unclear" },
  });
  assert.equal(state.caseDraft.tried.length, 0);
  assert.equal(
    details(state).find((i) => i.name === "product").origin,
    "Inferred by the agent",
  );
  apply("Only QA. I tried restarting the app but it failed.", {
    environment: "QA",
    attempt: { quote: "I tried restarting the app", result: "unsuccessful" },
  });
  assert.equal(state.caseDraft.fields.environments.value, "QA");
  assert.equal(state.caseDraft.tried[0].what, "I tried restarting the app");
  assert.equal(
    state.caseDraft.fields.description.value,
    "Production gives me network errors",
  );
  assert.equal(state.caseDraft.fields.infrastructure, undefined);
});
test("a submitted record is never reconstructed", () => {
  const s = create();
  s.messages = [{ role: "user", text: message }];
  s.caseDraft.state = "sent";
  restoreReport(s);
  assert.deepEqual(s.caseDraft.fields, {});
});
