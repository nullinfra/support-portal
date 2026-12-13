/**
 * The ReAct loop: call the model; run the tool calls it asks for, in order; repeat until it answers
 * with text only, hits maxSteps, or fails. Every happening is emitted as an event.
 * Events carry `t` (ms since run start) and `at` (ISO).
 */

/**
 * @param {object} o
 * @param {(text:string) => string | null} [o.review] - Optional correction for the first candidate.
 * @param {string} o.question
 * @param {{role:string,content:string}[]} [o.history]
 * @param {string} o.model
 * @param {string|null} [o.reasoningEffort] - DeepSeek `reasoning_effort` ('none' = instant, no thinking);
 *   null or omitted leaves the field out, so the API default (thinking on, effort high) applies.
 * @param {string} o.systemPrompt
 * @param {number} o.maxSteps
 * @param {{ chat: Function }} o.client - see deepseek.js.
 * @param {{ definition: object, run: Function }} o.tool - see tools.js.
 * @param {(event: import('../model.ts').Event) => void} o.emit
 * @returns {Promise<{ stopReason: string, finalAnswer: string|null, error: object|null }>}
 */
export async function runAgent({ review, question, history = [], model, reasoningEffort = null, systemPrompt, maxSteps, client, tool, emit }) {
  const t0 = performance.now()
  const startedAt = Date.now()
  const offset = abs => Math.round((abs - t0) * 10) / 10
  const isoOf = abs => new Date(startedAt + (abs - t0)).toISOString()
  const send = (type, data = {}, abs = performance.now()) => emit({ type, t: offset(abs), at: isoOf(abs), ...data })

  const messages = [
    { role: 'system', content: systemPrompt },
    ...history,
    { role: 'user', content: question },
  ]
  const toolName = tool.definition.function.name
  let stopReason = 'max_steps'
  let reviewed = false
  let finalAnswer = null
  let error = null

  send('run_start', { question, model, reasoningEffort, startedAt: new Date(startedAt).toISOString() }, t0)

  for (let step = 0; step < maxSteps; step++) {
    const body = {
      model,
      messages: structuredClone(messages),
      tools: [tool.definition],
      tool_choice: 'auto',
      stream: true,
      stream_options: { include_usage: true },
    }
    if (reasoningEffort) body.reasoning_effort = reasoningEffort
    const startAbs = performance.now()
    send('llm_start', { step, messages: body.messages.length }, startAbs)
    const res = await client.chat({
      body,
      onFirstToken: abs => send('llm_first_token', { step, ttftMs: offset(abs) - offset(startAbs) }, abs),
    })
    const tm = res.timings
    const rel = abs => (abs === null ? null : Math.round((abs - tm.start) * 10) / 10)
    send('llm_end', {
      step,
      startMs: offset(tm.start),
      startAt: isoOf(tm.start),
      headersMs: rel(tm.headers),
      ttftMs: rel(tm.firstToken),
      durationMs: rel(tm.end),
      httpStatus: res.httpStatus,
      url: res.url,
      requestHeaders: res.requestHeaders,
      responseHeaders: res.responseHeaders,
      request: body,
      response: res.response,
      usage: res.usage,
      stream: res.stream,
      error: res.error,
      errorBody: res.errorBody,
    }, tm.end)

    if (!res.ok) {
      stopReason = 'error'
      error = { step, message: res.error, httpStatus: res.httpStatus, body: res.errorBody }
      send('error', error)
      break
    }

    const r = res.response
    if (!r.tool_calls.length) {
      // Keep completed reads in this same bounded turn. A repair never becomes a customer message.
      if (review && !reviewed) {
        reviewed = true
        const correction = review(r.content ?? '')
        if (correction) {
          messages.push({role:'assistant',content:r.content ?? '', ...(r.reasoning_content ? {reasoning_content:r.reasoning_content} : {})})
          messages.push({role:'user', content:correction})
          continue
        }
      }
      stopReason = 'answer'
      finalAnswer = r.content
      break
    }

    // DeepSeek thinking mode with tools: reasoning_content must travel back on the assistant message.
    const assistant = { role: 'assistant', content: r.content ?? '', tool_calls: r.tool_calls }
    if (r.reasoning_content !== null) assistant.reasoning_content = r.reasoning_content
    messages.push(assistant)

    for (const call of r.tool_calls) {
      const argsRaw = call.function?.arguments ?? ''
      let args = null
      let output
      let meta = null
      let callError = null
      const s = performance.now()
      send('tool_start', { step, toolCallId: call.id, name: call.function?.name, argsRaw }, s)
      try {
        args = argsRaw.trim() === '' ? {} : JSON.parse(argsRaw)
      } catch (e) {
        callError = 'BAD_ARGUMENTS'
        output = `Error (BAD_ARGUMENTS): the arguments are not valid JSON (${e.message}). Send {"path": "/index.md"}.`
      }
      if (!callError && call.function?.name !== toolName) {
        callError = 'UNKNOWN_TOOL'
        output = `Error (UNKNOWN_TOOL): there is no tool named ${call.function?.name}. Use ${toolName}.`
      }
      if (!callError) {
        const result = tool.run(args)
        output = result.output
        meta = result.meta
        callError = result.meta.error
      }
      const e = performance.now()
      send('tool_end', {
        step, toolCallId: call.id, name: call.function?.name, args, argsRaw,
        startMs: offset(s), startAt: isoOf(s), durationMs: Math.round((e - s) * 10) / 10,
        output, outputChars: output.length, meta, error: callError,
      }, e)
      messages.push({ role: 'tool', tool_call_id: call.id, content: output })
    }
  }

  const end = performance.now()
  send('run_end', { stopReason, finalAnswer, error, wallMs: Math.round((end - t0) * 10) / 10, endedAt: isoOf(end) }, end)
  return { stopReason, finalAnswer, error }
}
