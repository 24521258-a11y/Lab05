export const initialState = { theme: 'dark', activeTab: 'reels' }

export function appReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' }
    case 'SET_ACTIVE_TAB':
      if (action.tab !== 'reels' && action.tab !== 'evidence') {
        return state
      }
      return action.tab === state.activeTab
        ? state
        : { ...state, activeTab: action.tab }
    default:
      return state
  }
}
