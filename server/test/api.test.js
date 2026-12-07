import assert from 'node:assert/strict'
import { once } from 'node:events'
import { after, before, test } from 'node:test'
import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { createApp } from '../src/app.js'
import { reelModel } from '../src/reel.js'
import { seedReels } from '../src/seed.js'

const firstId = '000000000000000000000001'
let mongo
let connection
let Reel
let server
let url

before(async () => {
  mongo = await MongoMemoryServer.create({ binary: { version: '7.0.24' } })
  connection = await mongoose.createConnection(mongo.getUri('lab05_test')).asPromise()
  Reel = reelModel(connection)
  assert.equal(await seedReels(Reel), 15)
  server = createApp(Reel).listen(0, '127.0.0.1')
  await once(server, 'listening')
  url = `http://127.0.0.1:${server.address().port}/api/v2/reels`
})

after(async () => {
  if (server) await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()))
  await connection?.close()
  await mongo?.stop()
})

test('lists and retrieves seeded documents and repeat seed inserts nothing', async () => {
  const response = await fetch(url)
  assert.equal(response.status, 200)
  const rows = await response.json()
  assert.equal(rows.length, 15)
  assert.ok(rows[0].endorsements >= rows.at(-1).endorsements)
  const single = await fetch(`${url}/${firstId}`)
  assert.equal((await single.json()).title, 'Trace 01')
  assert.equal(await seedReels(Reel), 0)
  assert.equal(await Reel.countDocuments(), 15)
})

test('validates IDs and bodies and returns 404 for missing documents', async () => {
  for (const [path, options, status] of [
    ['/bad', {}, 400],
    ['/ffffffffffffffffffffffff', {}, 404],
    ['/ffffffffffffffffffffffff/endorse', { method: 'PATCH' }, 404],
    [`/${firstId}/endorse`, { method: 'PATCH', body: 'x' }, 400],
    [`/${firstId}/endorse`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: '{' }, 400],
    [`/${firstId}/endorse`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: '{"endorsements":100}' }, 400],
  ]) {
    const response = await fetch(url + path, options)
    assert.equal(response.status, status)
    assert.equal(typeof (await response.json()).error, 'string')
  }
})

test('concurrent PATCH returns distinct increments and seed preserves the result', async () => {
  const beforeCount = (await Reel.findById(firstId)).endorsements
  const writes = await Promise.all(Array.from({ length: 40 }, async () => {
    const response = await fetch(`${url}/${firstId}/endorse`, { method: 'PATCH' })
    assert.equal(response.status, 200)
    return (await response.json()).endorsements
  }))
  assert.deepEqual(writes.sort((a, b) => a - b), Array.from({ length: 40 }, (_, i) => beforeCount + i + 1))
  assert.equal(await seedReels(Reel), 0)
  assert.equal((await Reel.findById(firstId)).endorsements, beforeCount + 40)
  const empty = await fetch(`${url}/${firstId}/endorse`, {
    method: 'PATCH', headers: { 'content-type': 'application/json' }, body: '{}',
  })
  assert.equal((await empty.json()).endorsements, beforeCount + 41)
})

test('database exception returns a sanitized JSON error', async () => {
  const broken = createApp({ find() { throw new Error('internal database details') } }, {
    logger: { error() {} },
  }).listen(0, '127.0.0.1')
  await once(broken, 'listening')
  try {
    const response = await fetch(`http://127.0.0.1:${broken.address().port}/api/v2/reels`)
    assert.equal(response.status, 500)
    assert.deepEqual(await response.json(), { error: 'Unable to process the request.' })
  } finally {
    await new Promise((resolve) => broken.close(resolve))
  }
})
