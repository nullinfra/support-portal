/**
 * Read-only OKF v0.3 consumer for one bundle root (plan section 5.1). No search, no index: it opens
 * one file at a time, parses its frontmatter, computes trust, status and staleness by the
 * specification's rules, and resolves every link to a bundle path so the model can follow it.
 *
 * Specification references (open-knowledge-format-main/SPEC.md): concepts and reserved files §3,
 * frontmatter §4, trust and lifecycle §5, link resolution §6, index files §8, consumer rules §11.
 * Nothing here writes: every file access is a read, confined to the bundle root.
 */
import fs from 'node:fs'
import path from 'node:path'
import yaml from 'js-yaml'

const RESERVED = new Set(['index.md', 'log.md'])
const SCHEME = /^[a-z][a-z0-9+.-]*:/i

/** A refusal the tools report to the model as an ordinary tool error. */
export class OkfError extends Error {
  /**
   * @param {string} code - stable code: OKF_OUTSIDE_ROOT, OKF_NOT_FOUND, OKF_NOT_A_FILE, OKF_BAD_PATH.
   * @param {string} message - what happened and what to do instead.
   */
  constructor(code, message) {
    super(message)
    this.name = 'OkfError'
    this.code = code
  }
}

/**
 * GitHub-style heading slug, the form bundle links use in `#fragment`s.
 * @param {string} text - heading text.
 * @returns {string} the slug.
 */
export function slugOf(text) {
  return String(text).trim().toLowerCase()
    .replace(/[`*_~[\]()]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s/g, '-')
}

/**
 * Split a Markdown file into frontmatter and body (§4: the file starts with `---`, the block ends at
 * the next line that is exactly `---`).
 * @param {string} text - the whole file.
 * @returns {{ frontmatter: object|null, body: string, warning?: string }} parts.
 */
export function splitFrontmatter(text) {
  const normalized = text.replace(/^﻿/, '')
  if (!/^---\r?\n/.test(normalized)) return { frontmatter: null, body: normalized }
  const rest = normalized.replace(/^---\r?\n/, '')
  const end = rest.search(/^---\s*$/m)
  if (end < 0) return { frontmatter: null, body: normalized, warning: 'Frontmatter is not closed.' }
  const block = rest.slice(0, end)
  const body = rest.slice(end).replace(/^---[^\n]*\n?/, '')
  try {
    const parsed = yaml.load(block, { schema: yaml.CORE_SCHEMA })
    if (parsed === null || parsed === undefined) return { frontmatter: {}, body }
    if (typeof parsed !== 'object' || Array.isArray(parsed)) return { frontmatter: null, body, warning: 'Frontmatter is not a mapping.' }
    return { frontmatter: parsed, body }
  } catch (error) {
    return { frontmatter: null, body, warning: `Frontmatter does not parse: ${String(error.message ?? error).split('\n')[0]}` }
  }
}

/** A list field accepts one item as a list with one item (§11.2 rule 2); empty means absent. */
function asList(value) {
  if (value === null || value === undefined || value === '') return []
  return Array.isArray(value) ? value : [value]
}

/** An RFC 3339 timestamp or a date; a date means the start of that day in UTC (§5.5). */
function timeOf(value) {
  if (value instanceof Date) return value.getTime()
  if (typeof value !== 'string' || value === '') return undefined
  const t = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00Z` : value)
  return Number.isNaN(t) ? undefined : t
}

/**
 * Trust tier, status and freshness of one concept (§5.3 to §5.5).
 * @param {object|null} fm - parsed frontmatter.
 * @param {number} now - current time in milliseconds.
 * @returns {{ trust: string, verifiedBeforeChange: boolean, status: string, stale: boolean|null, staleNote?: string, supersededBy?: string }} facts.
 */
export function trustOf(fm, now = Date.now()) {
  const f = fm ?? {}
  const generatedAt = timeOf(f.generated?.at)
  const events = asList(f.verified).filter(e => e && typeof e === 'object' && typeof e.by === 'string')
  const current = events.filter(e => {
    const at = timeOf(e.at)
    return generatedAt === undefined || (at !== undefined && at >= generatedAt)
  })
  const trust = current.some(e => e.by.startsWith('human:')) ? 'human-reviewed'
    : current.length > 0 ? 'machine-confirmed' : 'unverified'
  const status = typeof f.status === 'string' && f.status !== '' ? f.status : 'stable'
  let stale = null
  let staleNote
  if (f.stale_after !== undefined && f.stale_after !== null && f.stale_after !== '') {
    const t = timeOf(f.stale_after)
    if (t === undefined) {
      stale = true
      staleNote = 'stale_after does not parse, so it is treated as stale'
    } else {
      stale = now >= t
    }
  }
  const result = { trust, verifiedBeforeChange: events.length > 0 && current.length === 0, status, stale }
  if (staleNote) result.staleNote = staleNote
  if (typeof f.superseded_by === 'string') result.supersededBy = f.superseded_by
  return result
}

/**
 * The first public web address among a concept's sources, for citations shown to the person.
 * @param {object|null} fm - parsed frontmatter.
 * @returns {string|undefined} an https URL.
 */
export function publicUrlOf(fm) {
  for (const source of asList(fm?.sources)) {
    const resource = source && typeof source === 'object' ? source.resource : undefined
    if (typeof resource === 'string' && /^https?:\/\//i.test(resource)) return resource
  }
  return undefined
}

/**
 * Create a reader confined to one bundle root.
 * @param {string} bundleRoot - absolute path of the folder whose `index.md` carries `okf_version`.
 * @param {{ maxBodyChars?: number }} [options] - size limits.
 * @returns {object} the reader.
 */
export function createOkfReader(bundleRoot, options = {}) {
  const root = fs.realpathSync(path.resolve(bundleRoot))
  const maxBodyChars = options.maxBodyChars ?? 60_000

  /** Absolute filesystem path → bundle path such as `/triage/start.md`. */
  function bundlePathOf(absolute) {
    const rel = path.relative(root, absolute).split(path.sep).join('/')
    return `/${rel}`.replace(/\/$/, '') || '/'
  }

  /** Whether an absolute path lies inside the root. */
  function inside(absolute) {
    const rel = path.relative(root, absolute)
    return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel))
  }

  /**
   * Resolve a bundle path the model gave. Accepts `/a/b.md`, `a/b.md`, `a/b.md#anchor`.
   * @param {string} input - the path.
   * @returns {{ absolute: string, fragment?: string }} the resolved location inside the root.
   */
  function resolveInput(input) {
    if (typeof input !== 'string' || input.trim() === '') throw new OkfError('OKF_BAD_PATH', 'Give a bundle path such as /index.md or /triage/start.md.')
    let value = input.trim()
    if (SCHEME.test(value)) throw new OkfError('OKF_OUTSIDE_ROOT', `${value} is a web address, not a bundle path. Cite it; do not open it.`)
    let fragment
    const hash = value.indexOf('#')
    if (hash >= 0) {
      fragment = value.slice(hash + 1)
      value = value.slice(0, hash)
    }
    try { value = decodeURIComponent(value) } catch { /* keep as given */ }
    const absolute = path.resolve(root, `.${path.sep}${value.replace(/^[\\/]+/, '')}`)
    if (!inside(absolute)) throw new OkfError('OKF_OUTSIDE_ROOT', `${input} resolves outside the bundle root. Only paths inside the bundle can be opened.`)
    return fragment ? { absolute, fragment } : { absolute }
  }

  /** Confirm a real (symlink-resolved) path stays inside the root (§3.2 rule 5). */
  function realInside(absolute) {
    const real = fs.realpathSync(absolute)
    if (!inside(real)) throw new OkfError('OKF_OUTSIDE_ROOT', 'That path leaves the bundle through a link and cannot be opened.')
    return real
  }

  /**
   * Resolve one link target found in a file (§6): a scheme means an absolute URL; `/` means the
   * bundle root; anything else the directory of the containing file.
   * @param {string} target - the link target.
   * @param {string} fromAbsolute - absolute path of the containing file.
   * @returns {{ kind: 'url', url: string } | { kind: 'outside' } | { kind: 'path', path: string, exists: boolean, isDir: boolean, isConcept: boolean }} the resolution.
   */
  function resolveLink(target, fromAbsolute) {
    if (SCHEME.test(target)) return { kind: 'url', url: target }
    if (target.startsWith('#')) return { kind: 'path', path: `${bundlePathOf(fromAbsolute)}${target}`, exists: true, isDir: false, isConcept: true }
    let [file, fragment] = target.split('#', 2)
    try { file = decodeURIComponent(file) } catch { /* keep as given */ }
    const absolute = file.startsWith('/')
      ? path.resolve(root, `.${file}`)
      : path.resolve(path.dirname(fromAbsolute), file)
    if (!inside(absolute)) return { kind: 'outside' }
    let exists = false
    let isDir = false
    try {
      const stat = fs.statSync(absolute)
      exists = true
      isDir = stat.isDirectory()
    } catch { /* missing: knowledge not written yet (§6.1) */ }
    const base = path.basename(absolute)
    const isConcept = exists && !isDir && base.endsWith('.md') && !RESERVED.has(base)
    const bundlePath = bundlePathOf(absolute) + (isDir ? '/' : '') + (fragment ? `#${fragment}` : '')
    return { kind: 'path', path: bundlePath, exists, isDir, isConcept }
  }

  /**
   * Rewrite every inline link in a body to its resolved bundle path; skip fenced code.
   * @param {string} body - Markdown body.
   * @param {string} fromAbsolute - the containing file.
   * @returns {{ text: string, links: number, missing: number }} rewritten body and counts.
   */
  function rewriteLinks(body, fromAbsolute) {
    let inFence = false
    let links = 0
    let missing = 0
    const lines = body.split('\n').map(line => {
      if (/^\s*(```|~~~)/.test(line)) {
        inFence = !inFence
        return line
      }
      if (inFence) return line
      return line.replace(/(!?)\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(\s+"[^"]*")?\s*\)/g, (whole, bang, text, target) => {
        if (bang) return `[image: ${text || 'figure'}]`
        const r = resolveLink(target, fromAbsolute)
        links++
        if (r.kind === 'url') return `[${text}](${r.url})`
        if (r.kind === 'outside') return `${text} (link outside the bundle)`
        if (!r.exists) {
          missing++
          return `[${text}](${r.path}) (missing)`
        }
        return `[${text}](${r.path})`
      })
    })
    return { text: lines.join('\n'), links, missing }
  }

  /** Headings of a body, with their slugs and line positions; skip fenced code. */
  function headingsOf(body) {
    const out = []
    let inFence = false
    body.split('\n').forEach((line, index) => {
      if (/^\s*(```|~~~)/.test(line)) inFence = !inFence
      if (inFence) return
      const m = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line)
      if (m) {
        // Headings may carry an explicit anchor: `### VPN specifications {#specifications}`.
        const explicit = /\s*\{#([^}]+)\}\s*$/.exec(m[2])
        const text = explicit ? m[2].slice(0, explicit.index) : m[2]
        out.push({ level: m[1].length, text, slug: slugOf(text), id: explicit?.[1], line: index })
      }
    })
    return out
  }

  /** One section of a body: from the heading that matches to the next heading of the same or a higher level. */
  function sectionOf(body, wanted) {
    const headings = headingsOf(body)
    const key = slugOf(wanted)
    const at = headings.findIndex(h => h.slug === key || h.id === wanted || h.text.toLowerCase() === String(wanted).toLowerCase())
    if (at < 0) return undefined
    const start = headings[at]
    const next = headings.slice(at + 1).find(h => h.level <= start.level)
    const lines = body.split('\n')
    return lines.slice(start.line, next ? next.line : lines.length).join('\n')
  }

  /**
   * Open one file of the bundle.
   * @param {string} input - bundle path, optionally with `#anchor`.
   * @param {string} [section] - heading text or slug to return instead of the whole body.
   * @returns {object} the opened file.
   */
  function open(input, section) {
    const { absolute, fragment } = resolveInput(input)
    if (!fs.existsSync(absolute)) {
      throw new OkfError('OKF_NOT_FOUND', `${bundlePathOf(absolute)} is not in the bundle. A link to it is knowledge not written yet; say so if it matters.`)
    }
    const real = realInside(absolute)
    if (fs.statSync(real).isDirectory()) {
      const index = path.join(real, 'index.md')
      if (fs.existsSync(index)) return open(bundlePathOf(index), section)
      return { ...list(bundlePathOf(real)), kind: 'directory' }
    }
    const base = path.basename(real)
    if (!base.endsWith('.md')) {
      return { path: bundlePathOf(real), kind: 'asset', note: 'An asset, not a concept: it can be linked or cited, not read as text.' }
    }
    const text = fs.readFileSync(real, 'utf8')
    const { frontmatter, body, warning } = splitFrontmatter(text)
    const reserved = RESERVED.has(base)
    const isConcept = !reserved && frontmatter !== null && typeof frontmatter.type === 'string' && frontmatter.type.trim() !== ''
    const headings = headingsOf(body)
    const wanted = section ?? fragment
    let content = body
    let sectionFound = null
    if (wanted) {
      const part = sectionOf(body, wanted)
      sectionFound = part !== undefined
      if (part !== undefined) content = part
    }
    const rewritten = rewriteLinks(content, real)
    let out = rewritten.text.trim()
    let truncated = false
    if (out.length > maxBodyChars) {
      out = `${out.slice(0, maxBodyChars)}\n\n[Truncated at ${maxBodyChars} characters of ${rewritten.text.length}. Open one section by its heading to read the rest.]`
      truncated = true
    }
    const fm = frontmatter ?? {}
    const result = {
      path: bundlePathOf(real),
      kind: reserved ? (base === 'index.md' ? 'index' : 'log') : isConcept ? 'concept' : 'document',
      type: isConcept ? fm.type : undefined,
      title: typeof fm.title === 'string' ? fm.title : (headings[0]?.text ?? base.replace(/\.md$/, '')),
      description: typeof fm.description === 'string' ? fm.description : undefined,
      platform: asList(fm['x-os-platform']).map(String),
      component: asList(fm['x-os-component']).map(String),
      kindOfHelp: asList(fm['x-os-kind']).map(String),
      publicUrl: publicUrlOf(frontmatter),
      ...(isConcept ? trustOf(frontmatter) : {}),
      headings: headings.map(h => `${'#'.repeat(h.level)} ${h.text}`),
      section: wanted ? (sectionFound ? wanted : null) : undefined,
      body: out,
      chars: out.length,
      links: rewritten.links,
      missingLinks: rewritten.missing,
      truncated,
    }
    if (reserved && base === 'index.md' && path.dirname(real) === root && frontmatter) {
      result.bundle = { okf_version: fm.okf_version, title: fm.title, description: fm.description, license: fm.license }
    }
    if (warning) result.warning = warning
    if (wanted && !sectionFound) result.warning = `No heading "${wanted}" in this file; the whole file is shown. Headings are listed above.`
    return result
  }

  /**
   * Frontmatter only, for up to 20 paths: a cheap look before opening (§8 progressive disclosure).
   * @param {string[]} inputs - bundle paths.
   * @returns {object[]} one entry per path.
   */
  function peek(inputs) {
    return inputs.slice(0, 20).map(input => {
      try {
        const { absolute } = resolveInput(input)
        const real = realInside(absolute)
        if (fs.statSync(real).isDirectory()) return { path: bundlePathOf(real) + '/', kind: 'directory', hasIndex: fs.existsSync(path.join(real, 'index.md')) }
        const head = readHead(real)
        const { frontmatter } = splitFrontmatter(head)
        const fm = frontmatter ?? {}
        const base = path.basename(real)
        const isConcept = !RESERVED.has(base) && typeof fm.type === 'string' && fm.type !== ''
        return {
          path: bundlePathOf(real),
          kind: isConcept ? 'concept' : RESERVED.has(base) ? 'index' : 'document',
          type: fm.type,
          title: fm.title,
          description: fm.description,
          platform: asList(fm['x-os-platform']).map(String),
          component: asList(fm['x-os-component']).map(String),
          kindOfHelp: asList(fm['x-os-kind']).map(String),
          ...(isConcept ? trustOf(frontmatter) : {}),
        }
      } catch (error) {
        return { path: String(input), error: error.code ?? 'OKF_NOT_FOUND', message: error.message }
      }
    })
  }

  /** Read a file only as far as its frontmatter, to keep look-ahead cheap. */
  function readHead(file) {
    const fd = fs.openSync(file, 'r')
    try {
      const buffer = Buffer.alloc(16_384)
      const n = fs.readSync(fd, buffer, 0, buffer.length, 0)
      const text = buffer.subarray(0, n).toString('utf8')
      const close = text.indexOf('\n---', 4)
      return close > 0 ? text.slice(0, text.indexOf('\n', close + 1) + 1 || undefined) : fs.readFileSync(file, 'utf8')
    } finally {
      fs.closeSync(fd)
    }
  }

  /**
   * The listing the spec lets a consumer make for a directory (§8): its subdirectories and each
   * Markdown file's title and description. Not recursive.
   * @param {string} input - bundle path of a directory.
   * @returns {object} the listing.
   */
  function list(input) {
    const { absolute } = resolveInput(input)
    if (!fs.existsSync(absolute)) throw new OkfError('OKF_NOT_FOUND', `${input} is not in the bundle.`)
    const real = realInside(absolute)
    if (!fs.statSync(real).isDirectory()) throw new OkfError('OKF_NOT_A_FILE', `${input} is a file. Use okf_open to read it.`)
    const entries = fs.readdirSync(real, { withFileTypes: true })
      .filter(e => !e.name.startsWith('.'))
      .sort((a, b) => a.name.localeCompare(b.name))
    const dirs = entries.filter(e => e.isDirectory()).map(e => `${bundlePathOf(path.join(real, e.name))}/`)
    const files = entries.filter(e => e.isFile() && e.name.endsWith('.md')).slice(0, 200)
    const items = files.map(e => {
      const p = bundlePathOf(path.join(real, e.name))
      const [info] = peek([p])
      return { path: p, title: info.title, description: info.description, type: info.type }
    })
    return {
      path: `${bundlePathOf(real)}/`.replace(/\/\/$/, '/'),
      hasIndex: fs.existsSync(path.join(real, 'index.md')),
      directories: dirs,
      files: items,
      omitted: Math.max(0, entries.filter(e => e.isFile() && e.name.endsWith('.md')).length - items.length),
    }
  }

  return { root, open, peek, list, resolveLink, bundlePathOf }
}
