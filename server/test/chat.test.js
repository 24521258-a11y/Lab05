import assert from 'node:assert/strict'
import { once } from 'node:events'
import { setTimeout as delay } from 'node:timers/promises'
import { test } from 'node:test'
import mongoose from 'mongoose'
import { MongoMemoryReplSet } from 'mongodb-memory-server'
import { createApp } from '../src/app.js'
import { messageModel } from '../src/chat/message.js'
import { createChatRouter } from '../src/chat/router.js'
import { startMessageStream } from '../src/chat/stream.js'

test('auth, protected private channels, rate limit, real MongoDB inserts and stream retry', { timeout: 60_000 }, async (t) => {
  const mongo = await MongoMemoryReplSet.create({ binary: { version: '7.0.24' }, replSet: { count: 1 } })
  t.after(() => mongo.stop())
  const connection = await mongoose.createConnection(mongo.getUri('lab05_chat_test')).asPromise()
  t.after(() => connection.close())
  const Message = messageModel(connection)
  const delivered = []
  let attempts = 0
  const close = await startMessageStream(Message, async (...event) => {
    attempts++
    if (attempts === 1) throw new Error('simulated transport outage')
    delivered.push(event)
  }, { logger: { error() {} }, retryMs: 20 })
  let now = 0
  const chatRouter = createChatRouter({
    Message,
    verifyToken: async (token) => {
      if (token !== 'test-id-token') throw new Error('invalid')
      return { uid: 'verified-user', name: 'Người dùng' }
    },
    authorizeChannel: (socket, channel) => ({ auth: `${socket}:${channel}` }),
    now: () => now,
  })
  const server = createApp(null, { chatRouter }).listen(0, '127.0.0.1')
  await once(server, 'listening')
  try {
    const base = `http://127.0.0.1:${server.address().port}/api/chat`
    const room = '/rooms/lobby/messages'
    const request = (path, { token = 'test-id-token', body } = {}) =>
      fetch(base + path, {
        method: body ? 'POST' : 'GET',
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
          ...(body ? { 'Content-Type': 'application/json' } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
      })

    const preflight = await fetch(base + room, {
      method: 'OPTIONS',
      headers: {
        Origin: 'http://localhost:5173',
        'Access-Control-Request-Method': 'POST',
        'Access-Control-Request-Headers': 'authorization,content-type',
      },
    })
    assert.match(preflight.headers.get('access-control-allow-methods'), /POST/)
    assert.equal((await request(room, { token: '' })).status, 401)
    assert.equal((await request(room, { token: 'bad' })).status, 401)
    assert.equal((await request('/rooms/INVALID/messages')).status, 400)
    assert.equal((await request(room, { body: { text: 'x', role: 'admin' } })).status, 400)
    assert.equal((await request('/pusher/auth', {
      body: { socket_id: '5.3', channel_name: 'public-lobby' },
    })).status, 400)
    const auth = await request('/pusher/auth', {
      body: { socket_id: '5.3', channel_name: 'private-room-lobby' },
    })
    assert.deepEqual(await auth.json(), { auth: '5.3:private-room-lobby' })

    const response = await request(room, { body: { text: '  Xin chào ' } })
    assert.equal(response.status, 201)
    const entry = await response.json()
    assert.equal(entry.text, 'Xin chào')
    assert.equal(entry.role, 'member')
    assert.equal((await Message.findById(entry._id)).senderUid, 'verified-user')
    assert.deepEqual(await (await request(room)).json(), [entry])

    for (let i = 0; i < 80 && !delivered.length; i++) await delay(25)
    assert.equal(attempts, 2)
    assert.equal(delivered[0][0], 'private-room-lobby')
    assert.equal(delivered[0][1], 'chat-message')
    assert.equal(delivered[0][2]._id, entry._id)

    for (let i = 0; i < 9; i++) assert.equal((await request(room, { body: { text: 'ok' } })).status, 201)
    const blocked = await request(room, { body: { text: 'over limit' } })
    assert.equal(blocked.status, 429)
    assert.ok(blocked.headers.get('retry-after'))
    now = 60_000
    assert.equal((await request(room, { body: { text: 'next window' } })).status, 201)
  } finally {
    await new Promise((resolve) => server.close(resolve))
    await close()
  }
})
