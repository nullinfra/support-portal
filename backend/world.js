/**
 * The mock world of the demo: invented people, customers, infrastructures and related records.
 * Ported unchanged from the React concept (front-end-react/src/domain/world.js and related.js). Nothing here is real (brief rule 2), and none of
 * it is documentation: product knowledge comes only from the OKF bundle.
 */

export const PEOPLE = {
  tomas: { id: 'tomas', name: 'Tomas Reyl', first: 'Tomas', org: 'Kestrelin', role: 'Partner consultant' },
  ines: { id: 'ines', name: 'Inês Dorval', first: 'Inês', org: 'Mossgate Furniture', role: 'Developer' },
}

export const ENGINEER = { name: 'Ada Brandt', role: 'Global Support' }

/** Who can open which infrastructure; recent first. */
export const ACCESS = {
  ines: ['DEMO-0001'],
  tomas: [
    'DEMO-0201', 'DEMO-0501', 'DEMO-0901', 'DEMO-0101', 'DEMO-0102', 'DEMO-0202', 'DEMO-0301', 'DEMO-0302',
    'DEMO-0401', 'DEMO-0402', 'DEMO-0502', 'DEMO-0601', 'DEMO-0602', 'DEMO-0701', 'DEMO-0702', 'DEMO-0801',
    'DEMO-0802', 'DEMO-0902', 'DEMO-1001', 'DEMO-1002',
  ],
}

export const RECENT = { tomas: ['DEMO-0201', 'DEMO-0501', 'DEMO-0901'], ines: [] }

export const INFRASTRUCTURES = [
  { code: 'DEMO-0001', customer: 'Mossgate Furniture', name: 'Mossgate Production Suite', platform: 'O11', versions: { server: '11.29.1', sc: '11.29.1', lt: '11.25.0' } },
  { code: 'DEMO-0101', customer: 'Brackenwold Retail', name: 'Stores', platform: 'O11' },
  { code: 'DEMO-0102', customer: 'Brackenwold Retail', name: 'Online', platform: 'ODC' },
  { code: 'DEMO-0201', customer: 'Oltrava Bank', name: 'Core', platform: 'O11' },
  { code: 'DEMO-0202', customer: 'Oltrava Bank', name: 'Cards', platform: 'O11' },
  { code: 'DEMO-0301', customer: 'Fennmarsh Health', name: 'Core', platform: 'O11' },
  { code: 'DEMO-0302', customer: 'Fennmarsh Health', name: 'Patient App', platform: 'ODC' },
  { code: 'DEMO-0401', customer: 'Quillhaven Logistics', name: 'Fleet', platform: 'O11' },
  { code: 'DEMO-0402', customer: 'Quillhaven Logistics', name: 'Tracking', platform: 'ODC' },
  { code: 'DEMO-0501', customer: 'Tarnbridge Energy', name: 'Grid', platform: 'O11' },
  { code: 'DEMO-0502', customer: 'Tarnbridge Energy', name: 'Billing', platform: 'O11' },
  { code: 'DEMO-0601', customer: 'Solmere Airways', name: 'Crew', platform: 'O11' },
  { code: 'DEMO-0602', customer: 'Solmere Airways', name: 'Check-in', platform: 'ODC' },
  { code: 'DEMO-0701', customer: 'Pellworth Insurance', name: 'Claims', platform: 'O11' },
  { code: 'DEMO-0702', customer: 'Pellworth Insurance', name: 'Quotes', platform: 'ODC' },
  { code: 'DEMO-0801', customer: 'Dunlark Foods', name: 'Plants', platform: 'O11' },
  { code: 'DEMO-0802', customer: 'Dunlark Foods', name: 'Orders', platform: 'ODC' },
  { code: 'DEMO-0901', customer: 'Vintessa Telecom', name: 'Network', platform: 'O11' },
  { code: 'DEMO-0902', customer: 'Vintessa Telecom', name: 'Self Service', platform: 'ODC' },
  { code: 'DEMO-1001', customer: 'Harrowick Public Services', name: 'Records', platform: 'O11' },
  { code: 'DEMO-1002', customer: 'Harrowick Public Services', name: 'Citizen App', platform: 'ODC' },
]

/** Choices the portal's picker offers besides the person's infrastructures. */
export const SPECIAL_INFRASTRUCTURES = [
  { code: 'PERSONAL', customer: '', name: 'Personal Environment', platform: '' },
  { code: 'OTHER', customer: '', name: 'Other infrastructure', platform: '' },
  { code: 'NONE', customer: '', name: 'Not related to an infrastructure', platform: '' },
]

/** Invented incidents and known problems. The agent compares them; nothing here is a diagnosis. */
export const RELATED_RECORDS = [
  {
    id: 'INC-2048', kind: 'Active incident', title: 'Database connections timing out',
    infrastructure: 'DEMO-0201', environment: 'Production', platform: 'O11', symptom: 'Errors',
    window: 'Today, 09:30 to 11:00', status: 'Investigating',
  },
  {
    id: 'PRB-112', kind: 'Known problem', title: 'LifeTime process remains suspended',
    infrastructure: 'DEMO-0501', environment: 'Production', platform: 'O11', symptom: 'Deployment stuck',
    window: 'Time not established', status: 'Workaround: open a case',
  },
]

/** Earlier cases each person can see. */
export const EARLIER_CASES = {
  tomas: [
    { id: 'CS-24790', title: 'Report an issue · Vintessa Telecom, Network', status: 'Closed', updated: '2026-11-18' },
  ],
  ines: [],
}

/**
 * The text the starter replies of the first screen send, and the pasted error of uc-03, whose last
 * line carries another customer's code.
 */
export const EXAMPLES = {
  block: "My block's event never reaches the screen. I expect the button inside my block to run logic on the screen. Instead nothing happens. The block is placed on the screen.",
  pasted: 'Database errors in production since this morning.\nERROR  Timeout expired while opening a database connection.\nSame error as the old thread for DEMO-0301.',
  vpnNightly: 'Our nightly order sync from Production to our on-prem ERP times out over the VPN. Daytime runs work.',
  vpnHourly: 'Our VPN to OutSystems Cloud drops every hour for about 30 seconds in Production. Calls to our warehouse API fail meanwhile.',
  vpnRange: "We moved data centres. Our internal range changed from 10.20.0.0/16 to 10.40.0.0/16 and Production can't reach our ERP over the VPN.",
  deploy: 'LifeTime is stuck deploying to production. Nobody can ship, but production still runs.',
  upgrade: 'I want to schedule an upgrade of our OutSystems Cloud.',
  outage: 'Production is down for all our users.',
}

/**
 * Find one infrastructure, special choice or nothing.
 * @param {string} code - infrastructure code such as DEMO-0201, or PERSONAL, OTHER, NONE.
 * @returns {object|undefined} the record.
 */
export function infrastructureOf(code) {
  const wanted = String(code ?? '').trim().toUpperCase()
  return INFRASTRUCTURES.concat(SPECIAL_INFRASTRUCTURES).find(i => i.code === wanted)
}

/**
 * The infrastructure code inside a value the model wrote: the code itself, a label that carries it
 * ("DEMO-0501 — Tarnbridge Energy, Grid (O11)"), or a special choice by code or name.
 * @param {unknown} value - what the model recorded.
 * @returns {string|undefined} the known code, or undefined when the value names none.
 */
export function infrastructureCodeIn(value) {
  const exact = infrastructureOf(value)
  if (exact) return exact.code
  const text = String(value ?? '').trim()
  const demo = text.match(/\bDEMO-\d{4}\b/i)
  if (demo && infrastructureOf(demo[0])) return demo[0].toUpperCase()
  const lower = text.toLowerCase()
  const special = SPECIAL_INFRASTRUCTURES.find(i => lower === i.name.toLowerCase() || new RegExp(`^${i.code}\\b`, 'i').test(text))
  return special?.code
}

/**
 * Display label of an infrastructure: "Customer, Name".
 * @param {object|undefined} infra - the record.
 * @returns {string} the label.
 */
export function labelOf(infra) {
  if (!infra) return ''
  return infra.customer ? `${infra.customer}, ${infra.name}` : infra.name
}

/**
 * The persona a Session belongs to, read from its working directory: the support profile creates
 * each Session in `<sessionsRoot>/<persona>`.
 * @param {string|undefined} cwd - the Session's canonical working directory.
 * @returns {string} a key of {@link PEOPLE}; `tomas` when the folder names no known person.
 */
export function personaOfCwd(cwd) {
  const base = String(cwd ?? '').replace(/[\\/]+$/, '').split(/[\\/]/).pop()?.toLowerCase() ?? ''
  return Object.hasOwn(PEOPLE, base) ? base : 'tomas'
}
