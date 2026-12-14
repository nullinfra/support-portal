import { readFileSync } from "node:fs";
import { z } from "zod";
import { createGetContent } from "./react/tools.js";
import { buildSystemPrompt } from "./react/context.js";
import { createDeepSeekClient } from "./react/deepseek.js";
import { runAgent } from "./react/agent.js";
import type { Checkpoint } from "./store.ts";
import { simulate } from "./simulation.ts";

const label = z.string().trim().min(1).max(500);
const title = { title: label, nextStep: label.optional() };
const fields = z
  .array(
    z.strictObject({
      name: z
        .string()
        .regex(/^[a-z][a-z0-9_]{0,49}$/)
        .refine((n) => !Object.hasOwn(Object.prototype, n)),
      label,
    }),
  )
  .min(1)
  .max(8)
  .refine((items) => new Set(items.map((i) => i.name)).size === items.length);
const notes = z.array(label).max(12);
const findings = z.strictObject({
  summary: label,
  unknowns: notes,
  causes: z
    .array(
      z.strictObject({
        title: label,
        stance: z.enum(["possible", "likely", "unlikely", "ruled_out"]),
        cite: label,
        reasons: z
          .array(z.strictObject({ text: label }))
          .min(1)
          .max(6),
      }),
    )
    .min(1)
    .max(8),
});
const instruction = z.strictObject({
  text: z.string().trim().min(1).max(2000),
  cite: label,
});
const page = z.discriminatedUnion("kind", [
  z.strictObject({
    ...title,
    kind: z.enum(["choice", "multi"]),
    diagnostic: instruction.optional(),
    options: z.array(label).min(2).max(6),
  }),
  z.strictObject({
    ...title,
    kind: z.literal("guidance"),
    warning: label.optional(),
    steps: z.array(instruction).min(1).max(12),
    verify: label,
  }),
  z.strictObject({
    ...title,
    kind: z.literal("text"),
    diagnostic: instruction.optional(),
  }),
  z.strictObject({
    ...title,
    kind: z.enum(["infra_picker", "review", "schedule", "confirm"]),
  }),
  z.strictObject({ ...title, kind: z.enum(["form", "versions"]), fields }),
]);
const response = z.strictObject({
  answer: z.string().trim().min(1).max(320),
  page: page.nullable(),
  noAction: z.enum(["conversation", "information", "unsupported"]).optional(),
  sources: z.array(label).max(30),
  findings: findings.nullable().optional(),
  draft: z
    .strictObject({
      type: z.enum(["issue", "question", "configure", "training"]).optional(),
      description: z.string().trim().min(1).max(8000).optional(),
      product: label.optional(),
      trainingArea: label.optional(),
      unknowns: notes.optional(),
      asks: notes.optional(),
      details: z
        .partialRecord(
          z.enum([
            "symptoms",
            "platform_server_version",
            "service_center_version",
            "lifetime_version",
            "error_lines",
            "steps_to_reproduce",
            "requested_change",
            "preferred_schedule",
          ]),
          label,
        )
        .optional(),
      attempt: z
        .strictObject({
          quote: label,
          result: z.enum(["unsuccessful", "successful", "unclear"]),
        })
        .optional(),
      environment: label.optional(),
      summary: z.string().max(3000).optional(),
    })
    .optional(),
});
class SourceError extends Error {
  readonly path: string;
  readonly location: string;
  constructor(path: string, location: string) {
    super("unverified_source");
    this.path = path;
    this.location = location;
  }
}
type Check = {
  requested: string;
  issue?: string;
  location?: string;
  reason?: string;
};
// Models sometimes wrap the JSON reply in a Markdown code fence.
const parseReply = (text: string): unknown =>
  JSON.parse(text.replace(/^\s*```(?:json)?\s*|\s*```\s*$/g, ""));
export function validate(
  text: string,
  opened: Set<string>,
  reports: string[] = [],
) {
  const value = response.parse(parseReply(text));
  if ((value.page === null) !== Boolean(value.noAction))
    throw Error("missing_decision");
  const canonical = (path: string, location: string) => {
    const rooted = path.startsWith("/") ? path : "/" + path;
    if (!opened.has(rooted)) throw new SourceError(rooted, location);
    return rooted;
  };
  const refs =
    value.page?.kind === "guidance"
      ? value.page.steps
      : value.page && "diagnostic" in value.page && value.page.diagnostic
        ? [value.page.diagnostic]
        : [];
  for (const ref of refs) ref.cite = canonical(ref.cite, "cite");
  for (const cause of value.findings?.causes ?? []) {
    cause.cite = canonical(cause.cite, "findings");
    if (cause.reasons.some((r) => !reports.some((t) => t.includes(r.text))))
      throw Error("missing_customer_quote");
  }
  value.sources = [
    ...new Set([
      ...value.sources.map((path) => canonical(path, "sources")),
      ...(value.findings?.causes ?? []).map((c) => c.cite),
      ...refs.map((r) => r.cite),
    ]),
  ];
  return value;
}
export type Reply = ReturnType<typeof validate>;
export type Resource = {
  path: string;
  title: string;
  publicUrl?: string;
  type?: string;
  reason?: string;
  platforms?: string[];
};
export type Event = {
  type: string;
  step: number;
  durationMs: number;
  ttftMs?: number;
  stream?: { id?: string | null };
  output?: string;
  usage?: Record<string, number>;
  meta?: {
    resolvedPath: string;
    platforms?: string[];
    title: string;
    publicUrl?: string;
    type: string;
    kind: string;
    error: string;
    sectionFound: boolean | null;
  };
};
const read = (file: string) => readFileSync("prompts/" + file + ".md", "utf8");
const tool = createGetContent("knowledge/v7", { preloaded: ["/index.md"] });
// Bump when replacing bundled content so earlier conversations reopen their sources.
export const bundleRevision = "v7-2026-12-14";
export const simulated =
  z.enum(["mock", "live"]).parse(process.env.MODEL_MODE || "mock") === "mock";
if (!simulated && !process.env.DEEPSEEK_API_KEY)
  throw Error("Set DEEPSEEK_API_KEY or MODEL_MODE=mock");
const model = simulated
  ? "simulated"
  : process.env.DEEPSEEK_MODEL || "deepseek-flash";
const prices = [
  process.env.PRICE_INPUT_CACHE_HIT_PER_M,
  process.env.PRICE_INPUT_CACHE_MISS_PER_M,
  process.env.PRICE_OUTPUT_PER_M,
].map((v) => (v ? Number(v) : NaN));
function compatible(path: string, r: Resource, platform: string | null) {
  return (
    !platform ||
    ((!/^\/(o11|odc)\//.test(path) || path.startsWith("/" + platform + "/")) &&
      (!r.platforms?.length ||
        r.platforms.some((x) => x.toLowerCase() === platform)))
  );
}

export async function converse(
  question: string,
  history: { role: string; text: string; responseId?: string }[],
  context: object,
  resources: Resource[],
  platform: string | null,
  signal: AbortSignal,
  progress: (msg: string) => void,
  checkpoint?: Checkpoint,
) {
  const client = createDeepSeekClient({
    apiKey: process.env.DEEPSEEK_API_KEY,
    baseUrl: "https://api.deepseek.com",
    fetchImpl: (url, opts) =>
      (simulated ? simulate : fetch)(url, {
        ...opts,
        signal: AbortSignal.any([
          signal,
          ...(opts?.signal ? [opts.signal] : []),
        ]),
      }),
  });
  const opened = new Map(resources.map((r) => [r.path, r]));
  const last = history.at(-1);
  const resume =
    checkpoint &&
    checkpoint.bundleRevision === bundleRevision &&
    last?.role === "assistant" &&
    last.responseId === checkpoint.responseId &&
    checkpoint.model === model &&
    (!checkpoint.platform || checkpoint.platform === platform);
  const evidence = new Map<string, string>();
  if (resume) {
    for (const { path, text } of checkpoint.evidence) {
      const resource = opened.get(path);
      if (
        resource &&
        compatible(path, resource, platform) &&
        (checkpoint.platform === platform ||
          path.startsWith("/" + platform + "/"))
      )
        evidence.set(path, text);
    }
  }
  const resumedReads = evidence.size;
  let responseId: string | undefined;
  const prompt =
    buildSystemPrompt({
      tool,
      basePrompt: read("system"),
      bundlePrompt: read("v7"),
      preload: ["/index.md"],
      platform,
    }) +
    "\n" +
    read("portal") +
    "\nCurrent authorized demo context: " +
    JSON.stringify({
      ...context,
      ...(resumedReads ? { savedEvidence: Object.fromEntries(evidence) } : {}),
    });
  const timeline: {
    name: string;
    ms: number;
    tokens?: number;
    first?: number;
    cost?: number;
  }[] = [];
  const start = Date.now();
  let readDocument = false;
  function emit(e: Event) {
    if (e.type === "llm_end") {
      responseId = e.stream?.id || undefined;
      const u = e.usage;
      const cost =
        u && prices.every(Number.isFinite)
          ? ((u.prompt_cache_hit_tokens || 0) * prices[0] +
              (u.prompt_cache_miss_tokens ?? u.prompt_tokens) * prices[1] +
              u.completion_tokens * prices[2]) /
            1e6
          : undefined;
      timeline.push({
        name: "Model",
        ms: e.durationMs,
        first: e.ttftMs,
        tokens: u?.total_tokens,
        cost,
      });
    }
    if (e.type === "tool_end" && e.meta) {
      const m = e.meta;
      const valid =
        !m.error &&
        m.resolvedPath &&
        m.kind !== "directory" &&
        m.sectionFound !== false;
      const name = valid
        ? "Read " + (m.title || m.resolvedPath)
        : "Document unavailable";
      timeline.push({ name: valid ? m.resolvedPath : name, ms: e.durationMs });
      progress(name);
      if (valid) {
        readDocument = true;
        evidence.delete(m.resolvedPath);
        if (e.output) evidence.set(m.resolvedPath, e.output);
      }
      if (valid)
        opened.set(m.resolvedPath, {
          ...opened.get(m.resolvedPath),
          path: m.resolvedPath,
          title: m.title || m.resolvedPath,
          type: m.type,
          platforms: m.platforms,
          publicUrl: m.publicUrl?.startsWith("https://")
            ? m.publicUrl
            : undefined,
        });
    }
  }
  const checks: Check[] = [];
  let eligible = new Set<string>();
  function inspect(text: string, first: boolean) {
    let raw: unknown;
    try {
      raw = parseReply(text);
    } catch {
      raw = undefined;
    }
    const requested = z
      .object({
        page: z
          .object({
            kind: z.enum([
              "guidance",
              "choice",
              "multi",
              "confirm",
              "form",
              "versions",
              "text",
              "infra_picker",
              "schedule",
              "review",
            ]),
          })
          .nullable(),
      })
      .safeParse(raw);
    const check: Check = {
      requested: requested.success
        ? (requested.data.page?.kind ?? "none")
        : "invalid",
    };
    checks.push(check);
    try {
      eligible = new Set(
        [...opened]
          .filter(([p, r]) => compatible(p, r, platform))
          .map(([p]) => p),
      );
      const value = validate(text, eligible, [
        ...history.filter((m) => m.role === "user").map((m) => m.text),
        question,
      ]);
      if (first && !value.page && (readDocument || value.sources.length))
        check.issue = "check_applicability";
      else return value;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const issue = error.issues[0];
        const field = issue.path.reduce<unknown>(
          (v, k) =>
            v && typeof v === "object" && Object.hasOwn(v, k)
              ? Reflect.get(v, k)
              : undefined,
          raw,
        );
        const actual =
          field === null ? "null" : Array.isArray(field) ? "array" : typeof field;
        check.reason =
          issue.code === "invalid_type"
            ? `expected ${issue.expected}, received ${actual}`
            : issue.code;
      }
      if (error instanceof SourceError) {
        check.location = error.location;
        check.reason = opened.has(error.path)
          ? "incompatible_platform"
          : error.path.includes("#")
            ? "fragment"
            : "unrecognized_path";
      }
      check.issue =
        error instanceof z.ZodError
          ? "schema:" + error.issues[0]?.path.slice(0, 2).join(".")
          : error instanceof SyntaxError
            ? "invalid_json"
            : error instanceof Error
              ? error.message
              : "invalid";
    }
  }
  signal.throwIfAborted();
  let reply: Reply | undefined;
  const result = await runAgent({
    question,
    history: history.slice(-24).map((m) => ({ role: m.role, content: m.text })),
    model,
    systemPrompt: prompt,
    maxSteps: 15,
    client,
    tool: {
      definition: tool.definition,
      run: (args: object) => {
        signal.throwIfAborted();
        return tool.run(args, { platform });
      },
    },
    emit,
    review(text) {
      reply = inspect(text, true);
      if (reply) return null;
      progress("Checking the next step…");
      const { issue, reason } = checks[0];
      const field = issue?.match(/^schema:(draft|findings)\b/)?.[1];
      if (field) {
        const schema = field === "draft" ? response.shape.draft.unwrap() : findings;
        return [
          `Portal response review (${issue}, ${reason}).`,
          "Return the entire corrected JSON response. Preserve the supported answer, page and citations.",
          field === "draft"
            ? "Only send changed facts in draft. Omit draft if nothing changed. Never copy the saved draft, fields, status or value wrappers."
            : "Use one findings object with verbatim customer quotes and verified sources. Omit unchanged findings or use null to clear obsolete findings.",
          `Follow this JSON Schema for the ${field} property when providing an object:`,
          JSON.stringify(z.toJSONSchema(schema)),
        ].join("\n");
      }
      return (
        "Portal response review (" +
        [issue, reason].filter(Boolean).join(", ") +
        "). Reconsider the original customer request against the documents already read. For a reported problem with an applicable remedy, return a guidance page even for one step. Include warning, cited steps and verify. For a dependent check, ask one diagnostic question. For genuinely non-actionable replies only, use page:null and noAction. Respect direct case requests. Return corrected JSON only. Keep answer under 320 characters. Use only opened, compatible paths. For every cite and sources entry copy an exact compatible path from this list or obtain new evidence with get_content. Never substitute a public URL, heading, or guessed path. If prerequisites are missing ask a question without a remedy. Eligible paths: " +
        JSON.stringify([...eligible])
      );
    },
  });
  if (result.stopReason !== "answer")
    throw Error("Agent stopped: " + result.stopReason);
  reply ??= inspect(result.finalAnswer ?? "", false);
  if (!reply) {
    const error = new ResponseValidationError();
    console.warn("Portal validation failed", error.reference, checks);
    throw error;
  }
  for (const ref of reply.sources)
    opened.get(ref)!.reason = reply.page?.title || "Referenced in the answer";
  // Keep complete tool outputs, preferring cited pages and recent reads.
  const retained: Checkpoint["evidence"] = [];
  let remaining = 24000;
  for (const path of new Set([
    ...reply.sources,
    ...[...evidence.keys()].reverse(),
  ])) {
    const text = evidence.get(path);
    if (!text || text.length > remaining || !eligible.has(path)) continue;
    retained.push({ path, text });
    remaining -= text.length;
  }
  return {
    checkpoint: responseId
      ? { responseId, model, platform, bundleRevision, evidence: retained }
      : undefined,
    reply,
    resources: [...opened.values()],
    metrics: {
      model,
      timeline,
      resumedReads,
      prices,
      ms: Date.now() - start,
      checks,
      validated: reply.page?.kind ?? reply.noAction,
    },
  };
}

export class ResponseValidationError extends Error {
  readonly reference = crypto.randomUUID().slice(0, 8);
}
