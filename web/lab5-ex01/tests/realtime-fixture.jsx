import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { useRealtimeRoom } from '../src/chat/useRealtimeRoom.js'

const sessions = new Set()
let opened = 0
let delivered = 0
function connect() {
  const handlers = new Map()
  const client = {
    connection: { bind() {}, unbind() {} },
    subscribe: () => ({
      bind: (event, handler) => handlers.set(event, handler),
      unbind: (event) => handlers.delete(event),
    }),
    unsubscribe() {},
    disconnect() { sessions.delete(client) },
    receive: (message) => handlers.get('chat-message')?.(message),
  }
  sessions.add(client)
  opened++
  return client
}
function Room({ id }) {
  const [messages, setMessages] = useState([])
  useRealtimeRoom(id, connect, (message) => {
    delivered++
    setMessages((rows) => [...rows, message])
  }, () => {})
  return <output aria-label="Received">{messages.length}</output>
}
function Fixture() {
  const [room, setRoom] = useState('lobby')
  const [stats, setStats] = useState('')
  function send() {
    for (let index = 0; index < 20; index++) {
      for (const client of sessions) client.receive(index)
    }
    setStats(`${sessions.size}:${opened}:${delivered}`)
  }
  return <>
    <button onClick={send}>Send twenty</button>
    <button onClick={() => setRoom('next')}>Switch</button>
    <button onClick={() => setRoom(null)}>Unmount</button>
    {room && <Room id={room} />}
    <output aria-label="Sockets">{stats}</output>
  </>
}
createRoot(document.getElementById('root')).render(<StrictMode><Fixture /></StrictMode>)
