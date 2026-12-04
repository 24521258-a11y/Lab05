import { useRef } from 'react'
import ReelCard from './ReelCard.jsx'
import useReelPlayback from './useReelPlayback.js'
import './reels.css'

export default function ReelsFeed({ items, onEndorse }) {
  const feedRef = useRef(null)
  const itemKey = items.map(({ _id }) => _id).join(',')
  const playback = useReelPlayback(feedRef, itemKey)

  return (
    <div className="reel-feed" ref={feedRef} tabIndex={0} role="region" aria-label="Luồng video">
      {items.map((item) => (
        <ReelCard key={item._id} item={item} onEndorse={onEndorse} playback={playback} />
      ))}
    </div>
  )
}
