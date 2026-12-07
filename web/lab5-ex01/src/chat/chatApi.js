export const roomPattern = /^[a-z0-9][a-z0-9-]{0,39}$/

export async function chatRequest(user, path, { method = 'GET', body, signal } = {}) {
  const token = await user.getIdToken()
  const response = await fetch(`/api/chat/${path}`, {
    method,
    signal,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  if (!response.ok) throw new Error(`API HTTP ${response.status}.`)
  return response.json()
}

export function readMessages(user, roomId, signal) {
  return chatRequest(user, `rooms/${encodeURIComponent(roomId)}/messages`, { signal })
}

export function postMessage(user, roomId, text, signal) {
  return chatRequest(user, `rooms/${encodeURIComponent(roomId)}/messages`, {
    method: 'POST', body: { text }, signal,
  })
}
