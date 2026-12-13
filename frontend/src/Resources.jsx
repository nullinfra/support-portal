/**
 * The left pane (the concept's Resources): the useful docs the agent found, each with why it fits,
 * Helped or Didn't fit once known. Below them, what only the live agent has: the pages it read on
 * the way (the traversal, plan section 12).
 */
import { useEffect, useRef, useState } from 'react'
import { Icon } from './primitives.jsx'

const STATUS = { helped: { tone: 'ok', label: 'Helped' }, didnt_fit: { tone: 'no', label: "Didn't fit" } }

function kindOf(r) {
  const platform = Array.isArray(r.platform) && r.platform.length ? r.platform.join('/').toUpperCase() : null
  return [r.type ?? 'Documentation', platform].filter(Boolean).join(' · ')
}

function DocumentItem({ doc, isNew, onSeen }) {
  const status = STATUS[doc.state]
  return (
    <div className={`doc${isNew ? ' new' : ''}`}>
      <div className="doc-card">
        <span className="doc-kind">
          {kindOf(doc)}
          {isNew && !status && <span className="newtag">New</span>}
        </span>
        {status && <span className={`doc-status ${status.tone}`}>{status.label}</span>}
        <span className="doc-title">{doc.title ?? doc.path}</span>
        <span className="doc-why"><Icon name="sparkle" />{doc.reason}</span>
        {doc.publicUrl && (
          <a className="link" href={doc.publicUrl} target="_blank" rel="noopener" onClick={onSeen}>
            Open the page
            <Icon name="arrow-square-out" />
          </a>
        )}
      </div>
    </div>
  )
}

export function Resources({ view }) {
  const resources = view.resources ?? []
  const docs = resources.filter(r => r.reason)
  const read = resources.filter(r => !r.reason)
  // The doc the agent just added is marked New until the next step, or until it is opened.
  const [newest, setNewest] = useState(null)
  const count = useRef(docs.length)
  const step = view.page?.seq ?? null
  const shownAt = useRef(step)
  useEffect(() => {
    if (docs.length > count.current) { setNewest(docs[docs.length - 1].path); shownAt.current = step }
    else if (newest && step !== shownAt.current) setNewest(null)
    count.current = docs.length
  }, [docs.length, step])
  return (
    <aside className="pane res docs-pane" id="res" aria-label="Useful docs">
      <div className="docs-head">
        <p className="res-title">Useful docs</p>
        {docs.length > 0 && <span className="docs-count">{docs.length}</span>}
      </div>
      {docs.length
        ? (
            <div className="res-list" id="resList">
              {docs.map(d => <DocumentItem key={d.path} doc={d} isNew={d.path === newest} onSeen={() => setNewest(null)} />)}
            </div>
          )
        : (
            <div className="docs-empty">
              <Icon name="book" />
              <p>Pages the agent finds useful will appear here.</p>
            </div>
          )}
      {read.length > 0 && (
        <details className="sp-read">
          <summary>{read.length} page{read.length > 1 ? 's' : ''} the agent read</summary>
          <ul>
            {read.map(r => (
              <li key={r.path}>
                {r.publicUrl ? <a href={r.publicUrl} target="_blank" rel="noopener">{r.title ?? r.path}</a> : <span>{r.title ?? r.path}</span>}
                <small>{r.path}</small>
              </li>
            ))}
          </ul>
        </details>
      )}
    </aside>
  )
}
