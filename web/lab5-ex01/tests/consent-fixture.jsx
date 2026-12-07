import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import ChatRoom from '../src/chat/ChatRoom.jsx'
import { connectPusher } from '../src/chat/pusherClient.js'
import '../src/styles.css'

const user = { getIdToken: async () => 'test-user-token' }
function connect(signal) {
  if (new URLSearchParams(location.search).has('protocol')) {
    return connectPusher(user, signal, { key: 'lab05-test', cluster: 'mt1' })
  }
  return {
    connection: { bind() {}, unbind() {} },
    subscribe: () => ({
      bind(event, callback) {
        if (event === 'pusher:subscription_succeeded') queueMicrotask(callback)
      },
      unbind() {},
    }),
    unsubscribe() {},
    disconnect() {},
  }
}

function Fixture() {
  const [room, setRoom] = useState('lobby')
  window.switchRoom = () => setRoom('next')
  return <main className="desk"><ChatRoom key={room} user={user} roomId={room} connect={connect} /></main>
}
createRoot(document.getElementById('root')).render(<StrictMode><Fixture /></StrictMode>)
