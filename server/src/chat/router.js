import { Router } from 'express'
import { publicMessage, roomChannel, roomPattern } from './message.js'

const messageLimit = 10
const windowMs = 60_000

export function createChatRouter({ Message, verifyToken, authorizeChannel, now = Date.now }) {
  const router = Router()
  let activeWindow = -1
  const counts = new Map()

  router.use(async (req, res, next) => {
    const match = /^Bearer ([^\s]+)$/i.exec(req.get('Authorization') ?? '')
    if (!match) return res.status(401).json({ error: 'Sign in required.' })
    try {
      req.chatUser = await verifyToken(match[1])
      if (!req.chatUser?.uid) return res.status(401).json({ error: 'Invalid token.' })
    } catch {
      return res.status(401).json({ error: 'Invalid token.' })
    }
    next()
  })

  function validRoom(req, res, next) {
    if (!roomPattern.test(req.params.roomId)) return res.status(400).json({ error: 'Invalid room.' })
    next()
  }

  router.get('/rooms/:roomId/messages', validRoom, async (req, res) => {
    const rows = await Message.find({ roomId: req.params.roomId })
      .sort({ createdAt: -1, _id: -1 }).limit(100).lean()
    res.json(rows.reverse().map(publicMessage))
  })

  router.post('/rooms/:roomId/messages', validRoom, async (req, res) => {
    const text = typeof req.body?.text === 'string' ? req.body.text.trim() : ''
    if (!text || text.length > 500 || Object.keys(req.body).length !== 1) {
      return res.status(400).json({ error: 'Send only text with 1–500 characters.' })
    }

    const { uid, name } = req.chatUser
    const time = now()
    const minute = Math.floor(time / windowMs)
    if (minute !== activeWindow) {
      counts.clear()
      activeWindow = minute
    }
    const count = counts.get(uid) ?? 0
    if (count >= messageLimit) {
      res.set('Retry-After', String(Math.ceil(((minute + 1) * windowMs - time) / 1000)))
      return res.status(429).json({ error: 'Message rate limit reached.' })
    }
    counts.set(uid, count + 1)

    const inserted = await Message.create({
      roomId: req.params.roomId,
      senderUid: uid,
      senderName: typeof name === 'string' ? name.trim().slice(0, 100) || 'Thành viên' : 'Thành viên',
      text,
    })
    return res.status(201).json(publicMessage(inserted))
  })

  router.post('/pusher/auth', (req, res) => {
    const { socket_id: socketId, channel_name: channelName } = req.body ?? {}
    const roomId = typeof channelName === 'string' && channelName.startsWith('private-room-')
      ? channelName.slice('private-room-'.length)
      : ''
    if (typeof socketId !== 'string' || !/^\d{1,20}\.\d{1,20}$/.test(socketId) || !roomPattern.test(roomId)) {
      return res.status(400).json({ error: 'Invalid socket or room channel.' })
    }
    return res.json(authorizeChannel(socketId, roomChannel(roomId)))
  })

  return router
}
