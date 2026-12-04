import { useEffect, useRef, useState } from 'react'

export default function useReelPlayback(feedRef, itemKey) {
  const [candidate, setCandidate] = useState(null)
  const [manual, setManual] = useState(null)
  const [canAutoplay, setCanAutoplay] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const [failed, setFailed] = useState(null)
  const videos = useRef(new Map())
  const visibleCandidate = useRef(null)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    function updateEligibility() {
      setPageVisible(!document.hidden)
      setCanAutoplay(!document.hidden && !motion.matches)
    }

    updateEligibility()
    motion.addEventListener('change', updateEligibility)
    document.addEventListener('visibilitychange', updateEligibility)
    return () => {
      motion.removeEventListener('change', updateEligibility)
      document.removeEventListener('visibilitychange', updateEligibility)
    }
  }, [])

  useEffect(() => {
    const feed = feedRef.current
    if (!feed || !('IntersectionObserver' in window)) return

    const ratios = new Map()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) ratios.set(entry.target.dataset.reel, entry.intersectionRatio)

      let winner = null
      let highest = 0
      for (const [id, ratio] of ratios) {
        if (ratio >= 0.75 && ratio > highest) {
          winner = id
          highest = ratio
        }
      }
      if (visibleCandidate.current !== winner) {
        visibleCandidate.current = winner
        setCandidate(winner)
        setManual(null)
      }
    }, { root: feed, threshold: [0, 0.75, 1] })

    feed.querySelectorAll('[data-reel]').forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [feedRef, itemKey])

  const target = !pageVisible
    ? null
    : manual
      ? (manual.playing ? manual.id : null)
      : (canAutoplay ? candidate : null)

  useEffect(() => {
    for (const [id, video] of videos.current) {
      if (id !== target) video.pause()
    }
    const video = videos.current.get(target)
    if (!video?.paused) return
    video.play().catch(() => {
      if (video.paused) setFailed(target)
    })
  }, [target])

  function togglePlayback(id) {
    const video = videos.current.get(id)
    if (!video) return
    setFailed(null)
    if (!video.paused) {
      video.pause()
      setManual({ id, playing: false })
      return
    }
    for (const [otherId, other] of videos.current) {
      if (otherId !== id) other.pause()
    }
    setManual({ id, playing: true })
    video.play().catch(() => {
      if (video.paused) setFailed(id)
    })
  }

  return { videos, togglePlayback, failed }
}
