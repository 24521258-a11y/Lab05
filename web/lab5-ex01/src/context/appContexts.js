import { createContext, useContext } from 'react'

export const AppStateContext = createContext(null)
export const AppDispatchContext = createContext(null)
export const ThemeContext = createContext(null)

export function useAppState() {
  const state = useContext(AppStateContext)
  if (state === null) {
    throw new Error('useAppState must be used within an AppProvider')
  }
  return state
}

export function useAppDispatch() {
  const dispatch = useContext(AppDispatchContext)
  if (dispatch === null) {
    throw new Error('useAppDispatch must be used within an AppProvider')
  }
  return dispatch
}

export function useTheme() {
  const theme = useContext(ThemeContext)
  if (theme === null) {
    throw new Error('useTheme must be used within an AppProvider')
  }
  return theme
}
