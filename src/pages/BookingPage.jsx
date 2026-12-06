import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Speaker,
  Disc3,
  Headphones,
  Monitor,
  ShieldCheck,
  User,
  ChevronRight,
  ChevronLeft,
  Calendar,
  Car,
  CheckCircle2,
  MessageCircle,
  Copy,
  Check,
  Phone,
} from 'lucide-react'
import './BookingPage.css'

const serviceOptions = [
  { id: 'speakers', icon: <Speaker size={20} strokeWidth={1.8} />, title: 'Speaker Upgrades', desc: 'Component & coaxial staging' },
  { id: 'subwoofers', icon: <Disc3 size={20} strokeWidth={1.8} />, title: 'Subwoofer Builds', desc: 'Custom enclosures & bass' },
  { id: 'amplifiers', icon: <Headphones size={20} strokeWidth={1.8} />, title: 'Amplifiers & DSP', desc: 'Power & RTA calibration' },
  { id: 'headunits', icon: <Monitor size={20} strokeWidth={1.8} />, title: 'Head Units & CarPlay', desc: 'Touchscreen & OEM fit' },
  { id: 'soundproofing', icon: <ShieldCheck size={20} strokeWidth={1.8} />, title: 'Soundproofing & Damping', desc: 'Doors, floor & boot deadening' },
  { id: 'consultation', icon: <User size={20} strokeWidth={1.8} />, title: 'Free Consultation', desc: 'Vehicle-specific advice' },
]

const allTimeSlots = [
  { label: '10:00 AM', minutes: 10 * 60 },
  { label: '10:30 AM', minutes: 10 * 60 + 30 },
  { label: '11:00 AM', minutes: 11 * 60 },
  { label: '11:30 AM', minutes: 11 * 60 + 30 },
  { label: '12:00 PM', minutes: 12 * 60 },
  { label: '12:30 PM', minutes: 12 * 60 + 30 },
  { label: '2:00 PM', minutes: 14 * 60 },
  { label: '2:30 PM', minutes: 14 * 60 + 30 },
  { label: '3:00 PM', minutes: 15 * 60 },
  { label: '3:30 PM', minutes: 15 * 60 + 30 },
  { label: '4:00 PM', minutes: 16 * 60 },
  { label: '4:30 PM', minutes: 16 * 60 + 30 },
  { label: '5:00 PM', minutes: 17 * 60 },
  { label: '5:30 PM', minutes: 17 * 60 + 30 },
  { label: '6:00 PM', minutes: 18 * 60 },
  { label: '6:30 PM', minutes: 18 * 60 + 30 },
]

const steps = [
  { label: 'Service', icon: <Speaker size={15} strokeWidth={1.8} /> },
  { label: 'Date & Time', icon: <Calendar size={15} strokeWidth={1.8} /> },
  { label: 'Vehicle & Contact', icon: <Car size={15} strokeWidth={1.8} /> },
  { label: 'Review & Send', icon: <CheckCircle2 size={15} strokeWidth={1.8} /> },
]

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function generateCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const days = []
  for (let i = 0; i < firstDay; i++) days.push(null)
  for (let d = 1; d <= daysInMonth; d++) days.push(d)
  return days
}

export default function BookingPage() {
  const [searchParams] = useSearchParams()
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedService, setSelectedService] = useState(null)
  const [selectedTier, setSelectedTier] = useState('')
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
  const [stepError, setStepError] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const paramService = searchParams.get('service')
    const paramTier = searchParams.get('tier')
    if (paramService && serviceOptions.some((s) => s.id === paramService)) {
      setSelectedService(paramService)
    }
    if (paramTier) {
      setSelectedTier(paramTier)
    }
  }, [searchParams])

  const today = new Date()
  const calendarDays = generateCalendarDays(calendarYear, calendarMonth)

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

  function getAvailableSlots(day) {
    if (!day) return []
    const date = new Date(calendarYear, calendarMonth, day)
    const isSat = date.getDay() === 6
    const isToday =
      date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate()
    const nowMinutes = today.getHours() * 60 + today.getMinutes() + 30

    return allTimeSlots.filter((slot) => {
      if (isSat && slot.minutes >= 18 * 60) return false
      if (isToday && slot.minutes <= nowMinutes) return false
      return true
    })
  }

  function handleSelectDate(day) {
    setSelectedDate(day)
    setStepError('')
    const available = getAvailableSlots(day)
    if (selectedTime && !available.some((s) => s.label === selectedTime)) {
      setSelectedTime(null)
    }
  }

  function navigateMonth(dir) {
    let newMonth = calendarMonth + dir
    let newYear = calendarYear
    if (newMonth < 0) {
      newMonth = 11
      newYear--
    }
    if (newMonth > 11) {
      newMonth = 0
      newYear++
    }
    setCalendarMonth(newMonth)
    setCalendarYear(newYear)
    setSelectedDate(null)
    setSelectedTime(null)
  }

  function formatSelectedDate() {
    if (!selectedDate) return ''
    const d = new Date(calendarYear, calendarMonth, selectedDate)
    return d.toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  function handleInputChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (stepError) setStepError('')
  }

  function validateStep() {
    if (currentStep === 0 && !selectedService) {
      setStepError('Select a service category to continue.')
      return false
    }
    if (currentStep === 1 && (!selectedDate || !selectedTime)) {
      setStepError('Choose both an installation date and an available time slot.')
      return false
    }
    if (currentStep === 2) {
      if (!formData.name.trim()) {
        setStepError('Enter your name so the workshop knows who to ask for.')
        return false
      }
      const digits = formData.phone.replace(/\D/g, '')
      if (digits.length < 10) {
        setStepError('Enter a valid 10-digit phone or WhatsApp number.')
        return false
      }
      if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        setStepError('Enter a valid email address, or leave the email field blank.')
        return false
      }
      if (!formData.carMake.trim() || !formData.carModel.trim()) {
        setStepError('Enter your vehicle make and model so we can prepare the right bay and harness.')
        return false
      }
    }
    setStepError('')
    return true
  }

  function handleNext() {
    if (!validateStep()) return
    if (currentStep < 3) setCurrentStep((s) => s + 1)
  }

  function handleBack() {
    setStepError('')
    if (currentStep > 0) setCurrentStep((s) => s - 1)
  }

  const chosenServiceTitle = serviceOptions.find((s) => s.id === selectedService)?.title || ''
  const serviceDisplay = selectedTier ? `${chosenServiceTitle} (${selectedTier} tier)` : chosenServiceTitle
  const vehicleDisplay = [formData.carYear, formData.carMake, formData.carModel].filter(Boolean).join(' ')

  function buildBookingSummaryText() {
    return [
      'SoundForce Audios — Booking Request',
      `Service: ${serviceDisplay}`,
      `Date: ${formatSelectedDate()}`,
      `Time: ${selectedTime}`,
      `Vehicle: ${vehicleDisplay}`,
      `Name: ${formData.name.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      formData.email.trim() ? `Email: ${formData.email.trim()}` : null,
      formData.notes.trim() ? `Notes: ${formData.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n')
  }

  const whatsappUrl = `https://wa.me/917907077063?text=${encodeURIComponent(buildBookingSummaryText())}`

  function handleSubmit() {
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setIsSubmitted(true)
  }

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(buildBookingSummaryText())
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const availableSlots = getAvailableSlots(selectedDate)

  if (isSubmitted) {
    return (
      <main id="main-content" className="booking-page">
        <section className="booking-success-wrap">
          <div className="sf-container">
            <div className="booking-success-card">
              <div className="booking-success-icon">
                <CheckCircle2 size={40} strokeWidth={1.8} />
              </div>
              <h1>Send your slot request on WhatsApp</h1>
              <p className="booking-success-lead">
                We opened a pre-filled WhatsApp message to <strong>+91 79070 77063</strong> with your details.
                Hit send in WhatsApp to confirm your bay at our Kottayam workshop.
              </p>

              <dl className="booking-summary-list">
                <div className="booking-summary-row">
                  <dt>Service</dt>
                  <dd>{serviceDisplay}</dd>
                </div>
                <div className="booking-summary-row">
                  <dt>Date</dt>
                  <dd>{formatSelectedDate()}</dd>
                </div>
                <div className="booking-summary-row">
                  <dt>Time</dt>
                  <dd className="tabular">{selectedTime}</dd>
                </div>
                <div className="booking-summary-row">
                  <dt>Vehicle</dt>
                  <dd>{vehicleDisplay}</dd>
                </div>
                <div className="booking-summary-row">
                  <dt>Contact</dt>
                  <dd className="tabular">{formData.name} · {formData.phone}</dd>
                </div>
              </dl>

              <div className="booking-success-actions">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-accent">
                  <MessageCircle size={16} strokeWidth={2} />
                  Open WhatsApp Again
                </a>
                <button type="button" onClick={handleCopySummary} className="btn-secondary">
                  {copied ? <Check size={16} strokeWidth={2} /> : <Copy size={16} strokeWidth={1.8} />}
                  {copied ? 'Copied Summary' : 'Copy Details'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="btn-secondary"
                >
                  Edit Booking
                </button>
                <Link to="/" className="btn-secondary">
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main id="main-content" className="booking-page">
      <section className="booking-header">
        <div className="sf-container booking-header-inner">
          <div>
            <h1>Book an Installation Slot</h1>
            <p className="booking-lead">
              Select your service, preferred Kottayam workshop slot, and vehicle details. Your booking goes straight to our bay team on WhatsApp.
            </p>
          </div>
          <a href="tel:+917907077063" className="btn-secondary tabular">
            <Phone size={15} strokeWidth={1.8} />
            Call +91 79070 77063
          </a>
        </div>
      </section>

      <section className="booking-body">
        <div className="sf-container">
          <ol className="booking-steps" aria-label="Booking progress">
            {steps.map((step, index) => (
              <li
                key={step.label}
                className={`booking-step ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'done' : ''}`}
                aria-current={index === currentStep ? 'step' : undefined}
              >
                <span className="booking-step-num tabular">{index < currentStep ? <Check size={14} strokeWidth={2.5} /> : index + 1}</span>
                <span className="booking-step-label">{step.label}</span>
              </li>
            ))}
          </ol>

          <div className="booking-panel">
            {currentStep === 0 && (
              <div className="step-content">
                <div className="step-head">
                  <h2>Select a service</h2>
                  {selectedTier && (
                    <span className="selected-tier-chip">
                      Selected tier: <strong>{selectedTier}</strong>
                    </span>
                  )}
                </div>

                <div className="service-select-grid">
                  {serviceOptions.map((service) => {
                    const isSelected = selectedService === service.id
                    return (
                      <button
                        type="button"
                        key={service.id}
                        className={`service-select-card ${isSelected ? 'selected' : ''}`}
                        onClick={() => {
                          setSelectedService(service.id)
                          if (selectedService !== service.id) setSelectedTier('')
                          setStepError('')
                        }}
                        aria-pressed={isSelected}
                      >
                        <div className="service-select-icon">{service.icon}</div>
                        <div className="service-select-text">
                          <strong>{service.title}</strong>
                          <span>{service.desc}</span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="step-content">
                <div className="step-head">
                  <h2>Pick a date &amp; time</h2>
                  <p className="step-note">Mon–Fri 10:00 AM – 8:00 PM · Sat 10:00 AM – 6:00 PM · Sundays closed</p>
                </div>

                <div className="datetime-grid">
                  <div className="calendar-box">
                    <div className="calendar-nav">
                      <button
                        type="button"
                        onClick={() => navigateMonth(-1)}
                        className="calendar-nav-btn"
                        aria-label="Previous month"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <h3>{MONTHS[calendarMonth]} {calendarYear}</h3>
                      <button
                        type="button"
                        onClick={() => navigateMonth(1)}
                        className="calendar-nav-btn"
                        aria-label="Next month"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>

                    <div className="calendar-weekdays">
                      {WEEKDAYS.map((d) => <div key={d}>{d}</div>)}
                    </div>

                    <div className="calendar-days">
                      {calendarDays.map((day, idx) => {
                        const disabled = !day || isPastDate(day) || isSunday(day)
                        const isSelected = Boolean(day) && selectedDate === day
                        return (
                          <button
                            type="button"
                            key={idx}
                            disabled={disabled}
                            onClick={() => !disabled && handleSelectDate(day)}
                            className={`calendar-day tabular ${!day ? 'empty' : ''} ${disabled && day ? 'disabled' : ''} ${isSelected ? 'selected' : ''}`}
                            aria-label={day ? `${day} ${MONTHS[calendarMonth]} ${calendarYear}` : undefined}
                            aria-pressed={isSelected}
                          >
                            {day || ''}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="timeslots-box">
                    <h3>
                      {selectedDate ? `Available slots — ${formatSelectedDate()}` : 'Select a date first'}
                    </h3>
                    {selectedDate ? (
                      availableSlots.length > 0 ? (
                        <div className="timeslots-grid">
                          {availableSlots.map((slot) => (
                            <button
                              type="button"
                              key={slot.label}
                              className={`timeslot-chip tabular ${selectedTime === slot.label ? 'selected' : ''}`}
                              onClick={() => {
                                setSelectedTime(slot.label)
                                setStepError('')
                              }}
                              aria-pressed={selectedTime === slot.label}
                            >
                              {slot.label}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="timeslots-empty">
                          No remaining slots for today. Please select tomorrow or another open day.
                        </p>
                      )
                    ) : (
                      <p className="timeslots-empty">
                        Choose an open Monday–Saturday date on the calendar to see available bay times.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="step-content">
                <div className="step-head">
                  <h2>Vehicle &amp; contact details</h2>
                  <p className="step-note">Fields marked * are required so we can confirm your bay.</p>
                </div>

                <div className="booking-form-grid">
                  <div className="form-field">
                    <label htmlFor="booking-name">Full Name *</label>
                    <input
                      id="booking-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Arjun Nair"
                      autoComplete="name"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="booking-phone">Phone / WhatsApp *</label>
                    <input
                      id="booking-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="booking-email">Email (optional)</label>
                    <input
                      id="booking-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="booking-make">Car Make *</label>
                    <input
                      id="booking-make"
                      type="text"
                      name="carMake"
                      value={formData.carMake}
                      onChange={handleInputChange}
                      placeholder="e.g. Hyundai, Toyota, Maruti"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="booking-model">Car Model *</label>
                    <input
                      id="booking-model"
                      type="text"
                      name="carModel"
                      value={formData.carModel}
                      onChange={handleInputChange}
                      placeholder="e.g. Creta, Fortuner, Swift"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="booking-year">Model Year</label>
                    <input
                      id="booking-year"
                      type="text"
                      name="carYear"
                      value={formData.carYear}
                      onChange={handleInputChange}
                      placeholder="e.g. 2023"
                    />
                  </div>
                  <div className="form-field form-field--full">
                    <label htmlFor="booking-notes">Notes or preferred brands (optional)</label>
                    <textarea
                      id="booking-notes"
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Share your sound goals, existing hardware, or any questions..."
                      rows={3}
                    />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="step-content">
                <div className="step-head">
                  <h2>Review your booking</h2>
                  <p className="step-note">Confirming opens a pre-filled WhatsApp message to +91 79070 77063.</p>
                </div>

                <dl className="booking-summary-list">
                  <div className="booking-summary-row">
                    <dt>Service</dt>
                    <dd>{serviceDisplay}</dd>
                  </div>
                  <div className="booking-summary-row">
                    <dt>Date</dt>
                    <dd>{formatSelectedDate()}</dd>
                  </div>
                  <div className="booking-summary-row">
                    <dt>Time</dt>
                    <dd className="tabular">{selectedTime}</dd>
                  </div>
                  <div className="booking-summary-row">
                    <dt>Name</dt>
                    <dd>{formData.name}</dd>
                  </div>
                  <div className="booking-summary-row">
                    <dt>Phone</dt>
                    <dd className="tabular">{formData.phone}</dd>
                  </div>
                  {formData.email && (
                    <div className="booking-summary-row">
                      <dt>Email</dt>
                      <dd>{formData.email}</dd>
                    </div>
                  )}
                  <div className="booking-summary-row">
                    <dt>Vehicle</dt>
                    <dd>{vehicleDisplay}</dd>
                  </div>
                  {formData.notes && (
                    <div className="booking-summary-row">
                      <dt>Notes</dt>
                      <dd>{formData.notes}</dd>
                    </div>
                  )}
                </dl>
              </div>
            )}

            {stepError && (
              <div className="booking-error" role="alert">
                {stepError}
              </div>
            )}

            <div className="booking-nav">
              {currentStep > 0 ? (
                <button type="button" onClick={handleBack} className="btn-secondary">
                  <ChevronLeft size={16} /> Back
                </button>
              ) : (
                <Link to="/services" className="btn-secondary">
                  <ChevronLeft size={16} /> Compare Services
                </Link>
              )}

              {currentStep < 3 ? (
                <button type="button" onClick={handleNext} className="btn-primary">
                  Continue <ChevronRight size={16} />
                </button>
              ) : (
                <button type="button" onClick={handleSubmit} className="btn-accent">
                  <MessageCircle size={16} strokeWidth={2} />
                  Send Booking via WhatsApp
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
