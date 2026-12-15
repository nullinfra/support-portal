import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
const { createA2AHandler, knowledgeAgent, echoAgent } = await import("../backend/a2a.ts");

const KEY = "test-key-0123456789abcdefghij";

async function start(answer, extra = {}) {
  const lines = [];
  const handle = createA2AHandler({ apiKey: KEY, publicUrl: "https://agent.example", answer, budgetMs: 2000, log: (l) => lines.push(l), ...extra });
  const server = createServer((req, res) => void handle(req, res));
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const base = `http://127.0.0.1:${server.address().port}`;
  const call = async (method, params, headers = {}) => {
    const r = await fetch(base + "/a2a", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-API-Key": KEY, ...headers },
      body: JSON.stringify({ jsonrpc: "2.0", id: "1", method, params }),
    });
    return r.status === 200 ? r.json() : { status: r.status };
  };
  const ask = (text, ids = {}) =>
    call("message/send", { message: { kind: "message", messageId: crypto.randomUUID(), role: "user", parts: [{ kind: "text", text }], ...ids } });
  return { base, call, ask, lines, close: () => server.close() };
}

test("serves a public 0.3.0 agent card that asks for an API key", async () => {
  const s = await start(echoAgent());
  for (const path of ["/.well-known/agent-card.json", "/a2a/.well-known/agent-card.json"]) {
    const card = await (await fetch(s.base + path)).json();
    assert.equal(card.protocolVersion, "0.3.0");
    assert.equal(card.url, "https://agent.example/a2a");
    assert.equal(card.preferredTransport, "JSONRPC");
    assert.deepEqual(card.securitySchemes.apiKey, { type: "apiKey", in: "header", name: "X-API-Key" });
    assert.equal(card.skills[0].id, "answer-outsystems-question");
  }
  s.close();
});

test("without a fixed address the card uses the address the tunnel reports", async () => {
  const s = await start(echoAgent(), { publicUrl: "" });
  const card = await (await fetch(s.base + "/.well-known/agent-card.json", { headers: { "X-Forwarded-Host": "abc.devtunnels.ms", "X-Forwarded-Proto": "https" } })).json();
  assert.equal(card.url, "https://abc.devtunnels.ms/a2a");
  const odd = await (await fetch(s.base + "/.well-known/agent-card.json", { headers: { "X-Forwarded-Host": "evil/path" } })).json();
  assert.equal(odd.url, "http://localhost/a2a");
  s.close();
});

test("rejects calls without the right key", async () => {
  const s = await start(echoAgent());
  assert.equal((await s.call("tasks/get", { id: "x" }, { "X-API-Key": "" })).status, 401);
  assert.equal((await s.call("tasks/get", { id: "x" }, { "X-API-Key": KEY + "x" })).status, 401);
  s.close();
});

test("message/send returns a completed task and keeps the context's history", async () => {
  const seen = [];
  const s = await start(async (question, history) => {
    seen.push(history);
    return { text: "answer to " + question, sources: [{ path: "/a.md", title: "A", url: null }], steps: 2, stopReason: "answer" };
  });
  const first = (await s.ask("first?", { contextId: "ctx-1", taskId: "" })).result;
  assert.equal(first.kind, "task");
  assert.equal(first.contextId, "ctx-1");
  assert.match(first.id, /^[0-9a-f-]{36}$/);
  assert.equal(first.status.state, "completed");
  assert.deepEqual(first.artifacts[0].parts[0], { kind: "text", text: "answer to first?" });
  assert.deepEqual(first.artifacts[0].parts[1].data.sources[0].path, "/a.md");
  assert.equal(first.status.message.parts[0].text, "answer to first?");
  await s.ask("second?", { contextId: "ctx-1", taskId: "client-task-2" });
  assert.deepEqual(seen[1], [
    { role: "user", content: "first?" },
    { role: "assistant", content: "answer to first?" },
  ]);
  const reused = await s.ask("third?", { taskId: "client-task-2" });
  assert.equal(reused.error.code, -32602);
  assert.equal((await s.call("tasks/get", { id: "client-task-2" })).result.status.state, "completed");
  assert.equal((await s.call("tasks/get", { id: "nope" })).error.code, -32001);
  assert.equal((await s.call("tasks/cancel", { id: "client-task-2" })).error.code, -32002);
  assert.ok(s.lines.some((l) => l.includes("state=completed") && !l.includes("first?")));
  s.close();
});

test("protocol errors use the A2A and JSON-RPC codes", async () => {
  const s = await start(echoAgent());
  assert.equal((await s.call("message/stream", {})).error.code, -32004);
  assert.equal((await s.call("nope", {})).error.code, -32601);
  assert.equal((await s.call("message/send", { message: { messageId: "m", role: "user", parts: [{ kind: "file", file: { uri: "x" } }] } })).error.code, -32005);
  assert.equal((await s.call("message/send", {})).error.code, -32602);
  assert.equal((await s.call("tasks/get", { id: "x" }, { "A2A-Version": "1.0" })).error.code, -32600);
  const bad = await fetch(s.base + "/a2a", { method: "POST", headers: { "Content-Type": "application/json", "X-API-Key": KEY }, body: "{" });
  assert.equal((await bad.json()).error.code, -32700);
  s.close();
});

test("a run over budget fails with a message instead of hanging", async () => {
  const s = await start(echoAgent(5000), { budgetMs: 50 });
  const task = (await s.ask("slow")).result;
  assert.equal(task.status.state, "failed");
  assert.match(task.status.message.parts[0].text, /longer than/);
  s.close();
});

test("echo mode logs the request shape without the message text", async () => {
  const s = await start(echoAgent(), { logBodies: true });
  const task = (await s.ask("secret question")).result;
  assert.equal(task.artifacts[0].parts[0].text, "echo: secret question");
  const logged = s.lines.find((l) => l.startsWith("a2a request"));
  assert.ok(logged.includes("<15 chars>"));
  assert.ok(!s.lines.join("\n").includes("secret question"));
  s.close();
});

test("the knowledge agent runs the ReAct loop and reports the pages it read", async () => {
  const replies = [
    { content: "", tool_calls: [{ id: "c1", type: "function", function: { name: "get_content", arguments: '{"path":"/keys/os-apps-40017.md"}' } }] },
    { content: "It means the app could not be found.", tool_calls: [] },
  ];
  const client = {
    async chat() {
      const now = performance.now();
      return {
        ok: true, url: "fake", httpStatus: 200, requestHeaders: {}, responseHeaders: {},
        timings: { start: now, headers: now, firstToken: now, end: now },
        response: { role: "assistant", reasoning_content: null, finish_reason: "stop", ...replies.shift() },
        usage: null, stream: null, error: null, errorBody: null,
      };
    },
  };
  const answer = knowledgeAgent({ model: "fake", maxSteps: 4, connect: () => client });
  const result = await answer("What is OS-APPS-40017?", [], new AbortController().signal);
  assert.equal(result.text, "It means the app could not be found.");
  assert.equal(result.steps, 2);
  assert.equal(result.sources[0].path, "/keys/os-apps-40017.md");
});
