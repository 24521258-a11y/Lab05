import test from 'node:test'
import assert from 'node:assert/strict'
import mongoose from 'mongoose'
import { MongoMemoryReplSet } from 'mongodb-memory-server'
import { signatureService } from '../src/signatures.js'
import { createApp } from '../src/app.js'
import { reelModel } from '../src/reel.js'
import { seedReels } from '../src/seed.js'
import { once } from 'node:events'

test('one authenticated vote across both routes, rollback on missing reel', async t => {
  const db = await MongoMemoryReplSet.create({ replSet: { count: 1 } })
  t.after(() => db.stop())
  const connection = await mongoose.createConnection(db.getUri()).asPromise()
  t.after(() => connection.close())
  const Reel = reelModel(connection)
  await seedReels(Reel)
  const sign = await signatureService(Reel, async uid => ({ uid }))
  const server = createApp(Reel, { sign }).listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  const base = 'http://127.0.0.1:' + server.address().port + '/api/v2/reels/'
  const id = '000000000000000000000001'
  function vote(user, index = 0, target = id) {
    return fetch(base + target + (index % 2 ? '/endorse' : '/signatures'), {
      method: index % 2 ? 'PATCH' : 'POST',
      headers: user ? { Authorization: 'Bearer ' + user } : {},
    }).then(response => response.status)
  }
  assert.equal(await vote(), 401)
  const statuses = await Promise.all(Array.from({ length: 10 }, (_, i) => vote('alice', i)))
  assert.equal(statuses.filter(code => code === 200).length, 1)
  assert.equal(statuses.filter(code => code === 409).length, 9)
  assert.equal(await vote('bob'), 200)
  assert.equal((await Reel.findById(id)).endorsements, 2)
  assert.equal(await vote('alice', 0, 'f'.repeat(24)), 404)
  assert.equal(await connection.model('AppealSignature').countDocuments(), 2)
})
