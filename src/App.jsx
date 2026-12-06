import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BootGate from './components/BootGate.jsx'
import ReticleCursor from './components/ReticleCursor.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import BookingPage from './pages/BookingPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import { soundEngine } from './utils/soundEngine.js'

gsap.registerPlugin(ScrollTrigger)

function ScrollManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const update = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    ScrollTrigger.refresh()
  }, [pathname])

  return null
}

function NotFoundPage() {
  return (
    <main id="main-content" className="sf-container" style={{ paddingTop: '140px', paddingBottom: '120px' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', letterSpacing: '-0.03em', textTransform: 'uppercase', marginBottom: '16px' }}>
        404 // ROUTE NOT FOUND
      </h1>
      <p style={{ color: 'var(--ink-muted)', maxWidth: '48ch', marginBottom: '28px' }}>
        The requested route does not exist. Return to the studio index or book an installation slot.
      </p>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <Link to="/" className="btn-primary">MAIN STUDIO</Link>
        <Link to="/booking" className="btn-secondary">BOOK BAY</Link>
      </div>
    </main>
  )
}

export default function App() {
  const [booted, setBooted] = useState(() => sessionStorage.getItem('sf_booted') === '1')
  const [soundOn, setSoundOn] = useState(false)

  async function handleBootEnter(withSound) {
    sessionStorage.setItem('sf_booted', '1')
    setBooted(true)
    if (withSound) {
      const playing = await soundEngine.start()
      setSoundOn(playing)
    }
  }

  async function handleToggleSound() {
    const playing = await soundEngine.toggle()
    setSoundOn(playing)
  }

  return (
    <Router>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <ReticleCursor />
      {!booted && <BootGate onEnter={handleBootEnter} />}
      <ScrollManager />
      <Navbar soundOn={soundOn} onToggleSound={handleToggleSound} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </Router>
  )
}
