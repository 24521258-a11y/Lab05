import { useEffect, useState } from 'react'
import fixture from '../data/reels.json'
import { endorseReel, getReels } from '../state/reelsApi.js'
import ReelsFeed from './ReelsFeed.jsx'

const connected = import.meta.env.VITE_REELS_API === 'true'

export default function ReelsDemo() {
  const [items, setItems] = useState(connected ? null : fixture)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    if (!connected) return
    const controller = new AbortController()
    getReels(controller.signal).then(setItems).catch((error) => {
      if (!controller.signal.aborted) setLoadError(error.message)
    })
    return () => controller.abort()
  }, [])

  async function onEndorse(id) {
    if (connected) {
      const updated = await endorseReel(id)
      setItems((current) => current.map((item) => item._id === id ? updated : item))
      return updated
    }
    const current = items.find((item) => item._id === id)
    const updated = { ...current, endorsements: current.endorsements + 1 }
    setItems((previous) => previous.map((item) => item._id === id ? updated : item))
    return updated
  }

  if (loadError) return <p role="alert">{loadError}</p>
  if (!items) return <p role="status">Đang tải Reels…</p>
  if (items.length === 0) return <p role="status">Chưa có reel.</p>
  return <ReelsFeed items={items} onEndorse={onEndorse} />
}
