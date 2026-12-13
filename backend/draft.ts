/** Merge customer evidence separately from suggested actions and inferred case fields. */
import type { State } from "./store.ts";
import type { Reply } from "./model.ts";

const inferred = (value: string) => ({
  value,
  status: "inferred",
  source: "agent",
});
const reported = (value: string) => ({
  value,
  status: "confirmed",
  source: "person",
});
const errorCodes = (text: string) => [
  ...new Set(
    (text.match(/\bOS-[A-Z0-9]+-\d+\b/gi) ?? []).map((code) =>
      code.toUpperCase(),
    ),
  ),
];
const starters = new Map([
  ["I have a question about building an app.", "question"],
  ["Something isn't working right.", "issue"],
  ["I need help with a bootcamp or certification exam.", "training"],
  ["I want to change my platform settings.", "configure"],
]);

/** For pre-fix sessions, recover only a recorded customer error. Never rewrite a submitted draft. */
export function restoreReport(state: State) {
  const draft = state.caseDraft;
  if (
    draft.state !== "draft" ||
    draft.fields.description ||
    draft.fields.error_codes
  )
    return;
  const report = state.messages.findLast(
    (m) => m.role === "user" && errorCodes(m.text).length,
  );
  if (!report) return;
  draft.fields.description = reported(report.text);
  draft.fields.error_codes = reported(errorCodes(report.text).join(", "));
  draft.fields.type ??= inferred(draft.type ?? "issue");
  draft.type = draft.fields.type.value;
}

export function updateDraft(
  state: State,
  text: string,
  reply: Reply,
  selection: boolean,
) {
  const d = state.caseDraft;
  const f = d.fields;
  const patch = reply.draft;
  const starter = starters.get(text);
  const codes = errorCodes(text);
  if (reply.findings !== undefined) state.findings = reply.findings;
  if (patch?.unknowns) d.unknowns = patch.unknowns;
  if (patch?.asks) d.asks = patch.asks;
  const prior = state.page;
  const answeredGuide = prior?.kind === "guidance";
  const success = answeredGuide && /^it works now[.!]?$/i.test(text);
  const failed = answeredGuide && /^still broken[.!]?$/i.test(text);
  const factual =
    !!codes.length ||
    !!patch?.description ||
    !!patch?.type ||
    !!reply.page ||
    reply.noAction === "information" ||
    reply.noAction === "unsupported";
  const canCapture =
    factual &&
    !starter &&
    !selection &&
    !success &&
    !failed &&
    reply.noAction !== "conversation";
  if (starter) f.type = inferred(starter);
  if (
    canCapture &&
    !f.description &&
    (!Array.isArray(prior?.options) ||
      !prior.options.some((o) => o.label === text)) &&
    prior?.kind !== "infra_picker" &&
    prior?.kind !== "schedule" &&
    prior?.kind !== "review"
  ) {
    f.description = reported(text);
  }
  if (codes.length) {
    f.error_codes = reported(codes.join(", "));
    if (!f.type || f.type.value === "question") f.type = inferred("issue");
  }
  if (!f.type && f.description) {
    f.type = inferred(
      reply.page?.kind === "guidance" ||
        reply.page?.kind === "infra_picker" ||
        (reply.page && "diagnostic" in reply.page && reply.page.diagnostic)
        ? "issue"
        : "question",
    );
  }
  if (patch?.type && !success && !failed && !selection)
    f.type = inferred(patch.type);
  if (patch?.description && !success && !failed && !selection && !starter) {
    if (
      f.description?.value !== patch.description &&
      f.description?.value !== text
    ) {
      f.description = text.includes(patch.description)
        ? reported(patch.description)
        : inferred(patch.description);
    }
  }
  if (patch?.summary) d.summary = patch.summary;
  for (const [key, value] of [
    ...Object.entries(patch?.details ?? {}),
    ["environments", patch?.environment],
    ["product", patch?.product],
    ["training_area", patch?.trainingArea],
  ] as const) {
    if (!value) continue;
    if (value === "unknown" && f[key]?.status === "confirmed") continue;
    if (value === "unknown") {
      f[key] = { value, status: "unknown", source: "agent" };
    } else if (text.toLowerCase().includes(value.toLowerCase()))
      f[key] = reported(value);
    else if (f[key]?.status !== "confirmed") f[key] = inferred(value);
  }
  if (success || failed) {
    d.tried.push({ what: String(prior.title), result: text });
  } else if (patch?.attempt && text.includes(patch.attempt.quote)) {
    d.tried.push({ what: patch.attempt.quote, result: patch.attempt.result });
  }
  d.type = f.type?.value;
  d.state = success ? "resolved" : "draft";
  if (!success && reply.page?.kind === "review") {
    if (!f.description?.value) throw Error("Missing description");
    d.state = "review";
  }
}
