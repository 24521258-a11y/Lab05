const endpoint = '/api/v2/reels'

async function request(url, options) {
  const response = await fetch(url, options)
  if (!response.ok) throw new Error(`Máy chủ trả HTTP ${response.status}.`)
  return response.json()
}

export function getReels(signal) {
  return request(endpoint, { signal })
}

export function endorseReel(id) {
  return request(`${endpoint}/${encodeURIComponent(id)}/endorse`, { method: 'PATCH' })
}
