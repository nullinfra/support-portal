import { TYPES, FIELD_LABELS } from "./data.js";

export function investigationStatus(view) {
  const d = view.caseDraft;
  if (d.state === "sent") return "Simulated case sent";
  if (d.state === "resolved") return "Resolved";
  if (d.state === "review") return "Ready for review";
  if (d.state === "kept") return "Saved for later";
  if (view.page?.kind === "guidance") return "Awaiting your result";
  if (view.page?.diagnostic) return "Checking the cause";
  if (view.page) return "Waiting for your input";
  if (d.tried.length) return "Investigation in progress";
  return "Answer provided";
}

export function caseSummary(view) {
  const f = view.caseDraft.fields;
  const type = f.type?.value;
  const code = f.error_codes?.value;
  const subject = code || f.description?.value || TYPES[type];
  if (!subject) return null;
  const brief =
    subject.length > 84 ? subject.slice(0, 81).trimEnd() + "…" : subject;
  return (code && type === "issue" ? "Reported error " : "") + brief;
}

export function details(view) {
  const fields = view.caseDraft.fields;
  const labels = FIELD_LABELS;
  const rows = Object.entries(labels).flatMap(([name, label]) => {
    const field = fields[name];
    if (!field) return [];
    const value =
      name === "type"
        ? (TYPES[field.value] ?? field.value)
        : (field.display ?? field.value);
    const origin =
      field.status === "unknown"
        ? "Unknown"
        : field.status === "conflicting"
          ? "Conflicting information"
          : field.source === "person"
            ? "From you"
            : field.source === "record"
              ? "From your selection"
              : "Inferred by the agent";
    return [{ name, label, value, origin }];
  });
  if (view.platform)
    rows.push({
      name: "platform",
      label: "Platform",
      value: view.platform.toUpperCase(),
      origin: fields.infrastructure ? "From your selection" : "From you",
    });
  return rows;
}

export function nextDetail(view) {
  const p = view.page;
  if (["sent", "resolved", "kept", "review"].includes(view.caseDraft.state))
    return null;
  if (p?.kind === "guidance") return p.verify;
  if (p?.kind === "infra_picker") return "Which infrastructure is affected?";
  return p?.title ?? null;
}
