import records from '../data/reels.json'
import { textResult } from './useBrowserTool.js'

export function searchClips(player, rows = records) {
  if (typeof player !== 'string' || player.length > 80) throw new Error('Invalid player filter.')
  const target = player.trim().toLowerCase()
  return rows.filter((item) => !target || item.player.toLowerCase() === target)
    .map(({ _id, player, title, tag, fps, videoUrl }) => ({ _id, player, title, tag, fps, videoUrl }))
}

export const evidenceTool = {
  name: 'searchEvidenceClips',
  description: 'Tìm clip Reels minh họa theo tên người chơi. Chuỗi rỗng trả tất cả clip.',
  inputSchema: {
    type: 'object',
    properties: { player: { type: 'string', maxLength: 80 } },
    required: ['player'],
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true },
  async execute(input) {
    if (!input || Object.keys(input).length !== 1) throw new Error('Expected only player.')
    return textResult({ clips: searchClips(input.player) })
  },
}
