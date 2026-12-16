import EvidenceTools from './tools/EvidenceTools.jsx'
import { Link } from 'react-router'
import ReelsDemo from './components/ReelsDemo.jsx'
import TabButtons from './components/TabButtons.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import { useAppState } from './context/appContexts.js'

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
  const { activeTab } = useAppState()
  const { title, description } = views[activeTab]

  return (
    <section id="active-view" aria-labelledby="view-title" data-tab={activeTab}>
      <h2 id="view-title" aria-live="polite">{title}</h2>
      <p>{description}</p>
      {activeTab === 'reels' ? <ReelsDemo /> : <EvidenceTools />}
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
      <nav aria-label="Điều hướng"><Link to="/homework">Homework</Link> · <Link to="/chat">Chat trực tiếp</Link></nav>
    </main>
  )
}
