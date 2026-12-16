import Homework from './Homework.jsx'

import { lazy, StrictMode, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import AppProvider from './context/AppProvider.jsx'
import './styles.css'

const ChatPage = lazy(() => import('./chat/ChatPage.jsx'))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <BrowserRouter>
        <Suspense fallback={<p role="status">Đang tải…</p>}>
          <Routes>
            <Route path="/" element={<App />} />
            <Route path="/homework" element={<Homework />} />
            <Route path="/chat" element={<ChatPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AppProvider>
  </StrictMode>,
)
