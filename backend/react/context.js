/**
 * The system prompt of a run: the generic prompt, the bundle's own prompt, the pages every walk of
 * that bundle reads (already open), and, when the person chose one, their platform. The pages are
 * rendered by the tool itself (`tool.read`), so the model sees them exactly as a `get_content` result.
 *
 * The order keeps DeepSeek's prefix cache useful: everything up to the bundle's pages is the same on
 * every run of a bundle, so it is cached across platforms; the platform block comes after it, and is
 * the same on every run of that bundle and platform.
 */
import { PLATFORMS } from './tools.js'

export const PRELOAD_HEADING = 'Pages already open'

/** Open pages into `<page>` blocks. */
function pagesOf(tool, paths) {
  return paths.map((p) => {
    const { output, meta } = tool.read({ path: p })
    if (meta.error) throw new Error(`Preload page ${p} cannot be opened: ${output}`)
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
 * @returns {string} the system prompt.
 * @throws {Error} when a preload page cannot be opened: the bundle's preload list is wrong.
 */
export function buildSystemPrompt({ basePrompt, bundlePrompt = null, tool, preload = [], platform = null }) {
  const parts = [basePrompt.trim()]
  if (bundlePrompt && bundlePrompt.trim()) parts.push(bundlePrompt.trim())
  if (preload.length) {
    const pages = pagesOf(tool, preload)
    parts.push([
      `# ${PRELOAD_HEADING}`,
      `These ${pages.length} pages are already open, exactly as get_content returns them. Read them here; do not open them again.`,
      ...pages,
    ].join('\n\n'))
  }
  if (platform) {
    if (!PLATFORMS[platform]) throw new Error(`Unknown platform ${platform}.`)
    parts.push(`# The platform: ${PLATFORMS[platform]}, confirmed\n\nThe person confirmed their platform: ${PLATFORMS[platform]}. Do not ask for it again.`)
  }
  return `${parts.join('\n\n')}\n`
}
