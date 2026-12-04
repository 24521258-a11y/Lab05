import mongoose from 'mongoose'
import { once } from 'node:events'
import { createApp } from './app.js'
import { clientOrigin, mongoUri, port } from './config.js'
import { reelModel } from './reel.js'

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.')
}

const connection = await mongoose.createConnection(mongoUri, { serverSelectionTimeoutMS: 5000 }).asPromise()
const server = createApp(reelModel(connection), { clientOrigin }).listen(port, '127.0.0.1')
try {
  await once(server, 'listening')
} catch (error) {
  await connection.close()
  throw error
}
console.log(`Reels API available at http://127.0.0.1:${port}/api/v2/reels`)

function stop() {
  server.close(async (error) => {
    await connection.close()
    if (error) {
      console.error(error)
      process.exitCode = 1
    }
  })
}

process.once('SIGTERM', stop)
process.once('SIGINT', stop)
