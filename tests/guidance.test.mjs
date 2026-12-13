import test from "node:test";
import assert from "node:assert/strict";
process.env.MODEL_MODE = "mock";
const { validate } = await import("../backend/model.ts");
const key = "/keys/os-aisa-40001.md";
const opened = new Set([key]);
const reply = {
  answer:
    "Mentor reached its conversation limit. Follow the steps on the page.",
  sources: [key],
  page: {
    kind: "guidance",
    title: "Continue in Mentor",
    warning: "The current conversation progress will be lost.",
    steps: [{ text: "Start a new conversation.", cite: key }],
    verify: "Can you continue?",
  },
};
const check = (patch = {}) =>
  validate(JSON.stringify({ ...reply, ...patch }), opened);
test("BUG-001 blocks procedural chat without a workspace decision", () => {
  assert.throws(() =>
    check({
      answer: "Start a new conversation and split your prompts.",
      page: null,
    }),
  );
});
test("guidance allows a single sourced action and a warning", () =>
  assert.deepEqual(check(), reply));
test("reject blank steps, missing verification, unaudited sources and long chat", () => {
  for (const page of [
    { ...reply.page, steps: [{ text: "  ", cite: key }] },
    { ...reply.page, verify: "" },
    { ...reply.page, steps: [{ text: "Try it", cite: "/fake.md" }] },
  ])
    assert.throws(() => check({ page }));
  assert.throws(() => check({ answer: "a".repeat(604) }));
});
