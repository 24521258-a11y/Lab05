import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router'
import ThemeToggle from '../components/ThemeToggle.jsx'
import { createAuthSession } from './firebase.js'
import { connectPusher, pusherConfigured } from './pusherClient.js'
import Rooms from './Rooms.jsx'
import './chat.css'

export default function ChatPage() {
  const [session] = useState(createAuthSession)
  const [user, setUser] = useState()
  const [error, setError] = useState('')
  useEffect(() => session?.subscribe(setUser, (reason) => setError(reason.message)), [session])
  const connect = useCallback((signal) => connectPusher(user, signal), [user])

  function run(action) {
    setError('')
    session[action]().catch((reason) => setError(reason.message))
  }

  return (
    <main className="desk chat">
      <nav aria-label="Điều hướng"><Link to="/">Evidence Desk</Link> · <Link to="/homework">Kho video</Link></nav>
      <h1>Chat trực tiếp</h1>
      <ThemeToggle />
      {!session || !pusherConfigured()
        ? <><p role="status">Cần cấu hình Firebase và Pusher để chạy chat.</p><Rooms /></>
        : user === undefined
          ? <p role="status">Đang kiểm tra đăng nhập</p>
          : user
            ? <>
              <button type="button" onClick={() => run('signOut')}>Đăng xuất</button>
              <Rooms key={user.uid} user={user} connect={connect} />
            </>
            : <button type="button" onClick={() => run('signIn')}>Đăng nhập Google</button>}
      {error && <p role="alert">{error}</p>}
    </main>
  )
}
