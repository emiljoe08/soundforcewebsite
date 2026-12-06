import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import './Navbar.css'

export default function Navbar({ soundOn, onToggleSound }) {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const isActive = (path) => location.pathname === path

  return (
    <>
      <header className="hud-top">
        <nav className="hud-nav-grid" aria-label="Primary navigation">
          <Link to="/" className={`hud-nav-link ${isActive('/') ? 'active' : ''}`}>MAIN</Link>
          <Link to="/services" className={`hud-nav-link ${isActive('/services') ? 'active' : ''}`}>SERVICES</Link>
          <Link to="/booking" className={`hud-nav-link ${isActive('/booking') ? 'active' : ''}`}>BOOKING</Link>
          <Link to="/contact" className={`hud-nav-link ${isActive('/contact') ? 'active' : ''}`}>CONTACT</Link>
        </nav>

        <div className="hud-mobile-bar">
          <Link to="/" className="hud-mobile-brand">
            {location.pathname === '/' ? '' : 'soundforce'}
          </Link>
          <div className="hud-top-right">
            <button
              type="button"
              className="hud-sound-mobile"
              aria-pressed={soundOn}
              onClick={onToggleSound}
            >
              {soundOn ? 'SND ON' : 'SND OFF'}
            </button>
            <button
              type="button"
              className="hud-menu-toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={18} strokeWidth={1.8} /> : <Menu size={18} strokeWidth={1.8} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="hud-mobile-drawer" aria-label="Mobile navigation">
            <Link to="/" className={`hud-mobile-link ${isActive('/') ? 'active' : ''}`}>01 // MAIN</Link>
            <Link to="/services" className={`hud-mobile-link ${isActive('/services') ? 'active' : ''}`}>02 // SERVICES</Link>
            <Link to="/booking" className={`hud-mobile-link ${isActive('/booking') ? 'active' : ''}`}>03 // BOOKING</Link>
            <Link to="/contact" className={`hud-mobile-link ${isActive('/contact') ? 'active' : ''}`}>04 // CONTACT</Link>
          </nav>
        )}
      </header>

      <aside className="hud-right-rail" aria-label="Studio status and sound control">
        <div className="hud-colophon">
          © 2026 SOUNDFORCE AUDIOS — KOTTAYAM, KERALA
        </div>
        <button
          type="button"
          className={`hud-sound-btn ${soundOn ? 'on' : ''}`}
          aria-pressed={soundOn}
          onClick={onToggleSound}
        >
          <span className="hud-sound-wave" aria-hidden="true">
            <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
              <path
                d={soundOn ? 'M1 6 Q 4 1, 7 6 T 13 6 T 19 6' : 'M1 6 L 19 6'}
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span>SOUND</span>
        </button>
      </aside>
    </>
  )
}
