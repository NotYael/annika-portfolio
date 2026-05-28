import Nav from './components/Nav'
import IntroSection from './components/IntroSection'
import WhatICreate from './components/WhatICreate'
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
        <ContactSection />
        <Footer />
      </div>
    </div>
  )
}

export default App
