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
test("draft repair specifies the invalid field and the actual patch schema", async (t) => {
  const bad = { ...guidance, draft: { description: { value: "private report" } } };
  const corrected = { ...guidance, draft: { description: question } };
  const { run, requests } = fixture(t, [read, bad, corrected]);
  const result = await run();
  assert.deepEqual(result.reply.draft, corrected.draft);
  assert.deepEqual(result.reply.page, guidance.page);
  assert.equal(requests.length, 3);
  const repair = requests.at(-1).messages.at(-1).content;
  assert.match(repair, /schema:draft.description, expected string, received object/);
  const schema = JSON.parse(repair.split("\n").at(-1));
  assert.equal(schema.properties.description.type, "string");
  assert.equal(schema.additionalProperties, false);
  assert.equal(schema.properties.fields, undefined);
  assert.doesNotMatch(JSON.stringify(result.metrics), /private report/);
});

test("a findings array gets an object repair without weakening customer quote checks", async (t) => {
  const cause = {
    title: "Context limit", stance: "possible", cite: key,
    reasons: [{ text: "never reported" }],
  };
  const { run, requests } = fixture(t, [
    read,
    { ...guidance, findings: [cause] },
    { ...guidance, findings: { summary: "Limit", unknowns: [], causes: [cause] } },
  ]);
  await assert.rejects(run, ResponseValidationError);
  const repair = requests.at(-1).messages.at(-1).content;
  assert.match(repair, /schema:findings, expected object, received array/);
  assert.equal(JSON.parse(repair.split("\n").at(-1)).properties.causes.type, "array");
});

test("repeated invalid draft keys fail with a traceable reference and no report text", async (t) => {
  const bad = { ...guidance, draft: { fields: { description: "private report" } } };
  const { run, requests } = fixture(t, [read, bad, bad]);
  const log = t.mock.method(console, "warn", () => {});
  await assert.rejects(run, (error) => {
    assert.ok(error instanceof ResponseValidationError);
    assert.match(error.reference, /^[0-9a-f]{8}$/);
    const [, reference, checks] = log.mock.calls.at(-1).arguments;
    assert.equal(reference, error.reference);
    assert.equal(checks.length, 2);
    for (const check of checks) {
      assert.equal(check.issue, "schema:draft");
      assert.equal(check.reason, "unrecognized_keys");
    }
    assert.doesNotMatch(JSON.stringify(checks), /private report/);
    return true;
  });
  assert.equal(requests.length, 3);
});

test("a draft repair cannot sneak an unread source into a valid guide", async (t) => {
  const { run } = fixture(t, [
    read,
    { ...guidance, draft: { state: "sent" } },
    { ...guidance, sources: ["/unread.md"] },
  ]);
  await assert.rejects(run, ResponseValidationError);
});

test("O11 analytics reads distinguish standard monitoring from preview defaults", async () => {
  const { createGetContent } = await import("../backend/react/tools.js");
  const reader = createGetContent("knowledge/v7");
  for (const name of [
    "enable-analytics-for-an-environment",
    "lifetime-analytics-reactive-apps-enable",
    "lifetime-analytics-reactive-apps-overview",
  ]) {
    const path = "/o11/runtime-and-performance/" + name + ".md";
    const { output, meta } = reader.run({ path }, { platform: "o11" });
    assert.equal(meta.resolvedPath, path);
    assert.equal(meta.missingLinks, 0);
    assert.match(output, /LifeTime 11\.35\.0/);
    assert.match(output, /Platform Server 11\.43\.0/);
    assert.doesNotMatch(output, /Applies only to Traditional Web|\*\*Beta feature/);
    if (name.endsWith("overview")) continue;
    assert.match(output, /by default/);
    assert.match(output, /11\.31\.0/);
    assert.match(output, /Apply Settings to the Factory/);
    assert.match(output, /republish/);
  }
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
