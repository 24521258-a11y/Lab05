import { textResult } from './useBrowserTool.js'

export function supportTool(roomId, { confirm, send }) {
  return {
    name: 'sendSupportMessage',
    description: 'Đề xuất gửi một tin nhắn vào phòng hiện tại. Người dùng phải xác nhận nội dung trước khi gửi.',
    inputSchema: {
      type: 'object',
      properties: {
        roomId: { type: 'string', enum: [roomId] },
        message: { type: 'string', minLength: 1, maxLength: 500 },
      },
      required: ['roomId', 'message'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, consequentialHint: true },
    async execute(input, client, signal) {
      if (!input || Object.keys(input).length !== 2 || input.roomId !== roomId
          || typeof input.message !== 'string' || !input.message.trim() || input.message.length > 500) {
        throw new Error('Invalid message or room.')
      }
      const text = input.message.trim()
      let decision
      const ask = () => (decision ??= confirm({ roomId, text }, signal))
      if (typeof client?.requestUserInteraction === 'function') {
        if (await client.requestUserInteraction(ask) !== true) throw new Error('Action canceled.')
      } else if (typeof client?.requestUserInput === 'function') {
        const answer = await client.requestUserInput({ mode: 'interactive', signal }, ask)
        if (answer?.action !== 'accept') throw new Error('Action canceled.')
      } else {
        await ask()
      }
      // A browser response alone is insufficient if the application's dialog never approved the text.
      if (!decision || await decision !== true) throw new Error('Action canceled.')
      signal.throwIfAborted()
      const saved = await send(text, signal)
      return textResult({ _id: saved._id, roomId: saved.roomId, createdAt: saved.createdAt })
    },
  }
}
