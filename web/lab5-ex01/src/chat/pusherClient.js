import Pusher from 'pusher-js'
import { chatRequest } from './chatApi.js'

export function pusherConfigured() {
  return Boolean(import.meta.env.VITE_PUSHER_KEY && import.meta.env.VITE_PUSHER_CLUSTER)
}

export function connectPusher(user, signal, {
  key = import.meta.env.VITE_PUSHER_KEY,
  cluster = import.meta.env.VITE_PUSHER_CLUSTER,
} = {}) {
  return new Pusher(key, {
    cluster,
    forceTLS: true,
    enabledTransports: ['ws', 'wss'],
    disableStats: true,
    channelAuthorization: {
      customHandler({ socketId, channelName }, done) {
        chatRequest(user, 'pusher/auth', {
          method: 'POST', body: { socket_id: socketId, channel_name: channelName }, signal,
        }).then((data) => done(null, data), (error) => done(error, null))
      },
    },
  })
}
