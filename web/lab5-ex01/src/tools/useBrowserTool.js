import { useEffect, useState } from 'react'

export function modelContext() {
  if (typeof document.modelContext?.registerTool === 'function') {
    return { api: document.modelContext, legacy: false }
  }
  const api = navigator.modelContext
  if (typeof api?.registerTool === 'function' && typeof api.unregisterTool === 'function') {
    return { api, legacy: true }
  }
  return null
}

export function textResult(value) {
  return { content: [{ type: 'text', text: JSON.stringify(value) }] }
}

export function useBrowserTool(definition, ready = true) {
  const [status, setStatus] = useState('unavailable')

  useEffect(() => {
    const context = ready && modelContext()
    if (!context) return
    const { api, legacy } = context
    const lifetime = new AbortController()
    let registered = false
    const tool = {
      ...definition,
      async execute(input, client) {
        lifetime.signal.throwIfAborted()
        const signal = client?.signal
          ? AbortSignal.any([client.signal, lifetime.signal])
          : lifetime.signal
        signal.throwIfAborted()
        return definition.execute(input, client, signal)
      },
    }
    function fail() {
      registered = false
      if (!lifetime.signal.aborted) setStatus('error')
    }

    try {
      const registration = legacy
        ? api.registerTool(tool)
        : api.registerTool(tool, { signal: lifetime.signal })
      registered = true
      setStatus('ready')
      Promise.resolve(registration).catch(fail)
    } catch {
      fail()
    }

    return () => {
      lifetime.abort()
      if (legacy && registered) api.unregisterTool(definition.name)
    }
  }, [definition, ready])

  return ready ? status : 'unavailable'
}
