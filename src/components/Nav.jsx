import { useState } from 'react'
import { navLinks } from '../data/navLinks'
import './Nav.css'

export default function Nav() {
  /* Only the mobile toggle reads this — above the breakpoint the links
     are always laid out and the class does nothing. */
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className={`nav${menuOpen ? ' is-open' : ''}`}>
      <span className="nav-logo">annika.dzgn</span>

      <div className="nav-links">
        {navLinks.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`u-label nav-link nav-${id}`}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </div>

      <button
        type="button"
        className="nav-menu-toggle"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="14" viewBox="0 0 18 14" fill="none">
          <path d="M0 0H18V2H0V0ZM0 6H13V8H0V6ZM0 12H8V14H0V12Z" fill="black"/>
        </svg>
      </button>
    </nav>
  )
}
