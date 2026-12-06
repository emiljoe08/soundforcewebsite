import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="hud-bottom">
      <div className="hud-bottom-grid">
        <a
          href="https://www.instagram.com/soundforce_audios/"
          target="_blank"
          rel="noopener noreferrer"
          className="hud-bottom-link"
        >
          INSTAGRAM
        </a>
        <a
          href="https://wa.me/917907077063"
          target="_blank"
          rel="noopener noreferrer"
          className="hud-bottom-link"
        >
          WHATSAPP
        </a>
        <a
          href="https://maps.app.goo.gl/ZMePTSEjEw4HV8Mo8?g_st=aw"
          target="_blank"
          rel="noopener noreferrer"
          className="hud-bottom-link"
        >
          DIRECTIONS
        </a>
        <Link to="/contact" className="hud-bottom-link tabular">
          +91 79070 77063
        </Link>
      </div>
    </footer>
  )
}
