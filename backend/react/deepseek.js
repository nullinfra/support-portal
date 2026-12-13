/**
 * DeepSeek chat/completions client (OpenAI-compatible), streaming, with timings. No silent retries.
 * The API key is only ever placed in the outgoing Authorization header; it is never returned.
 */

export const FALLBACK_MODELS = ['deepseek-flash', 'deepseek-v4-pro']
export const REQUEST_TIMEOUT_MS = 300_000

/** Response headers worth keeping: everything except cookies. */
function headersOf(response) {
  const out = {}
  for (const [k, v] of response.headers) if (k !== 'set-cookie') out[k] = v
  return out
}

/** Usage as recorded: the fields named in the plan (null when absent) plus the raw object. */
export function normalizeUsage(raw) {
  if (!raw || typeof raw !== 'object') return null
  const num = v => (typeof v === 'number' ? v : null)
  return {
    prompt_tokens: num(raw.prompt_tokens),
    completion_tokens: num(raw.completion_tokens),
    total_tokens: num(raw.total_tokens),
    prompt_cache_hit_tokens: num(raw.prompt_cache_hit_tokens) ?? num(raw.prompt_tokens_details?.cached_tokens),
    prompt_cache_miss_tokens: num(raw.prompt_cache_miss_tokens),
    reasoning_tokens: num(raw.completion_tokens_details?.reasoning_tokens),
    raw,
  }
}

/**
 * @param {{ apiKey?: string, baseUrl: string, fetchImpl?: typeof fetch }} options
 */
export function createDeepSeekClient({ apiKey, baseUrl, fetchImpl = fetch }) {
  const base = String(baseUrl).replace(/\/+$/, '')

  /**
   * One streamed chat completion.
   * @param {{ body: object, onFirstToken?: (t: number) => void, timeoutMs?: number }} args
   * @returns {Promise<object>} timings are absolute performance.now() values.
   */
  async function chat({ body, onFirstToken, timeoutMs = REQUEST_TIMEOUT_MS }) {
    const url = `${base}/chat/completions`
    const requestHeaders = { 'Content-Type': 'application/json', Accept: 'text/event-stream' }
    const result = {
      ok: false, url, httpStatus: null, requestHeaders: { ...requestHeaders }, responseHeaders: {},
      timings: { start: performance.now(), headers: null, firstToken: null, end: null },
      response: null, usage: null, stream: null, error: null, errorBody: null,
    }
    let response
    try {
      response = await fetchImpl(url, {
        method: 'POST',
        headers: { ...requestHeaders, Authorization: `Bearer ${apiKey ?? ''}` },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(timeoutMs),
      })
    } catch (error) {
      result.timings.end = performance.now()
      result.error = `Request failed: ${error?.cause?.message ?? error?.message ?? error}`
      return result
    }
    result.timings.headers = performance.now()
    result.httpStatus = response.status
    result.responseHeaders = headersOf(response)

    if (!response.ok) {
      result.errorBody = await response.text().catch(e => `(could not read body: ${e.message})`)
      result.timings.end = performance.now()
      result.error = `HTTP ${response.status}`
      return result
    }

    const assembled = { role: 'assistant', content: '', reasoning_content: null, tool_calls: [], finish_reason: null }
    const calls = new Map()
    const stream = { chunks: 0, done: false, id: null, model: null, created: null, system_fingerprint: null, firstChunk: null, lastChunk: null, unparsed: [] }
    let rawUsage = null

    const handleData = (data) => {
      if (data === '[DONE]') { stream.done = true; return }
      let chunk
      try { chunk = JSON.parse(data) } catch { stream.unparsed.push(data.slice(0, 500)); return }
      stream.chunks++
      if (!stream.firstChunk) stream.firstChunk = chunk
      stream.lastChunk = chunk
      stream.id ??= chunk.id ?? null
      stream.model ??= chunk.model ?? null
      stream.created ??= chunk.created ?? null
      stream.system_fingerprint ??= chunk.system_fingerprint ?? null
      if (chunk.usage) rawUsage = chunk.usage
      const choice = chunk.choices?.[0]
      if (!choice) return
      const d = choice.delta ?? {}
      let token = false
      if (typeof d.content === 'string' && d.content !== '') { assembled.content += d.content; token = true }
      if (typeof d.reasoning_content === 'string' && d.reasoning_content !== '') {
        assembled.reasoning_content = (assembled.reasoning_content ?? '') + d.reasoning_content
        token = true
      }
      if (Array.isArray(d.tool_calls)) {
        for (const part of d.tool_calls) {
          const i = part.index ?? 0
          const call = calls.get(i) ?? { id: '', type: 'function', function: { name: '', arguments: '' } }
          if (part.id) call.id = part.id
          if (part.type) call.type = part.type
          if (part.function?.name) call.function.name += part.function.name
          if (part.function?.arguments) call.function.arguments += part.function.arguments
          calls.set(i, call)
        }
        token = true
      }
      if (choice.finish_reason) assembled.finish_reason = choice.finish_reason
      if (token && result.timings.firstToken === null) {
        result.timings.firstToken = performance.now()
        onFirstToken?.(result.timings.firstToken)
      }
    }

    try {
      const decoder = new TextDecoder()
      let buffer = ''
      for await (const bytes of response.body) {
        buffer += decoder.decode(bytes, { stream: true })
        let cut
        while ((cut = buffer.search(/\r?\n\r?\n/)) >= 0) {
          const block = buffer.slice(0, cut)
          buffer = buffer.slice(cut).replace(/^\r?\n\r?\n/, '')
          const data = block.split(/\r?\n/).filter(l => l.startsWith('data:')).map(l => l.slice(5).replace(/^ /, '')).join('\n')
          if (data) handleData(data)
        }
      }
      const tail = buffer.split(/\r?\n/).filter(l => l.startsWith('data:')).map(l => l.slice(5).replace(/^ /, '')).join('\n')
      if (tail) handleData(tail)
    } catch (error) {
      result.error = `Stream failed: ${error?.message ?? error}`
    }
    result.timings.end = performance.now()
    assembled.tool_calls = [...calls.entries()].sort((a, b) => a[0] - b[0]).map(([, c]) => c)
    result.response = assembled
    result.usage = normalizeUsage(rawUsage)
    if (!stream.unparsed.length) delete stream.unparsed
    result.stream = stream
    result.ok = result.error === null
    return result
  }

  /** Models of the account; falls back to the known ones. */
  async function listModels() {
    try {
      const response = await fetchImpl(`${base}/models`, {
        headers: { Authorization: `Bearer ${apiKey ?? ''}` },
        signal: AbortSignal.timeout(8_000),
      })
      if (!response.ok) return { models: FALLBACK_MODELS, source: 'fallback', error: `HTTP ${response.status}` }
      const json = await response.json()
      const ids = (json?.data ?? []).map(m => m?.id).filter(id => typeof id === 'string')
      return ids.length ? { models: ids, source: 'api' } : { models: FALLBACK_MODELS, source: 'fallback', error: 'empty list' }
    } catch (error) {
      return { models: FALLBACK_MODELS, source: 'fallback', error: String(error?.message ?? error) }
    }
  }

  return { chat, listModels, baseUrl: base }
}
