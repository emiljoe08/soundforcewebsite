import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import './ServicesPage.css'

const services = [
  {
    id: 'speakers',
    title: 'Speaker Upgrades',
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
    title: 'Subwoofer Builds',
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
    title: 'Amplifiers & DSP',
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
    title: 'Head Units & CarPlay',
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
    title: 'Soundproofing & Damping',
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
  return (
    <main id="main-content" className="services-page">
      <section className="services-header">
        <div className="sf-container">
          <h1>Car Audio &amp; Acoustic Services</h1>
          <p className="services-lead">
            Tailored package tiers for daily drivers and custom builds in Kottayam. Every package includes factory-safe wiring and post-install tuning.
          </p>

          <nav className="services-jump-nav" aria-label="Service categories">
            {services.map((service) => (
              <a key={service.id} href={`#${service.id}`} className="services-jump-pill">
                {service.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="services-catalog">
        <div className="sf-container services-catalog-stack">
          {services.map((service) => (
            <article key={service.id} id={service.id} className="service-section">
              <div className="service-section-info">
                <h2>{service.title}</h2>
                <p className="service-section-desc">{service.description}</p>
                <ul className="service-checklist">
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <Check size={15} strokeWidth={2.2} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="service-tiers-grid">
                {service.tiers.map((tier) => (
                  <div
                    key={tier.name}
                    className={`tier-card ${tier.highlight ? 'tier-card--featured' : ''}`}
                  >
                    <div className="tier-card-top">
                      <div className="tier-card-head">
                        <h3>{tier.name}</h3>
                        {tier.highlight && <span className="tier-badge">Popular</span>}
                      </div>
                      <p className="tier-desc">{tier.desc}</p>
                    </div>
                    <Link
                      to={`/booking?service=${service.id}&tier=${encodeURIComponent(tier.name)}`}
                      className={tier.highlight ? 'btn-accent tier-cta' : 'btn-secondary tier-cta'}
                    >
                      Select &amp; Book <ArrowRight size={15} strokeWidth={2} />
                    </Link>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="services-custom-band">
        <div className="sf-container services-custom-inner">
          <div>
            <h2>Need a vehicle-specific recommendation?</h2>
            <p>
              Tell us your car make, model, and budget — we’ll recommend the cleanest speaker, amp, or damping combination.
            </p>
          </div>
          <Link to="/booking?service=consultation" className="btn-primary">
            Book Free Consultation <ArrowRight size={16} strokeWidth={2} />
          </Link>
        </div>
      </section>
    </main>
  )
}
