import { useState } from "react";
export function Developer() {
  const [runs, setRuns] = useState([]);
  const [error, setError] = useState("");
  async function load(e) {
    e.preventDefault();
    setRuns([]);
    setError("");
    try {
      const res = await fetch("/api/runs", {
        headers: { Authorization: "Bearer " + e.currentTarget.token.value },
      });
      if (!res.ok) throw Error("Check your developer token.");
      const data = await res.json();
      setRuns(data);
      if (!data.length) setError("No completed model runs yet.");
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <main className="dev">
      <a href="/">← Support portal</a>
      <h1>Agent runs</h1>
      <form onSubmit={load}>
        <input
          name="token"
          aria-label="Developer token"
          type="password"
          placeholder="Developer token"
          required
        />
        <button className="btn primary">Load runs</button>
      </form>
      <p role="status">{error}</p>
      {runs.map(({ created, conversation, seq, metrics: m }) => {
        const calls = m.timeline.filter((t) => t.name === "Model");
        return (
          <article key={conversation + seq}>
            <details>
              <summary>
                {new Date(created).toLocaleString()} · {m.model} · Turn {seq} ·{" "}
                {m.ms} ms
              </summary>
              <p>{conversation}</p>
              {m.checks && (
                <p>
                  Workspace ·{" "}
                  {m.checks
                    .map(
                      (c) =>
                        c.requested + (c.issue ? " (" + c.issue + ")" : ""),
                    )
                    .join(" → ")}{" "}
                  · Validated: {m.validated} · Corrections:{" "}
                  {m.checks.length - 1}
                </p>
              )}
              <p>
                {calls.length} model calls ·{" "}
                {calls.every((t) => t.tokens != null)
                  ? calls.reduce((s, t) => s + t.tokens, 0) + " tokens"
                  : "Usage unavailable"}{" "}
                ·{" "}
                {calls.every((t) => t.cost != null)
                  ? "$" + calls.reduce((s, t) => s + t.cost, 0).toFixed(6)
                  : "Cost unavailable"}
              </p>
              {m.timeline.map((t, i) => (
                <p key={i}>
                  <meter min="0" max={m.ms || 1} value={t.ms} />
                  {t.name} · {t.ms} ms{" "}
                  {t.first != null && " · First token " + t.first + " ms"}
                </p>
              ))}
            </details>
          </article>
        );
      })}
    </main>
  );
}
