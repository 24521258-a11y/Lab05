import { Schema } from 'mongoose'

export const roomPattern = /^[a-z0-9][a-z0-9-]{0,39}$/

const schema = new Schema({
  roomId: { type: String, required: true, match: roomPattern },
  senderUid: { type: String, required: true, maxlength: 128 },
  senderName: { type: String, required: true, maxlength: 100, trim: true },
  role: { type: String, required: true, enum: ['member'], default: 'member' },
  text: { type: String, required: true, minlength: 1, maxlength: 500, trim: true },
}, { timestamps: true, versionKey: false })
schema.index({ roomId: 1, createdAt: -1, _id: -1 })

export function messageModel(connection) {
  return connection.model('Message', schema)
}

export function publicMessage(message) {
  return {
    _id: String(message._id),
    roomId: message.roomId,
    senderName: message.senderName,
    role: message.role,
    text: message.text,
    createdAt: message.createdAt,
  }
}

export function roomChannel(roomId) {
  return `private-room-${roomId}`
}
