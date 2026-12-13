import { useEffect, useState } from 'react'
import { Button, Icon } from './primitives.jsx'
import { PEOPLE } from './data.js'
import { Resources } from './Resources.jsx'
import { Workspace } from './Workspace.jsx'
import { Chat } from './Chat.jsx'

// How long the first message stays in the centred chat before it docks, and how long the page takes to arrive.
const HOLD_MS = 1100
const ARRIVE_MS = 1600

function Header({ simulated, persona, choosePersona, toggleResources, resourcesOpen, resetDemo }) {
  const person = PEOPLE[persona] ?? PEOPLE.tomas
  const [whoOpen, setWhoOpen] = useState(false)
  return (
    <>
      <header className="hdr">
        <div className="utility-bar">
          <nav className="header-inner" aria-label="OutSystems">
            <a href="https://www.outsystems.com/" target="_blank" rel="noopener">OutSystems.com ↗</a>
            <a href="https://www.outsystems.com/Platform/Signup/" target="_blank" rel="noopener">Personal Edition</a>
            <a href="https://www.outsystems.com/community/" target="_blank" rel="noopener">Community</a>
            <a href="https://www.outsystems.com/home/" target="_blank" rel="noopener">Customer Portal</a>
            <span className="utility-support">Support</span>
          </nav>
        </div>
        <div className="header-inner main-bar">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-name">outsystems<small>Support</small></span>
          </div>
          <nav className="primary-nav" aria-label="Support navigation">
            <button className="primary-link active" type="button">My Support Activity <Icon name="caret-down" /></button>
            <button className="primary-link" type="button" onClick={toggleResources}>Documentation <Icon name="caret-down" /></button>
            <a className="primary-link" href="https://www.outsystems.com/forums/" target="_blank" rel="noopener">Forums</a>
          </nav>
          <div className="hdr-right">
            <button className="header-search" type="button" aria-label="Search resources" onClick={toggleResources}><Icon name="magnifying-glass" /></button>
            <div className="who relative">
              <button type="button" className="who-btn" aria-haspopup="true" aria-expanded={whoOpen} onClick={() => setWhoOpen(!whoOpen)}>
                <span className="av av-me">{person.initials}</span>
                <span className="who-n">{person.name}<small>{person.org}</small></span>
                <Icon name="caret-down" />
              </button>
              {whoOpen && (
                <div className="menu" role="menu">
                  {Object.values(PEOPLE).map(p => (
                    <button key={p.id} type="button" role="menuitem" aria-current={p.id === persona ? 'true' : undefined} onClick={() => { setWhoOpen(false); choosePersona(p.id) }}>
                      <b>{p.name}</b>
                      <small>{p.role}, {p.org} · {p.infrastructures} infrastructure{p.infrastructures > 1 ? 's' : ''}</small>
                    </button>
                  ))}
                  <p className="menu-note">Each persona keeps its own conversation.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      <div className="workspace-bar">
        <button className="resources-toggle" type="button" aria-controls="res" aria-expanded={resourcesOpen} onClick={toggleResources}>
          <Icon name="book" />
          Resources
        </button>
        <span className="concept" title="Every person, company, code and log is invented. Use simulated data only.">{simulated ? 'Demo · mock AI' : 'Concept'}</span>
        <button className="reset-demo" type="button" onClick={resetDemo}>Reset demo</button>
      </div>
    </>
  )
}

function MobileNavigation({ view, setView }) {
  return (
    <nav className="mnav" aria-label="Panels">
      {[['res', 'book', 'Resources'], ['solve', 'squares-four', 'Solve'], ['chat', 'chat', 'Agent']].map(([id, icon, label]) => (
        <button key={id} type="button" aria-current={view === id ? 'page' : 'false'} onClick={() => setView(id)}>
          <Icon name={icon} />
          {label}
        </button>
      ))}
    </nav>
  )
}

/** Shared between the frame (outside the Session) and the panes (inside it). */
export function createLayoutStore() {
  let state = {
    resourcesHidden: window.innerWidth > 900 && window.innerWidth <= 1200,
    view: 'solve',
    mobile: window.innerWidth <= 900,
    intro: null,
  }
  const listeners = new Set()
  return {
    getSnapshot: () => state,
    subscribe: (l) => { listeners.add(l); return () => listeners.delete(l) },
    set(patch) { state = { ...state, ...patch }; for (const l of [...listeners]) l() },
  }
}

export function PortalPanel({portal,ui,layout,choosePersona,startOver,resetDemo,children}) {
  useEffect(() => {
    const query = window.matchMedia('(max-width: 900px)')
    const update = () => layout.set({ mobile: query.matches })
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [layout])
  const toggleResources = () => (ui.mobile ? layout.set({ view: ui.view === 'res' ? 'solve' : 'res' }) : layout.set({ resourcesHidden: !ui.resourcesHidden }))
  return (
    <div className="sp-ui sp-root">
      <div className="flex h-dvh flex-col overflow-hidden sp-frame">
        <Header
          persona={portal.persona} simulated={portal.simulated}
          choosePersona={choosePersona}
          toggleResources={toggleResources}
          resourcesOpen={ui.mobile ? ui.view === 'res' : !ui.resourcesHidden}
          resetDemo={resetDemo}
        />
        {portal.status !== 'ready'
          ? (
              <div className="shell sp-loading">
                <div className="sp-loading-card">
                  {portal.status === 'error'
                    ? <><Icon name="warning" /><p>The portal could not start: {portal.error}</p><Button tone="btn-outline" onClick={startOver}>Try again</Button></>
                    : <><span className="orb"><Icon name="sparkle" /></span><p>Opening your support conversation…</p></>}
                </div>
              </div>
            )
          : children}
      </div>
    </div>
  )
}



/** The three panes, inside the current support Session. */
export function Shell({view, running, ui, layout, send, sessionId, startOver, children}) {
 const [chatWidth, setChatWidth] = useState(360)
  const [chatMinimized, setChatMinimized] = useState(false)
  const fresh = !view || !view.started
  // "open": centred chat. "sent": first message shown there, about to dock. null: the three panes.
  const [intro, setIntro] = useState(fresh ? 'open' : null)
  const [arrive, setArrive] = useState(false)
  useEffect(() => {
    if (fresh) { setIntro('open'); setArrive(false); return }
    if (intro !== 'open') return
    setIntro('sent')
    let done
    const dock = setTimeout(() => {
      setIntro(null)
      setArrive(true)
      done = setTimeout(() => setArrive(false), ARRIVE_MS)
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : HOLD_MS)
    return () => { clearTimeout(dock); clearTimeout(done) }
    // Only a change between a fresh start and a spoken one moves the intro on.
  }, [fresh])
  useEffect(() => {
    const frame = document.querySelector('.sp-ui .sp-frame')
    frame?.classList.toggle('intro-mode', !!intro)
    layout.set({ intro })
    return () => frame?.classList.remove('intro-mode')
  }, [intro])
  if (!view) return null

  const minimized = chatMinimized && !ui.mobile && !intro
  return (
    <>
      <div
        className={`shell${ui.resourcesHidden ? ' resources-hidden' : ''}${minimized ? ' chat-minimized' : ''}${intro ? ` intro intro-${intro}` : ''}${arrive ? ' arrive' : ''}`}
        id="shell"
        data-view={ui.view}
        style={{ '--chat-width': `${chatWidth}px` }}
      >
        <Resources view={view} />
        <Workspace view={view} send={send} running={running} startOver={startOver} />
        <Chat
          view={view} send={send} running={running} conversation={children}
          guidance={view.guidance}
          width={chatWidth} onResize={setChatWidth} minimized={minimized}
          onMinimize={() => setChatMinimized(true)} onRestore={() => setChatMinimized(false)}
          intro={intro} mobile={ui.mobile}
        />
      </div>
      <MobileNavigation view={ui.view} setView={v => layout.set({ view: v })} />
    </>
  )
}
