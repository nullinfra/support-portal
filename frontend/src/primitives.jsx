/** The concept's shared controls (front-end-react/src/components/primitives.jsx), with click handlers. */
import { Icon } from './Icon.jsx'

export { Icon }

export function Button({ children, icon, tone = '', ...props }) {
  return (
    <button type="button" className={`btn ${tone}`} aria-label={typeof children === 'string' ? children : undefined} {...props}>
      {icon && <Icon name={icon} />}
      <span>{children}</span>
    </button>
  )
}

const isUrl = value => /^https?:\/\//i.test(String(value ?? ''))

/** A cited source: a bundle page the agent opened (its public page when it has one), or a URL. */
export function Source({ cite, resources, label }) {
  if (!cite) return null
  if (isUrl(cite)) {
    return (
      <a className="src" href={cite} target="_blank" rel="noopener">
        <Icon name="book" />
        <span>{label ?? 'Source'}</span>
      </a>
    )
  }
  const path = String(cite).split('#')[0]
  const known = (resources ?? []).find(r => r.path === path)
  const title = label ?? known?.title ?? path
  return known?.publicUrl
    ? (
        <a className="src" href={known.publicUrl} target="_blank" rel="noopener" title={cite}>
          <Icon name="book" />
          <span>{title}</span>
        </a>
      )
    : (
        <span className="src" title={cite}>
          <Icon name="book" />
          <span>{title}</span>
        </span>
      )
}

export function Status({ value }) {
  const tone = ['Scheduled', 'Solved'].includes(value)
    ? 'ok'
    : ['Waiting for a person', 'Waiting for you'].includes(value) ? 'warn' : value === 'Sent' ? 'plain' : 'info'
  return <span className={`pill ${tone}`}>{value}</span>
}

export function Empty({ icon, children }) {
  return (
    <div className="empty">
      <Icon name={icon} />
      <p>{children}</p>
    </div>
  )
}

/** Plain text of a case field's value. */
export function valueText(value) {
  if (value === null || value === undefined || value === '') return ''
  if (Array.isArray(value)) return value.join(', ')
  if (typeof value === 'object') return Object.entries(value).map(([k, x]) => `${k}: ${x}`).join(', ')
  return String(value)
}

export const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
