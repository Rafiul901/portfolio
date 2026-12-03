import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import './App.css'
import AboutMe from './Components/AboutMe'
import Navbar from './Components/Navbar'
import Education from './Components/Education'
import Experience from './Components/Experience'
import PortfolioBanner from './Components/PortfolioBanner'
import Skills from './Components/Skills'
import Projects from './Components/Projects'
import ProjectDetails from './Components/ProjectDetails'
import Contact from './Components/Contact'
import Footer from './Components/Footer'
import { ThemeProvider } from './ThemeContext'

// Scrolls to the requested section (or the top) whenever the URL changes
function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])

  return null
}

function HomePage() {
  return (
    <>
      <PortfolioBanner />
      <AboutMe />
      <Skills />
      <Education />
      <Experience />
      <Projects />
      <Contact />
    </>
  )
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollManager />
        <div className='min-h-screen'>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects/:slug" element={<ProjectDetails />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
