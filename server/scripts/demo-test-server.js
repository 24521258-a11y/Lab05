import { once } from 'node:events'
import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { createApp } from '../src/app.js'
import { reelModel } from '../src/reel.js'
import { seedReels } from '../src/seed.js'

const mongo = await MongoMemoryServer.create({ binary: { version: '7.0.24' } })
const connection = await mongoose.createConnection(mongo.getUri('lab05_browser')).asPromise()
const Reel = reelModel(connection)
await seedReels(Reel)
const server = createApp(Reel).listen(Number(process.env.PORT ?? 4402), '127.0.0.1')
try {
  await once(server, 'listening')
} catch (error) {
  await connection.close()
  await mongo.stop()
  throw error
}

console.log(`Isolated reels API ready on ${server.address().port}.`)
function stop() {
  server.close(async () => {
    await connection.close()
    await mongo.stop()
  })
}
process.once('SIGINT', stop)
process.once('SIGTERM', stop)
