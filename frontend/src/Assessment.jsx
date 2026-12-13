import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Icon, Source } from "./primitives.jsx";
import { details, investigationStatus, nextDetail } from "./caseSummary.js";

const TABS = [
  ["ticket", "Ticket details"],
  ["plan", "Resolution plan"],
];

function TicketDetails({ view }) {
  const d = view.caseDraft;
  const next = nextDetail(view);
  const sources = view.resources.filter((r) => r.reason);
  const explanation = view.messages.findLast(
    (m) => m.role === "assistant" && m.reads?.length,
  );
  return (
    <div
      className="assessment-ticket"
      role="tabpanel"
      id="assessment-panel-ticket"
      aria-labelledby="assessment-tab-ticket"
    >
      <div className="assessment-section-head">
        <h2>Your case so far</h2>
        <span>{investigationStatus(view)}</span>
      </div>
      <div className="assessment-ticket-grid case-evidence">
        <section>
          <h3>Case details</h3>
          <dl>
            {details(view).map(({ name, label, value, origin }) => (
              <div key={name}>
                <dt>
                  {label}
                  <small>{origin}</small>
                </dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {d.summary && (
            <p>
              <b>Agent summary</b>
              <br />
              {d.summary}
            </p>
          )}
          {d.unknowns.map((u, i) => (
            <p key={i}>Unknown · {u}</p>
          ))}
          {d.asks.map((a, i) => (
            <p key={i}>Requested · {a}</p>
          ))}
        </section>
        <section>
          <h3>Investigation</h3>
          {view.findings?.summary && <p>{view.findings.summary}</p>}
          {next && (
            <p className="case-next">
              <b>Waiting for your input</b>
              <br />
              {next}
            </p>
          )}
          {view.guidance && (
            <p>
              <b>Suggested by the agent</b>
              <br />
              {view.guidance.title}
            </p>
          )}
          <p>
            <b>What you tried</b>
          </p>
          {d.tried.length ? (
            <ol>
              {d.tried.map((t, i) => (
                <li key={i}>
                  {t.what} · {t.result}
                </li>
              ))}
            </ol>
          ) : (
            <p>No attempts reported yet.</p>
          )}
          {explanation && (
            <p>
              <b>Agent explanation</b>
              <br />
              {explanation.text}
            </p>
          )}
          {sources.length > 0 && (
            <>
              <p>
                <b>Documentation</b>
              </p>
              {sources.map((r) => (
                <div key={r.path} className="case-source">
                  <Source cite={r.path} resources={view.resources} />
                  {r.platforms?.length > 0 && (
                    <small>
                      Applies to {r.platforms.join(" and ").toUpperCase()}
                    </small>
                  )}
                </div>
              ))}
            </>
          )}
        </section>
      </div>
      <p className="assessment-note">
        {d.state === "sent"
          ? "This case was simulated."
          : "Correct any detail in chat. Nothing has been sent."}
      </p>
    </div>
  );
}

function ResolutionPlan({ view, guidance }) {
  const steps = guidance?.steps ?? [];
  return (
    <div
      className="assessment-resolution"
      role="tabpanel"
      id="assessment-panel-plan"
      aria-labelledby="assessment-tab-plan"
    >
      <div className="assessment-section-head">
        <h2>Proposed resolution plan</h2>
        <span>Updates as we learn</span>
      </div>
      {guidance?.warning && (
        <p className="callout guidance-warning">
          <strong>Before you start</strong> {guidance.warning}
        </p>
      )}
      {steps.length ? (
        <ol className="assessment-steps">
          {steps.map((step, index) => (
            <li key={index}>
              <span className="assessment-step-number">{index + 1}</span>
              <div>
                <p>{step.text}</p>
                {step.cite && (
                  <small>
                    Source:{" "}
                    <Source cite={step.cite} resources={view.resources} />
                  </small>
                )}
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <div className="assessment-empty">
          <p>
            No documented procedure applies yet. The agent offers steps only
            when a page it opened covers your setup.
          </p>
        </div>
      )}
      {steps.length > 0 && (
        <p className="assessment-note">
          <Icon name="sparkle" />
          {guidance.title}. Each step comes from a page the agent opened.
        </p>
      )}
    </div>
  );
}

export function AgentAssessment({
  view,
  guidance,
  onClose,
  initialTab = "ticket",
}) {
  const dialog = useRef(null);
  const [tab, setTab] = useState(
    TABS.some(([id]) => id === initialTab) ? initialTab : "ticket",
  );
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => {
      if (element.open) element.close();
    };
  }, []);
  const close = () => dialog.current?.close();
  const host = document.querySelector(".sp-ui") ?? document.body;
  return createPortal(
    <dialog
      ref={dialog}
      className="assessment-dialog"
      aria-label="Agent assessment"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) close();
      }}
    >
      <div className="assessment-dialog-inner">
        <div className="assessment-dialog-head">
          <span className="av av-agent">
            <Icon name="sparkle" />
          </span>
          <div>
            <h2>Agent assessment</h2>
            <p>Live assessment · from the agent's case draft</p>
          </div>
          <button
            type="button"
            className="assessment-close"
            aria-label="Close assessment"
            onClick={close}
          >
            ×
          </button>
        </div>
        <div
          className="assessment-tabs"
          role="tablist"
          aria-label="Assessment sections"
        >
          {TABS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`assessment-tab-${id}`}
              aria-selected={tab === id}
              aria-controls={`assessment-panel-${id}`}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="assessment-dialog-body">
          {tab === "ticket" ? (
            <TicketDetails view={view} />
          ) : (
            <ResolutionPlan view={view} guidance={guidance} />
          )}
        </div>
      </div>
    </dialog>,
    host,
  );
}
