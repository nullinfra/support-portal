# 03 / Frontend review

The pane split reflects the product. Keep React state close to its controls. The largest JSX file, Icon.jsx (1,171 lines), is mostly artwork. App orchestration (main.jsx, 310 lines), ten interaction kinds (StepCard.jsx, 350) and the coach, hypotheses and sent views (Workspace.jsx, 371) deserve more attention. Shell clears docking timers, Panel removes its media listener, Chat unregisters its assessment event, and StepCard removes cue listeners. Preserve IME handling, native buttons, the live log, alert, modal dialog, reduced motion and keyboard resizing.

## Architecture and maintenance

### F01 P2 / Separate the turn stream from rendering

**Architecture · transport** · 2–3 days · medium risk  
frontend/src/main.jsx:9–26,141–268, frontend/src/Developer.jsx:5–18

**Current code** — `const lines = (buffer + part).split("\\n")`. App owns decoding, terminal detection, error mapping, mobile navigation and state commits. The dashboard has its own fetch handling. Parsed JSON is trusted. A final view can be installed while pending text is still overlaid until EOF, so a delayed close can briefly duplicate a message.

**Recommendation** — Move byte decoding and HTTP error mapping into a small module. Keep endpoint-specific copy and the current newline convention. Test a reducer against recorded sequences before changing when pending clears. This makes the uncertain outcome in B02 testable.

**Regression check** — Split UTF-8 and JSON across chunks, coalesce lines, delay EOF, truncate before view, abort after view, return non-JSON and HTTP 409. Compare pending and terminal renders.

### F02 P2 / Bound sent-case polling

**Architecture · effects** · 1–2 days · medium risk  
frontend/src/main.jsx:178–204, backend/portal.ts:27–39

**Current code** — `setInterval(async () => { … }, 2000)`. The time limit is checked when the effect starts. An ignored stale conversation response leaves state unchanged so the interval can run past a minute. Slow requests can overlap. A single failure clears it silently. Validity checks prevent stale commits after cleanup.

**Recommendation** — Isolate polling behind a hook with an absolute deadline, one outstanding request and abort on cleanup. Keep sequence checks. Agree on error recovery and refresh timing before changing them. Limits wasted reads.

**Regression check** — Fake time and a delayed response, switch persona, start a turn, reset in a second tab and inject a transient failure. Check request counts, cleanup and last visible engineer update.

### F03 P2 / Keep page and chip actions aligned

**Maintainability · interactions** · 1–2 days · medium risk  
frontend/src/StepCard.jsx:16–84,129–185,308–349, frontend/src/Chat.jsx:7–38, frontend/src/data.js:16–32, backend/draft.ts:22–27,63–65

**Current code** — `send(p.say)`. Entry phrases and outcome strings double as protocol values. Form and Versions independently serialize labels and unknown values. A copy edit can change resolution or draft capture. Guidance already shares one helper.

**Recommendation** — Freeze the literal phrases, extract a pure form serializer and compare emitted actions across surfaces. Use exhaustive page narrowing while retaining page.seq keys. Fewer copies reduce drift without adding a component framework.

**Regression check** — Compare exact text, spacing and order for all four starters, both outcomes, picker, confirm, multi, empty and unknown fields. Repeat the same kind at a new sequence.

### F04 P2 / Review tab focus and keyboard operation

**Accessibility · interaction** · 1–2 days · medium risk  
frontend/src/Assessment.jsx:176–251, frontend/src/Portal.jsx:38–55, frontend/src/Chat.jsx:83–123

**Current code** — `role="tab" … onClick={() => setTab(id)}`. Assessment uses native buttons in a tablist with selection and control IDs. There is no arrow navigation or roving tab stop and only the active panel mounts. Persona menu semantics also warrant keyboard review. Tab and Enter still work.

**Recommendation** — After approval, align tab focus with selection and ensure controls reference existing panels. Verify menu dismissal and focus return before changing the menu. Improves keyboard predictability.

**Regression check** — Keyboard only and screen reader checks for Tab, arrows, Home, End, Escape, close, opener focus and resize. Compare focus visuals at 900 and 901 px.

### F05 P3 / Map overrides before any extraction

**Maintainability · CSS** · 1–2 days · high visual risk  
frontend/src/styles.css:1–48, frontend/src/app.css:1898,2061,2947–3024,3273–3569, frontend/src/extra.css:1–16, frontend/src/Portal.jsx:86–108

**Current code** — `.chat-log{min-height:0}`. The 3,570-line app sheet overlaps later chat and composer rules. Tailwind utilities coexist with plain CSS, tokens and literal colors such as #962e24. The inherited root rule fixes the page to the viewport. Initial resource visibility uses 1200 px while only mobile tracks 900 px changes.

**Recommendation** — Document import order and capture computed styles before grouping rules in place. Preserve utility precedence, widths and explicit user toggles. Only alias identical computed values. This protects layout during maintenance.

**Regression check** — Compare initial load and resize in both directions around 600, 900, 1180 and 1200 px. Include text zoom, long citations, warning and reduced motion.

### F06 P4 / Remove only proven unused exports

**Preference · cleanup** · 0.5 day · low risk  
frontend/src/data.js:44–52, frontend/src/reset.css:1–7, frontend/src/styles.css:1–5, frontend/src/Portal.jsx:138, backend/world.js:51–140

**Current code** — `export const STATUS_LABELS`. No consumer found for STATUS_LABELS or SOURCE_LABELS, no reset.css import in the checked entry graph, and Shell accepts sessionId without using it. Several sample datasets are outside portal.ts imports. Inherited code obscures supported features.

**Recommendation** — Check dynamic references and fixtures first. Drop one unused export at a time. Preserve legacy page branches such as proposal and kept until saved-view coverage exists. No dependency removal justified by this scan.

**Regression check** — Static import search, standalone build, old-view fixtures and screenshot comparison. Verify reset styles never become active accidentally.

## Rendering and migration

App recreates the optimistic message array during progress and Conversation maps the entire transcript and scrolls on changes. Resources filters twice per render (Resources.jsx:39–51). Sent polling replaces the whole view. Profile long synthetic threads before adding memoization. Start by stabilizing the pending projection with the same scroll behavior. Avoid virtualization until selection, focus and scroll anchoring are measured.

```mermaid
flowchart LR
  A[Fetch + response body] --> B[decode records]
  B --> C[progress / error / view]
  C --> D[conversation state]
  D --> E[existing JSX panes]
  E -->|unchanged action| A
```

Migrate pure data and caseSummary helpers, then the decoder and hook, then StepCard and Assessment, then remaining containers as they change. Add matching React types and a browser-only no-emit config. Keep JSX and TSX side by side. Avoid inferring browser fields from the model reply alone. See [the distinct schemas](08-proposed-architecture.md).
