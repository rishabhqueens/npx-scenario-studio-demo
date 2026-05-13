import { useState } from 'react'
import HomePage from './pages/HomePage.jsx'
import ScenarioStudio from './pages/ScenarioStudio.jsx'
import AboutPage from './pages/AboutPage.jsx'

export default function App() {
  const [page, setPage] = useState('home')

  if (page === 'scenario') return <ScenarioStudio onNavigate={setPage} />
  if (page === 'about') return <AboutPage onNavigate={setPage} />
  return <HomePage onNavigate={setPage} />
}
