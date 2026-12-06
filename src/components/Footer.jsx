import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="sf-footer">
      <div className="sf-container sf-footer-grid">
        <div className="sf-footer-brand">
          <Link to="/" className="sf-footer-title">SoundForce Audios</Link>
          <p className="sf-footer-desc">
            OEM-clean speaker upgrades, custom subwoofer fabrication, DSP calibration, and cabin acoustic damping in Kottayam, Kerala.
          </p>
          <p className="sf-footer-hours tabular">
            Mon–Fri 10:00 AM – 8:00 PM · Sat 10:00 AM – 6:00 PM · Sun Closed
          </p>
        </div>

        <div className="sf-footer-col">
          <h3>Studio</h3>
          <ul>
            <li><Link to="/services">Services &amp; Packages</Link></li>
            <li><Link to="/booking">Book Installation</Link></li>
            <li><Link to="/contact">Contact &amp; Hours</Link></li>
          </ul>
        </div>

        <div className="sf-footer-col">
          <h3>Connect</h3>
          <ul>
            <li>
              <a href="tel:+917907077063" className="tabular">+91 79070 77063</a>
            </li>
            <li>
              <a href="mailto:hello@soundforceaudios.com">hello@soundforceaudios.com</a>
            </li>
            <li>
              <a href="https://wa.me/917907077063" target="_blank" rel="noopener noreferrer">WhatsApp Workshop</a>
            </li>
            <li>
              <a href="https://www.instagram.com/soundforce_audios/" target="_blank" rel="noopener noreferrer">Instagram @soundforce_audios</a>
            </li>
            <li>
              <a href="https://maps.app.goo.gl/ZMePTSEjEw4HV8Mo8?g_st=aw" target="_blank" rel="noopener noreferrer">Google Maps · Kottayam</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="sf-container sf-footer-bottom">
        <span>SoundForce Audios · Kottayam, Kerala</span>
        <span>Authorized multi-brand hardware &amp; installation warranty</span>
      </div>
    </footer>
  )
}
