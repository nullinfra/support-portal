import { createRoot } from "react-dom/client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PortalPanel, Shell, createLayoutStore } from "./Portal.jsx";
import { chipsOf } from "./Chat.jsx";
import { Icon } from "./Icon.jsx";
import { Developer } from "./Developer.jsx";
import "./styles.css";

const layout = createLayoutStore();
const post = (body, signal) => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
  signal,
});
async function request(path, init) {
  const res = await fetch("/api/" + path, init);
  if (!res.ok) throw Error((await res.json()).error);
  return res;
}
function Conversation({ view, pending, send, progress, error, cancel }) {
  const [text, setText] = useState("");
  const log = useRef(null);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [view.messages, pending, progress, error]);
  const chips = !pending ? chipsOf(view.page) : [];
  const submit = () => {
    if (text.trim() && !pending) {
      send(text.trim());
      setText("");
    }
  };
  return (
    <>
      {view.started && (
        <div className="chat-log" ref={log} role="log">
          {view.messages.map((m, i) => (
            <div
              key={i}
              className={"msg " + (m.role === "user" ? "m-user" : "m-agent")}
            >
              {m.role === "assistant" && (
                <span className="av av-agent">
                  <Icon name="sparkle" />
                </span>
              )}
              <div className="bub">{m.text}</div>
            </div>
          ))}
          {pending && (
            <div className="read-status" role="status">
              {progress}
            </div>
          )}
        </div>
      )}
      {error && (
        <div className="chat-error" role="alert">
          {error.message}{" "}
          <button
            className="link"
            onClick={() => send(error.text, error.action)}
          >
            Retry
          </button>{" "}
          ·{" "}
          <button className="link" onClick={() => location.reload()}>
            Reload
          </button>
        </div>
      )}
      {chips.length > 0 && (
        <div className="chips">
          {chips.map(([label, value]) => (
            <button
              type="button"
              className="chip"
              key={value}
              onClick={() => send(value)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <form
        className="composer"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <textarea
          data-composer-input=""
          aria-label="Message the agent"
          rows="1"
          placeholder={
            view.started
              ? "Message the agent"
              : innerWidth <= 900
                ? "Describe what's happening"
                : "Describe what's happening, or paste the error you got"
          }
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={8000}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey &&
              !e.nativeEvent.isComposing
            ) {
              e.preventDefault();
              submit();
            }
          }}
        />
        {pending ? (
          <button
            className="send"
            type="button"
            aria-label="Stop"
            onClick={cancel}
          >
            ■
          </button>
        ) : (
          <button
            className="send"
            aria-label="Send message"
            disabled={!text.trim()}
          >
            <Icon name="paper-plane-tilt" />
          </button>
        )}
      </form>
    </>
  );
}
function App() {
  const ui = useSyncExternalStore(layout.subscribe, layout.getSnapshot);
  const [persona, setPersona] = useState(
    localStorage.getItem("persona") === "ines" ? "ines" : "tomas",
  );
  const [state, setState] = useState(null);
  const [failure, setFailure] = useState("");
  const [pending, setPending] = useState("");
  const [progress, setProgress] = useState("");
  const [error, setError] = useState(null);
  const active = useRef(null);
  const loading = useRef(false);
  async function load(p, mode) {
    if (active.current || loading.current) return;
    loading.current = true;
    setPersona(p);
    localStorage.setItem("persona", p);
    setFailure("");
    setState(null);
    setError(null);
    try {
      const res = mode
        ? await request("reset", post({ persona: p, all: mode === "all" }))
        : await request("view?persona=" + p);
      const data = await res.json();

      layout.set({ view: "solve", intro: data.started ? null : "open" });
      setState(data);
    } catch (e) {
      setFailure(e.message);
    } finally {
      loading.current = false;
    }
  }
  useEffect(() => {
    load(persona);
  }, []);
  useEffect(() => {
    if (
      state?.caseDraft.state !== "sent" ||
      pending ||
      Date.now() - state.caseDraft.submittedAt > 60000
    )
      return;
    let valid = true;
    const id = setInterval(async () => {
      try {
        const res = await request("view?persona=" + persona);
        const data = await res.json();
        if (
          valid &&
          data.conversation === state.conversation &&
          data.seq === state.seq
        )
          setState(data);
      } catch {
        clearInterval(id);
      }
    }, 2000);
    return () => {
      valid = false;
      clearInterval(id);
    };
  }, [state, pending]);
  async function send(text, action = "message") {
    if (active.current || !state || loading.current) return;
    const controller = new AbortController();
    active.current = controller;
    setPending(text);
    setProgress("Working…");
    setError(null);
    try {
      const res = await request(
        "turn",
        post(
          {
            persona,
            conversation: state.conversation,
            seq: state.seq,
            text,
            action,
            requestId: crypto.randomUUID(),
          },
          controller.signal,
        ),
      );
      let buffer = "",
        received = false;
      for await (const part of res.body.pipeThrough(new TextDecoderStream())) {
        const lines = (buffer + part).split("\n");
        buffer = lines.pop();
        for (const line of lines) {
          const data = JSON.parse(line);
          if (data.error) throw Error(data.error);
          if (data.progress) setProgress(data.progress);
          if (data.view) {
            received = true;
            setState(data.view);
            if (layout.getSnapshot().mobile) {
              const hasWorkspace =
                data.view.page || data.view.findings?.causes?.length ||
                ["sent", "resolved", "kept"].includes(
                  data.view.caseDraft.state,
                );
              layout.set({ view: hasWorkspace ? "solve" : "chat" });
            }
          }
        }
      }
      if (!received) throw Error("Connection interrupted.");
    } catch (e) {
      setError({
        message: controller.signal.aborted ? "Stopped." : e.message,
        text,
        action,
      });
    } finally {
      active.current = null;
      setPending("");
    }
  }
  const view = pending
    ? {
        ...state,
        started: true,
        messages: [...state.messages, { role: "user", text: pending }],
      }
    : state;
  const startOver = () => load(persona, failure ? undefined : "fresh");
  return (
    <PortalPanel
      portal={{
        simulated: state?.simulated,
        persona,
        status: failure ? "error" : state ? "ready" : "loading",
        error: failure,
      }}
      ui={ui}
      layout={layout}
      choosePersona={(p) => load(p)}
      startOver={startOver}
      resetDemo={() => load(persona, "all")}
    >
      {view && (
        <Shell
          key={view.conversation}
          view={view}
          running={!!pending}
          ui={ui}
          layout={layout}
          send={send}
          sessionId={view.conversation}
          startOver={startOver}
        >
          <Conversation
            view={view}
            send={send}
            pending={pending}
            error={error}
            progress={progress}
            cancel={() => active.current?.abort()}
          />
        </Shell>
      )}
    </PortalPanel>
  );
}
createRoot(document.getElementById("root")).render(
  location.pathname === "/developer" ? <Developer /> : <App />,
);
