/** Scripted provider for repeatable local runs. Reads still go through the real v7 tool. */
import { setTimeout as delay } from "node:timers/promises";
export const simulate: typeof fetch = async (_url, init) => {
  await delay(120, undefined, { signal: init?.signal ?? undefined });
  const { messages, tools } = JSON.parse(String(init?.body)) as {
    messages: { role: string; content: string }[];
    tools: { function: { name: string } }[];
  };
  if (tools.length !== 1 || tools[0].function.name !== "get_content")
    throw Error("Unexpected tool set");
  const questions = messages
    .filter((m) => m.role === "user")
    .map((m) => m.content);
  const text = questions.join(" "),
    last = questions.at(-1)!;
  const reads =
    messages.slice(messages.findLastIndex((m) => m.role === "user") + 1)
      .length / 2;
  const code = text
    .match(/OS-[A-Z]+-\d+/gi)
    ?.at(-1)
    ?.toLowerCase();
  const vpn = "/o11/outsystems-cloud/vpn-troubleshooting-guide.md";
  const doc = "/odc/deployment-and-lifetime/im-2950.md";
  const ask = (title: string, kind = "text") => ({
    answer: title,
    page: { title, kind },
    sources: [],
  });
  const guide = (title: string, path: string, step: string) => ({
    answer: title,
    page: {
      title,
      kind: "guidance",
      steps: [{ text: step, cite: path }],
      verify: "Did this solve the problem?",
    },
    sources: [path],
  });
  const call = (path: string) => ({
    tool_calls: [
      {
        index: 0,
        id: crypto.randomUUID(),
        type: "function",
        function: { name: "get_content", arguments: JSON.stringify({ path }) },
      },
    ],
  });
  function reply() {
    if (/^(hello|hi)[!.]?$/i.test(last))
      return {
        answer: "How can I help?",
        page: null,
        noAction: "conversation",
        sources: [],
      };
    if (/It works now/i.test(last))
      return {
        answer: "Glad that worked. No case was sent.",
        page: null,
        noAction: "conversation",
        sources: [],
      };
    if (/still broken|open a case|review my case|send it/i.test(last))
      return {
        ...ask("Review your simulated case", "review"),
        draft: {
          type: "issue",
          description:
            questions.find((q) => /vpn|OS-APPS/i.test(q)) ?? questions[0],
          summary: text.slice(0, 800),
        },
      };
    if (
      /I want to change|I'll give you/i.test(last) &&
      !/platform settings/i.test(last)
    )
      return ask("What would you like to change?");
    if (
      questions.length > 2 &&
      /I want to change|I'll give you/i.test(questions.at(-2) ?? "")
    )
      return {
        ...ask("Review your changes", "review"),
        draft: { description: last },
      };
    if (code) {
      if (!reads) return call("/keys/" + code + ".md");
      if (code === "os-aisa-40001") {
        const path = "/keys/" + code + ".md";
        return {
          answer:
            "Mentor reached its conversation limit. Follow the steps on the page.",
          sources: [path],
          page: {
            kind: "guidance",
            title: "Continue in Mentor",
            warning:
              "Starting a new conversation will lose your current progress.",
            steps: [
              "Start a new Mentor conversation.",
              "Split complex requests into smaller, focused prompts.",
              "Use a separate conversation for unrelated tasks.",
            ].map((text) => ({ text, cite: path })),
            verify: "Can you continue working in Mentor?",
          },
        };
      }
      if (code !== "os-apps-40017")
        return {
          answer: "I couldn’t find that code in the documentation.",
          page: null,
          noAction: "unsupported",
          sources: [],
        };
      if (reads === 1) return call(doc);
      return guide(
        "Check the library dependency in ODC",
        doc,
        "In the target organization, check whether the library exists and compare its revision with the one used by the source app.",
      );
    }
    if (/vpn/i.test(text)) {
      const context = JSON.parse(
        messages[0].content.split("Current authorized demo context: ").at(-1)!,
      );
      if (context.platform === "odc")
        return ask("Which ODC environment is affected?");
      if (!reads && !context.savedEvidence?.[vpn]) return call(vpn);
      if (!context.platform) {
        if (/demo infrastructure/i.test(text))
          return ask("Which infrastructure is affected?", "infra_picker");
        return {
          ...ask("Which platform are you using?"),
          page: {
            kind: "choice",
            title: "Which platform are you using?",
            options: ["O11", "ODC"],
          },
          sources: [vpn],
        };
      }
      if (/hour|60 min/i.test(text) && !/\bIKEv2\b/i.test(text)) {
        const review = /IKEv1/i.test(last);
        const title = review
          ? "Would you like to review a case?"
          : "Which IKE version is in use?";
        return {
          answer: title,
          page: {
            kind: "choice",
            title,
            options: review
              ? ["Review my case", "Add more details"]
              : ["IKEv2", "IKEv1", "I don't know"],
          },
          sources: [vpn],
        };
      }
      return guide(
        "Check the VPN tunnel settings",
        vpn,
        "Compare the Phase 2 lifetime on your gateway with the VPN troubleshooting guide.",
      );
    }
    if (/^(Bootcamp|Certification exam)$/i.test(last))
      return ask("What happened with your " + last.toLowerCase() + "?");
    if (/^(Bootcamp|Certification exam)$/i.test(questions.at(-2) ?? ""))
      return {
        ...ask("Review your training case", "review"),
        draft: { type: "training", description: last },
      };
    if (/platform settings/i.test(questions[0]) && questions.length > 1) {
      if (/^DEMO-|\(DEMO-/i.test(last)) return ask("What change do you need?");
      if (/^Preferred schedule:/.test(last))
        return {
          ...ask("Review your change request", "review"),
          draft: {
            type: "configure",
            description: questions.at(-2) + " · " + last,
          },
        };
      return {
        ...ask("When should this happen?", "schedule"),
        draft: { type: "configure", description: last },
      };
    }
    if (/bootcamp|exam/i.test(last))
      return {
        ...ask("Which do you need help with?", "choice"),
        page: {
          kind: "choice",
          title: "Which do you need help with?",
          options: ["Bootcamp", "Certification exam"],
        },
        draft: { type: "training" },
      };
    if (/platform settings/i.test(last))
      return {
        ...ask("Which infrastructure needs the change?", "infra_picker"),
        draft: { type: "configure" },
      };
    if (/something isn/i.test(last))
      return {
        ...ask("What happened? Paste the error if you have it."),
        draft: { type: "issue" },
      };
    return ask(
      "What would you like help with? Try OS-APPS-40017 or “My VPN drops every hour” in this simulation.",
    );
  }
  const result = reply();
  const delta =
    "tool_calls" in result ? result : { content: JSON.stringify(result) };
  return new Response(
    "data: " +
      JSON.stringify({
        id: crypto.randomUUID(),
        choices: [
          {
            delta,
            finish_reason: "tool_calls" in result ? "tool_calls" : "stop",
          },
        ],
      }) +
      "\n\ndata: [DONE]\n\n",
    { headers: { "Content-Type": "text/event-stream" } },
  );
};
