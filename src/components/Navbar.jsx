import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react'
import './Navbar.css'

export default function Navbar() {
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
    <header className="sf-header">
      <div className="sf-container sf-nav-inner">
        <Link to="/" className="sf-brand" aria-label="SoundForce Audios home">
          <img src="/logo.png" alt="SoundForce Audios" className="sf-brand-logo" />
        </Link>

        <nav className="sf-nav-links" aria-label="Primary navigation">
          <Link to="/" className={`sf-nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
          <Link to="/services" className={`sf-nav-link ${isActive('/services') ? 'active' : ''}`}>Services</Link>
          <Link to="/booking" className={`sf-nav-link ${isActive('/booking') ? 'active' : ''}`}>Booking</Link>
          <Link to="/contact" className={`sf-nav-link ${isActive('/contact') ? 'active' : ''}`}>Contact</Link>
        </nav>

        <div className="sf-nav-actions">
          <a href="tel:+917907077063" className="sf-nav-phone tabular">
            <Phone size={14} strokeWidth={1.8} />
            <span>+91 79070 77063</span>
          </a>
          <Link to="/booking" className="sf-nav-pill-cta">
            <span>Book Slot</span>
            <span className="sf-pill-circle" aria-hidden="true">
              <ArrowUpRight size={14} strokeWidth={2.2} />
            </span>
          </Link>
          <button
            type="button"
            className="sf-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="sf-mobile-drawer" aria-label="Mobile navigation">
          <div className="sf-container sf-mobile-drawer-inner">
            <Link to="/" className={`sf-mobile-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
            <Link to="/services" className={`sf-mobile-link ${isActive('/services') ? 'active' : ''}`}>Services &amp; Packages</Link>
            <Link to="/booking" className={`sf-mobile-link ${isActive('/booking') ? 'active' : ''}`}>Book Installation</Link>
            <Link to="/contact" className={`sf-mobile-link ${isActive('/contact') ? 'active' : ''}`}>Contact &amp; Workshop</Link>
            <div className="sf-mobile-footer">
              <a href="tel:+917907077063" className="btn-secondary sf-mobile-btn">
                <Phone size={15} strokeWidth={1.8} />
                +91 79070 77063
              </a>
              <Link to="/booking" className="btn-primary sf-mobile-btn">Book Slot</Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
