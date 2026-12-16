import { useRef, useState } from 'react'
import ChatRoom from './ChatRoom.jsx'

const rooms = { appeal: 'Community Appeal Hub', debate: 'Hẹn Hò Nhưng Không Yêu' }

export default function Rooms({ user, connect }) {
  const drawer = useRef(null)
  const [room, switchRoom] = useState('appeal')
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState({ appeal: [], debate: [] })
  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const text = form.elements.message.value.trim()
    if (!text) return
    const entry = { id: crypto.randomUUID(), text }
    setMessages(current => ({ ...current, [room]: [...current[room], entry] }))
    form.reset()
  }
  return <section className="rooms">
    <button ref={drawer} className="drawer" aria-controls="channels" aria-expanded={open}
      onClick={() => setOpen(!open)}>Chọn phòng</button>
    <div className="room-grid">
      <div id="channels" data-open={open}>
        {Object.entries(rooms).map(([id, name]) =>
          <button key={id} aria-pressed={id === room} onClick={() => {
            switchRoom(id)
            setOpen(false)
            if (open) drawer.current.focus()
          }}>{name}</button>)}
      </div>
      <div>
        <h2>{rooms[room]}</h2>
        {user ? <ChatRoom key={user.uid + room} user={user} connect={connect} roomId={room} />
          : <section key={room} className="chat-room">
            <p>Thử trên máy · Tin nhắn chỉ hiển thị trong trang này.</p>
            <ol role="log" aria-label="Tin nhắn mẫu" aria-live="polite" className="chat-messages">
              {messages[room].map(entry => <li key={entry.id}>{entry.text}</li>)}
            </ol>
            <form onSubmit={submit}>
              <label htmlFor="message">Tin nhắn</label>
              <textarea name="message" id="message" maxLength={500} required />
              <button>Gửi thử</button>
            </form>
          </section>}
      </div>
    </div>
  </section>
}
