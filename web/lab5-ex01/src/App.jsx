import EvidenceGrid from './components/EvidenceGrid.jsx'
import TabButtons from './components/TabButtons.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import { useAppDispatch, useAppState } from './context/appContexts.js'

const views = {
  reels: {
    title: 'Reels',
    description: 'Nội dung mẫu cho chế độ xem video ngắn.',
  },
  evidence: {
    title: 'Evidence',
    description: 'Nội dung mẫu cho chế độ xem danh sách bằng chứng.',
  },
}

function ActiveView() {
  const state = useAppState()
  const dispatch = useAppDispatch()
  const { activeTab } = state
  const { title, description } = views[activeTab]

  return (
    <section id="active-view" aria-labelledby="view-title" data-tab={activeTab}>
      <h2 id="view-title" aria-live="polite">{title}</h2>
      <p>{description}</p>
      {activeTab === 'evidence' && <EvidenceGrid state={state} dispatch={dispatch} />}
    </section>
  )
}

export default function App() {
  return (
    <main className="desk">
      <header>
        <h1>Ex 0.1</h1>
        <p>Pure Reducer &amp; Split Context</p>
      </header>
      <div className="toolbar">
        <TabButtons />
        <ThemeToggle />
      </div>
      <ActiveView />
    </main>
  )
}
