import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { Record } from './pages/Record'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/record" element={<Record />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MotionConfig>
    </LazyMotion>
  )
}
