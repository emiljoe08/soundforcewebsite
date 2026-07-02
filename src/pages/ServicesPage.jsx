import { Link } from 'react-router-dom'
import { Speaker, Disc3, Headphones, Monitor, ShieldCheck, ArrowRight, Check } from 'lucide-react'
import Footer from '../components/Footer.jsx'
import './ServicesPage.css'

const services = [
  {
    id: 'speakers',
    icon: <Speaker size={32} />,
    title: 'Speaker Upgrades',
    description: 'Replace your factory speakers with premium components for dramatically improved clarity, imaging, and soundstage. We handle everything from simple drop-in replacements to custom fabrication.',
    features: ['Component & coaxial speakers', 'Tweeter upgrades', 'Custom mounting rings & adapters', 'Sound tuning & balancing'],
    tiers: [
      { name: 'Basic', price: '₹3,999', desc: 'Coaxial speaker swap (front pair)', highlight: false },
      { name: 'Premium', price: '₹8,999', desc: 'Component speakers + tweeters + crossover', highlight: true },
      { name: 'Custom', price: '₹15,999+', desc: 'Full 3-way setup with custom fabrication', highlight: false },
    ],
  },
  {
    id: 'subwoofers',
    icon: <Disc3 size={32} />,
    title: 'Subwoofer Builds',
    description: 'Feel the bass. From compact under-seat subs to trunk-filling custom enclosures, we design and build subwoofer systems that deliver deep, clean, and powerful low-end.',
    features: ['Custom enclosure design (ported/sealed)', 'Single & dual sub configurations', 'LED-lit showpiece builds', 'Trunk & under-seat options'],
    tiers: [
      { name: 'Basic', price: '₹7,999', desc: 'Single 10" sub with prefab box', highlight: false },
      { name: 'Premium', price: '₹14,999', desc: 'Single 12" sub with custom ported enclosure', highlight: true },
      { name: 'Custom', price: '₹24,999+', desc: 'Dual sub setup with LED-lit custom build', highlight: false },
    ],
  },
  {
    id: 'amplifiers',
    icon: <Headphones size={32} />,
    title: 'Amplifiers',
    description: 'Power your system properly. We install and tune mono, 2-channel, 4-channel, and multi-channel amplifiers with clean wiring and proper gain structure.',
    features: ['Mono & multi-channel amps', 'DSP integration & tuning', 'Clean power wiring & fusing', 'Big 3 upgrade available'],
    tiers: [
      { name: 'Basic', price: '₹5,499', desc: '2-channel amp + wiring kit', highlight: false },
      { name: 'Premium', price: '₹12,999', desc: '4-channel amp + sub amp + full wiring', highlight: true },
      { name: 'Custom', price: '₹19,999+', desc: 'Multi-amp setup with DSP processor', highlight: false },
    ],
  },
  {
    id: 'headunits',
    icon: <Monitor size={32} />,
    title: 'Head Units',
    description: 'Upgrade your dashboard with modern touchscreen head units featuring Android Auto, Apple CarPlay, navigation, and high-resolution audio output.',
    features: ['Android Auto & Apple CarPlay', 'Touchscreen displays (7" / 9" / 10")', 'OEM steering wheel integration', 'Backup camera compatible'],
    tiers: [
      { name: 'Basic', price: '₹6,999', desc: '7" aftermarket touchscreen', highlight: false },
      { name: 'Premium', price: '₹14,999', desc: '9" Android with CarPlay + camera', highlight: true },
      { name: 'Custom', price: '₹22,999+', desc: 'OEM-style unit with DSP output', highlight: false },
    ],
  },
  {
    id: 'soundproofing',
    icon: <ShieldCheck size={32} />,
    title: 'Soundproofing & Damping',
    description: 'Eliminate road noise, vibrations, and rattles. Our professional damping treatments transform your cabin into a quiet, acoustically treated listening environment.',
    features: ['Door panel damping', 'Floor & firewall treatment', 'Trunk / boot deadening', 'Vibration-free speaker mounting'],
    tiers: [
      { name: 'Basic', price: '₹4,999', desc: 'Front doors only (2 doors)', highlight: false },
      { name: 'Premium', price: '₹9,999', desc: 'All 4 doors + trunk', highlight: true },
      { name: 'Custom', price: '₹17,999+', desc: 'Full vehicle — doors, floor, roof, trunk', highlight: false },
    ],
  },
]

export default function ServicesPage() {
  return (
    <main className="services-page">
      {/* Page Header */}
      <section className="services-page__header">
        <div className="section-tag">[ <b>Services</b> ] What we offer</div>
        <h1 className="section-title">Premium Car Audio <span style={{ color: 'var(--red)' }}>Installations</span></h1>
        <p>
          From basic speaker swaps to full custom show-car builds — we have the expertise and
          premium components to transform any vehicle's sound system.
        </p>
      </section>

      {/* Services List */}
      <section className="services-page__list">
        {services.map((service, index) => (
          <div key={service.id} className="service-block">
            <div className="service-block__header">
              <div className="service-block__icon">{service.icon}</div>
              <div>
                <h2 className="service-block__title">{service.title}</h2>
                <p className="service-block__desc">{service.description}</p>
              </div>
            </div>

            <div className="service-block__content">
              {/* Features */}
              <div className="service-block__features">
                <h4>What's Included</h4>
                <ul>
                  {service.features.map((f, i) => (
                    <li key={i}>
                      <Check size={16} className="service-block__check" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pricing Tiers */}
              <div className="service-block__tiers">
                {service.tiers.map((tier, i) => (
                  <div
                    key={i}
                    className={`tier-card ${tier.highlight ? 'tier-card--popular' : ''}`}
                  >
                    {tier.highlight && <span className="tier-card__badge">Most Popular</span>}
                    <h4 className="tier-card__name">{tier.name}</h4>
                    <span className="tier-card__price">{tier.price}</span>
                    <p className="tier-card__desc">{tier.desc}</p>
                    <Link to="/booking" className="btn-sf btn-sf-ghost" style={{ padding: '12px 24px', width: '100%' }}>
                      Book This
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Bottom CTA */}
      <section className="services-page__cta">
        <h2>Not sure what you need?</h2>
        <p className="service-block__desc" style={{ margin: '0 auto 40px' }}>
          Book a free consultation — we'll inspect your vehicle and recommend the perfect setup.
        </p>
        <Link to="/booking" className="btn-sf btn-sf-primary">
          Book Free Consultation
        </Link>
      </section>
      
      <Footer />
    </main>
  )
}
