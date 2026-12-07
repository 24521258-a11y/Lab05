import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { useBrowserTool } from './useBrowserTool.js'
import { supportTool } from './support.js'
import styles from './consent.module.css'

export default function SupportTools({ roomId, send }) {
  const title = useId()
  const description = useId()
  const dialog = useRef(null)
  const pending = useRef(null)
  const opener = useRef(null)
  const [proposal, setProposal] = useState(null)

  const finish = useCallback((accepted) => {
    const current = pending.current
    if (!current) return
    pending.current = null
    current.signal.removeEventListener('abort', current.abort)
    dialog.current?.close()
    if (opener.current instanceof HTMLElement) opener.current.focus()
    setProposal(null)
    current.resolve(accepted)
  }, [])

  const confirm = useCallback((nextProposal, signal) => {
    signal.throwIfAborted()
    if (pending.current) throw new Error('A confirmation is already pending.')
    if (typeof dialog.current?.showModal !== 'function') throw new Error('Confirmation is unavailable.')
    return new Promise((resolve, reject) => {
      function abort() { finish(false) }
      pending.current = { signal, resolve, abort }
      signal.addEventListener('abort', abort, { once: true })
      opener.current = document.activeElement
      setProposal(nextProposal)
      try {
        dialog.current.showModal()
      } catch (error) {
        finish(false)
        reject(error)
      }
    })
  }, [finish])

  useEffect(() => () => finish(false), [finish])
  const definition = useMemo(() => supportTool(roomId, { confirm, send }), [roomId, confirm, send])
  useBrowserTool(definition)

  return (
    <dialog ref={dialog} className={styles.dialog} aria-labelledby={title} aria-describedby={description}
      onClose={(event) => { if (!event.currentTarget.open) finish(false) }}
      onCancel={(event) => { event.preventDefault(); finish(false) }}>
      <h3 id={title}>Xác nhận gửi tin nhắn</h3>
      {proposal && <p id={description}>Phòng <strong>{proposal.roomId}</strong></p>}
      {proposal && <blockquote>{proposal.text}</blockquote>}
      <div className={styles.actions}>
        <button type="button" autoFocus onClick={() => finish(false)}>Hủy</button>
        <button type="button" onClick={(event) => { if (event.isTrusted) finish(true) }}>Xác nhận gửi</button>
      </div>
    </dialog>
  )
}
