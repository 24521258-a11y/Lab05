import { StrictMode, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import TabButtons from '../src/components/TabButtons.jsx'
import AppProvider from '../src/context/AppProvider.jsx'
import { useAppDispatch, useAppState } from '../src/context/appContexts.js'

function DispatchIdentity() {
  const { activeTab } = useAppState()
  const dispatch = useAppDispatch()
  const initialDispatch = useRef(dispatch)

  return (
    <output id="active-view" aria-label="Dispatch identity">
      {activeTab}: {dispatch === initialDispatch.current ? 'stable' : 'changed'}
    </output>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <TabButtons />
      <DispatchIdentity />
    </AppProvider>
  </StrictMode>,
)
