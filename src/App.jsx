import Nav from './components/Nav'
import IntroSection from './components/IntroSection'
import WhatICreate from './components/WhatICreate'
import ProjectsSection from './components/ProjectsSection'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="page-wrapper">
      <div className="intro-sticky">
        <Nav />
        <IntroSection />
      </div>
      <div className="scroll-over">
        <WhatICreate />
        <ProjectsSection />
        <AboutSection />
        <ContactSection />
        <Footer />
      </div>
    </div>
  )
}

export default App
