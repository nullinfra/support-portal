/**
 * The system prompt of a run: the generic prompt, the bundle's own prompt, the pages every walk of
 * that bundle reads (already open), and, when the person chose one, their platform. The pages are
 * rendered by the tool itself (`tool.read`), so the model sees them exactly as a `get_content` result.
 *
 * The order keeps DeepSeek's prefix cache useful: everything up to the bundle's pages is the same on
 * every run of a bundle, so it is cached across platforms; the platform block comes after it, and is
 * the same on every run of that bundle and platform.
 */
import crypto from 'node:crypto'
import { PLATFORMS } from './tools.js'

export const PRELOAD_HEADING = 'Pages already open'

const sha256 = text => crypto.createHash('sha256').update(text, 'utf8').digest('hex')

/** Open pages into `<page>` blocks, recording each in `into`. */
function pagesOf(tool, paths, readOpts, into, platform = null) {
  return paths.map((p) => {
    const { output, meta } = tool.read({ path: p }, readOpts)
    if (meta.error) throw new Error(`Preload page ${p} cannot be opened: ${output}`)
    const entry = { path: meta.resolvedPath, chars: output.length, sha256: sha256(output) }
    if (platform) entry.platform = platform
    into.push(entry)
    return `<page path="${meta.resolvedPath}">\n${output}\n</page>`
  })
}

/**
 * @param {object} o
 * @param {string} o.basePrompt - prompts/system.md.
 * @param {string|null} [o.bundlePrompt] - prompts/bundles/<id>.md, when there is one.
 * @param {{ read: Function }} o.tool - from createGetContent().
 * @param {string[]} [o.preload] - bundle paths to open into the prompt, in order.
 * @param {string|null} [o.platform] - the platform the person confirmed, a key of PLATFORMS; null when not known.
 * @param {string|null} [o.platformPrompt] - prompts/platforms/<platform>.md.
 * @param {string[]} [o.platformPreload] - more pages to open for that platform, filtered to it.
 * @returns {{ text: string, preloaded: { path: string, chars: number, sha256: string, platform?: string }[] }}
 * @throws {Error} when a preload page cannot be opened: the bundle's preload list is wrong.
 */
export function buildSystemPrompt({ basePrompt, bundlePrompt = null, tool, preload = [], platform = null, platformPrompt = null, platformPreload = [] }) {
  const parts = [basePrompt.trim()]
  if (bundlePrompt && bundlePrompt.trim()) parts.push(bundlePrompt.trim())
  const preloaded = []
  if (preload.length) {
    const pages = pagesOf(tool, preload, {}, preloaded)
    parts.push([
      `# ${PRELOAD_HEADING}`,
      `These ${pages.length} pages are already open, exactly as get_content returns them. Read them here; do not open them again.`,
      ...pages,
    ].join('\n\n'))
  }
  if (platform) {
    if (!PLATFORMS[platform]) throw new Error(`Unknown platform ${platform}.`)
    const block = [platformPrompt && platformPrompt.trim()
      ? platformPrompt.trim()
      : `# The platform: ${PLATFORMS[platform]}, confirmed\n\nThe person confirmed their platform: ${PLATFORMS[platform]}. Do not ask for it again.`]
    if (platformPreload.length) {
      const pages = pagesOf(tool, platformPreload, { platform }, preloaded, platform)
      block.push(`These ${pages.length} pages for ${PLATFORMS[platform]} are also already open, filtered to it. Do not open them again.`, ...pages)
    }
    parts.push(block.join('\n\n'))
  }
  return { text: `${parts.join('\n\n')}\n`, preloaded }
}
