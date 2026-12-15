import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { injectSpeedInsights } from '@vercel/speed-insights'
import './index.css'
import App from './App.jsx'
import NotFound from './pages/NotFound.jsx'

const RaceRoomPolicy = lazy(() => import('./pages/RaceRoomPolicy.jsx'))
const RaceRoomTerms = lazy(() => import('./pages/RaceRoomTerms.jsx'))
const WQuakePolicy = lazy(() => import('./pages/WQuakePolicy.jsx'))
const WQuakeTerms = lazy(() => import('./pages/WQuakeTerms.jsx'))

// Initialize Vercel Speed Insights on the client side
injectSpeedInsights()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={<p role="status" className="p-8">Loading…</p>}>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/race-room-policy" element={<RaceRoomPolicy />} />
          <Route path="/race-room-terms-en" element={<RaceRoomTerms />} />
          <Route path="/race-room-terms-it" element={<RaceRoomTerms lang="it" />} />
          <Route path="/w-quake-policy" element={<WQuakePolicy />} />
          <Route path="/w-quake-terms" element={<WQuakeTerms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
)
