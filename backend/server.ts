import { ResponseValidationError } from "./model.ts";
import {
  createServer,
  type IncomingMessage,
  type ServerResponse,
} from "node:http";
import { readFile } from "node:fs/promises";
import { z } from "zod";
import { fresh, latest, query, save } from "./store.ts";
import { turn, visible } from "./portal.ts";

const persona = z.enum(["tomas", "ines"]);
const input = z.strictObject({
  persona,
  conversation: z.uuid(),
  seq: z.int().nonnegative(),
  requestId: z.uuid(),
  text: z.string().trim().min(1).max(8000),
  action: z.enum(["message", "submit"]),
});
const busy = new Set<string>();
function json(res: ServerResponse, status: number, value: object) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(value));
}
const mime: Record<string, string> = {
  html: "text/html",
  css: "text/css",
  js: "application/javascript",
  woff2: "font/woff2",
  svg: "image/svg+xml",
};
async function handle(req: IncomingMessage, res: ServerResponse) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'",
  );
  const url = new URL(req.url || "/", "http://localhost");
  const path = url.pathname;
  if (!path.startsWith("/api/")) {
    const file = path === "/" || path === "/developer" ? "/index.html" : path;
    if (
      !/^\/(index\.html|assets\/[a-zA-Z0-9_./-]+)$/.test(file) ||
      file.includes("..")
    )
      return json(res, 404, { error: "Not found" });
    const data = await readFile("frontend/dist" + file).catch(() => null);
    if (!data) return json(res, 404, { error: "Not found" });
    res.setHeader(
      "Content-Type",
      mime[file.split(".").at(-1)!] ?? "application/octet-stream",
    );
    res.end(data);
    return;
  }
  if (
    req.headers["sec-fetch-site"] === "cross-site" ||
    (req.headers.origin &&
      new URL(req.headers.origin).host !== req.headers.host)
  )
    return json(res, 403, { error: "Origin denied" });
  if (path === "/api/runs") {
    if (
      !process.env.DEV_TOKEN ||
      req.headers.authorization !== "Bearer " + process.env.DEV_TOKEN
    )
      return json(res, 403, { error: "Developer token required" });
    return json(
      res,
      200,
      await query(
        "SELECT created,conversation,seq,metrics FROM turns WHERE metrics IS NOT NULL ORDER BY created DESC LIMIT 100",
      ),
    );
  }
  let owner = req.headers.cookie?.match(/(?:^|; *)portal=([\da-f-]+)/)?.[1];
  if (!owner || !z.uuid().safeParse(owner).success) {
    owner = crypto.randomUUID();
    res.setHeader(
      "Set-Cookie",
      "portal=" +
        owner +
        "; HttpOnly; SameSite=Strict; Path=/; Max-Age=2592000" +
        (process.env.SECURE_COOKIE === "true" ? "; Secure" : ""),
    );
  }
  if (path === "/api/view" && req.method === "GET") {
    const p = persona.parse(url.searchParams.get("persona"));
    let state = await latest(owner, p);
    if (!state) {
      state = fresh(p, crypto.randomUUID());
      await save(owner, state, crypto.randomUUID(), null);
    }
    return json(res, 200, visible(state));
  }
  if (
    req.method !== "POST" ||
    req.headers["content-type"] !== "application/json"
  )
    return json(res, 400, { error: "Invalid request" });
  let raw = "";
  req.setEncoding("utf8");
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 40000)
      return json(res, 413, { error: "Message too large" });
  }
  const body = JSON.parse(raw);
  if (busy.has(owner))
    return json(res, 409, { error: "Another message is in progress." });
  busy.add(owner);
  try {
    if (path === "/api/reset") {
      const p = persona.parse(body.persona);
      const state = fresh(p, crypto.randomUUID());
      if (body.all === true)
        await query("DELETE FROM turns WHERE owner_id=$1", [owner]);
      await save(owner, state, crypto.randomUUID(), null);
      return json(res, 200, visible(state));
    }
    if (path !== "/api/turn") return json(res, 404, { error: "Not found" });
    const data = input.parse(body);
    const state = await latest(owner, data.persona);
    if (
      !state ||
      data.conversation !== state.conversation ||
      data.seq !== state.seq
    )
      return json(res, 409, {
        error: "Conversation changed. Reload to continue.",
      });
    if (data.action === "submit" && state.caseDraft.state !== "review")
      return json(res, 409, { error: "Review the case first." });
    const abort = new AbortController();
    res.on("close", () => abort.abort());
    const signal = AbortSignal.any([abort.signal, AbortSignal.timeout(180000)]);
    res.writeHead(200, {
      "Content-Type": "application/x-ndjson",
      "X-Accel-Buffering": "no",
    });
    const push = (item: object) => res.write(JSON.stringify(item) + "\n");
    push({ progress: "Working…" });
    const metrics = await turn(
      state,
      data.text,
      data.action === "submit",
      signal,
      (message) => push({ progress: message }),
    );
    signal.throwIfAborted();
    if (!(await save(owner, state, data.requestId, metrics)))
      throw Error("Concurrent update");
    push({ view: visible(state) });
    res.end();
  } finally {
    busy.delete(owner);
  }
}
createServer((req, res) => {
  handle(req, res).catch((error) => {
    const bad = error instanceof z.ZodError || error instanceof SyntaxError;
    console.error("Portal request failed", error.name, error.code ?? "");
    if (res.destroyed) return;
    if (res.headersSent)
      res.end(
        JSON.stringify({
          error:
            error instanceof ResponseValidationError
              ? "I couldn’t verify the response. Your previous step is unchanged. Please retry."
              : "The turn could not finish. Check your connection or model settings and retry.",
        }) + "\n",
      );
    else
      json(res, bad ? 400 : 500, {
        error: bad ? "Invalid input" : "Could not load the conversation.",
      });
  });
}).listen(
  Number(process.env.PORT || 4100),
  process.env.HOST || "127.0.0.1",
  () =>
    console.log(
      "Support portal listening on port " + (process.env.PORT || 4100),
    ),
);
