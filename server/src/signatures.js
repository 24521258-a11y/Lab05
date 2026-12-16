import { createHash } from 'node:crypto'
import { Schema } from 'mongoose'

export async function signatureService(Reel, verifyToken) {
  const schema = new Schema({
    reelId: { type: Schema.Types.ObjectId, required: true },
    voterHash: { type: String, required: true },
  }, { timestamps: true })
  schema.index({ reelId: 1, voterHash: 1 }, { unique: true })
  const Signature = Reel.db.model('AppealSignature', schema)
  await Signature.init()
  return async (req, res) => {
    const token = /^Bearer (\S+)$/i.exec(req.get('Authorization') || '')?.[1]
    let uid
    try {
      if (token) uid = (await verifyToken(token)).uid
    } catch {
      return res.sendStatus(401)
    }
    if (!uid) return res.sendStatus(401)
    const reelId = req.params.id
    const voterHash = createHash('sha256').update(uid).digest('hex')
    try {
      const updated = await Reel.db.transaction(async session => {
        await Signature.create([{ reelId, voterHash }], { session })
        const row = await Reel.findByIdAndUpdate(reelId, { $inc: { endorsements: 1 } },
          { new: true, session }).lean()
        if (!row) throw Object.assign(new Error('Missing reel'), { status: 404 })
        return row
      })
      res.json(updated)
    } catch (error) {
      if (error.code === 11000) return res.sendStatus(409)
      if (error.status === 404) return res.sendStatus(404)
      throw error
    }
  }
}
