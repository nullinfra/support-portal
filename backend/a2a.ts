/**
 * A2A 0.3.0 server around the ReAct agent (react/agent.js), for ODC's A2A connector, which speaks
 * only 0.3.0. JSON-RPC 2.0 over HTTP: message/send, tasks/get and tasks/cancel. No streaming or
 * push notifications. Each message/send runs one question to completion within a time budget.
 * Separate from server.ts: no cookies or browser origin checks, and every JSON-RPC call needs the
 * X-API-Key header. See docs/odc-study/A2A-ReAct-agent-in-ODC.md.
 */
import {
  createServer,
  type IncomingMessage,
  type ServerResponse,
} from "node:http";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { runAgent } from "./react/agent.js";
import { createGetContent } from "./react/tools.js";
import { buildSystemPrompt } from "./react/context.js";
import { createDeepSeekClient } from "./react/deepseek.js";
import type { Event } from "./model.ts";

type Turn = { role: "user" | "assistant"; content: string };
type Source = { path: string; title: string | null; url: string | null };
export type Result = {
  text: string | null;
  sources: Source[];
  steps: number;
  stopReason: string;
};
export type Answer = (
  question: string,
  history: Turn[],
  signal: AbortSignal,
) => Promise<Result>;
type Part =
  | { kind: "text"; text: string }
  | { kind: "data"; data: Record<string, unknown> };
type Message = {
  kind: "message";
  messageId: string;
  role: "user" | "agent";
  parts: Part[];
  taskId: string;
  contextId: string;
};
type State = "working" | "completed" | "failed" | "canceled";
type Task = {
  kind: "task";
  id: string;
  contextId: string;
  status: { state: State; timestamp: string; message?: Message };
  artifacts?: { artifactId: string; name: string; parts: Part[] }[];
  history: Message[];
};

const HISTORY = 24; // messages per context, as in the portal
const KEEP_TASKS = 200;
const KEEP_CONTEXTS = 500;
const CONTEXT_TTL_MS = 60 * 60 * 1000;
const MAX_BODY = 64_000;

const blank = (v: unknown) => (v === "" || v === null ? undefined : v);
const id = z.preprocess(blank, z.string().max(200).optional());
const sendParams = z.object({
  message: z.object({
    kind: z.literal("message").optional(),
    messageId: z.string().min(1).max(200),
    role: z.literal("user"),
    parts: z
      .array(z.object({ kind: z.string() }).loose())
      .min(1)
      .max(20),
    contextId: id,
    taskId: id,
  }),
});
const taskParams = z.object({ id: z.string().min(1).max(200) });

class RpcError extends Error {
  code: number;
  constructor(code: number, message: string) {
    super(message);
    this.code = code;
  }
}

/** The ReAct agent over the bundled knowledge, answering in plain text (system.md + v7.md). */
export function knowledgeAgent(o: {
  model: string;
  maxSteps: number;
  connect: (signal: AbortSignal) => { chat: Function };
}): Answer {
  const read = (file: string) =>
    readFileSync("prompts/" + file + ".md", "utf8");
  const tool = createGetContent("knowledge/v7", { preloaded: ["/index.md"] });
  const systemPrompt = buildSystemPrompt({
    tool,
    basePrompt: read("system"),
    bundlePrompt: read("v7"),
    preload: ["/index.md"],
  });
  return async (question, history, signal) => {
    const sources = new Map<string, Source>();
    let steps = 0;
    const result = await runAgent({
      question,
      history,
      model: o.model,
      systemPrompt,
      maxSteps: o.maxSteps,
      client: o.connect(signal),
      tool: {
        definition: tool.definition,
        run: (args: object) => {
          signal.throwIfAborted();
          return tool.run(args);
        },
      },
      emit(e: Event) {
        if (e.type === "llm_end") steps++;
        const m = e.meta;
        if (e.type === "tool_end" && m && !m.error && m.resolvedPath)
          sources.set(m.resolvedPath, {
            path: m.resolvedPath,
            title: m.title ?? null,
            url: m.publicUrl ?? null,
          });
      },
    });
    return {
      text: result.finalAnswer?.trim() || null,
      sources: [...sources.values()],
      steps,
      stopReason: result.stopReason,
    };
  };
}

/** Replies with the question, after an optional delay: for checking the connection and timeouts. */
export function echoAgent(delayMs = 0): Answer {
  return async (question, _history, signal) => {
    if (delayMs)
      await new Promise((done, fail) => {
        const timer = setTimeout(done, delayMs);
        signal.addEventListener("abort", () => {
          clearTimeout(timer);
          fail(signal.reason);
        });
      });
    signal.throwIfAborted();
    return {
      text: "echo: " + question,
      sources: [],
      steps: 0,
      stopReason: "answer",
    };
  };
}

export function agentCard(publicUrl: string) {
  return {
    protocolVersion: "0.3.0",
    name: "OutSystems Knowledge Agent",
    description:
      "Answers OutSystems O11 and ODC questions and explains OutSystems error codes (such as OS-APPS-40017) using only a bundled OutSystems knowledge base. Read-only: it cannot see or change any environment and does not create support cases.",
    url: publicUrl + "/a2a",
    preferredTransport: "JSONRPC",
    version: "1.0.0",
    provider: { organization: "Support portal pilot", url: publicUrl },
    capabilities: {
      streaming: false,
      pushNotifications: false,
      stateTransitionHistory: false,
    },
    defaultInputModes: ["text/plain"],
    defaultOutputModes: ["text/plain", "application/json"],
    skills: [
      {
        id: "answer-outsystems-question",
        name: "Answer an OutSystems question",
        description:
          "Give a sourced answer to one question about OutSystems 11 (O11) or OutSystems Developer Cloud (ODC), or explain an OutSystems error code. Send the full question in one text part and say O11 or ODC when known. Answers take up to about a minute.",
        tags: ["outsystems", "odc", "o11", "errors", "support"],
        examples: [
          "What does OS-APPS-40017 mean in ODC?",
          "My VPN drops every hour on O11 with IKEv2. What should I check?",
        ],
        inputModes: ["text/plain"],
        outputModes: ["text/plain", "application/json"],
      },
    ],
    securitySchemes: {
      apiKey: { type: "apiKey", in: "header", name: "X-API-Key" },
    },
    security: [{ apiKey: [] }],
  };
}

export function createA2AHandler(o: {
  apiKey: string;
  /** The HTTPS address callers use. Empty: taken from each request's forwarded or Host headers. */
  publicUrl: string;
  answer: Answer;
  budgetMs: number;
  maxRunning?: number;
  logBodies?: boolean;
  log?: (line: string) => void;
}) {
  const log = o.log ?? ((line: string) => console.log(line));
  const fixed = o.publicUrl.replace(/\/+$/, "");
  /** The address the caller reached, as a tunnel or proxy reports it. */
  function originOf(req: IncomingMessage) {
    const first = (v: string | string[] | undefined) => String(v ?? "").split(",")[0].trim();
    const host = first(req.headers["x-forwarded-host"]) || first(req.headers.host);
    const proto = first(req.headers["x-forwarded-proto"]) === "https" ? "https" : "http";
    return /^[a-z0-9.-]+(:\d+)?$/i.test(host) ? `${proto}://${host}` : "http://localhost";
  }
  const digest = (s: string) => createHash("sha256").update(s).digest();
  const key = digest(o.apiKey);
  const tasks = new Map<string, Task>();
  const contexts = new Map<string, { history: Turn[]; at: number }>();
  const running = new Map<string, AbortController>();

  function remember<V>(map: Map<string, V>, k: string, v: V, cap: number) {
    map.delete(k);
    map.set(k, v);
    while (map.size > cap) map.delete(map.keys().next().value!);
  }

  function agentMessage(task: Task, parts: Part[]): Message {
    return {
      kind: "message",
      messageId: crypto.randomUUID(),
      role: "agent",
      parts,
      taskId: task.id,
      contextId: task.contextId,
    };
  }

  function finish(task: Task, state: State, text: string, extra: Part[] = []) {
    task.status = {
      state,
      timestamp: new Date().toISOString(),
      message: agentMessage(task, [{ kind: "text", text }]),
    };
    if (state === "completed")
      task.artifacts = [
        {
          artifactId: crypto.randomUUID(),
          name: "answer",
          parts: [{ kind: "text", text }, ...extra],
        },
      ];
  }

  async function send(raw: unknown, closed: AbortSignal) {
    const parsed = sendParams.safeParse(raw);
    if (!parsed.success)
      throw new RpcError(-32602, "Invalid message/send params: " + parsed.error.issues[0]?.message);
    const m = parsed.data.message;
    if (m.parts.some((p) => p.kind !== "text" || typeof p.text !== "string"))
      throw new RpcError(-32005, "Only text parts are supported.");
    const question = m.parts.map((p) => p.text as string).join("\n").trim();
    if (!question || question.length > 8000)
      throw new RpcError(-32602, "Send one question of 1 to 8000 characters.");
    if (m.taskId && tasks.has(m.taskId))
      throw new RpcError(
        -32602,
        `Task ${m.taskId} already exists and cannot take another message. Send a new taskId.`,
      );
    if (running.size >= (o.maxRunning ?? 4))
      throw new RpcError(-32000, "The agent is busy. Try again shortly.");

    const now = Date.now();
    for (const [k, c] of contexts)
      if (now - c.at > CONTEXT_TTL_MS) contexts.delete(k);
    const contextId = m.contextId ?? crypto.randomUUID();
    const history = contexts.get(contextId)?.history ?? [];
    const taskId = m.taskId ?? crypto.randomUUID();
    const task: Task = {
      kind: "task",
      id: taskId,
      contextId,
      status: { state: "working", timestamp: new Date().toISOString() },
      history: [
        { kind: "message", messageId: m.messageId, role: "user", parts: [{ kind: "text", text: question }], taskId, contextId },
      ],
    };
    remember(tasks, task.id, task, KEEP_TASKS);
    const cancel = new AbortController();
    running.set(task.id, cancel);
    const budget = AbortSignal.timeout(o.budgetMs);
    const signal = AbortSignal.any([cancel.signal, budget, closed]);
    const started = Date.now();
    let result: Result | null = null;
    try {
      result = await o.answer(question, history, signal);
    } catch (error) {
      if (!signal.aborted) log(`a2a task ${task.id} error ${(error as Error)?.name ?? "Error"}`);
    } finally {
      running.delete(task.id);
    }
    if (cancel.signal.aborted) {
      finish(task, "canceled", "The question was canceled.");
    } else if (budget.aborted) {
      finish(task, "failed", `The knowledge search took longer than ${Math.round(o.budgetMs / 1000)} seconds and was stopped. Ask a narrower question or try again.`);
    } else if (result?.text) {
      const extra: Part[] = result.sources.length
        ? [{ kind: "data", data: { sources: result.sources } }]
        : [];
      finish(task, "completed", result.text, extra);
      remember(
        contexts,
        contextId,
        {
          history: [
            ...history,
            { role: "user" as const, content: question },
            { role: "assistant" as const, content: result.text },
          ].slice(-HISTORY),
          at: Date.now(),
        },
        KEEP_CONTEXTS,
      );
    } else {
      finish(task, "failed", "The knowledge agent could not finish an answer. Try again.");
    }
    log(
      `a2a message/send task=${task.id} context=${contextId} state=${task.status.state} ms=${Date.now() - started}` +
        (result ? ` steps=${result.steps} reads=${result.sources.length} stop=${result.stopReason}` : ""),
    );
    return task;
  }

  function get(raw: unknown) {
    const p = taskParams.safeParse(raw);
    if (!p.success) throw new RpcError(-32602, "Give the task id.");
    const task = tasks.get(p.data.id);
    if (!task) throw new RpcError(-32001, "Task not found.");
    return task;
  }

  function cancel(raw: unknown) {
    const task = get(raw);
    const run = running.get(task.id);
    if (!run) throw new RpcError(-32002, "Task is not running and cannot be canceled.");
    run.abort();
    finish(task, "canceled", "The question was canceled.");
    return task;
  }

  async function rpc(body: any, closed: AbortSignal) {
    if (!body || typeof body !== "object" || Array.isArray(body))
      throw new RpcError(-32600, "Send one JSON-RPC 2.0 request object.");
    if (body.jsonrpc !== "2.0" || typeof body.method !== "string")
      throw new RpcError(-32600, "Invalid JSON-RPC request.");
    switch (body.method) {
      case "message/send":
        return send(body.params, closed);
      case "tasks/get":
        return get(body.params);
      case "tasks/cancel":
        return cancel(body.params);
      case "message/stream":
      case "tasks/resubscribe":
      case "tasks/pushNotificationConfig/set":
      case "tasks/pushNotificationConfig/get":
      case "tasks/pushNotificationConfig/list":
      case "tasks/pushNotificationConfig/delete":
        throw new RpcError(-32004, body.method + " is not supported by this agent.");
      case "agent/getAuthenticatedExtendedCard":
        throw new RpcError(-32007, "This agent has no extended card.");
      default:
        throw new RpcError(-32601, "Method not found.");
    }
  }

  function json(res: ServerResponse, status: number, value: unknown) {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(value));
  }

  /** The body as logged in echo mode: structure and ids, with every text replaced by its length. */
  function redact(value: unknown): unknown {
    if (Array.isArray(value)) return value.map(redact);
    if (!value || typeof value !== "object") return value;
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) =>
        k === "text" && typeof v === "string" ? [k, `<${v.length} chars>`] : [k, redact(v)],
      ),
    );
  }

  return async function handle(req: IncomingMessage, res: ServerResponse) {
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    const path = new URL(req.url || "/", "http://localhost").pathname.replace(/\/+$/, "") || "/";
    if (req.method === "GET" && /^(\/a2a)?\/\.well-known\/(agent-card|agent)\.json$/.test(path)) {
      res.writeHead(200, { "Content-Type": "application/json" });
      return void res.end(JSON.stringify(agentCard(fixed || originOf(req))));
    }
    if (req.method !== "POST" || (path !== "/a2a" && path !== "/"))
      return json(res, 404, { error: "Not found" });
    const given = req.headers["x-api-key"];
    if (typeof given !== "string" || !timingSafeEqual(digest(given), key))
      return json(res, 401, { error: "Missing or invalid X-API-Key" });
    if (!String(req.headers["content-type"] ?? "").startsWith("application/json"))
      return json(res, 415, { error: "Send application/json" });
    let raw = "";
    req.setEncoding("utf8");
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > MAX_BODY) return json(res, 413, { error: "Request too large" });
    }
    const closed = new AbortController();
    res.on("close", () => closed.abort());
    let body: any;
    try {
      body = JSON.parse(raw);
    } catch {
      return json(res, 200, { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Invalid JSON payload" } });
    }
    const rpcId = typeof body?.id === "string" || typeof body?.id === "number" ? body.id : null;
    if (o.logBodies)
      log(
        "a2a request " +
          JSON.stringify({
            headers: { "a2a-version": req.headers["a2a-version"] ?? null, "user-agent": req.headers["user-agent"] ?? null, names: Object.keys(req.headers) },
            body: redact(body),
          }),
      );
    const version = String(req.headers["a2a-version"] ?? "");
    try {
      if (version && !/^0\.3(\.\d+)?$/.test(version))
        throw new RpcError(-32600, `A2A-Version ${version} is not supported. This agent speaks 0.3.`);
      const result = await rpc(body, closed.signal);
      json(res, 200, { jsonrpc: "2.0", id: rpcId, result });
    } catch (error) {
      const known = error instanceof RpcError;
      if (!known) log(`a2a internal error ${(error as Error)?.name ?? "Error"}`);
      json(res, 200, {
        jsonrpc: "2.0",
        id: rpcId,
        error: known
          ? { code: error.code, message: error.message }
          : { code: -32603, message: "Internal error" },
      });
    }
  };
}

if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) {
  const env = process.env;
  const port = Number(env.A2A_PORT || 4200);
  const host = env.A2A_HOST || "127.0.0.1";
  const echo = env.A2A_ECHO === "1";
  if (!env.A2A_API_KEY || env.A2A_API_KEY.length < 24)
    throw Error("Set A2A_API_KEY to a random value of at least 24 characters.");
  if (!echo && !env.DEEPSEEK_API_KEY)
    throw Error("Set DEEPSEEK_API_KEY, or A2A_ECHO=1 to test the connection without a model.");
  const answer = echo
    ? echoAgent(Number(env.A2A_ECHO_DELAY_MS || 0))
    : knowledgeAgent({
        model: env.DEEPSEEK_MODEL || "deepseek-flash",
        maxSteps: Number(env.A2A_MAX_STEPS || 8),
        connect: (signal) =>
          createDeepSeekClient({
            apiKey: env.DEEPSEEK_API_KEY,
            baseUrl: "https://api.deepseek.com",
            fetchImpl: (url, opts) =>
              fetch(url, {
                ...opts,
                signal: AbortSignal.any([signal, ...(opts?.signal ? [opts.signal] : [])]),
              }),
          }),
      });
  const publicUrl = env.A2A_PUBLIC_URL || "";
  const handle = createA2AHandler({
    apiKey: env.A2A_API_KEY,
    publicUrl,
    answer,
    budgetMs: Number(env.A2A_BUDGET_MS || 40000),
    maxRunning: Number(env.A2A_MAX_RUNNING || 4),
    logBodies: echo,
  });
  createServer((req, res) => {
    handle(req, res).catch((error) => {
      console.error("A2A request failed", error?.name);
      if (!res.headersSent) res.writeHead(500).end();
    });
  }).listen(port, host, () =>
    console.log(
      `A2A agent on http://${host}:${port} (${echo ? "echo" : "live"} mode). Card URL: ${publicUrl || "taken from each request"}`,
    ),
  );
}
