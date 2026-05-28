import './Footer.css'

const navLinks = ['Projects', 'About Me', "Let's Talk", 'View My Resume']

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-left">
          <h2 className="footer-title">annika.dzgn</h2>
          <p className="footer-desc">Two short sentences about the project you made.</p>
        </div>

        <nav className="footer-nav">
          {navLinks.map((link) => (
            <a key={link} href="#" className="footer-nav-link">{link}</a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
