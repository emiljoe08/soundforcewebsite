import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Phone,
  MessageCircle,
  Speaker,
  Disc3,
  Sliders,
  Headphones,
  Monitor,
  Shield,
} from 'lucide-react'
import './HomePage.css'

gsap.registerPlugin(ScrollTrigger)

const leftFeatures = [
  {
    id: 'speakers',
    icon: <Speaker size={18} strokeWidth={1.75} />,
    title: 'Speakers',
    caption: 'Crystal-clear vocal staging',
  },
  {
    id: 'subwoofers',
    icon: <Disc3 size={18} strokeWidth={1.75} />,
    title: 'Subwoofers',
    caption: 'Deep, controlled cabin bass',
  },
  {
    id: 'amplifiers',
    icon: <Sliders size={18} strokeWidth={1.75} />,
    title: 'DSP Tuning',
    caption: 'RTA-measured precision',
  },
]

const rightFeatures = [
  {
    id: 'amplifiers',
    icon: <Headphones size={18} strokeWidth={1.75} />,
    title: 'Amplifiers',
    caption: 'Clean headroom & fused looms',
  },
  {
    id: 'headunits',
    icon: <Monitor size={18} strokeWidth={1.75} />,
    title: 'CarPlay',
    caption: 'OEM-fit dashboard screens',
  },
  {
    id: 'soundproofing',
    icon: <Shield size={18} strokeWidth={1.75} />,
    title: 'Damping',
    caption: 'Rattle-free cabin isolation',
  },
]

const disciplines = [
  {
    id: 'speakers',
    name: 'Speaker Upgrades',
    scope: 'Coaxial · Component · 3-Way',
    headline: 'Vocal clarity and front-stage imaging without cutting factory wiring.',
    specs: ['Component & coaxial door staging', 'Custom mounting rings & foam gaskets', 'Pillar & sail-panel tweeter integration', 'Phase & balance calibration'],
    image: '/gallery-2.png',
    alt: 'Custom car door speaker upgrade and acoustic damping installation at SoundForce Audios',
    fit: 'Ideal for daily drivers upgrading thin factory speakers',
  },
  {
    id: 'subwoofers',
    name: 'Subwoofer Builds',
    scope: 'Under-Seat · Sealed · Ported',
    headline: 'Tight, musical low-end engineered to your cabin volume.',
    specs: ['Custom sealed & ported enclosures', 'Compact under-seat & spare-wheel subs', 'Dual-sub boot fabrication', 'Zero-rattle mounting'],
    image: '/gallery-1.png',
    alt: 'Custom car audio subwoofer and amplifier trunk build at SoundForce Audios',
    fit: 'From discreet under-seat bass to full custom trunk builds',
  },
  {
    id: 'amplifiers',
    name: 'Amplifiers & DSP',
    scope: 'Mono · Multi-Ch · DSP',
    headline: 'Clean headroom, fused power routing, and RTA-measured tuning.',
    specs: ['Mono, 2-channel & 4-channel amps', 'DSP time alignment & EQ', 'OFC power cabling & inline fusing', 'Big 3 electrical upgrade'],
    image: '/gallery-4.png',
    alt: 'Multi-channel car audio amplifier rack with neat power and speaker wiring',
    fit: 'Essential for unlocking dynamic range at highway speeds',
  },
  {
    id: 'headunits',
    name: 'Head Units & CarPlay',
    scope: '7" · 9" · 10" OEM-Fit',
    headline: 'Modern wireless CarPlay and Android Auto integrated like OEM.',
    specs: ['Wireless Apple CarPlay & Android Auto', '7", 9" & 10" high-brightness IPS screens', 'Factory steering control retention', 'AHD reverse & 360° camera support'],
    image: '/gallery-3.png',
    alt: 'Modern touchscreen CarPlay head unit integrated cleanly into dashboard',
    fit: 'Seamless dashboard upgrade with OEM harness retention',
  },
  {
    id: 'soundproofing',
    name: 'Soundproofing & Damping',
    scope: 'Doors · Boot · Full Cabin',
    headline: 'Silence tyre roar and door buzz before tuning a single speaker.',
    specs: ['Multi-layer butyl door deadening', 'Floor & firewall acoustic barrier', 'Boot & wheel-arch isolation', 'Rattle-free trim reassembly'],
    image: '/gallery-5.png',
    alt: 'Finished custom automotive sound system installation at SoundForce Audios',
    fit: 'Turns noisy cabins into quiet, solid listening rooms',
  },
]

const buildShowcase = [
  {
    src: '/gallery-1.png',
    alt: 'Custom trunk subwoofer and amplifier integration',
    tag: 'Custom Trunk',
    title: 'Ported Enclosure & Amp Rack',
  },
  {
    src: '/gallery-2.png',
    alt: 'Car door acoustic damping and component speaker mount',
    tag: 'Acoustic Damping',
    title: 'Multi-Layer Door & Baffle Prep',
  },
  {
    src: '/gallery-3.png',
    alt: 'Wireless CarPlay head unit installation',
    tag: 'Source & OEM Fit',
    title: 'Flush Dashboard CarPlay Integration',
  },
  {
    src: '/gallery-4.png',
    alt: 'Braided power wiring and amplifier rack',
    tag: 'Power & DSP',
    title: 'Fused Loom & Gain Calibration',
  },
]

export default function HomePage() {
  const [activeId, setActiveId] = useState('speakers')
  const pageRef = useRef(null)
  const activeDiscipline = disciplines.find((d) => d.id === activeId) || disciplines[0]

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })

      gsap.utils.toArray('.reveal-block').forEach((el) => {
        gsap.from(el, {
          y: 16,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        })
      })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <main id="main-content" className="home-page" ref={pageRef}>
      {/* Studio Hero (Muno-inspired focal stack + flanking callouts + dual bottom cards) */}
      <section className="studio-hero">
        <div className="studio-hero-bg">
          <img
            src="/hero-bg.png"
            alt="SoundForce Audios custom car audio studio backdrop"
            className="studio-hero-bg-img"
          />
          <div className="studio-hero-scrim" aria-hidden="true" />
        </div>

        <div className="sf-container studio-hero-inner">
          {/* Flanking Left + Centered Hero Stack + Flanking Right */}
          <div className="studio-flank-grid hero-stagger">
            <div className="studio-flank-col">
              {leftFeatures.map((item) => (
                <Link key={item.title} to={`/booking?service=${item.id}`} className="studio-flank-item">
                  <span className="studio-flank-icon" aria-hidden="true">{item.icon}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.caption}</span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="studio-hero-center">
              <h1>SOUND PERFECTED</h1>
              <p className="studio-hero-sub">
                OEM-clean speaker upgrades, custom subwoofer fabrication, full-cabin damping &amp; DSP tuning in Kottayam.
              </p>
              <div className="studio-hero-ctas">
                <Link to="/booking" className="studio-pill-cta">
                  <span>Book Installation</span>
                  <span className="studio-pill-arrow" aria-hidden="true">
                    <ArrowUpRight size={15} strokeWidth={2.2} />
                  </span>
                </Link>
                <Link to="/services" className="btn-secondary">
                  Explore Services
                </Link>
              </div>
            </div>

            <div className="studio-flank-col studio-flank-col--right">
              {rightFeatures.map((item) => (
                <Link key={item.title} to={`/booking?service=${item.id}`} className="studio-flank-item">
                  <span className="studio-flank-icon" aria-hidden="true">{item.icon}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.caption}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Dual Bottom Floating Feature Cards */}
          <div className="studio-bottom-cards hero-stagger">
            <a
              href="https://www.instagram.com/soundforce_audios/"
              target="_blank"
              rel="noopener noreferrer"
              className="studio-float-card"
            >
              <div className="studio-float-thumb">
                <img src="/gallery-1.png" alt="Custom trunk build preview" />
              </div>
              <div className="studio-float-body">
                <strong>INSIDE THE BAY</strong>
                <p>See how we wire, damp, and tune every car in Kottayam.</p>
                <span className="studio-float-link">
                  @soundforce_audios <span className="studio-mini-circle"><ArrowUpRight size={12} /></span>
                </span>
              </div>
            </a>

            <Link to="/services" className="studio-float-card studio-float-card--gear">
              <div className="studio-float-body">
                <strong>FLAGSHIP PACKAGES</strong>
                <p>Basic, Premium, and Custom builds backed by authorized warranty.</p>
                <span className="studio-float-link">
                  View Packages <span className="studio-mini-circle"><ArrowUpRight size={12} /></span>
                </span>
              </div>
              <div className="studio-float-thumb studio-float-thumb--gear">
                <img src="/gallery-4.png" alt="Multi-channel amplifier and DSP hardware" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive System Configurator */}
      <section className="configurator-section">
        <div className="sf-container">
          <div className="configurator-header reveal-block">
            <div>
              <h2>Configure your upgrade</h2>
              <p>Select a discipline to inspect what goes into the build and hardware scope.</p>
            </div>
            <Link to="/services" className="home-text-link">
              Compare all packages <ArrowRight size={15} strokeWidth={2} />
            </Link>
          </div>

          <div className="configurator-shell reveal-block">
            <div className="configurator-tabs" role="tablist" aria-label="Audio upgrade disciplines">
              {disciplines.map((item) => {
                const isActive = item.id === activeId
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`config-tab ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveId(item.id)}
                  >
                    <div className="config-tab-top">
                      <strong>{item.name}</strong>
                      <span>{item.scope}</span>
                    </div>
                    <p>{item.fit}</p>
                  </button>
                )
              })}
            </div>

            <div className="configurator-stage" role="tabpanel">
              <div className="config-stage-media">
                <img
                  key={activeDiscipline.image}
                  src={activeDiscipline.image}
                  alt={activeDiscipline.alt}
                  className="config-stage-img"
                />
              </div>

              <div className="config-stage-body">
                <div className="config-stage-meta">
                  <span className="config-stage-price">{activeDiscipline.scope}</span>
                  <span aria-hidden="true">·</span>
                  <span>Installed &amp; tuned in Kottayam</span>
                </div>
                <h3>{activeDiscipline.headline}</h3>
                <ul className="config-stage-specs">
                  {activeDiscipline.specs.map((spec) => (
                    <li key={spec}>
                      <Check size={15} strokeWidth={2.2} />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
                <div className="config-stage-actions">
                  <Link to={`/booking?service=${activeDiscipline.id}`} className="btn-primary">
                    Book {activeDiscipline.name} <ArrowRight size={16} strokeWidth={2} />
                  </Link>
                  <Link to={`/services#${activeDiscipline.id}`} className="btn-secondary">
                    Compare Tiers
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workshop Build Gallery */}
      <section className="studio-gallery-section">
        <div className="sf-container">
          <div className="studio-gallery-head reveal-block">
            <div>
              <h2>Built inside the Kottayam bay</h2>
              <p>Real door deadening, custom enclosures, and clean amplifier looms — follow daily builds on Instagram.</p>
            </div>
            <a
              href="https://www.instagram.com/soundforce_audios/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              @soundforce_audios <ArrowUpRight size={16} strokeWidth={2} />
            </a>
          </div>

          <div className="studio-gallery-grid reveal-block">
            {buildShowcase.map((item, idx) => (
              <figure key={item.src} className={`studio-card ${idx === 0 || idx === 3 ? 'studio-card--wide' : ''}`}>
                <img src={item.src} alt={item.alt} className="studio-card-img" />
                <div className="studio-card-scrim" aria-hidden="true" />
                <figcaption className="studio-card-caption">
                  <span className="studio-card-tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Final Booking Band */}
      <section className="home-cta-band">
        <div className="sf-container home-cta-inner reveal-block">
          <div className="home-cta-copy">
            <h2>Ready to hear the difference in your own car?</h2>
            <p>
              Reserve an installation slot online or message our bay team directly with your vehicle model.
              Open Monday–Friday 10:00 AM – 8:00 PM, Saturday 10:00 AM – 6:00 PM.
            </p>
          </div>
          <div className="home-cta-actions">
            <Link to="/booking" className="btn-accent">
              Book a Bay <ArrowRight size={16} strokeWidth={2} />
            </Link>
            <a
              href="https://wa.me/917907077063?text=Hi%20SoundForce%20Audios%2C%20I%20would%20like%20to%20enquire%20about%20a%20car%20audio%20upgrade."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageCircle size={16} strokeWidth={1.8} />
              WhatsApp
            </a>
            <a href="tel:+917907077063" className="btn-secondary tabular">
              <Phone size={15} strokeWidth={1.8} />
              +91 79070 77063
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
