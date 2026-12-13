/**
 * The agent's only tool, `get_content`, over the copied OKF bundle. Read-only and confined to the
 * bundle root (okf-reader.js). Returns two separate objects: the exact text sent to the model and
 * the metadata kept for the audit.
 */
import { createOkfReader, OkfError } from './okf-reader.js'

export const ASSET_NOTE = 'asset not included in this copy'

/** OpenAI-style tool definition sent to the model. */
export const GET_CONTENT_DEFINITION = {
  type: 'function',
  function: {
    name: 'get_content',
    description: 'Open one page of the OutSystems knowledge bundle (OKF v0.3) and read it. Every link in the result is already resolved to a bundle path you can open next. A folder opens its index.md, or lists its files when it has none. Give `section` (a heading or anchor) to read one part of a long page. There is no search: this is the only way to read the bundle. To open several pages, call this tool several times in the same turn: the results come back together.',
    parameters: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'Bundle path such as /index.md, /triage/start.md or /components/data/, optionally with #anchor.' },
        section: { type: 'string', description: 'Optional heading text or anchor: read only that section of the page.' },
      },
      required: ['path'],
      additionalProperties: false,
    },
  },
}

/** Same header as the harness plugin's `headerOf` (harness-plugin/src/okf.js). */
function headerOf(r) {
  const facts = [r.path, r.type ?? r.kind]
  if (r.trust) facts.push(`trust: ${r.trust}${r.verifiedBeforeChange ? ' (reviewed before the last change)' : ''}`)
  if (r.status) facts.push(`status: ${r.status}`)
  if (r.stale === true) facts.push(`stale${r.staleNote ? ` (${r.staleNote})` : ''}`)
  const lines = [facts.join(' · '), `Title: ${r.title}`]
  if (r.description) lines.push(`Description: ${r.description}`)
  const scope = []
  if (r.platform?.length) scope.push(`platform: ${r.platform.join(', ')}`)
  if (r.component?.length) scope.push(`component: ${r.component.join(', ')}`)
  if (r.kindOfHelp?.length) scope.push(`kind: ${r.kindOfHelp.join(', ')}`)
  if (scope.length) lines.push(scope.join(' · '))
  if (r.supersededBy) lines.push(`Deprecated: superseded by ${r.supersededBy}. Follow it and say you did.`)
  if (r.publicUrl) lines.push(`Public page: ${r.publicUrl}`)
  if (r.bundle) lines.push(`Bundle: ${r.bundle.title} (OKF ${r.bundle.okf_version}). ${r.bundle.description ?? ''}`)
  if (r.headings?.length > 1) lines.push(`Headings: ${r.headings.join(' | ')}`)
  if (r.warning) lines.push(`Note: ${r.warning}`)
  if (r.missingLinks) lines.push(`${r.missingLinks} link(s) point to pages not in the bundle (marked "missing").`)
  return lines.join('\n')
}

/** Whether a bundle path names an asset (anything under /assets/ or a file that is not Markdown). */
export function isAssetPath(input) {
  const p = String(input).split('#')[0].trim().replace(/\\/g, '/').replace(/^\/+/, '')
  if (/^assets(\/|$)/i.test(p)) return true
  const last = p.split('/').pop() ?? ''
  return /\.[a-z0-9]{1,8}$/i.test(last) && !/\.md$/i.test(last)
}

/**
 * The reader marks links to files that do not exist as "(missing)". The images and other assets
 * were not copied, so mark those links as such instead.
 */
function markAssetLinks(body) {
  let assets = 0
  const text = body.replace(/\]\(([^)\s]+)\) \(missing\)/g, (whole, target) => {
    if (!isAssetPath(target)) return whole
    assets++
    return `](${target}) (${ASSET_NOTE})`
  })
  return { text, assets }
}

/** The platforms a person can confirm, as the bundle writes them in headings and Platform columns. */
export const PLATFORMS = { o11: 'O11', odc: 'ODC' }

/** The cells of one Markdown table row; `\|` inside a cell is not a separator. */
function cellsOf(line) {
  return line.trim().replace(/^\|/, '').replace(/(?<!\\)\|$/, '').split(/(?<!\\)\|/).map(c => c.trim())
}

/**
 * Keep only what applies to the confirmed platform (rules.md, "The platform"), so the model never
 * reads the other platform's half. Two shapes:
 * - a component index (`/components/<c>/index.md`, read whole): its `## O11` / `## ODC` sections are
 *   one per platform; keep the confirmed one, plus every other section (All platforms, Known gaps);
 * - any table with a *Platform* column: keep the rows whose Platform names the confirmed platform
 *   ("O11 and ODC" names both) or is empty; the header row and every other line stay.
 * @param {string} body - the page body as the model would see it.
 * @param {{ path: string, platform: string, wholePage: boolean }} o - `platform` is a key of PLATFORMS.
 * @returns {{ text: string, filter: { platform: string, sectionsDropped: string[], rowsKept: number, rowsTotal: number } | null }}
 */
export function filterForPlatform(body, { path: pagePath, platform, wholePage }) {
  const label = PLATFORMS[platform]
  if (!label) return { text: body, filter: null }
  const others = Object.values(PLATFORMS).filter(l => l !== label)
  const names = new RegExp(`\\b${label}\\b`, 'i')
  const lines = body.split('\n')
  const out = []
  const sectionsDropped = []
  let rowsKept = 0
  let rowsTotal = 0
  let inFence = false
  let dropping = false
  let platformCol = -1 // column of Platform in the table being read; -1 outside such a table
  const splitSections = wholePage && /^\/components\/[^/]+\/index\.md$/.test(pagePath)
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence
    if (!inFence && splitSections) {
      const h2 = /^##\s+(.+?)\s*$/.exec(line)
      if (h2) {
        dropping = others.includes(h2[1])
        if (dropping) sectionsDropped.push(h2[1])
      } else if (/^#\s/.test(line)) dropping = false
    }
    if (dropping) continue
    if (!inFence && line.startsWith('|')) {
      if (platformCol < 0 && /^\|\s*:?-{3,}/.test(lines[i + 1] ?? '')) {
        platformCol = cellsOf(line).findIndex(c => c.toLowerCase() === 'platform')
        out.push(line)
        continue
      }
      if (platformCol >= 0 && !/^\|\s*:?-{3,}/.test(line)) {
        rowsTotal++
        const cell = cellsOf(line)[platformCol] ?? ''
        if (cell === '' || names.test(cell)) { rowsKept++; out.push(line) }
        continue
      }
    } else if (!line.startsWith('|')) {
      platformCol = -1
    }
    out.push(line)
  }
  if (!sectionsDropped.length && rowsKept === rowsTotal) return { text: body, filter: null }
  return { text: out.join('\n'), filter: { platform, sectionsDropped, rowsKept, rowsTotal } }
}

/**
 * Create the tool.
 * @param {string} bundleRoot - absolute path of the bundle copy.
 * @param {{ maxBodyChars?: number, preloaded?: string[] }} [options] - `preloaded`: bundle paths
 *   already open in the system prompt (context.js). Opening one of them whole again returns a short
 *   note instead of the page; opening one section of it still works.
 * @returns {{ definition: object, reader: object, preloaded: Set<string>,
 *   read: (args: unknown, opts?: { platform?: string|null }) => { output: string, meta: object },
 *   run: (args: unknown, opts?: { platform?: string|null }) => { output: string, meta: object } }}
 *   `opts.platform`: the platform the person confirmed (a key of PLATFORMS); the page is filtered to it.
 */
export function createGetContent(bundleRoot, options = {}) {
  const reader = createOkfReader(bundleRoot, { maxBodyChars: options.maxBodyChars ?? 130_000 })
  const preloaded = new Set(options.preloaded ?? [])

  /**
   * What the model gets: the page, unless it is already open in the prompt. `opts.preloaded`: more
   * paths open in this run's prompt only (a platform's pages).
   */
  function run(args, opts = {}) {
    const result = read(args, opts)
    const m = result.meta
    const whole = m.section === null && !String(m.requestedPath ?? '').includes('#')
    if (m.error || !whole || !(preloaded.has(m.resolvedPath) || opts.preloaded?.has(m.resolvedPath))) return result
    const output = `${m.resolvedPath} is already open in your context, under "Pages already open" in the system prompt. Read it there; do not open it again.`
    return { output, meta: { ...m, alreadyInContext: true, pageChars: m.chars, chars: output.length } }
  }

  /** Open one page as the model would see it, with no check against the preloaded pages. */
  function read(args, opts = {}) {
    const a = args && typeof args === 'object' ? args : {}
    const requested = a.path
    const section = typeof a.section === 'string' && a.section.trim() !== '' ? a.section : undefined
    const meta = {
      requestedPath: requested ?? null, section: section ?? null, resolvedPath: null, kind: null, title: null,
      type: null, trust: null, status: null, sectionFound: null, sectionMatchedAs: null, truncated: false, links: 0, missingLinks: 0,
      assetLinks: 0, chars: 0, alreadyInContext: false, platformFilter: null, error: null,
    }
    let output
    try {
      if (typeof requested !== 'string' || requested.trim() === '') {
        throw new OkfError('OKF_BAD_PATH', 'Give a bundle path such as /index.md or /triage/start.md.')
      }
      // The reader reports `C:\...` as a web address; say plainly that it is a disk path outside the bundle.
      if (/^[a-z]:[\\/]/i.test(requested.trim()) || /^\\\\/.test(requested.trim())) {
        throw new OkfError('OKF_OUTSIDE_ROOT', `${requested} is a disk path outside the bundle. Give a bundle path such as /index.md.`)
      }
      let r = reader.open(requested, section)
      // The reader misses anchors written with spaces, `#### Role_Delete { #Role_Delete }`: retry with the full heading.
      const wanted = section ?? (requested.includes('#') ? requested.slice(requested.indexOf('#') + 1) : undefined)
      if (wanted && r.section === null) {
        const key = wanted.trim().toLowerCase()
        const hit = (r.headings ?? []).map(h => h.replace(/^#+\s+/, '')).find(text => {
          const m = /^(.*?)\s*\{\s*#([^}\s]+)\s*\}\s*$/.exec(text)
          return m && (m[2].toLowerCase() === key || m[1].trim().toLowerCase() === key)
        })
        if (hit) {
          r = reader.open(requested.split('#')[0], hit)
          meta.sectionMatchedAs = hit
        }
      }
      meta.resolvedPath = r.path
      meta.publicUrl = r.publicUrl
      meta.platforms = r.platform ?? []
      meta.kind = r.kind
      if (r.kind === 'asset') {
        meta.error = 'OKF_ASSET_NOT_INCLUDED'
        output = `Error (OKF_ASSET_NOT_INCLUDED): ${r.path} is an asset, ${ASSET_NOTE}. Only the Markdown pages can be read.`
      } else if (r.kind === 'directory') {
        meta.title = r.path
        output = [
          `${r.path} has no index.md. Contents:`,
          ...r.directories.map(d => `- ${d}`),
          ...r.files.map(f => `- [${f.title ?? f.path}](${f.path})${f.description ? ` - ${f.description}` : ''}`),
          r.omitted ? `(${r.omitted} more files not listed)` : '',
        ].filter(Boolean).join('\n')
      } else {
        const marked = markAssetLinks(r.body)
        const shown = { ...r, missingLinks: r.missingLinks - marked.assets }
        let header = headerOf(shown)
        if (marked.assets) header += `\n${marked.assets} link(s) point to assets (images, files): ${ASSET_NOTE}.`
        let text = marked.text
        if (opts.platform) {
          const wholePage = !section && !String(requested).includes('#')
          const f = filterForPlatform(text, { path: r.path, platform: opts.platform, wholePage })
          if (f.filter) {
            text = f.text
            meta.platformFilter = f.filter
            const label = PLATFORMS[opts.platform]
            const what = [
              f.filter.sectionsDropped.length ? `the ${f.filter.sectionsDropped.join(' and ')} section is left out` : '',
              f.filter.rowsKept < f.filter.rowsTotal ? `${f.filter.rowsKept} of ${f.filter.rowsTotal} rows kept, those whose Platform includes ${label}` : '',
            ].filter(Boolean).join('; ')
            header += `\nFiltered to the confirmed platform, ${label}: ${what}.`
          }
        }
        output = `${header}\n---\n${text}`
        Object.assign(meta, {
          title: r.title ?? null, type: r.type ?? null, trust: r.trust ?? null, status: r.status ?? null,
          sectionFound: section || String(requested).includes('#') ? r.section !== null : null,
          truncated: r.truncated, links: r.links, missingLinks: shown.missingLinks, assetLinks: marked.assets,
        })
      }
    } catch (error) {
      let code = error instanceof OkfError ? error.code : 'TOOL_ERROR'
      let message = String(error?.message ?? error)
      if (code === 'OKF_NOT_FOUND' && typeof requested === 'string' && isAssetPath(requested)) {
        code = 'OKF_ASSET_NOT_INCLUDED'
        message = `${requested.split('#')[0]} is an asset, ${ASSET_NOTE}. Only the Markdown pages can be read.`
      }
      meta.error = code
      output = `Error (${code}): ${message}`
    }
    meta.chars = output.length
    return { output, meta }
  }

  return { definition: GET_CONTENT_DEFINITION, reader, preloaded, read, run }
}
