/**
 * The centre pane (the concept's Workspace): home tiles before anything is said, then the Next step
 * coach, the step, Findings and the case. Drawn only from the `supportPortal` projection.
 */
import { useState } from 'react'
import { Button, Icon, Status, valueText, Source } from './primitives.jsx'
import { ENGINEER, PATHS, PEOPLE, TYPES } from './data.js'
import { StepCard } from './StepCard.jsx'

import {caseSummary,investigationStatus} from './caseSummary.js'

const openAssessment = tab => window.dispatchEvent(new CustomEvent('sp-portal:assessment', { detail: tab }))

function Home({ person, send }) {
  return (
    <div className="stage home anim in">
      <p className="eyebrow">Hi {person.first}</p>
      <h1>How can we help?</h1>
      <div className="routes">
        <section className="route agent">
          <div className="r-head">
            <span className="r-ic"><Icon name="sparkle" /></span>
            <div><h2>Start with the agent</h2></div>
          </div>
          <p className="r-what">Choose what you need. The agent will gather the right details and show you what happens next.</p>
          <div className="tiles">
            {PATHS.map(p => (
              <button key={p.id} type="button" className="tile" onClick={() => send(p.say)}>
                <span className="tile-ic"><Icon name={p.icon} /></span>
                <span className="tile-l">{p.label}</span>
                <span className="tile-s">{p.sub}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
      <div className="home-alt">
        <span className="demo">Every person, company and log is invented.</span>
      </div>
    </div>
  )
}

/** What the coach says to do with each kind of step (the concept's coach.js intake copy). */
const INSTRUCTIONS = {
  confirm: 'Check the suggestion before continuing.',
  choice: 'Choose the option that fits, or reply in the chat.',
  multi: 'Choose all that apply, or mark it unknown.',
  text: 'Describe it in your own words.',
  infra_picker: 'Search by customer, name or demo code.',
  versions: 'Copy them from Service Center, or mark them unknown.',
  schedule: 'Propose a time. Nothing changes until you and the engineer agree.',
  form: 'Fill in what you know.',
  review: 'Check every detail. Nothing is sent until you click Send.',
}

const progress = (labels, current) => labels.map((label, index) => ({ label, status: index < current ? 'done' : index === current ? 'current' : 'next' }))

function coachOf(view, running) {
  const d = view.caseDraft
  const page = view.page
  const kind = page?.tool === 'case_review' ? 'review' : page?.kind
  const infra = d.fields.infrastructure
  const type = d.fields.type?.value
  const training = type === 'training'
  const contextKnown = training ? !!d.fields.training_area : infra?.status === 'confirmed' || type === 'question'
  if (d.state === 'sent') {
    return { title: `Case ${d.caseId} is with Global Support`, body: 'Replies from the engineer show up below the case.', progress: progress(['Confirm the context', 'Gather useful details', 'Review and send'], 3) }
  }
  if (d.state === 'resolved') {
    return { title: 'You confirmed it works', body: 'Your checks are saved. No case was created.', progress: progress(['Confirm the pattern', 'Apply the fix', 'Test the result'], 3) }
  }
  if (d.state === 'kept') {
    return { title: 'Kept for later', body: 'Nothing was sent. You can come back to it.', progress: progress(['Confirm the context', 'Gather useful details', 'Review and send'], 1) }
  }
  // The open step's own card carries its answers; the coach only says where the person is.
  const nextStep = page?.nextStep?.trim()
  const distinctStep = nextStep && nextStep.toLowerCase() !== page.title.trim().toLowerCase()
  if (kind === 'guidance') {
    return { title: distinctStep ? nextStep : 'Try the steps and check the result', progress: progress(['Confirm the pattern', 'Apply the fix', 'Test the result'], page.verify ? 2 : 1) }
  }
  const labels = training ? ['Choose the training area', 'Describe the issue', 'Review and send'] : ['Confirm the context', 'Gather useful details', 'Review and send']
  const step = kind === 'review' ? 2 : contextKnown ? 1 : 0
  if (!page || page.answered !== null) {
    return {
      title: running ? 'The agent is working on it' : 'Read the agent’s answer',
      body: running ? 'It is reading the documentation and your details.' : 'The agent replied in the chat. Ask a follow-up if it falls short.',
      progress: progress(labels, step),
    }
  }
  const instruction = INSTRUCTIONS[kind] ?? 'Answer on the page or in the chat.'
  return { title: distinctStep ? nextStep : instruction, body: distinctStep && nextStep !== instruction ? instruction : undefined, progress: progress(labels, step) }
}

function DraftCase({ view }) {
  const summary = caseSummary(view)
  if (!summary) return null
  return (
    <div className="coach-draft">
      <Icon name="list-dashes" />
      <span>
        <b>Your case so far</b> · {summary}
        <span className="case-progress">{investigationStatus(view)}</span>
      </span>
      <button type="button" className="link" onClick={() => openAssessment('ticket')}>Review</button>
    </div>
  )
}

function NextStepCoach({ view, running }) {
  const coach = coachOf(view, running)
  return (
    <section className="page-coach" aria-label="Your next step" aria-busy={running} key={`${view.page?.seq ?? 'none'}-${view.caseDraft.state}`}>
      <div className="page-coach-top">
        <p className="page-coach-eyebrow">Your next step</p>
      </div>
      <h2>{coach.title}</h2>
      {coach.body && <p className="page-coach-body">{coach.body}</p>}
      <ol className="coach-stepper" aria-label="Your progress">
        {coach.progress.map(({ label, status }) => (
          <li key={label} className={status} aria-current={status === 'current' ? 'step' : undefined}>
            <span className="coach-marker" aria-hidden="true">{status === 'done' && <Icon name="check" />}</span>
            <span>{label}{status === 'done' && <span className="sr-only"> — completed</span>}</span>
          </li>
        ))}
      </ol>
      <DraftCase view={view} />
    </section>
  )
}

/* ---------------- Findings ---------------- */

const SCORE = { likely: 4, possible: 2, unlikely: 1, ruled_out: 0 }
const STANCE = { likely: 'Most likely', possible: 'Possible', unlikely: 'Unlikely', ruled_out: 'Ruled out' }

function Causes({ resources, causes, mini = false }) {
  return (
    <ul className={`causes${mini ? ' mini' : ''}`}>
      {causes.map((c) => {
        const ruled = c.stance === 'ruled_out'
        const likely = c.stance === 'likely'
        const reason = !mini && c.reasons?.[0]
        return (
          <li key={c.id ?? c.title} className={`cause${ruled ? ' ruled' : ''}${likely ? ' likely' : ''}${reason ? ' moved' : ''}`}>
            <span className={`meter m${SCORE[c.stance] ?? 2}`} aria-label={STANCE[c.stance] ?? c.stance}><i /><i /><i /><i /></span>
            <span className="c-body">
              <span className="c-t">{c.title} {c.cite && <Source cite={c.cite} resources={resources} />}</span>
              {reason && <span className={`mv ${ruled || c.stance === 'unlikely' ? 'down' : 'up'}`}>{ruled ? '✕ ' : c.stance === 'unlikely' ? '↓ ' : '↑ '}{reason.text}</span>}
            </span>
            <span className="c-st">{STANCE[c.stance] ?? c.stance}</span>
          </li>
        )
      })}
    </ul>
  )
}

function FindingsStatus({ findings, running }) {
  if ((findings.causes ?? []).some(c => c.stance === 'likely')) return <span className="pill ok">Likely cause found</span>
  return <span className="pill info">{running && <i className="pdot" />}Investigating</span>
}

export const isNarrowed = findings => (findings?.causes ?? []).some(c => c.stance === 'likely' || c.stance === 'ruled_out')

export function Findings({ findings, running, resources }) {
  const causes = findings?.causes ?? []
  if (!causes.length) return null
  const unknowns = findings.unknowns ?? []
  if (!isNarrowed(findings)) {
    return (
      <details className="board findings-strip">
        <summary>
          <span className="fs-title"><Icon name="magnifying-glass" />Findings</span>
          <FindingsStatus findings={findings} running={running} />
          <span className="fs-sum">{causes.length} possible cause{causes.length > 1 ? 's' : ''} · none narrowed down yet</span>
          <span className="disclose" />
        </summary>
        {findings.summary && <div className="b-known"><p>{findings.summary}</p></div>}
        <div className="b-grid">
          <div><div className="b-sec">Possible causes</div><Causes resources={resources} causes={causes} /></div>
          <div>
            <div className="b-sec">Unknowns</div>
            <ul className="unks">{unknowns.map(u => <li key={u} className="unk"><Icon name="question" /><span>{u}</span></li>)}</ul>
          </div>
        </div>
      </details>
    )
  }
  const open = causes.filter(c => c.stance !== 'ruled_out').sort((a, b) => (SCORE[b.stance] ?? 0) - (SCORE[a.stance] ?? 0))
  const top = open[0]
  const others = causes.filter(c => c !== top)
  const ruled = causes.filter(c => c.stance === 'ruled_out').length
  const counts = [ruled && `${ruled} cause${ruled > 1 ? 's' : ''} ruled out`, others.length - ruled > 0 && `${others.length - ruled} other possible`].filter(Boolean)
  return (
    <section className="board findings-card in" aria-label="Findings">
      <div className="b-head">
        <h3><Icon name="magnifying-glass" />Findings</h3>
        <FindingsStatus findings={findings} running={running} />
      </div>
      <div className="f-rows">
        {top && (
          <div className="f-row">
            <span className="f-l">{top.stance === 'likely' ? 'Most likely' : 'Leading'}</span>
            <span className="f-v"><Causes resources={resources} causes={[top]} /></span>
          </div>
        )}
        {unknowns.length > 0 && (
          <div className="f-row">
            <span className="f-l">Still unknown</span>
            <span className="f-v">{unknowns.map(u => <span key={u} className="f-unk">{u}</span>)}</span>
          </div>
        )}
      </div>
      <details className="f-more">
        <summary>
          <span>{counts.join(' · ') || 'More detail'}</span>
          <span className="disclose">Show all findings</span>
        </summary>
        <div className="f-open">
          <table className="f-tbl">
            <tbody>
              {findings.summary && (<><tr className="f-sec"><td colSpan={2}>Summary</td></tr><tr><td colSpan={2}>{findings.summary}</td></tr></>)}
              {causes.length > 0 && <tr className="f-sec"><td colSpan={2}>Every cause</td></tr>}
              {causes.map(c => (
                <tr key={c.id ?? c.title}>
                  <td>{c.title} {c.cite && <Source cite={c.cite} resources={resources} />}</td>
                  <td>{[STANCE[c.stance] ?? c.stance, ...(c.reasons ?? []).map(r => r.text)].join(' · ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  )
}

/* ---------------- The case after the review ---------------- */

function SentCard({ view, onView, startOver }) {
  const d = view.caseDraft
  const replied = view.engineer.length > 0
  return (
    <section className="q anim in ui-done">
      <div className="endmark ok"><Icon name="paper-plane-tilt" /></div>
      <div className="q-head"><h2>Your simulated case is ready</h2></div>
      <div className="done-id">{d.caseId}</div>
      <ol className="tl">
        <li className="ok"><i />Sent</li>
        <li className={replied ? 'ok' : 'now'}><i />With an engineer</li>
        <li><i />Solved</li>
      </ol>
      <p className="hint center">Replies from the engineer show up in the case below.</p>
      <div className="row-btns center">
        <Button tone="btn-outline" icon="folder" onClick={onView}>See the case</Button>
        <Button tone="primary" icon="plus" onClick={startOver}>Start something new</Button>
      </div>
    </section>
  )
}

function EndCard({ view, startOver, send }) {
  const d = view.caseDraft
  const resolved = d.state === 'resolved'
  return (
    <section className="q anim in ui-end">
      <div className={`endmark ${resolved ? 'ok' : ''}`}><Icon name={resolved ? 'check-circle' : 'folder'} /></div>
      <div className="q-head">
        <h2>{resolved ? 'You confirmed it works' : 'Kept for later'}</h2>
        <p className="hint">{d.closeNote ?? (resolved ? 'Your checks are saved. No case was created.' : 'Nothing was sent. You can come back to it.')}</p>
      </div>
      <div className="row-btns">
        <Button tone="primary" icon="plus" onClick={startOver}>Start something new</Button>
        <Button tone="btn-outline" icon="arrow-counter-clockwise" onClick={() => send('It came back. Please reopen it.')}>Reopen</Button>
      </div>
    </section>
  )
}

/** The sent case (the concept's CaseView): status and the engineer's replies. */
function CaseView({ view, send, onClose }) {
  const d = view.caseDraft
  const f = d.fields
  const last = view.engineer[view.engineer.length - 1]
  return (
    <section className="q anim in">
      <div className="q-head">
        <p className="eyebrow">{d.caseId}</p>
        <h2>{TYPES[f.type?.value] ?? 'Your case'}</h2>
        <p className="hint">
          {f.infrastructure && `${f.infrastructure.display ?? valueText(f.infrastructure.value)} · `}
          <Status value={d.engineerStatus ?? 'Sent'} />
        </p>
      </div>
      {last && (last.actions ?? []).length > 0 && (
        <div className="row-btns">
          {last.actions.map(a => a === 'accept-time'
            ? <Button key={a} tone="primary sm" onClick={() => send(`That time works: ${last.proposedTime?.label ?? 'the proposed time'}.`)}>{`Accept ${last.proposedTime?.label ?? 'the time'}`}</Button>
            : a === 'decline-time'
              ? <Button key={a} tone="btn-outline sm" onClick={() => send("That time doesn't work for us.")}>Suggest another</Button>
              : <Button key={a} tone="btn-outline sm" onClick={() => document.querySelector('.sp-ui [data-composer-input]')?.focus()}>Reply</Button>)}
        </div>
      )}
      <h3 className="ask">History</h3>
      <ol className="hist">
        <li><b>You</b> sent the case{d.submittedAt ? ` at ${new Date(d.submittedAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}` : ''}.</li>
        {view.engineer.map((r, n) => (
          <li key={n}>
            <b>{r.engineer ?? ENGINEER.name}</b> {r.text}
            {r.handoff && <span className="muted"> Passed to R&amp;D. Nothing more is needed from you.</span>}
          </li>
        ))}
        {view.engineer.length === 0 && <li className="muted">An engineer picks it up next.</li>}
      </ol>
      {d.tried.length > 0 && (
        <>
          <h3 className="ask">Attempts and results</h3>
          <ul>{d.tried.map((t, n) => <li key={n}>{t.what}: {t.result}</li>)}</ul>
        </>
      )}
      {onClose && <div className="q-foot"><Button tone="quiet sm" icon="arrow-left" onClick={onClose}>Close</Button></div>}
    </section>
  )
}

/* ---------------- The pane ---------------- */

export function Workspace({ view, send, running, startOver }) {
  const [viewCase, setViewCase] = useState(false)
  const person = PEOPLE[view.persona] ?? PEOPLE.tomas
  const d = view.caseDraft
  const sent = d.state === 'sent'
  const closed = d.state === 'resolved' || d.state === 'kept'
  const narrowed = isNarrowed(view.findings)
  const showStep = !sent && !closed
  return (
    <main className="pane canvas" id="canvas" aria-live="polite">
      <div className="cv-top">
        <div className={`agent-state${running ? ' live' : ''}`}>
          <i />
          <span>{running ? 'Agent: working…' : !view.started ? 'Agent ready' : 'Agent: waiting for you'}</span>
        </div>
      </div>
      {!view.started
        ? <Home person={person} send={send} />
        : viewCase && sent
          ? (
              <div className="stage">
                <CaseView view={view} send={send} onClose={() => setViewCase(false)} />
              </div>
            )
          : (
              <div className="stage">
                <NextStepCoach view={view} running={running} />
                {view.findings?.causes?.length > 0 && !narrowed && <Findings resources={view.resources} findings={view.findings} running={running} />}
                {sent && <SentCard view={view} onView={() => setViewCase(true)} startOver={startOver} />}
                {sent && view.engineer.length > 0 && <CaseView view={view} send={send} />}
                {closed && <EndCard view={view} startOver={startOver} send={send} />}
                {showStep && (view.page ? <StepCard view={view} send={send} running={running} /> : running && (
                  <section className="q working-card">
                    <span className="orb"><Icon name="sparkle" /></span>
                    <span>Thinking…</span>
                  </section>
                ))}
                {narrowed && <Findings resources={view.resources} findings={view.findings} running={running} />}
              </div>
            )}
    </main>
  )
}
