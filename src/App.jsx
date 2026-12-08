import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Topbar from './components/Topbar.jsx'
import CircleTransition from './components/CircleTransition.jsx'
import Home from './pages/Home.jsx'
import Assignments from './pages/Assignments.jsx'
import AssignmentDetail from './pages/AssignmentDetail.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const location = useLocation()

  return (
    <CircleTransition>
      <div className="page">
        <Topbar />
        <main className="page-main">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/recuperacion" element={<Assignments />} />
              <Route path="/recuperacion/:id" element={<AssignmentDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </CircleTransition>
  )
}
