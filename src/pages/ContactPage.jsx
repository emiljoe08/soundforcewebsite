import { useState, useEffect, useRef } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react'
import Footer from '../components/Footer.jsx'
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
  const [isSubmitted, setIsSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: '', phone: '', message: '' })
    }, 4000)
  }

  const todayDay = new Date().toLocaleDateString('en-US', { weekday: 'long' })

  return (
    <main className="contact-page">
      <section className="contact-page__header">
        <div className="section-tag" style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          [ <b>Contact Us</b> ]
        </div>
        <h1 className="section-title">Get in <span style={{ color: 'var(--red)' }}>Touch</span></h1>
        <p>Walk-ins welcome! But for installations, we recommend booking an appointment to secure your slot.</p>
      </section>

      <section className="contact-page__content">
        <div className="contact-info-blocks">
          <a href="tel:+917907077063" className="contact-card">
            <div className="contact-card__icon"><Phone size={32} /></div>
            <h4>Call Us</h4>
            <p>+91 79070 77063</p>
          </a>
          <a href="mailto:hello@soundforceaudios.com" className="contact-card">
            <div className="contact-card__icon"><Mail size={32} /></div>
            <h4>Email</h4>
            <p>hello@soundforceaudios.com</p>
          </a>
          <a href="https://maps.app.goo.gl/ZMePTSEjEw4HV8Mo8?g_st=aw" target="_blank" rel="noreferrer" className="contact-card">
            <div className="contact-card__icon"><MapPin size={32} /></div>
            <h4>Visit Us</h4>
            <p>Kottayam, Kerala</p>
          </a>
        </div>

        <div className="contact-grid">
          <div className="contact-map">
            <iframe
              title="SoundForce Audios Location"
              src="https://maps.google.com/maps?q=SoundForce+Audios,+Kottayam,+Kerala&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(1) invert(1) contrast(1.2)' }}
              allowFullScreen=""
              loading="lazy"
            />
          </div>

          <div className="contact-form-side">
            <div className="contact-hours">
              <h3><Clock size={20} style={{ color: 'var(--red)' }} /> Working Hours</h3>
              <div className="contact-hours__list">
                {workingHours.map((item) => (
                  <div key={item.day} className={`contact-hour-row ${item.day === todayDay ? 'today' : ''}`}>
                    <span>{item.day}</span>
                    <span>{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="contact-form">
              <h3><Send size={20} style={{ color: 'var(--red)' }} /> Quick Message</h3>
              {isSubmitted ? (
                <div className="contact-success">
                  <CheckCircle2 size={48} style={{ color: 'var(--red)', margin: '0 auto 16px' }} />
                  <p>Message sent! We'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">Your Name</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-input"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea
                      className="form-input"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>
                  <button type="submit" className="btn-sf btn-sf-primary" style={{ width: '100%', marginTop: '16px' }}>
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
