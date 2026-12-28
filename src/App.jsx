import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import AutomotiveAI from './pages/projects/AutomotiveAI'
import EngineeringCollegeERP from './pages/projects/EngineeringCollegeERP'

function NotFound() {
  return (
    <main style={{ padding: '100px 24px', textAlign: 'center' }}>
      <h1>404</h1>
      <p>Page not found.</p>
      <a href="#/">Back to Home</a>
    </main>
  )
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/projects/automotive-ai"
          element={<AutomotiveAI />}
        />
        <Route
          path="/projects/engineering-college-erp"
          element={<EngineeringCollegeERP />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </HashRouter>
  )
}