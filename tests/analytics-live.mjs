// Opt-in only. Synthetic conversation, real provider, no connection to the portal DB.
import assert from "node:assert/strict";
import { turn } from "../backend/portal.ts";
import { bundleRevision } from "../backend/model.ts";
import { createGetContent } from "../backend/react/tools.js";

assert.equal(process.env.MODEL_MODE, "live", "Requires MODEL_MODE=live");
const reader = createGetContent("knowledge/v7");
const paths = [
  "enable-analytics-for-an-environment",
  "lifetime-analytics-reactive-apps-overview",
  "lifetime-analytics-reactive-apps-enable",
].map((name) => "/o11/runtime-and-performance/" + name + ".md");
const evidence = paths.map((path) => {
  const { output, meta } = reader.run({ path });
  assert.equal(meta.resolvedPath, path);
  return { path, text: output };
});
const report = "I want to see analytics data for my environments in the Customer Portal.";
const choice = "O11 (OutSystems 11)";
const apps = ["Traditional Web apps", "Reactive Web apps", "Mobile apps", "A mix of them", "I can't tell"];
const example = {
  persona: "tomas",
  platform: "o11",
  seq: 3,
  started: true,
  messages: [
    { role: "user", text: report },
    { role: "assistant", text: "Which platform do you use?" },
    { role: "user", text: choice },
    { role: "assistant", text: "Check Analytics in LifeTime for your environment." },
    { role: "user", text: "Still broken" },
    { role: "assistant", text: "Which app type runs in that environment?", responseId: "fixture" },
  ],
  page: {
    kind: "choice",
    title: "Which app type runs in that environment?",
    options: apps.map((label) => ({ label })),
  },
  caseDraft: {
    state: "draft",
    fields: { description: { value: report, source: "person", status: "confirmed" } },
    tried: [{ what: "Check LifeTime Analytics", result: "Still broken" }],
    missing: [], asks: [], unknowns: [],
  },
  resources: paths.map((path) => ({ path, title: reader.run({ path }).meta.title })),
  checkpoint: {
    responseId: "fixture", platform: "o11", bundleRevision,
    model: process.env.DEEPSEEK_MODEL || "deepseek-flash", evidence,
  },
};

const cases = {
  journey: report,
  unresolved: "Still broken",
  traditional: apps[0],
  reactive: apps[1],
  mobile: apps[2],
  mixed: apps[3],
  unknown: apps[4],
  current: "Reactive Web apps. LifeTime 11.35.0 and Platform Server 11.43.0. No preview. QA is enabled but I haven't republished.",
  preview: "Mobile apps. LifeTime 11.31.0 with the Technical Preview active, Platform Server 11.43.0. Monitoring is paused.",
};
assert.ok(process.argv.length > 2, "Choose one or more scenarios: " + Object.keys(cases).join(", "));
async function replay(name, state, message) {
  const metrics = await turn(state, message, false, AbortSignal.timeout(180000), () => {});
  console.log(JSON.stringify({
    name, checks: metrics.checks, answer: state.messages.at(-1).text, page: state.page,
  }));
}
for (const name of process.argv.slice(2)) {
  assert.ok(Object.hasOwn(cases, name));
  const state = structuredClone(example);
  if (name === "unresolved") {
    state.messages.splice(-2);
    state.messages.at(-1).responseId = state.checkpoint.responseId;
    state.seq--;
    state.caseDraft.tried = [];
    state.page = {
      kind: "guidance",
      title: "Check LifeTime Analytics",
      steps: [{ text: "Enable analytics for the environment in LifeTime.", cite: paths[0] }],
      verify: "Does data appear?",
    };
  }
  try {
    if (name === "journey") {
      const fresh = {
        persona: "tomas", seq: 0, started: false, messages: [], resources: [], page: null,
        caseDraft: { state: "draft", fields: {}, tried: [], missing: [], asks: [], unknowns: [] },
      };
      await replay(name, fresh, report);
      await replay(name, fresh, choice);
      assert.equal(fresh.platform, "o11");
      if (fresh.page?.kind === "guidance") await replay(name, fresh, "Still broken");
      await replay(name, fresh, cases.current);
      continue;
    }
    await replay(name, state, cases[name]);
    const steps = state.page?.steps?.map((s) => s.text).join(" ") ?? "";
    if (name === "current") {
      assert.match(steps, /republish|deploy/i);
      assert.doesNotMatch(steps, /(?:activate|enable|toggle|turn on|select) (?:the )?technical preview/i);
    }
    if (name === "preview") assert.match(steps, /resume monitoring/i);
    if (name === "traditional") assert.doesNotMatch(steps, /technical preview/i);
    if (["reactive", "mobile", "mixed"].includes(name)) {
      assert.ok(["versions", "form", "text", "choice"].includes(state.page?.kind),
        "Expected a diagnostic before release-specific guidance");
    }
    if (name === "unresolved") assert.equal(state.caseDraft.tried.length, 1);
  } catch (error) {
    console.error(name, error.constructor.name, error.reference ?? error.message);
    process.exitCode = 1;
  }
}
