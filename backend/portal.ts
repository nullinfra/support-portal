import { updateDraft } from "./draft.ts";
import { readFileSync } from "node:fs";
import { ACCESS, RECENT, INFRASTRUCTURES, PEOPLE } from "./world.js";
import { converse, simulated } from "./model.ts";
import type { State } from "./store.ts";

type Rule = {
  any?: string[];
  all?: string[];
  fields?: Record<string, string>;
  replies: { text: string; afterMs: number; status: string }[];
};
const platformChoices = new Map([
  ["o11", "o11"],
  ["outsystems 11", "o11"],
  ["o11 (outsystems 11)", "o11"],
  ["outsystems 11 (o11)", "o11"],
  ["odc", "odc"],
  ["outsystems developer cloud", "odc"],
  ["odc (outsystems developer cloud)", "odc"],
  ["outsystems developer cloud (odc)", "odc"],
]);
const script = JSON.parse(
  readFileSync("backend/engineer-script.json", "utf8"),
) as { rules: Rule[]; engineer: string };
export function visible(state: State) {
  const { checkpoint, ...publicState } = state;
  const d = state.caseDraft;
  const description = JSON.stringify(d.fields) + " " + d.summary;
  const rule = script.rules.find(
    (r) =>
      Object.entries(r.fields ?? {}).every(
        ([key, value]) => d.fields[key]?.value === value,
      ) &&
      (!r.any || r.any.some((x) => new RegExp(x, "i").test(description))) &&
      (!r.all || r.all.every((x) => new RegExp(x, "i").test(description))),
  );
  const engineer = d.submittedAt
    ? (rule?.replies ?? [])
        .filter((r) => r.afterMs <= Date.now() - d.submittedAt!)
        .map((r, i) => ({
          ...r,
          seq: i,
          at: d.submittedAt! + r.afterMs,
          engineer: script.engineer,
          text: r.text
            .replaceAll("$caseId", d.caseId!)
            .replaceAll("$engineer", script.engineer),
        }))
    : [];
  return {
    ...publicState,
    messages: state.messages.map(({ responseId, ...message }) => message),
    simulated,
    engineer,
    caseDraft: { ...d, engineerStatus: engineer.at(-1)?.status },
  };
}
export async function turn(
  state: State,
  text: string,
  submit: boolean,
  signal: AbortSignal,
  notify: (message: string) => void,
) {
  const draft = state.caseDraft;
  const history = state.messages.slice();
  state.started = true;
  state.seq++;
  state.messages.push({ role: "user", text: submit ? "Send the case." : text });
  if (submit) {
    if (
      draft.state !== "review" ||
      state.page?.kind !== "review" ||
      !draft.fields.description?.value
    )
      throw Error("Review required");
    draft.caseId = "DEMO-" + crypto.randomUUID().slice(0, 8).toUpperCase();
    delete state.checkpoint;
    draft.state = "sent";
    draft.submittedAt = Date.now();
    state.page = null;
    state.messages.push({
      role: "assistant",
      text:
        "Simulated case " +
        draft.caseId +
        " created. No real request was sent.",
    });
    return null;
  }
  if (draft.state === "sent") {
    state.messages.push({
      role: "assistant",
      text: "Your reply was recorded in the simulated conversation.",
    });
    return null;
  }
  const list = INFRASTRUCTURES.filter((i) =>
    ACCESS[state.persona].includes(i.code),
  );
  const selected = list.find(
    (i) =>
      text === i.customer + ", " + i.name + " (" + i.code + ")" ||
      text === i.code,
  );
  const historyInfrastructure = draft.fields.infrastructure?.value;
  const priorPlatform = state.platform;
  const platform = platformChoices.get(text.toLowerCase());
  if (selected) {
    draft.fields.infrastructure = {
      value: selected.code,
      display: selected.customer + " · " + selected.name,
      status: "confirmed",
      source: "person",
    };
    state.platform = selected.platform.toLowerCase();
  } else if (platform) state.platform = platform;
  if (
    (selected && selected.code !== historyInfrastructure) ||
    (state.platform && priorPlatform !== state.platform)
  ) {
    if (!selected) delete draft.fields.infrastructure;
    delete state.findings;
    delete state.guidance;
  }
  const result = await converse(
    text,
    history,
    {
      person: {
        name: PEOPLE[state.persona].name,
        org: PEOPLE[state.persona].org,
      },
      findings: state.findings,
      draft,
      platform: state.platform,
      previousPage:
        state.page?.kind === "infra_picker"
          ? { kind: "infra_picker", title: state.page.title }
          : state.page,
      documents: state.resources.map((r) => r.path),
    },
    state.resources,
    state.platform ?? null,
    signal,
    notify,
    selected && historyInfrastructure && selected.code !== historyInfrastructure
      ? undefined
      : state.checkpoint,
  );
  const { answer, sources } = result.reply;
  updateDraft(
    state,
    text,
    result.reply,
    Boolean(selected || platform),
  );
  const page = draft.state === "resolved" ? null : result.reply.page;
  state.page = page
    ? {
        ...page,
        seq: state.seq,
        answered: null,
        allowUnknown: true,
        ...(page.kind === "confirm"
          ? { options: [{ label: "Yes" }, { label: "No" }] }
          : {}),
        ...(page.kind === "choice" || page.kind === "multi"
          ? { options: page.options.map((label) => ({ label })) }
          : {}),
        ...(page.kind === "infra_picker"
          ? { infrastructures: list, recent: RECENT[state.persona] }
          : {}),
        ...(page.kind === "review" ? { tool: "case_review" } : {}),
      }
    : null;
  if (page?.kind === "guidance") state.guidance = page;
  state.resources = result.resources;
  state.checkpoint = draft.state === "resolved" ? undefined : result.checkpoint;
  state.messages.push({
    role: "assistant",
    text: answer,
    reads: sources,
    responseId: state.checkpoint?.responseId,
  });
  return result.metrics;
}
