import { signatureService } from './signatures.js'
import mongoose from 'mongoose'
import { once } from 'node:events'
import { createApp } from './app.js'
import { clientOrigin, mongoUri, port } from './config.js'
import { createChatRouter } from './chat/router.js'
import { createChatServices } from './chat/services.js'
import { startMessageStream } from './chat/stream.js'
import { messageModel } from './chat/message.js'
import { reelModel } from './reel.js'

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.')
}

const connection = await mongoose.createConnection(mongoUri, { serverSelectionTimeoutMS: 5000 }).asPromise()
let server
let closeStream
try {
  const Reel = reelModel(connection)
  let sign
  let chatRouter
  if (process.env.CHAT_ENABLED === 'true') {
    const Message = messageModel(connection)
    const services = createChatServices()
    sign = await signatureService(Reel, services.verifyToken)
    closeStream = await startMessageStream(Message, services.broadcast)
    chatRouter = createChatRouter({ Message, ...services })
  }
  server = createApp(Reel, { clientOrigin, chatRouter, sign }).listen(port, '127.0.0.1')
  await once(server, 'listening')
} catch (error) {
  await closeStream?.()
  await connection.close()
  throw error
}
console.log(`Reels API available at http://127.0.0.1:${port}/api/v2/reels`)

function stop() {
  server.close(async (error) => {
    await closeStream?.()
    await connection.close()
    if (error) {
      console.error(error)
      process.exitCode = 1
    }
  })
}

process.once('SIGTERM', stop)
process.once('SIGINT', stop)
