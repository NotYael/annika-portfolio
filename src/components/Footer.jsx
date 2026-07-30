import { navLinks } from '../data/navLinks'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-left">
          <h2 className="footer-title">annika.dzgn</h2>
          <p className="footer-desc">Two short sentences about the project you made.</p>
        </div>

        <nav className="footer-nav">
          {navLinks.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="u-label footer-nav-link">{label}</a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
