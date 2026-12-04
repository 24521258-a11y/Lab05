import { useAppDispatch, useTheme } from '../context/appContexts.js'

export default function ThemeToggle() {
  const theme = useTheme()
  const dispatch = useAppDispatch()

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-pressed={theme === 'dark'}
      onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
    >
      Dark mode
    </button>
  )
}
