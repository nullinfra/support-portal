/** Static copy of the portal: the demo people, the entry paths and starters, labels. */

export const PROJECTION = 'supportPortal'
export const PANEL = 'support-portal'

/** The demo people (src/world.js holds their infrastructures). */
export const PEOPLE = {
  tomas: { id: 'tomas', first: 'Tomas', name: 'Tomas Reyl', org: 'Kestrelin', role: 'Partner consultant', initials: 'TR', infrastructures: 20 },
  ines: { id: 'ines', first: 'Inês', name: 'Inês Dorval', org: 'Mossgate Furniture', role: 'Developer', initials: 'ID', infrastructures: 1 },
}

export const ENGINEER = { name: 'Ada Brandt', initials: 'AB' }

/** The four paths of the home page and the intro offer; a click sends `say` as the first message. */
export const PATHS = [
  { id: 'build', label: 'Ask a Question', sub: 'Get help or guidance using the platform', icon: 'question', say: 'I have a question about building an app.' },
  { id: 'problem', label: 'Report a Problem', sub: 'Something isn’t working right', icon: 'warning', say: "Something isn't working right." },
  { id: 'training', label: 'Bootcamp or Exam Issue', sub: 'Get help with a bootcamp or certification exam', icon: 'book', say: 'I need help with a bootcamp or certification exam.' },
  { id: 'platform', label: 'Request a Platform Change', sub: 'Request a change to your existing platform settings', icon: 'pencil', say: 'I want to change my platform settings.' },
]

/**
 * The answers a guidance step offers, without a "send my case" tail: the person says it still fails,
 * and the agent decides what comes next.
 */
export function guidanceOutcomes(page) {
  const outcomes = page?.outcomes?.length ? page.outcomes : [{ label: 'It works now' }, { label: 'Still broken' }]
  const seen = new Set()
  return outcomes
    .map(o => ({ ...o, label: String(o.label ?? '').replace(/\s*[:,;–—-]\s*send (my|the) case\.?\s*$/i, '').trim() }))
    .filter(o => o.label && !/^send (my|the) case\.?$/i.test(o.label) && !seen.has(o.label) && seen.add(o.label))
}

export const FIELD_LABELS = {
  product: 'Product', type: 'Request type', infrastructure: 'Infrastructure', description: 'Description',
  environments: 'Environment', symptoms: 'Seeing', platform_server_version: 'Platform Server',
  service_center_version: 'Service Center', lifetime_version: 'LifeTime', error_codes: 'Error codes', error_lines: 'Error lines',
  steps_to_reproduce: 'Steps to reproduce', requested_change: 'Requested change', preferred_schedule: 'Preferred time',
  training_area: 'Training area',
}

export const TYPES = { question: 'Ask a question', issue: 'Report an issue', configure: 'Configure the platform', training: 'Training support' }

export const STATUS_LABELS = { confirmed: 'Confirmed', inferred: 'Inferred', conflicting: 'Conflict', missing: 'Missing', unknown: 'Unknown' }

export const SOURCE_LABELS = {
  person: 'From what you wrote', you: 'From what you wrote', user: 'From what you wrote',
  record: 'From your infrastructure list', world: 'From your infrastructure list', agent: 'The agent inferred it',
  inferred: 'The agent inferred it', bundle: 'From the documentation',
}

/** Compact chat rows for this plugin's own tools; the page shows the detail. */


/** An icon for a choice, from its words; the concept gives most options one. */
export function optionIcon(label) {
  const t = String(label ?? '').toLowerCase()
  if (/don.?t know|not sure/.test(t)) return 'question'
  if (/^yes\b/.test(t)) return 'check'
  if (/^no\b/.test(t)) return 'x-circle'
  if (/error|fail|broken/.test(t)) return 'warning'
  if (/slow/.test(t)) return 'clock'
  if (/memory|database/.test(t)) return 'database'
  if (/all end users/.test(t)) return 'globe'
  if (/some end users|^me\b|only me/.test(t)) return 'user'
  if (/our team|person|case/.test(t)) return 'headset'
  if (/else|other/.test(t)) return 'dots'
  return null
}
