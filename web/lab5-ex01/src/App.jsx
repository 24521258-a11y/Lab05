import TabButtons from './components/TabButtons.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import { useAppState } from './context/appContexts.js'

function ActiveView() {
  const { activeTab } = useAppState()

  return <h2>{activeTab === 'reels' ? 'Reels' : 'Evidence'}</h2>
}

export default function App() {
  return (
    <main>
      <h1>Ex 0.1</h1>
      <TabButtons />
      <ThemeToggle />
      <ActiveView />
    </main>
  )
}
