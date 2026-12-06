import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle2, ArrowUpRight } from 'lucide-react'
import './ContactPage.css'

const workingHours = [
  { day: 'Monday', hours: '10:00 AM – 8:00 PM', open: true },
  { day: 'Tuesday', hours: '10:00 AM – 8:00 PM', open: true },
  { day: 'Wednesday', hours: '10:00 AM – 8:00 PM', open: true },
  { day: 'Thursday', hours: '10:00 AM – 8:00 PM', open: true },
  { day: 'Friday', hours: '10:00 AM – 8:00 PM', open: true },
  { day: 'Saturday', hours: '10:00 AM – 6:00 PM', open: true },
  { day: 'Sunday', hours: 'Closed', open: false },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' })
  const [formError, setFormError] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const todayDay = new Date().toLocaleDateString('en-US', { weekday: 'long' })

  const whatsappInquiryUrl = `https://wa.me/917907077063?text=${encodeURIComponent(
    [
      'SoundForce Audios — Website Inquiry',
      `Name: ${formData.name.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      `Message: ${formData.message.trim()}`,
    ].join('\n')
  )}`

  function handleChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (formError) setFormError('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!formData.name.trim()) {
      setFormError('Enter your name so we know who is reaching out.')
      return
    }
    const digits = formData.phone.replace(/\D/g, '')
    if (digits.length < 10) {
      setFormError('Enter a valid 10-digit phone or WhatsApp number.')
      return
    }
    if (!formData.message.trim()) {
      setFormError('Share your car model or what you are looking to upgrade.')
      return
    }
    setFormError('')
    window.open(whatsappInquiryUrl, '_blank', 'noopener,noreferrer')
    setIsSubmitted(true)
  }

  return (
    <main id="main-content" className="contact-page">
      <section className="contact-header">
        <div className="sf-container">
          <h1>Visit or Message the Workshop</h1>
          <p className="contact-lead">
            Walk-ins are welcome in Kottayam for consultations and sound checks. For full installations, reserve a bay ahead of time.
          </p>

          <div className="contact-cards-grid">
            <a href="tel:+917907077063" className="contact-channel-card">
              <div className="contact-channel-icon"><Phone size={20} strokeWidth={1.8} /></div>
              <div>
                <h2>Call Studio</h2>
                <p className="tabular">+91 79070 77063</p>
              </div>
            </a>

            <a
              href="https://wa.me/917907077063"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel-card"
            >
              <div className="contact-channel-icon"><MessageCircle size={20} strokeWidth={1.8} /></div>
              <div>
                <h2>WhatsApp</h2>
                <p className="tabular">Chat with the bay team</p>
              </div>
            </a>

            <a href="mailto:hello@soundforceaudios.com" className="contact-channel-card">
              <div className="contact-channel-icon"><Mail size={20} strokeWidth={1.8} /></div>
              <div>
                <h2>Email</h2>
                <p>hello@soundforceaudios.com</p>
              </div>
            </a>

            <a
              href="https://maps.app.goo.gl/ZMePTSEjEw4HV8Mo8?g_st=aw"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel-card"
            >
              <div className="contact-channel-icon"><MapPin size={20} strokeWidth={1.8} /></div>
              <div>
                <h2>Directions</h2>
                <p>Kottayam, Kerala <ArrowUpRight size={13} style={{ display: 'inline', verticalAlign: 'middle' }} /></p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="contact-main">
        <div className="sf-container contact-main-grid">
          <div className="contact-left-col">
            <div className="contact-map-frame">
              <iframe
                title="SoundForce Audios Kottayam Map"
                src="https://maps.google.com/maps?q=SoundForce+Audios,+Kottayam,+Kerala&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.85) invert(0.92) contrast(1.05) brightness(0.92)' }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>

            <div className="contact-hours-card">
              <h3>
                <Clock size={18} strokeWidth={1.8} />
                Workshop Hours
              </h3>
              <dl className="contact-hours-list">
                {workingHours.map((item) => {
                  const isToday = item.day === todayDay
                  return (
                    <div
                      key={item.day}
                      className={`contact-hour-row ${isToday ? 'today' : ''} ${!item.open ? 'closed' : ''}`}
                    >
                      <dt>
                        {item.day}
                        {isToday && <span className="today-tag">Today</span>}
                      </dt>
                      <dd className="tabular">{item.hours}</dd>
                    </div>
                  )
                })}
              </dl>
            </div>
          </div>

          <div className="contact-form-card">
            <h2>Send a quick inquiry</h2>
            <p className="contact-form-sub">
              Tell us your car model and what you want to improve. Submitting opens a pre-filled WhatsApp chat with our team.
            </p>

            {isSubmitted ? (
              <div className="contact-success-box">
                <CheckCircle2 size={36} strokeWidth={1.8} />
                <h3>WhatsApp inquiry ready</h3>
                <p>
                  We opened WhatsApp to <strong>+91 79070 77063</strong> with your message. Hit send there to reach us immediately.
                </p>
                <div className="contact-success-actions">
                  <a href={whatsappInquiryUrl} target="_blank" rel="noopener noreferrer" className="btn-accent">
                    <MessageCircle size={16} strokeWidth={2} />
                    Open WhatsApp Again
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false)
                      setFormData({ name: '', phone: '', message: '' })
                    }}
                    className="btn-secondary"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="contact-form-fields">
                <div className="form-field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Arjun Nair"
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-phone">Phone / WhatsApp</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-message">Vehicle &amp; Upgrade Goals</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="e.g. 2022 Hyundai Creta — looking for front component speakers + 4-door damping"
                    rows={4}
                    required
                  />
                </div>

                {formError && (
                  <div className="booking-error" role="alert">
                    {formError}
                  </div>
                )}

                <button type="submit" className="btn-primary contact-submit-btn">
                  <MessageCircle size={16} strokeWidth={2} />
                  Send via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
