import SupportTools from '../tools/SupportTools.jsx'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { postMessage, readMessages } from './chatApi.js'
import { useRealtimeRoom } from './useRealtimeRoom.js'

function messagesReducer(messages, rows) {
  const map = new Map(messages.map((message) => [message._id, message]))
  for (const message of rows) {
    if (typeof message?._id === 'string') map.set(message._id, message)
  }
  return [...map.values()].sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a._id.localeCompare(b._id))
}

export default function ChatRoom({ roomId, user, connect }) {
  const [messages, mergeMessages] = useReducer(messagesReducer, [])
  const [connection, setConnection] = useState('connecting')
  const [error, setError] = useState('')
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState(false)
  useRealtimeRoom(roomId, connect, (message) => mergeMessages([message]), setConnection)

  useEffect(() => {
    if (connection !== 'ready') return
    const controller = new AbortController()
    readMessages(user, roomId, controller.signal).then((rows) => {
      if (!controller.signal.aborted) mergeMessages(rows)
    }).catch((error) => {
      if (!controller.signal.aborted) setError(error.message)
    })
    return () => controller.abort()
  }, [roomId, user, connection])

  const send = useCallback(async (text, signal) => {
    const saved = await postMessage(user, roomId, text, signal)
    mergeMessages([saved])
    return saved
  }, [user, roomId])

  async function submit(event) {
    event.preventDefault()
    if (pending || !draft.trim()) return
    setPending(true)
    setError('')
    try {
      await send(draft.trim())
      setDraft('')
    } catch (reason) {
      setError(reason.message)
    } finally {
      setPending(false)
    }
  }

  return (
    <section className="chat-room" aria-labelledby="room-heading">
      <h2 id="room-heading">Phòng {roomId}</h2>
      <p role="status">{{ connecting: 'Đang kết nối', ready: 'Đã kết nối', error: 'Không kết nối được' }[connection]}</p>
      <ol className="chat-messages" role="log" aria-label="Tin nhắn" aria-live="polite">
        {messages.map((message) => (
          <li key={message._id}><strong>{message.senderName}</strong> {message.text}</li>
        ))}
      </ol>
      <form onSubmit={submit}>
        <label htmlFor="chat-draft">Tin nhắn</label>
        <textarea id="chat-draft" required maxLength={500} value={draft}
          onChange={(event) => setDraft(event.target.value)} />
        <button type="submit" disabled={pending || !draft.trim()}>Gửi</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <SupportTools roomId={roomId} send={send} />
    </section>
  )
}
