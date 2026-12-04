import { useReducer } from 'react'
import { AppDispatchContext, AppStateContext } from './appContexts.js'
import { appReducer, initialState } from '../state/appReducer.js'

export default function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppDispatchContext value={dispatch}>
      <AppStateContext value={state}>{children}</AppStateContext>
    </AppDispatchContext>
  )
}
