import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const location = useLocation()
  
  // Check if current route is active (handle both regular and portal routes)
  const isActiveRoute = (path) => {
    return location.pathname === path;
  }

  return (
    <nav className="sf-nav">
      <div className="sf-nav-logo">
        <Link to="/">
          <img src="/logo.png" alt="SoundForce"
            style={{ height: '32px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
        </Link>
      </div>
      
      <div className="sf-nav-links">
        <Link to="/" className={isActiveRoute('/') ? 'active' : ''}>Home</Link>
        <Link to="/services" className={isActiveRoute('/services') ? 'active' : ''}>Services</Link>
        <Link to="/contact" className={isActiveRoute('/contact') ? 'active' : ''}>Contact</Link>
      </div>

      <div className="sf-nav-meta">
        <span>Kottayam, Kerala</span>
        <span>Est. 2026</span>
      </div>
      <Link to="/booking" className="sf-nav-cta">Book now</Link>
    </nav>
  )
}
