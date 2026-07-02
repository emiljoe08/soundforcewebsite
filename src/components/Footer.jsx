import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="snap-footer">
      <div className="footer-logo-sf">SOUND<span>FORCE</span> AUDIOS</div>
      <div className="footer-links-sf">
        <a href="https://www.instagram.com/soundforce_audios?igsh=MWR2MGV1ZHF2cDN1Yg==" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="https://wa.me/917907077063" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a href="https://maps.app.goo.gl/ZMePTSEjEw4HV8Mo8?g_st=aw" target="_blank" rel="noopener noreferrer">Location</a>
        <Link to="/contact">Contact</Link>
        <Link to="/booking">Book now</Link>
      </div>
    </footer>
  )
}
