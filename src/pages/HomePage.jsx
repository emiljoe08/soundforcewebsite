import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import SoundFieldCanvas from '../components/SoundFieldCanvas.jsx'
import { soundEngine } from '../utils/soundEngine.js'
import './HomePage.css'

gsap.registerPlugin(ScrollTrigger)

function ScrubWords({ text, className }) {
  return (
    <span className={className}>
      {text.split(' ').map((word, idx) => (
        <span key={idx} className="scrub-word">
          {word}{' '}
        </span>
      ))}
    </span>
  )
}

const GLITCH_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789._/'

export default function HomePage() {
  const [breathing, setBreathing] = useState(false)
  const [glitchText, setGlitchText] = useState('RTA.CALIBRATION // 48KHZ')
  const pageRef = useRef(null)

  useEffect(() => {
    soundEngine.setBreatheIntensity(breathing)
  }, [breathing])

  useEffect(() => {
    const target = 'RTA.CALIBRATION // 48KHZ'
    const id = setInterval(() => {
      let step = 0
      const scramble = setInterval(() => {
        step++
        setGlitchText(
          target
            .split('')
            .map((ch, idx) => (idx < step * 2 ? ch : GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]))
            .join('')
        )
        if (step >= target.length / 2) {
          clearInterval(scramble)
          setGlitchText(target)
        }
      }, 35)
    }, 5500)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.nu-hero-line', {
        y: 42,
        opacity: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })

      gsap.utils.toArray('.scrub-block').forEach((block) => {
        const words = block.querySelectorAll('.scrub-word')
        if (!words.length) return
        gsap.fromTo(
          words,
          { opacity: 0.20 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: 'none',
            scrollTrigger: {
              trigger: block,
              start: 'top 84%',
              end: 'bottom 48%',
              scrub: 0.6,
            },
          }
        )
      })

      gsap.from('.nu-kv-row', {
        x: -14,
        opacity: 0.2,
        stagger: 0.08,
        duration: 0.5,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.nu-kv-list',
          start: 'top 84%',
          once: true,
        },
      })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <main id="main-content" className="nu-home" ref={pageRef}>
      {/* Fixed 3D Morphing Particle Cloud persisting across scroll */}
      <SoundFieldCanvas breathing={breathing} />

      {/* 1. Pure Spatial 3D Hero */}
      <section
        className={`nu-section nu-hero ${breathing ? 'is-dropping' : ''}`}
        onPointerDown={(e) => {
          if (e.target.closest('a')) return
          setBreathing(true)
        }}
        onPointerUp={() => setBreathing(false)}
        onPointerLeave={() => setBreathing(false)}
        onPointerCancel={() => setBreathing(false)}
      >
        <div className="nu-left-rail" aria-hidden="true">
          <span>INTRO</span>
          <div className="nu-rail-line" />
        </div>

        <div className="sf-container nu-hero-inner">
          <div className="nu-hero-top">
            <img src="/logo.png" alt="SoundForce Audios" className="nu-hero-logo" />
            <div className="nu-micro-note tabular">{glitchText}</div>
          </div>

          <div className="nu-hero-center">
            <div className="nu-float-tag nu-float-tag--left" aria-hidden="true">
              ZERO-CUT OEM HARNESSES
            </div>
            <h1>
              <span className="nu-hero-line">SOUND THAT</span>
              <span className="nu-hero-line">MOVES WITH</span>
              <span className="nu-hero-line">THE MACHINE.</span>
            </h1>
            <div className="nu-float-tag nu-float-tag--right" aria-hidden="true">
              CUSTOM ENCLOSURES · FULL DAMPING
            </div>
          </div>

          <div className="nu-hero-bottom">
            <button
              type="button"
              className={`nu-breathe-prompt ${breathing ? 'active' : ''}`}
              onKeyDown={(e) => e.key === ' ' && setBreathing(true)}
              onKeyUp={() => setBreathing(false)}
            >
              {breathing ? 'DROPPING 55HZ SUB — RELEASE' : 'HOLD ANYWHERE TO DROP BASS, RELEASE'}
            </button>

            <p className="nu-hero-desc">
              Kottayam car audio and acoustic studio. OEM-clean speakers, custom enclosures and real-time DSP calibration.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Scroll-Scrubbed Studio Statement */}
      <section className="nu-section nu-statement-section">
        <div className="nu-left-rail" aria-hidden="true">
          <span>CRAFT</span>
          <div className="nu-rail-line" />
        </div>

        <div className="sf-container nu-statement-wrap">
          <h2 className="nu-giant-statement scrub-block">
            <ScrubWords text="IDEAS FIRST. THEN WE TUNE THE CABIN UNTIL EVERY FREQUENCY LOCKS IN." />
          </h2>
          <div className="nu-statement-note">
            SPEAKERS · SUBWOOFERS · AMPLIFIERS · CARPLAY · SOUNDPROOFING
          </div>
        </div>
      </section>

      {/* 3. Dashed KEY / VALUE Specs + Scrubbed Narrative */}
      <section className="nu-section nu-overview">
        <div className="nu-left-rail" aria-hidden="true">
          <span>SYSTEM</span>
          <div className="nu-rail-line" />
        </div>

        <div className="sf-container nu-overview-grid">
          <div className="nu-overview-meta">
            <dl className="nu-kv-list">
              <div className="nu-kv-row">
                <dt>LOCATION</dt>
                <dd>KOTTAYAM, KERALA</dd>
              </div>
              <div className="nu-kv-row">
                <dt>WORKSHOP HOURS</dt>
                <dd className="tabular">MON–FRI 10–8 · SAT 10–6</dd>
              </div>
              <div className="nu-kv-row">
                <dt>CALIBRATION</dt>
                <dd>RTA + TIME ALIGNMENT</dd>
              </div>
              <div className="nu-kv-row">
                <dt>WIRING</dt>
                <dd>ZERO-CUT OEM HARNESS</dd>
              </div>
              <div className="nu-kv-row">
                <dt>INSTAGRAM</dt>
                <dd>
                  <a href="https://www.instagram.com/soundforce_audios/" target="_blank" rel="noopener noreferrer" className="nu-inline-accent">
                    @SOUNDFORCE_AUDIOS ↗
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="nu-overview-copy">
            <p className="nu-lead-scrub scrub-block">
              <ScrubWords text="Whether you drive a daily commuter needing clean vocal staging and road-noise isolation, or an enthusiast build demanding a custom-ported trunk enclosure, every wire is fused, every panel is damped, and every channel is measured before handover." />
            </p>
          </div>
        </div>
      </section>

      {/* 4. Step In — Dual-Card CTA */}
      <section className="nu-section nu-stepin">
        <div className="nu-left-rail" aria-hidden="true">
          <span>STEP IN</span>
          <div className="nu-rail-line" />
        </div>

        <div className="sf-container nu-stepin-inner">
          <h2 className="nu-stepin-title scrub-block">
            <ScrubWords text="YOUR TURN TO STEP IN." />
          </h2>

          <div className="nu-dual-grid">
            <Link to="/services" className="nu-action-card">
              <span>EXPLORE ALL 5 DISCIPLINES</span>
              <div className="nu-action-card-bottom">
                <strong>SEE SERVICES</strong>
                <ArrowUpRight size={18} strokeWidth={1.8} />
              </div>
            </Link>

            <Link to="/booking" className="nu-action-card">
              <span>RESERVE A WORKSHOP BAY</span>
              <div className="nu-action-card-bottom">
                <strong>BOOK INSTALLATION</strong>
                <ArrowUpRight size={18} strokeWidth={1.8} />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
