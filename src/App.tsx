import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { NightSky } from './components/NightSky/NightSky'
import { CareerDevelopmentPage } from './pages/CareerDevelopmentPage/CareerDevelopmentPage'
import { HomePage } from './pages/HomePage/HomePage'

export default function App() {
  return (
    // BASE_URL is "/" on this computer and "/lifeos/" on GitHub Pages.
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      {/* Outside the routes, so the same sky carries on when the page changes. */}
      <NightSky />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/career-development" element={<CareerDevelopmentPage />} />
        {/* Any unknown address goes back to the homepage. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
