import Review from './tools/Review.jsx'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import ReelsFeed from './components/ReelsFeed.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import { createAuthSession } from './chat/firebase.js'
import { getReels } from './state/reelsApi.js'
import fixtures from './data/reels.json'
import './homework.css'

const live = import.meta.env.VITE_REELS_API === 'true'
const session = live && createAuthSession()

function Filter({ label, field, rows, value, change }) {
  const options = [...new Set(rows.map(row => row[field]))]
  return <label>{label}
    <select value={value} onChange={event => change(event.target.value)}>
      <option value="">Tất cả</option>
      {options.map(option => <option key={option}>{option}</option>)}
    </select>
  </label>
}

export default function Homework() {
  const [rows, setRows] = useState(live ? [] : fixtures)
  const [player, setPlayer] = useState('')
  const [stage, setStage] = useState('')
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')
  const reads = useRef([])
  const [draft, save] = useState('')
  const [signed, setSigned] = useState([])
  useEffect(() => {
    if (!live) return
    const controller = new AbortController()
    getReels(controller.signal).then(setRows).catch(reason => {
      if (!controller.signal.aborted) setError(reason.message)
    })
    const unsubscribe = session && session.subscribe(setUser, reason => setError(reason.message))
    return () => {
      controller.abort()
      if (unsubscribe) unsubscribe()
    }
  }, [])
  const filtered = useMemo(() => rows.filter(row => (!player || row.player === player)
    && (!stage || row.tournamentStage === stage)), [rows, player, stage])

  async function endorse(id) {
    if (live) {
      if (!user) throw new Error('Hãy đăng nhập để ký.')
      const token = await user.getIdToken()
      const response = await fetch('/api/v2/reels/' + id + '/signatures', {
        method: 'POST', headers: { Authorization: 'Bearer ' + token },
      })
      if (response.status === 409) throw new Error('Bạn đã ký cho clip này.')
      if (!response.ok) throw new Error('Không thể ký. HTTP ' + response.status)
      const updated = await response.json()
      setRows(current => current.map(row => row._id === id ? updated : row))
      return
    }
    if (signed.includes(id)) throw new Error('Bạn đã ký cho clip này.')
    setSigned(current => [...current, id])
    setRows(current => current.map(row => row._id === id
      ? { ...row, endorsements: row.endorsements + 1 } : row))
  }

  return <main className="desk homework">
    <nav><Link to="/">Evidence Desk</Link><Link to="/chat">Phòng thảo luận →</Link><ThemeToggle /></nav>
    <h1>Kho video</h1>
    <p>{live ? 'Dữ liệu API' : 'Dữ liệu mô phỏng · Chữ ký chỉ lưu trong lần xem này'}</p>
    {session && !user && <button onClick={() => session.signIn().catch(e => setError(e.message))}>Đăng nhập Google</button>}
    {error && <p role="alert">{error}</p>}
    <div className="filters">
      <Filter label="Người chơi" rows={rows} field="player" value={player} change={setPlayer} />
      <Filter label="Vòng đấu" rows={rows} field="tournamentStage" value={stage} change={setStage} />
      <output>{filtered.length} clip</output>
    </div>
    <div className="workspace">
      {filtered.length ? <ReelsFeed key={player + '/' + stage} items={filtered} onEndorse={endorse} />
        : <p>Không có clip phù hợp.</p>}
      {filtered.length > 0 && <Review key={player + stage} rows={filtered} reads={reads} save={save} draft={draft} />}
    </div>
  </main>
}
