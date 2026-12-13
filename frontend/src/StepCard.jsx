/**
 * The step on the page (the concept's StepCard and CaseReview), drawn from the agent's open
 * `page_ask`, `page_guidance` or `case_review` call. Every answer is sent as the person's next chat
 * message; the agent decides what happens next.
 */
import { Fragment, useEffect, useRef, useState } from 'react'
import { Button, Empty, Icon, Source, valueText } from './primitives.jsx'
import { FIELD_LABELS, TYPES, guidanceOutcomes, optionIcon } from './data.js'

/** The control group the violet cue marks for each kind of step (the concept's handoff.js). */
const CUE = {
  choice: '.opts', confirm: '.row-btns, .opts', multi: '.toggles', text: 'textarea', infra_picker: '.search',
  versions: '.vers', schedule: '.sched', form: '.incf', guidance: '.sp-verify .opts', review: '.send-cta',
}

function Options({ options, send, open }) {
  return (
    <div className="opts">
      {options.map(o => {
        const icon = o.icon ?? optionIcon(o.label)
        return (
          <button key={o.label} type="button" className="opt" disabled={!open} title={o.hint ?? undefined} onClick={() => send(o.label)}>
            {icon && <span className="opt-ic"><Icon name={icon} /></span>}
            <span className="opt-l">{o.label}</span>
            <Icon name="caret-right" />
          </button>
        )
      })}
    </div>
  )
}

function Confirm({ page, send, open }) {
  const p = page.proposal
  if (!p?.label) {
    const options = page.options?.length ? page.options : [{ label: "Yes, that's it" }, { label: 'No' }]
    return <Options options={options} send={send} open={open} />
  }
  const [customer, ...rest] = p.label.split(', ')
  return (
    <>
      <div className="infra-card">
        {p.why && <span className="why"><Icon name="sparkle" />{p.why}</span>}
        <div className="ic-cust">{customer}</div>
        <div className="ic-name">{rest.join(', ') || p.label} {p.platform && <span className="tag">{p.platform}</span>}</div>
        <div className="ic-code">{p.code}</div>
      </div>
      <div className="row-btns">
        <Button tone="primary" icon="check" disabled={!open} onClick={() => send("Yes, that's it")}>Yes, that's it</Button>
        <Button tone="btn-outline" disabled={!open} onClick={() => send('No')}>No</Button>
      </div>
    </>
  )
}

function Multi({ page, send, open }) {
  const [picked, setPicked] = useState([])
  const toggle = label => setPicked(p => (p.includes(label) ? p.filter(x => x !== label) : p.concat([label])))
  return (
    <>
      <div className="toggles">
        {(page.options ?? []).map(o => (
          <button key={o.label} type="button" className={`tog${picked.includes(o.label) ? ' on' : ''}`} aria-pressed={picked.includes(o.label)} disabled={!open} onClick={() => toggle(o.label)}>
            {picked.includes(o.label) && <Icon name="check" />}
            {o.label}
          </button>
        ))}
      </div>
      <div className="row-btns">
        <Button tone="primary" disabled={!open || picked.length === 0} onClick={() => send(picked.join(', '))}>Continue</Button>
        {page.allowUnknown && <Button tone="quiet" disabled={!open} onClick={() => send("I don't know.")}>I don't know</Button>}
      </div>
    </>
  )
}

function Text({ page, send, open }) {
  const [text, setText] = useState('')
  return (
    <>
      <textarea className="big" rows="5" aria-label={page.title} value={text} disabled={!open} onChange={e => setText(e.target.value)} />
      <div className="row-btns">
        <Button tone="primary" disabled={!open || text.trim() === ''} onClick={() => send(text.trim())}>Continue</Button>
        {page.allowUnknown && <Button tone="quiet" disabled={!open} onClick={() => send("I don't know.")}>I don't know</Button>}
      </div>
    </>
  )
}

function InfrastructurePicker({ page, send, open }) {
  const [q, setQ] = useState('')
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  const hit = i => words.every(w => `${i.customer ?? ''} ${i.name ?? ''} ${i.code ?? ''} ${i.platform ?? ''} ${i.label ?? ''}`.toLowerCase().includes(w))
  const list = page.infrastructures ?? []
  const groups = []
  const recent = (page.recent ?? []).map(code => list.find(i => i.code === code)).filter(Boolean).filter(hit)
  if (recent.length && !q) groups.push(['Recent', recent])
  const byCustomer = Object.groupBy(list.filter(hit), i => i.customer ?? 'Other')
  for (const name of Object.keys(byCustomer).sort()) groups.push([name, byCustomer[name]])
  const special = (page.otherChoices ?? []).map(o => ({ code: o.code, name: o.label ?? o.name })).filter(hit)
  if (special.length) groups.push(['Other', special])
  const pick = i => send(i.customer ? `${i.customer}, ${i.name} (${i.code})` : i.name)
  return (
    <>
      <label className="search big">
        <Icon name="magnifying-glass" />
        <input type="search" placeholder="Customer, name or DEMO code" value={q} aria-label="Search infrastructures" disabled={!open} onChange={e => setQ(e.target.value)} />
      </label>
      <div className="ilist">
        {groups.length
          ? groups.map(([name, items]) => (
              <Fragment key={name}>
                <div className="grp">{name}</div>
                {items.map(i => (
                  <button key={`${name}-${i.code}`} type="button" className="iopt" disabled={!open} onClick={() => pick(i)}>
                    <span className="io-cust">{i.customer || i.name}</span>
                    {i.customer && <span className="io-name">{i.name} <span className="tag">{i.platform}</span></span>}
                    <span className="io-code">{i.customer ? i.code : ''}</span>
                  </button>
                ))}
              </Fragment>
            ))
          : <Empty icon="magnifying-glass">Nothing matches. Try a customer name or a DEMO code.</Empty>}
      </div>
    </>
  )
}

function Versions({ page, send, open }) {
  const fields = page.fields?.length ? page.fields : [{ name: 'server', label: 'Platform Server' }, { name: 'sc', label: 'Service Center' }, { name: 'lt', label: 'LifeTime' }]
  const [values, setValues] = useState({})
  const [unknown, setUnknown] = useState({})
  const submit = () => send(fields.map(f => `${f.label}: ${unknown[f.name] ? "I don't know" : (values[f.name] ?? '').trim() || "I don't know"}`).join('; '))
  return (
    <>
      <div className="vers">
        {fields.map(f => (
          <div className="ver" key={f.name}>
            <label htmlFor={`sp-v-${f.name}`}>{f.label}</label>
            <input id={`sp-v-${f.name}`} value={unknown[f.name] ? '' : values[f.name] ?? ''} placeholder={unknown[f.name] ? "I don't know" : f.placeholder ?? 'e.g. the version shown in Service Center'} disabled={!open || unknown[f.name]} onChange={e => setValues(v => ({ ...v, [f.name]: e.target.value }))} />
            <button type="button" className={`tog sm${unknown[f.name] ? ' on' : ''}`} aria-pressed={!!unknown[f.name]} disabled={!open} onClick={() => setUnknown(u => ({ ...u, [f.name]: !u[f.name] }))}>I don't know</button>
          </div>
        ))}
      </div>
      <div className="row-btns"><Button tone="primary" disabled={!open} onClick={submit}>Continue</Button></div>
    </>
  )
}

/** A form: labelled inputs, with an infrastructure select when a field names the infrastructure. */
function Form({ page, send, open }) {
  const fields = page.fields ?? []
  const [values, setValues] = useState({})
  const [unknown, setUnknown] = useState({})
  const set = (name, value) => setValues(v => ({ ...v, [name]: value }))
  const submit = () => send(fields.map(f => `${f.label}: ${unknown[f.name] ? "I don't know" : (values[f.name] ?? '').trim() || "I don't know"}`).join('; '))
  const infras = page.infrastructures ?? []
  const groups = Object.groupBy(infras, i => i.customer ?? 'Other')
  return (
    <>
      <div className="incf">
        {fields.map(f => (
          <label key={f.name}>
            {f.label}
            {/infra/i.test(f.name) && infras.length
              ? (
                  <select value={values[f.name] ?? ''} disabled={!open} onChange={e => set(f.name, e.target.value)}>
                    <option value="">Choose the infrastructure</option>
                    {Object.keys(groups).sort().map(g => (
                      <optgroup key={g} label={g}>
                        {groups[g].map(i => <option key={i.code} value={`${i.label} (${i.code})`}>{i.name} · {i.platform} · {i.code}</option>)}
                      </optgroup>
                    ))}
                  </select>
                )
              : <input value={values[f.name] ?? ''} placeholder={f.placeholder ?? ''} disabled={!open || unknown[f.name]} onChange={e => set(f.name, e.target.value)} />}
            {page.allowUnknown && (
              <button type="button" className={`tog sm${unknown[f.name] ? ' on' : ''}`} aria-pressed={!!unknown[f.name]} disabled={!open} onClick={() => setUnknown(u => ({ ...u, [f.name]: !u[f.name] }))}>I don't know</button>
            )}
          </label>
        ))}
      </div>
      <div className="row-btns">
        <Button tone="primary" disabled={!open} onClick={submit}>Continue</Button>
      </div>
    </>
  )
}

const ZONES = ['UTC', 'Europe/Lisbon', 'Europe/London', 'America/New_York', 'Asia/Singapore']

function Schedule({ send, open }) {
  const [date, setDate] = useState('')
  const [time, setTime] = useState('22:00')
  const [tz, setTz] = useState('UTC')
  const label = () => {
    const d = new Date(`${date}T00:00:00`)
    const day = Number.isNaN(d.getTime()) ? date : d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    return `${day}, ${time} ${tz}`
  }
  return (
    <>
      <div className="sched">
        <label>Date<input type="date" value={date} disabled={!open} onChange={e => setDate(e.target.value)} /></label>
        <label>Time<input type="time" value={time} disabled={!open} onChange={e => setTime(e.target.value)} /></label>
        <label>Time zone<select value={tz} disabled={!open} onChange={e => setTz(e.target.value)}>{ZONES.map(z => <option key={z}>{z}</option>)}</select></label>
      </div>
      <p className="hint">Nothing changes until you and the engineer agree on a time.</p>
      <div className="row-btns"><Button tone="primary" disabled={!open || date === ''} onClick={() => send(`Preferred schedule: ${label()}.`)}>Continue</Button></div>
    </>
  )
}

/** The "Try this" card: the steps with their sources, how to test, and the outcomes. */
function Guidance({ page, send, open, resources }) {
  return (
    <>
      {page.warning && <p className="callout guidance-warning"><strong>Before you start</strong> {page.warning}</p>}
      <ol className="steps">
        {(page.steps ?? []).map((s, n) => (
          <li key={n}>
            <span className="num">{n + 1}</span>
            <span>{s.text} {s.cite && <Source cite={s.cite} resources={resources} />}</span>
          </li>
        ))}
      </ol>
      <p className="from"><Icon name="eye" />The agent can't see or change your environment. Tell it what you find.</p>
      {/* The check is its own block, set apart from the steps it follows. */}
      <section className="sp-verify" aria-label="Check the result">
        <p className="sp-verify-eyebrow"><Icon name="check-circle" />Check the result</p>
        {page.verify && <h3 className="sp-verify-q">{page.verify}</h3>}
        <Options options={guidanceOutcomes(page)} send={send} open={open} />
      </section>
    </>
  )
}

const typeLabel = f => (f?.value ? TYPES[f.value] ?? valueText(f.value) : '')

/** The review: every case field, its source, and Send (the concept's CaseReview). */
function Review({ view, send, open }) {
  const draft = view.caseDraft
  const fields = draft.fields
  // Contact preference is not part of this portal's case.
  const missing = new Set((draft.missing ?? []).filter(m => !/^contact/i.test(m)))
  const order = Object.keys(FIELD_LABELS).filter(k => k !== 'description' && (fields[k] || missing.has(k)))
  const sent = draft.state === 'sent'
  const row = (key, label, value, source, needed) => (
    <div key={key} className={`rv${needed ? ' need' : ''}`}>
      <div className="rv-k">{label}</div>
      <div className="rv-v">
        <div className="rv-val">{needed ? <span className="pill warn">Needs you</span> : value}</div>
        {source && !needed && <span className="rv-src">{source}</span>}
      </div>
      {!sent && (
        <Button tone={needed ? 'btn-outline sm' : 'link sm'} disabled={!open} onClick={() => send(needed ? `I'll give you the ${label.toLowerCase()}.` : `I want to change the ${label.toLowerCase()}.`)}>
          {needed ? 'Fill in' : 'Change'}
        </Button>
      )}
    </div>
  )
  const text = (key, f) => (key === 'type' ? typeLabel(f) : f.display ?? valueText(f.value))
  const desc = fields.description
  return (
    <>
      {draft.summary && (
        <div className="callout">
          <b>For the engineer</b>
          <p className="sp-pre-line">{draft.summary}</p>
        </div>
      )}
      <div className="rvs">
        {order.map(k => {
          const f = fields[k]
          if (!f) return row(k, FIELD_LABELS[k], null, null, true)
          const value = f.status === 'unknown' || f.value === 'unknown' ? <span className="pill plain">Unknown</span> : text(k, f)
          return row(k, FIELD_LABELS[k] ?? k, value, f.reason ?? (f.status === "inferred" ? "Agent inference" : f.source === "person" ? "Reported by you" : null), false)
        })}
        {row('tried', 'Tried', draft.tried.length
          ? draft.tried.map((t, n) => <Fragment key={n}>{n > 0 && <br />}{t.what}: <span className="muted">{t.result}</span></Fragment>)
          : <span className="muted">Nothing yet</span>, null, false)}
        {draft.unknowns.length > 0 && row('unknowns', 'Still unknown', draft.unknowns.map((u, n) => <Fragment key={n}>{n > 0 && <br />}{u}</Fragment>), null, false)}
        {draft.asks.length > 0 && row('asks', 'You asked for', draft.asks.map((a, n) => <Fragment key={n}>{n > 0 && <br />}{a}</Fragment>), "The agent can't do these. A person decides.", false)}
        <div className={`rv rv-wide${!desc ? ' need' : ''}`}>
          <div className="rv-k">Description</div>
          <div className="rv-v">
            <div className="rv-val sp-pre-line">{desc ? valueText(desc.value) : <span className="pill warn">Needs you</span>}</div>
            {desc?.reason && <span className="rv-src">{desc.reason}</span>}
          </div>
        </div>
      </div>
      {!sent && (
        <div className="row-btns send-row">
          {/* The cue rings this inner group, not the row: the row's divider and top padding would
              sit inside the ring and make it lopsided. */}
          <div className="send-cta">
            <Button tone="primary" icon="paper-plane-tilt" disabled={!open} onClick={() => send('Send the case.', 'submit')}>Send case</Button>
            <span className="muted">
              {missing.size ? `Not filled yet: ${[...missing].map(m => FIELD_LABELS[m] ?? m).join(', ')}. You can still send; the engineer sees them as missing.` : 'Nothing is sent until you click.'}
            </span>
          </div>
        </div>
      )}
    </>
  )
}

export function StepCard({ view, send, running }) {
  const card = useRef(null)
  const page = view.page
  const kind = page?.tool === 'case_review' ? 'review' : page?.kind
  const open = !!page && page.answered === null && view.caseDraft.state !== 'sent' && !running
  const selector = open ? CUE[kind] : null
  // The violet cue on the control group the agent asked about: pulses once, stays until the person interacts.
  useEffect(() => {
    if (!selector) return
    const target = card.current?.querySelector(selector)
    if (!target) return
    target.classList.add('page-handoff')
    const dismiss = () => target.classList.remove('page-handoff')
    const interact = event => { if (event.type !== 'keydown' || ['Enter', ' '].includes(event.key)) dismiss() }
    const types = ['pointerdown', 'click', 'keydown', 'input', 'change']
    for (const type of types) target.addEventListener(type, interact)
    return () => { dismiss(); for (const type of types) target.removeEventListener(type, interact) }
  }, [page?.seq, selector])
  if (!page) return null
  const props = { page, send, open, resources: view.resources }
  const body = kind === 'review' ? <Review view={view} send={send} open={open && view.caseDraft.state === 'review'} />
    : kind === 'guidance' ? <Guidance {...props} />
      : kind === 'confirm' ? <Confirm {...props} />
        : kind === 'choice' ? <Options options={page.options ?? []} send={send} open={open} />
          : kind === 'multi' ? <Multi key={page.seq} {...props} />
            : kind === 'text' ? <Text key={page.seq} {...props} />
              : kind === 'infra_picker' ? <InfrastructurePicker key={page.seq} {...props} />
                : kind === 'versions' ? <Versions key={page.seq} {...props} />
                  : kind === 'form' ? <Form key={page.seq} {...props} />
                    : kind === 'schedule' ? <Schedule key={page.seq} {...props} /> : null
  const ui = { infra_picker: 'infraPick', guidance: 'steps', confirm: 'proposal', form: 'incForm' }[kind] ?? kind
  return (
    <section ref={card} key={page.seq} className={`q anim in ui-${ui}`}>
      <div className="q-head">
        {page.answered && kind !== 'review' && <span className="flash"><Icon name="chat" />You answered: {page.answered}</span>}
        <h2>{page.title}</h2>
        {(page.prompt || page.intro) && <p className="hint">{page.prompt ?? page.intro}</p>}
        {page.diagnostic && <p className="hint">{page.diagnostic.text} <Source cite={page.diagnostic.cite} resources={view.resources} /></p>}
      </div>
      {body}
    </section>
  )
}
