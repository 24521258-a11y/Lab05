import { useEffect, useReducer } from 'react'
import { AppDispatchContext, AppStateContext, ThemeContext } from './appContexts.js'
import { appReducer, initialState } from '../state/appReducer.js'

export default function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)
  const { theme } = state

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <AppDispatchContext value={dispatch}>
      <AppStateContext value={state}>
        <ThemeContext value={theme}>{children}</ThemeContext>
      </AppStateContext>
    </AppDispatchContext>
  )
}
