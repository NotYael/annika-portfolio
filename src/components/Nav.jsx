import { navLinks } from '../data/navLinks'
import './Nav.css'

export default function Nav() {
  return (
    <nav className="nav">
      <span className="nav-logo">annika.dzgn</span>

      <div className="nav-links">
        {navLinks.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className={`u-label nav-link nav-${id}`}>
            {label}
          </a>
        ))}
      </div>

      <button type="button" className="nav-menu-toggle" aria-label="Open menu">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="14" viewBox="0 0 18 14" fill="none">
          <path d="M0 0H18V2H0V0ZM0 6H13V8H0V6ZM0 12H8V14H0V12Z" fill="black"/>
        </svg>
      </button>
    </nav>
  )
}
