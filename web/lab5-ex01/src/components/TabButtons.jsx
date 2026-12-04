import { useAppDispatch } from '../context/appContexts.js'

export default function TabButtons() {
  const dispatch = useAppDispatch()

  return (
    <div role="group" aria-label="Chọn chế độ xem" className="view-controls">
      <button
        type="button"
        aria-controls="active-view"
        data-view="reels"
        onClick={() => dispatch({ type: 'SET_ACTIVE_TAB', tab: 'reels' })}
      >
        Reels
      </button>
      <button
        type="button"
        aria-controls="active-view"
        data-view="evidence"
        onClick={() => dispatch({ type: 'SET_ACTIVE_TAB', tab: 'evidence' })}
      >
        Evidence
      </button>
    </div>
  )
}
