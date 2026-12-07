import { applicationDefault, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import Pusher from 'pusher'

export function createChatServices(env = process.env) {
  const vars = ['FIREBASE_PROJECT_ID', 'PUSHER_APP_ID', 'PUSHER_KEY', 'PUSHER_SECRET', 'PUSHER_CLUSTER']
  const missing = vars.filter((key) => !env[key])
  if (missing.length) throw new Error(`Missing chat configuration: ${missing.join(', ')}`)
  const firebase = initializeApp({
    credential: applicationDefault(), projectId: env.FIREBASE_PROJECT_ID,
  })
  const pusher = new Pusher({
    appId: env.PUSHER_APP_ID,
    key: env.PUSHER_KEY,
    secret: env.PUSHER_SECRET,
    cluster: env.PUSHER_CLUSTER,
    useTLS: true,
    timeout: 5000,
  })
  return {
    verifyToken: (token) => getAuth(firebase).verifyIdToken(token, true),
    authorizeChannel: (id, channel) => pusher.authorizeChannel(id, channel),
    broadcast: (channel, event, message) => pusher.trigger(channel, event, message),
  }
}
