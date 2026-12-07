import { setTimeout as delay } from 'node:timers/promises'
import { publicMessage, roomChannel } from './message.js'

export async function startMessageStream(Message, broadcast, { logger = console, retryMs = 1000 } = {}) {
  await Message.init()
  const hello = await Message.db.db.command({ hello: 1 })
  if (!hello.setName && hello.msg !== 'isdbgrid') {
    throw new Error('Chat requires a MongoDB replica set or sharded cluster.')
  }
  const startAtOperationTime = hello.operationTime ?? hello.$clusterTime?.clusterTime
  const collection = Message.db.db.collection(Message.collection.name)
  const pipeline = [{ $match: { operationType: 'insert' } }]
  const controller = new AbortController()
  let stream
  let resumeAfter
  let lastSeen
  let opened = false
  const { promise: ready, resolve, reject } = Promise.withResolvers()

  async function deliver(event) {
    const message = publicMessage(event.fullDocument)
    await broadcast(roomChannel(message.roomId), 'chat-message', message)
    resumeAfter = event._id
    lastSeen = event.clusterTime
  }

  async function follow() {
    while (!controller.signal.aborted) {
      const options = resumeAfter ? { resumeAfter } : { startAtOperationTime: lastSeen ?? startAtOperationTime }
      try {
        stream = collection.watch(pipeline, { ...options, maxAwaitTimeMS: 500 })
        const first = await stream.tryNext()
        opened = true
        resolve()
        if (first && !controller.signal.aborted) await deliver(first)
        for await (const event of stream) {
          if (controller.signal.aborted) break
          await deliver(event)
        }
      } catch (error) {
        if (controller.signal.aborted) break
        if (!opened) {
          reject(error)
          break
        }
        if (error.code === 286) {
          // An expired oplog token cannot resume. Clients reconcile with GET after reconnecting.
          resumeAfter = undefined
          const current = await Message.db.db.command({ hello: 1 }).catch(() => null)
          lastSeen = current?.operationTime ?? lastSeen
        }
        logger.error('Chat change stream retry:', error.message)
      } finally {
        await stream?.close().catch(() => {})
        stream = undefined
      }
      await delay(retryMs, undefined, { signal: controller.signal }).catch(() => {})
    }
  }
  const task = follow()
  try {
    await ready
  } catch (error) {
    controller.abort()
    await task
    throw error
  }
  return async function close() {
    controller.abort()
    await stream?.close().catch(() => {})
    await task
  }
}
