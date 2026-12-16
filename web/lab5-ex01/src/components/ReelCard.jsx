import { useCallback, useRef, useState } from 'react'

export default function ReelCard({ item, onEndorse, playback }) {
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const inFlight = useRef(false)
  const { videos, togglePlayback, failed } = playback
  const id = item._id

  const registerVideo = useCallback((video) => {
    if (!video) return
    videos.current.set(id, video)
    return () => {
      video.pause()
      videos.current.delete(id)
    }
  }, [videos, id])

  async function endorse() {
    if (!onEndorse || inFlight.current) return
    inFlight.current = true
    setPending(true)
    setError('')
    try {
      await onEndorse(id)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Không thể gửi lượt ủng hộ.')
    } finally {
      inFlight.current = false
      setPending(false)
    }
  }

  return (
    <article className="reel-card" data-reel={id} aria-label={item.title}>
      <video ref={registerVideo} src={item.videoUrl} muted={muted} loop playsInline
        preload="metadata" aria-label={`Video minh họa ${item.title}`}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <div className="hud">MẪU · {item.fps} fps · {item.verticalRecoilDeg}° · Δ {item.syncOffsetMs ?? "—"} ms</div>
      <div className="reel-overlay">
        <h3>{item.title}</h3>
        <p>{item.player} · {item.tag} · {item.tournamentStage}</p>
        <p className="reel-telemetry">{item.fps} fps · Góc giả lập {item.verticalRecoilDeg}°</p>
        <div className="reel-actions">
          <button type="button" onClick={() => togglePlayback(id)}>{playing ? 'Tạm dừng' : 'Phát'}</button>
          <button type="button" aria-pressed={muted} onClick={() => setMuted(!muted)}>Tắt tiếng</button>
          {onEndorse && (
            <button type="button" disabled={pending} onClick={endorse}>Ủng hộ ({item.endorsements})</button>
          )}
        </div>
        {failed === id && !playing && <p role="status">Bấm Phát để bắt đầu video.</p>}
        {error && <p role="alert">{error}</p>}
      </div>
    </article>
  )
}
