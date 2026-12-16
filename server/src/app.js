import cors from 'cors'
import express from 'express'

const idPattern = /^[a-f\d]{24}$/i

export function createApp(Reel, { clientOrigin = 'http://localhost:5173', logger = console, chatRouter, sign } = {}) {
  const app = express()
  app.disable('x-powered-by')
  app.use(cors({ origin: clientOrigin, methods: ['GET', 'PATCH', 'POST'] }))
  app.use(express.json({ limit: '4kb' }))
  if (chatRouter) app.use('/api/chat', chatRouter)

  function validateId(req, res, next) {
    if (!idPattern.test(req.params.id)) return res.status(400).json({ error: 'Invalid reel ID.' })
    next()
  }

  function sendReel(res, reel) {
    if (!reel) return res.status(404).json({ error: 'Reel not found.' })
    return res.json(reel)
  }

  app.get('/api/v2/reels', async (_req, res) => {
    const reels = await Reel.find().sort({ createdAt: -1, endorsements: -1, _id: 1 }).lean()
    res.json(reels)
  })

  app.get('/api/v2/reels/:id', validateId, async (req, res) => {
    sendReel(res, await Reel.findById(req.params.id).lean())
  })

  if (sign) {
    app.post('/api/v2/reels/:id/signatures', validateId, sign)
    app.patch('/api/v2/reels/:id/endorse', validateId, sign)
  }

  app.patch('/api/v2/reels/:id/endorse', validateId, async (req, res) => {
    const body = req.body
    const invalidBody = body !== undefined
      && (body === null || Array.isArray(body) || typeof body !== 'object' || Object.keys(body).length > 0)
    const unparsedBody = body === undefined
      && (Number(req.get('Content-Length') ?? 0) > 0 || req.get('Transfer-Encoding'))
    if (invalidBody || unparsedBody) {
      return res.status(400).json({ error: 'Send an empty body.' })
    }

    const updated = await Reel.findByIdAndUpdate(
      req.params.id,
      { $inc: { endorsements: 1 } },
      { new: true },
    ).lean()
    return sendReel(res, updated)
  })

  app.use((_req, res) => res.status(404).json({ error: 'Route not found.' }))
  app.use((error, _req, res, _next) => {
    if (error.status === 400 || error.status === 413) {
      return res.status(400).json({ error: 'Invalid request body.' })
    }
    logger.error(error)
    return res.status(500).json({ error: 'Unable to process the request.' })
  })
  return app
}
