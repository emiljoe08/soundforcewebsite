import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, ChevronDown } from 'lucide-react'
import './ServicesPage.css'

const services = [
  {
    id: 'speakers',
    title: 'SPEAKER UPGRADES',
    badge: 'COAXIAL · COMPONENT · 3-WAY',
    description:
      'Replace factory paper cones with component or coaxial speakers for clean vocal imaging and wider soundstage without cutting OEM door harnesses.',
    features: [
      'Component & coaxial speakers',
      'Tweeter pillar & sail-panel integration',
      'Custom mounting rings & foam gaskets',
      'Acoustic phase & balance tuning',
    ],
    tiers: [
      { name: 'Basic', desc: 'Coaxial speaker swap (front pair)', highlight: false },
      { name: 'Premium', desc: 'Component speakers + tweeters + crossover', highlight: true },
      { name: 'Custom', desc: 'Full 3-way setup with custom fabrication', highlight: false },
    ],
  },
  {
    id: 'subwoofers',
    title: 'SUBWOOFER BUILDS',
    badge: 'UNDER-SEAT · SEALED · PORTED',
    description:
      'Add tight, musical low-end or deep trunk output. Choose compact under-seat solutions or custom-calculated enclosures built to your cabin.',
    features: [
      'Custom sealed & ported enclosures',
      'Single & dual sub configurations',
      'Under-seat & spare-wheel options',
      'Clean boot integration',
    ],
    tiers: [
      { name: 'Basic', desc: 'Single 10" sub with prefab box', highlight: false },
      { name: 'Premium', desc: 'Single 12" sub with custom ported enclosure', highlight: true },
      { name: 'Custom', desc: 'Dual sub setup with custom enclosure build', highlight: false },
    ],
  },
  {
    id: 'amplifiers',
    title: 'AMPLIFIERS & DSP',
    badge: 'MONO · MULTI-CH · RTA TUNING',
    description:
      'Deliver clean headroom and calibrated time alignment. We route fused power cabling cleanly and set gains using measurement tools.',
    features: [
      'Mono, 2-channel & 4-channel amps',
      'DSP integration & RTA calibration',
      'OFC power wiring & inline fusing',
      'Big 3 electrical upgrade available',
    ],
    tiers: [
      { name: 'Basic', desc: '2-channel amp + wiring kit', highlight: false },
      { name: 'Premium', desc: '4-channel amp + sub amp + full wiring', highlight: true },
      { name: 'Custom', desc: 'Multi-amp setup with DSP processor', highlight: false },
    ],
  },
  {
    id: 'headunits',
    title: 'HEAD UNITS & CARPLAY',
    badge: '7" · 9" · 10" OEM-FIT',
    description:
      'Modernize your dashboard with wireless Apple CarPlay, Android Auto, crisp IPS displays, and retention of factory steering controls and cameras.',
    features: [
      'Wireless Android Auto & Apple CarPlay',
      '7", 9" & 10" high-brightness screens',
      'OEM steering wheel control retention',
      'AHD reverse & 360° camera support',
    ],
    tiers: [
      { name: 'Basic', desc: '7" aftermarket touchscreen', highlight: false },
      { name: 'Premium', desc: '9" Android with CarPlay + camera', highlight: true },
      { name: 'Custom', desc: 'OEM-style unit with optical/DSP output', highlight: false },
    ],
  },
  {
    id: 'soundproofing',
    title: 'SOUNDPROOFING & DAMPING',
    badge: 'DOORS · BOOT · FULL CABIN',
    description:
      'Reduce tyre roar, door buzz, and heat transfer. Multi-layer butyl and closed-cell foam deadening gives speakers a rigid acoustic baffle.',
    features: [
      'Inner & outer door skin damping',
      'Floor & firewall acoustic treatment',
      'Boot & wheel-arch deadening',
      'Rattle-free trim reassembly',
    ],
    tiers: [
      { name: 'Basic', desc: 'Front doors only (2 doors)', highlight: false },
      { name: 'Premium', desc: 'All 4 doors + trunk', highlight: true },
      { name: 'Custom', desc: 'Full vehicle — doors, floor, roof, trunk', highlight: false },
    ],
  },
]

export default function ServicesPage() {
  const [openId, setOpenId] = useState('speakers')
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <main id="main-content" className="nu-services-page">
      <div className="nu-services-rail" aria-hidden="true">
        <span>WORK</span>
        <div className="nu-services-rail-line" />
      </div>

      <section className="sf-container nu-services-wrap">
        <div className="nu-services-top">
          <h1>DISCIPLINES &amp; PACKAGES</h1>
          <p>
            Select any discipline below to inspect hardware scope and choose a Basic, Premium, or Custom installation tier.
          </p>
        </div>

        <div
          className="nu-drum-list"
          onMouseLeave={() => setHoveredId(null)}
        >
          {services.map((service) => {
            const isOpen = openId === service.id
            const isActive = hoveredId ? hoveredId === service.id : isOpen

            return (
              <div
                key={service.id}
                id={service.id}
                className={`nu-drum-item ${isActive ? 'active' : ''} ${isOpen ? 'open' : ''}`}
                onMouseEnter={() => setHoveredId(service.id)}
              >
                <button
                  type="button"
                  className="nu-drum-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : service.id)}
                >
                  <span className="nu-drum-title">{service.title}</span>
                  <span className="nu-drum-meta">
                    <span className="nu-drum-badge">{service.badge}</span>
                    <ChevronDown size={18} className={`nu-drum-chevron ${isOpen ? 'rotated' : ''}`} />
                  </span>
                </button>

                {isOpen && (
                  <div className="nu-drum-panel">
                    <div className="nu-drum-info">
                      <p className="nu-drum-desc">{service.description}</p>
                      <ul className="nu-drum-checks">
                        {service.features.map((f) => (
                          <li key={f}>
                            <Check size={14} strokeWidth={2.2} />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="nu-drum-tiers">
                      {service.tiers.map((tier) => (
                        <div
                          key={tier.name}
                          className={`nu-tier-box ${tier.highlight ? 'featured' : ''}`}
                        >
                          <div>
                            <div className="nu-tier-head">
                              <h3>{tier.name}</h3>
                              {tier.highlight && <span className="nu-tier-tag">POPULAR</span>}
                            </div>
                            <p className="nu-tier-desc">{tier.desc}</p>
                          </div>
                          <Link
                            to={`/booking?service=${service.id}&tier=${encodeURIComponent(tier.name)}`}
                            className="btn-primary nu-tier-btn"
                          >
                            SELECT &amp; BOOK <ArrowRight size={14} />
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}
