import './App.css'
import AboutMe from './Components/AboutMe'
import Navbar from './Components/Navbar'
import Education from './Components/Education'
import PortfolioBanner from './Components/PortfolioBanner'
import Skills from './Components/Skills'
import Projects from './Components/Projects'
import Contact from './Components/Contact'
import Footer from './Components/Footer'
import { ThemeProvider } from './ThemeContext'


function App() {
  return (
    <>
      <div className='min-h-screen'>
       <ThemeProvider>
         <Navbar></Navbar>
        <PortfolioBanner></PortfolioBanner>
        <AboutMe></AboutMe>
        <Skills></Skills>
        <Education></Education>
        <Projects></Projects>
        <Contact></Contact>
        <Footer></Footer>
       </ThemeProvider>
      </div>
    </>
  )
}

export default App
