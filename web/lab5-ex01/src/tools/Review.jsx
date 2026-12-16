import { useMemo, useState } from 'react'
import { textResult, useBrowserTool } from './useBrowserTool.js'

function buildTools(rows, save, reads) {
  function define(name, description, readOnlyHint, run) {
    return {
      name, description,
      inputSchema: {
        type: 'object', required: ['reelId'], additionalProperties: false,
        properties: { reelId: { type: 'string', pattern: '^[a-f0-9]{24}$' } },
      },
      annotations: { readOnlyHint },
      execute(input, client, signal) {
        signal?.throwIfAborted()
        const row = rows.find(item => item._id === input?.reelId)
        if (!row || Object.keys(input).length !== 1) throw new Error('Invalid reel')
        if (readOnlyHint) {
          const now = Date.now()
          reads.current = reads.current.filter(time => time > now - 60000)
          if (reads.current.length >= 100) throw new Error('Read limit reached')
          reads.current.push(now)
        }
        return textResult(run(row, signal))
      },
    }
  }
  return [
    define('queryEvidenceTelemetry', 'Read sample clip metrics', true,
      ({ fps, verticalRecoilDeg, syncOffsetMs }) => ({ fps, verticalRecoilDeg, syncOffsetMs, source: 'demo' })),
    define('compareBanTimeline', 'Compare two verified timestamps when available', true, row => {
      const clip = Date.parse(row.clipTimestamp)
      const event = Date.parse(row.banTimestamp)
      return Number.isFinite(clip) && Number.isFinite(event)
        ? { differenceMs: clip - event }
        : { unavailable: 'Thiếu mốc thời gian đã xác minh.' }
    }),
    define('draftCommunityAppeal', 'Review a draft locally before staging', false, (row, signal) => {
      const text = 'Đề nghị kiểm tra lại ' + row.title + ' (' + row.player + ') và đối chiếu với nhật ký gốc.'
      if (!window.confirm('Lưu bản nháp trong trang này?\n\n' + text)) return { cancelled: true }
      signal?.throwIfAborted()
      save(text)
      return { staged: true }
    }),
  ]
}

export default function Review({ rows, draft, save, reads }) {
  const [id, select] = useState('')
  const [result, show] = useState('')
  const tools = useMemo(() => buildTools(rows, save, reads), [rows, save, reads])
  const lookup = useBrowserTool(tools[0])
  const timeline = useBrowserTool(tools[1])
  const appeal = useBrowserTool(tools[2])
  const current = rows.find(row => row._id === id) ?? rows[0]
  function inspect(index) {
    try {
      const data = JSON.parse(tools[index].execute({ reelId: current._id }).content[0].text)
      if (index === 0) show(data.fps + ' fps · ' + data.verticalRecoilDeg + '° · Δ ' + (data.syncOffsetMs ?? '—') + ' ms')
      if (index === 1) show(data.unavailable ?? data.differenceMs + ' ms')
      if (index === 2) show(data.cancelled ? 'Đã hủy.' : 'Đã lưu bản nháp.')
    } catch (error) {
      show(error.message)
    }
  }
  return <section>
    <h2>Đối chiếu clip</h2>
    <p>{[lookup, timeline, appeal].every(value => value === 'ready') ? 'WebMCP · 3 công cụ' : 'Chế độ thao tác trực tiếp'}</p>
    <label>Clip cần kiểm tra<select value={current._id} onChange={event => {
      select(event.target.value)
      show('')
    }}>{rows.map(row => <option key={row._id} value={row._id}>{row.title} · {row.player}</option>)}</select></label>
    <div className="view-controls">
      <button onClick={() => inspect(0)}>Xem chỉ số</button>
      <button onClick={() => inspect(1)}>So mốc thời gian</button>
      <button onClick={() => inspect(2)}>Tạo bản nháp</button>
    </div>
    <p role="status">{result}</p>
    {draft && <article><h3>Bản nháp cá nhân</h3><p>{draft}</p></article>}
  </section>
}
