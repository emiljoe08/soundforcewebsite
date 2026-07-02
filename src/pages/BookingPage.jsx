import { useState, useEffect, useRef } from 'react'
import { Speaker, Disc3, Headphones, Monitor, ShieldCheck, ChevronRight, ChevronLeft, Calendar, Clock, Car, User, CheckCircle2 } from 'lucide-react'
import Footer from '../components/Footer.jsx'
import './BookingPage.css'

const serviceOptions = [
  { id: 'speakers', icon: <Speaker size={24} />, title: 'Speaker Upgrades', desc: 'Component & coaxial speakers' },
  { id: 'subwoofers', icon: <Disc3 size={24} />, title: 'Subwoofer Builds', desc: 'Custom enclosures & bass' },
  { id: 'amplifiers', icon: <Headphones size={24} />, title: 'Amplifiers', desc: 'Power & DSP integration' },
  { id: 'headunits', icon: <Monitor size={24} />, title: 'Head Units', desc: 'Touchscreen & CarPlay' },
  { id: 'soundproofing', icon: <ShieldCheck size={24} />, title: 'Soundproofing', desc: 'Damping & noise reduction' },
  { id: 'consultation', icon: <User size={24} />, title: 'Free Consultation', desc: 'Not sure? Let us help' },
]

const timeSlots = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
  '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
]

const steps = [
  { label: 'Service', icon: <Speaker size={16} /> },
  { label: 'Date & Time', icon: <Calendar size={16} /> },
  { label: 'Details', icon: <Car size={16} /> },
  { label: 'Confirm', icon: <CheckCircle2 size={16} /> },
]

function generateCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const days = []

  // Empty cells for days before start
  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }

  for (let d = 1; d <= daysInMonth; d++) {
    days.push(d)
  }

  return days
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function BookingPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedService, setSelectedService] = useState(null)
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth())
  const [calendarYear, setCalendarYear] = useState(new Date().getFullYear())
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    carMake: '',
    carModel: '',
    carYear: '',
    notes: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const today = new Date()
  const calendarDays = generateCalendarDays(calendarYear, calendarMonth)

  const observerRef = useRef(null)
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observerRef.current.observe(el))
    return () => observerRef.current?.disconnect()
  }, [])

  function canProceed() {
    switch (currentStep) {
      case 0: return selectedService !== null
      case 1: return selectedDate !== null && selectedTime !== null
      case 2: return formData.name && formData.phone && formData.carMake && formData.carModel
      default: return true
    }
  }

  function handleNext() {
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  function handleBack() {
    if (currentStep > 0) setCurrentStep(currentStep - 1)
  }

  function handleSubmit() {
    setIsSubmitted(true)
  }

  function handleInputChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  function isPastDate(day) {
    if (!day) return true
    const date = new Date(calendarYear, calendarMonth, day)
    const todayClean = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    return date < todayClean
  }

  function isSunday(day) {
    if (!day) return false
    return new Date(calendarYear, calendarMonth, day).getDay() === 0
  }

  function navigateMonth(dir) {
    let newMonth = calendarMonth + dir
    let newYear = calendarYear
    if (newMonth < 0) { newMonth = 11; newYear-- }
    if (newMonth > 11) { newMonth = 0; newYear++ }
    setCalendarMonth(newMonth)
    setCalendarYear(newYear)
  }

  function formatSelectedDate() {
    if (!selectedDate) return ''
    const d = new Date(calendarYear, calendarMonth, selectedDate)
    return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  }

  if (isSubmitted) {
    return (
      <main className="booking-page" id="booking-page">
        <section className="booking-page__header">
          <div className="container">
            <div className="booking-success">
              <div className="booking-success__icon">
                <CheckCircle2 size={64} />
              </div>
              <h1>Booking <span style={{ color: 'var(--red)' }}>Confirmed!</span></h1>
              <p>
                Thank you, <strong>{formData.name}</strong>! Your appointment for{' '}
                <strong>{serviceOptions.find(s => s.id === selectedService)?.title}</strong> has been
                booked for <strong>{formatSelectedDate()}</strong> at <strong>{selectedTime}</strong>.
              </p>
              <div className="booking-success__details glass-card">
                <div className="booking-success__row">
                  <span>Service</span>
                  <strong>{serviceOptions.find(s => s.id === selectedService)?.title}</strong>
                </div>
                <div className="booking-success__row">
                  <span>Date</span>
                  <strong>{formatSelectedDate()}</strong>
                </div>
                <div className="booking-success__row">
                  <span>Time</span>
                  <strong>{selectedTime}</strong>
                </div>
                <div className="booking-success__row">
                  <span>Vehicle</span>
                  <strong>{formData.carYear} {formData.carMake} {formData.carModel}</strong>
                </div>
                <div className="booking-success__row">
                  <span>Phone</span>
                  <strong>{formData.phone}</strong>
                </div>
              </div>
              <p className="booking-success__note">
                We'll send you a confirmation via WhatsApp/SMS shortly. See you at the shop! 🔊
              </p>
            </div>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="booking-page" id="booking-page">
      {/* Header */}
      <section className="booking-page__header">
        <div className="container">
          <div className="section-tag" style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
            [ <b>Book Appointment</b> ]
          </div>
          <h1 className="section-title">Schedule Your <span style={{ color: 'var(--red)' }}>Installation</span></h1>
          <p>Pick a service, choose your slot, and we'll handle the rest.</p>
        </div>
      </section>

      {/* Progress Bar */}
      <div className="container">
        <div className="booking-progress" id="booking-progress">
          {steps.map((step, i) => (
            <div
              key={i}
              className={`booking-progress__step ${i <= currentStep ? 'booking-progress__step--active' : ''} ${i < currentStep ? 'booking-progress__step--done' : ''}`}
            >
              <div className="booking-progress__circle">
                {i < currentStep ? <CheckCircle2 size={18} /> : step.icon}
              </div>
              <span className="booking-progress__label">{step.label}</span>
              {i < steps.length - 1 && <div className="booking-progress__line" />}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <section className="section booking-content">
        <div className="container">
          {/* Step 0: Select Service */}
          {currentStep === 0 && (
            <div className="booking-step animate-fade-in" id="step-service">
              <h2>Select a Service</h2>
              <p className="booking-step__subtitle">What would you like us to work on?</p>
              <div className="booking-services-grid">
                {serviceOptions.map((svc) => (
                  <button
                    key={svc.id}
                    className={`booking-service-card glass-card ${selectedService === svc.id ? 'booking-service-card--selected' : ''}`}
                    onClick={() => setSelectedService(svc.id)}
                    id={`service-option-${svc.id}`}
                  >
                    <div className="booking-service-card__icon">{svc.icon}</div>
                    <h4>{svc.title}</h4>
                    <p>{svc.desc}</p>
                    {selectedService === svc.id && (
                      <div className="booking-service-card__check">
                        <CheckCircle2 size={20} />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Date & Time */}
          {currentStep === 1 && (
            <div className="booking-step animate-fade-in" id="step-datetime">
              <h2>Pick a Date & Time</h2>
              <p className="booking-step__subtitle">Choose your preferred appointment slot.</p>

              <div className="booking-datetime">
                {/* Calendar */}
                <div className="booking-calendar glass-card">
                  <div className="booking-calendar__nav">
                    <button onClick={() => navigateMonth(-1)} className="booking-calendar__nav-btn" aria-label="Previous month">
                      <ChevronLeft size={20} />
                    </button>
                    <span className="booking-calendar__month">
                      {MONTHS[calendarMonth]} {calendarYear}
                    </span>
                    <button onClick={() => navigateMonth(1)} className="booking-calendar__nav-btn" aria-label="Next month">
                      <ChevronRight size={20} />
                    </button>
                  </div>

                  <div className="booking-calendar__weekdays">
                    {WEEKDAYS.map((wd) => (
                      <span key={wd}>{wd}</span>
                    ))}
                  </div>

                  <div className="booking-calendar__days">
                    {calendarDays.map((day, i) => (
                      <button
                        key={i}
                        className={`booking-calendar__day ${!day ? 'booking-calendar__day--empty' : ''} ${isPastDate(day) || isSunday(day) ? 'booking-calendar__day--disabled' : ''} ${selectedDate === day ? 'booking-calendar__day--selected' : ''} ${day === today.getDate() && calendarMonth === today.getMonth() && calendarYear === today.getFullYear() ? 'booking-calendar__day--today' : ''}`}
                        onClick={() => day && !isPastDate(day) && !isSunday(day) && setSelectedDate(day)}
                        disabled={!day || isPastDate(day) || isSunday(day)}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slots */}
                <div className="booking-times">
                  <h4><Clock size={16} /> Available Slots</h4>
                  <div className="booking-times__grid">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        className={`booking-time-chip ${selectedTime === slot ? 'booking-time-chip--selected' : ''}`}
                        onClick={() => setSelectedTime(slot)}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Vehicle & Contact */}
          {currentStep === 2 && (
            <div className="booking-step animate-fade-in" id="step-details">
              <h2>Your Details</h2>
              <p className="booking-step__subtitle">Tell us about yourself and your vehicle.</p>

              <div className="booking-form glass-card">
                <div className="booking-form__section">
                  <h4><User size={16} /> Contact Information</h4>
                  <div className="booking-form__row">
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input
                        type="text"
                        className="form-input"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your name"
                        id="input-name"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone Number *</label>
                      <input
                        type="tel"
                        className="form-input"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 79070 77063"
                        id="input-phone"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email (Optional)</label>
                    <input
                      type="email"
                      className="form-input"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@email.com"
                      id="input-email"
                    />
                  </div>
                </div>

                <div className="booking-form__section">
                  <h4><Car size={16} /> Vehicle Information</h4>
                  <div className="booking-form__row booking-form__row--3">
                    <div className="form-group">
                      <label className="form-label">Car Make *</label>
                      <input
                        type="text"
                        className="form-input"
                        name="carMake"
                        value={formData.carMake}
                        onChange={handleInputChange}
                        placeholder="e.g. Hyundai"
                        id="input-car-make"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Car Model *</label>
                      <input
                        type="text"
                        className="form-input"
                        name="carModel"
                        value={formData.carModel}
                        onChange={handleInputChange}
                        placeholder="e.g. Creta"
                        id="input-car-model"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Year</label>
                      <input
                        type="text"
                        className="form-input"
                        name="carYear"
                        value={formData.carYear}
                        onChange={handleInputChange}
                        placeholder="e.g. 2023"
                        id="input-car-year"
                      />
                    </div>
                  </div>
                </div>

                <div className="booking-form__section">
                  <div className="form-group">
                    <label className="form-label">Additional Notes</label>
                    <textarea
                      className="form-input"
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Any specific requirements, budget range, or questions..."
                      id="input-notes"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Confirmation */}
          {currentStep === 3 && (
            <div className="booking-step animate-fade-in" id="step-confirm">
              <h2>Review & Confirm</h2>
              <p className="booking-step__subtitle">Double-check your booking details before confirming.</p>

              <div className="booking-summary glass-card">
                <div className="booking-summary__row">
                  <span className="booking-summary__label">Service</span>
                  <span className="booking-summary__value">
                    {serviceOptions.find(s => s.id === selectedService)?.title}
                  </span>
                </div>
                <div className="booking-summary__row">
                  <span className="booking-summary__label">Date</span>
                  <span className="booking-summary__value">{formatSelectedDate()}</span>
                </div>
                <div className="booking-summary__row">
                  <span className="booking-summary__label">Time</span>
                  <span className="booking-summary__value">{selectedTime}</span>
                </div>
                <div className="booking-summary__divider" />
                <div className="booking-summary__row">
                  <span className="booking-summary__label">Name</span>
                  <span className="booking-summary__value">{formData.name}</span>
                </div>
                <div className="booking-summary__row">
                  <span className="booking-summary__label">Phone</span>
                  <span className="booking-summary__value">{formData.phone}</span>
                </div>
                {formData.email && (
                  <div className="booking-summary__row">
                    <span className="booking-summary__label">Email</span>
                    <span className="booking-summary__value">{formData.email}</span>
                  </div>
                )}
                <div className="booking-summary__divider" />
                <div className="booking-summary__row">
                  <span className="booking-summary__label">Vehicle</span>
                  <span className="booking-summary__value">
                    {formData.carYear} {formData.carMake} {formData.carModel}
                  </span>
                </div>
                {formData.notes && (
                  <div className="booking-summary__row">
                    <span className="booking-summary__label">Notes</span>
                    <span className="booking-summary__value">{formData.notes}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="booking-nav">
            {currentStep > 0 && (
              <button className="btn-sf btn-sf-ghost" onClick={handleBack} id="btn-back">
                <ChevronLeft size={16} /> Back
              </button>
            )}
            <div style={{ flex: 1 }} />
            {currentStep < 3 ? (
              <button
                className="btn-sf btn-sf-primary"
                onClick={handleNext}
                disabled={!canProceed()}
                id="btn-next"
                style={{ opacity: !canProceed() ? 0.5 : 1, cursor: !canProceed() ? 'not-allowed' : 'none' }}
              >
                Continue <ChevronRight size={16} />
              </button>
            ) : (
              <button
                className="btn-sf btn-sf-primary"
                onClick={handleSubmit}
                id="btn-confirm"
              >
                Confirm Booking <CheckCircle2 size={18} />
              </button>
            )}
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}
