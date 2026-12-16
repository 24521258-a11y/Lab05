import { Schema } from 'mongoose'

const textField = (maxlength) => ({ type: String, required: true, trim: true, maxlength })

const schema = new Schema({
  title: textField(120),
  player: textField(80),
  tag: textField(60),
  tournamentStage: textField(80),
  description: textField(400),
  videoUrl: { ...textField(200), match: /^\/media\/[a-z0-9._-]+\.webm$/i },
  syncOffsetMs: { type: Number, default: null },
  fps: { type: Number, required: true, min: 1, max: 240, validate: Number.isInteger },
  verticalRecoilDeg: { type: Number, required: true, min: 0, max: 90 },
  endorsements: { type: Number, required: true, default: 0, min: 0, validate: Number.isSafeInteger },
}, { timestamps: true, versionKey: false })

export function reelModel(connection) {
  return connection.model('Reel', schema)
}
