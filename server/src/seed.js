import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import mongoose from 'mongoose'
import { mongoUri } from './config.js'
import { reelModel } from './reel.js'

const fixture = new URL('../../web/lab5-ex01/src/data/reels.json', import.meta.url)

export async function seedReels(Reel) {
  const rows = JSON.parse(await readFile(fixture, 'utf8'))
  const date = new Date('2026-09-01T00:00:00.000Z')
  const operations = await Promise.all(rows.map(async (row) => {
    const doc = new Reel({ ...row, createdAt: date, updatedAt: date })
    await doc.validate()
    const { _id, ...fields } = doc.toObject()
    return {
      updateOne: {
        filter: { _id },
        update: { $setOnInsert: fields },
        upsert: true,
        timestamps: false,
      },
    }
  }))
  const result = await Reel.bulkWrite(operations, { timestamps: false })
  return result.upsertedCount
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const connection = await mongoose.createConnection(mongoUri, { serverSelectionTimeoutMS: 5000 }).asPromise()
  try {
    console.log(`Inserted ${await seedReels(reelModel(connection))} demo reels.`)
  } finally {
    await connection.close()
  }
}
