import test from "node:test";
import assert from "node:assert/strict";
// Exercise the production provider parser against in-memory SSE responses only.
process.env.MODEL_MODE = "live";
process.env.DEEPSEEK_API_KEY = "fixture";
const { converse, ResponseValidationError } =
  await import("../backend/model.ts");
const key = "/keys/os-aisa-40001.md";
const read = {
  tool_calls: [
    {
      index: 0,
      id: "test",
      type: "function",
      function: {
        name: "get_content",
        arguments: JSON.stringify({ path: key }),
      },
    },
  ],
};
const question =
  "I'm having this error OS-AISA-40001. OS-AISA-40001. I don't know what it means.";
const guidance = {
  answer: "Check the procedure.",
  page: {
    kind: "guidance",
    title: "Resume your work",
    warning: "Current progress will be lost.",
    steps: [{ text: "Start a new conversation.", cite: key }],
    verify: "Did it work?",
  },
  sources: [],
};
const info = {
  answer: "Mentor has a context limit.",
  page: null,
  noAction: "information",
  sources: [key],
};

function fixture(t, sequence, platform = null) {
  const requests = [];
  t.mock.method(globalThis, "fetch", async (_, init) => {
    const body = JSON.parse(init.body);
    requests.push(body);
    assert.deepEqual(
      body.tools.map((t) => t.function.name),
      ["get_content"],
    );
    const next = sequence.shift();
    assert.ok(next, "extra request");
    const delta = next.tool_calls
      ? next
      : { content: typeof next === "string" ? next : JSON.stringify(next) };
    return new Response(
      "data: " +
        JSON.stringify({ id: "fixture", choices: [{ delta }] }) +
        "\n\ndata: [DONE]\n\n",
    );
  });
  return {
    requests,
    run: () =>
      converse(
        question,
        [],
        {},
        [],
        platform,
        new AbortController().signal,
        () => {},
      ),
  };
}
test("BUG-001 reviews a short procedural reply misclassified as information without reading the document twice", async (t) => {
  const { requests, run } = fixture(t, [
    read,
    { ...info, answer: "Start a new conversation." },
    guidance,
  ]);
  const result = await run();
  assert.equal(requests.length, 3);
  assert.equal(requests[2].messages.filter((m) => m.role === "tool").length, 1);
  assert.match(
    requests[2].messages.find((m) => m.role === "tool").content,
    /Recommended action/,
  );
  assert.equal(result.metrics.checks[0].issue, "check_applicability");
  assert.equal(result.reply.page.kind, "guidance");
  assert.deepEqual(result.reply.sources, [key]);
  assert.equal(result.resources[0].reason, "Resume your work");
});
test("allows reviewed document-backed information without inventing steps", async (t) => {
  const { run } = fixture(t, [read, info, info]);
  assert.deepEqual((await run()).reply, info);
});
test("rejects repeated invalid answers after one correction", async (t) => {
  const { run, requests } = fixture(t, ["{", "{"]);
  await assert.rejects(run, ResponseValidationError);
  assert.equal(requests.length, 2);
});
test("wrong-platform key cannot support guidance", async (t) => {
  const { run } = fixture(t, [read, guidance, guidance], "o11");
  await assert.rejects(run, ResponseValidationError);
});
test("a dependent diagnostic presents one sourced check and waits", async (t) => {
  const page = {
    kind: "choice",
    title: "What do you see?",
    options: ["A", "B"],
    diagnostic: { text: "Check the message.", cite: key },
  };
  const { run, requests } = fixture(t, [
    read,
    { answer: "Please check the message.", page, sources: [] },
  ]);
  const result = await run();
  assert.equal(requests.length, 2);
  assert.deepEqual(result.reply.page, page);
  assert.deepEqual(result.reply.sources, [key]);
});
test("a missing key needs no guidance", async (t) => {
  const { run, requests } = fixture(t, [
    {
      answer: "No matching documentation.",
      page: null,
      noAction: "unsupported",
      sources: [],
    },
  ]);
  assert.equal((await run()).reply.page, null);
  assert.equal(requests.length, 1);
});

test("BUG-003 correction lists eligible evidence and canonicalizes bundle-relative citations", async (t) => {
  const bad = { ...guidance, sources: ["/unread.md"] };
  const relative = {
    ...guidance,
    page: {
      ...guidance.page,
      steps: [{ text: "Start again.", cite: key.slice(1) }],
    },
  };
  const { run, requests } = fixture(t, [read, bad, relative]);
  const result = await run();
  assert.ok(
    requests[2].messages.at(-1).content.includes(JSON.stringify([key])),
  );
  assert.equal(result.metrics.checks[0].location, "sources");
  assert.equal(result.metrics.checks[0].reason, "unrecognized_path");
  assert.equal(result.reply.page.steps[0].cite, key);
  assert.deepEqual(result.reply.sources, [key]);
});
test("BUG-003 repeated unread step references remain blocked", async (t) => {
  const bad = {
    ...guidance,
    page: {
      ...guidance.page,
      steps: [{ text: "Try this", cite: "/unread.md" }],
    },
  };
  const { run, requests } = fixture(t, [read, bad, bad]);
  await assert.rejects(run, ResponseValidationError);
  assert.equal(requests.length, 3);
});

test("saved evidence keeps cited reads first, then the newest reads that fit 24,000 characters", async (t) => {
  const { createGetContent } = await import("../backend/react/tools.js");
  const cited = "/o11/architecture-and-quality/05-integration-patterns.md";
  const small = "/keys/os-abrs-conn-50000.md";
  const large = "/o11/ai-and-mentor/text-analysis.md";
  const size = (path) =>
    createGetContent("knowledge/v7").run({ path }).output.length;
  // Newest first, large is tried before small and no longer fits beside the cited page.
  assert.ok(size(cited) + size(large) > 24000);
  assert.ok(size(cited) + size(small) <= 24000);
  const { run } = fixture(t, [
    {
      tool_calls: [cited, small, large].map((path, index) => ({
        index,
        id: "read" + index,
        type: "function",
        function: { name: "get_content", arguments: JSON.stringify({ path }) },
      })),
    },
    {
      ...guidance,
      page: {
        ...guidance.page,
        steps: [{ text: "Review the pattern.", cite: cited }],
      },
    },
  ]);
  const result = await run();
  assert.deepEqual(
    result.checkpoint.evidence.map((e) => e.path),
    [cited, small],
  );
});

test("a technical report reaches the single-tool agent without a role or picker records", async (t) => {
  const { turn } = await import("../backend/portal.ts");
  const { requests } = fixture(t, [read, guidance]);
  const state = {
    persona: "tomas",
    seq: 1,
    page: {
      kind: "infra_picker",
      title: "Which?",
      infrastructures: [{ code: "private-record" }],
    },
    messages: [],
    resources: [],
    caseDraft: { state: "draft", fields: {}, tried: [] },
  };
  await turn(
    state,
    "My VPN drops every hour",
    false,
    new AbortController().signal,
    () => {},
  );
  const system = requests[0].messages[0].content;
  const context = JSON.parse(
    system.split("Current authorized demo context: ").at(-1),
  );
  assert.deepEqual(context.person, { name: "Tomas Reyl", org: "Kestrelin" });
  assert.equal(system.includes("private-record"), false);
  assert.equal(requests[1].messages.at(-1).role, "tool");
});
