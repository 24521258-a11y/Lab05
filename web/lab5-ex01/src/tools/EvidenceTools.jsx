import { useState } from 'react'
import { evidenceTool, searchClips } from './evidence.js'
import { useBrowserTool } from './useBrowserTool.js'

export default function EvidenceTools() {
  const [player, setPlayer] = useState('')
  const status = useBrowserTool(evidenceTool)
  const clips = searchClips(player)
  return (
    <section className="evidence-tools" aria-labelledby="clip-heading">
      <h3 id="clip-heading">Tìm clip minh họa</h3>
      <label htmlFor="clip-player">Người chơi</label>
      <input id="clip-player" value={player} maxLength={80} onChange={(event) => setPlayer(event.target.value)} />
      <p role="status">{clips.length} clip</p>
      <ul>{clips.map(({ _id, title, player: owner, videoUrl }) => (
        <li key={_id}><a href={videoUrl}>{title}</a> · {owner}</li>
      ))}</ul>
      <p>{{
        unavailable: 'Trình duyệt chưa hỗ trợ WebMCP.',
        error: 'Không đăng ký được công cụ WebMCP.',
        ready: 'WebMCP đã bật công cụ tìm clip chỉ đọc.',
      }[status]}</p>
    </section>
  )
}
