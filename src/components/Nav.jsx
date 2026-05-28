import './Nav.css'

export default function Nav() {
  return (
    <nav className="nav">
      <span className="nav-logo">annika.dzgn</span>
      <div className="nav-links">
        <a href="#projects" className="nav-link nav-projects">PROJECTS</a>
        <a href="#about" className="nav-link nav-about">ABOUT ME</a>
        <a href="#talk" className="nav-link nav-talk">LET'S TALK</a>
        <a href="#resume" className="nav-link nav-resume">VIEW MY RESUME</a>
      </div>
    </nav>
  )
}
