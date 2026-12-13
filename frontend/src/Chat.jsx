import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Icon, reduceMotion } from './primitives.jsx'
import { PATHS, guidanceOutcomes } from './data.js'
import { AgentAssessment } from './Assessment.jsx'

/** The first screen: only the four paths, no greeting and no suggestions. */
function IntroOffer({ send, sent }) {
  return (
    <div className="intro-offer" inert={sent}>
      <p className="intro-eyebrow">I can help with</p>
      <div className="intro-tiles">
        {PATHS.map(p => (
          <button key={p.id} type="button" className="intro-tile" onClick={() => send(p.say)}>
            <span className="intro-tile-ic"><Icon name={p.icon} /></span>
            <span>
              <span className="intro-tile-l">{p.label}</span>
              <span className="intro-tile-s">{p.sub}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

/** Quick replies for the open step, as the concept's chips: the same answers the page offers. */
export function chipsOf(page) {
  if (!page || page.answered !== null || page.tool === 'case_review') return []
  if (page.kind === 'confirm') return page.proposal?.label ? [["Yes, that's it", "Yes, that's it"], ['No', 'No']] : (page.options ?? []).map(o => [o.label, o.label])
  if (page.kind === 'choice') return (page.options ?? []).map(o => [o.label, o.label])
  if (page.kind === 'guidance') return guidanceOutcomes(page).map(o => [o.label, o.label])
  if (page.kind === 'infra_picker') {
    const list = page.infrastructures ?? []
    const recent = (page.recent ?? []).map(code => list.find(i => i.code === code)).filter(Boolean)
    return (recent.length ? recent : list.slice(0, 3)).map(i => [`${i.customer}, ${i.name}`, `${i.customer}, ${i.name} (${i.code})`])
      .concat((page.otherChoices ?? []).slice(-1).map(o => [o.label ?? o.name, o.label ?? o.name]))
  }
  return []
}

export function Chat({ view, send, running, conversation, guidance, width, onResize, minimized, onMinimize, onRestore, intro, mobile }) {
  const [assessmentOpen, setAssessmentOpen] = useState(false)
  const drag = useRef(null)
  const aside = useRef(null)
  const introRect = useRef(null)
  const wasIntro = useRef(intro)
  // The coach's "Your case so far · Review" line opens the assessment on a chosen tab.
  useEffect(() => {
    const open = event => setAssessmentOpen(event.detail || 'ticket')
    window.addEventListener('sp-portal:assessment', open)
    return () => window.removeEventListener('sp-portal:assessment', open)
  }, [])
  // When the first message has been read, the centred chat glides into its pane.
  useLayoutEffect(() => {
    const el = aside.current
    if (!el) return
    if (intro) introRect.current = el.getBoundingClientRect()
    else if (wasIntro.current && introRect.current && !mobile && !reduceMotion()) {
      const from = introRect.current
      const to = el.getBoundingClientRect()
      const box = r => ({ left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` })
      el.classList.add('docking')
      const move = el.animate(
        [
          { ...box(from), borderRadius: '20px', boxShadow: '0 24px 64px rgb(16 18 19 / 0.1)' },
          { ...box(to), borderRadius: '0px', boxShadow: '0 24px 64px rgb(16 18 19 / 0)' },
        ],
        { duration: 900, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' },
      )
      move.onfinish = move.oncancel = () => el.classList.remove('docking')
    }
    wasIntro.current = intro
  })
  // The page keeps at least 320px beside the chat, measured on the shell as laid out now
  // (the resources pane may be hidden or narrower on small screens).
  const limitWidth = (value) => {
    const shell = aside.current?.closest('.shell')
    const res = shell?.querySelector(':scope > .res')
    const resWidth = res ? res.getBoundingClientRect().width : 0
    const room = (shell ? shell.clientWidth : window.innerWidth) - resWidth - 320
    return Math.round(Math.max(280, Math.min(value, 720, room)))
  }
  const startResize = (e) => {
    if (e.button !== 0) return
    e.preventDefault()
    drag.current = { x: e.clientX, width: aside.current?.getBoundingClientRect().width ?? width, frame: 0, next: null }
    e.currentTarget.setPointerCapture(e.pointerId)
    e.currentTarget.classList.add('dragging')
    aside.current?.closest('.shell')?.classList.add('resizing')
  }
  const moveResize = (e) => {
    const d = drag.current
    if (!d) return
    d.next = limitWidth(d.width + d.x - e.clientX)
    if (!d.frame) d.frame = requestAnimationFrame(() => { d.frame = 0; onResize(d.next) })
  }
  const stopResize = (e) => {
    const d = drag.current
    if (!d) return
    if (d.frame) cancelAnimationFrame(d.frame)
    if (d.next != null) onResize(d.next)
    drag.current = null
    e.currentTarget.classList.remove('dragging')
    aside.current?.closest('.shell')?.classList.remove('resizing')
  }
  const keyResize = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    onResize(limitWidth(width + (e.key === 'ArrowLeft' ? 20 : -20)))
  }
  const status = running ? 'Working…' : view.caseDraft.state === 'sent' ? `Case ${view.caseDraft.caseId} sent` : 'Ready'
  return (
    <aside ref={aside} className={`pane chat${intro ? ' chat-intro' : ''}`} aria-label="Support agent">
      {assessmentOpen && <AgentAssessment view={view} guidance={guidance} initialTab={assessmentOpen === true ? 'ticket' : assessmentOpen} onClose={() => setAssessmentOpen(false)} />}
      {minimized
        ? (
            <button type="button" className="chat-restore" onClick={onRestore} aria-label="Restore agent chat" title="Restore agent chat">
              <Icon name="chat" />
            </button>
          )
        : (
            <>
              {!intro && <div className="chat-resize" role="separator" aria-label="Resize agent chat" aria-orientation="vertical" aria-valuemin={280} aria-valuemax={720} aria-valuenow={width} tabIndex={0} onPointerDown={startResize} onPointerMove={moveResize} onPointerUp={stopResize} onPointerCancel={stopResize} onKeyDown={keyResize} />}
              <div className="chat-head">
                <span className="av av-agent"><Icon name="sparkle" /></span>
                <div>
                  <div className="chat-title">Support agent</div>
                  <div className={`chat-sub${running ? ' live' : ''}`}>{status}</div>
                </div>
                {!intro && <button type="button" className="chat-minimize" onClick={onMinimize} aria-label="Minimize agent chat" title="Minimize agent chat">−</button>}
              </div>

              {intro && (
                <div className="chat-log sp-intro-log">
                  {intro === 'open' && <IntroOffer send={send} sent={intro === 'sent'} />}
                </div>
              )}
              {conversation}
            </>
          )}
    </aside>
  )
}
