import { useState, useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import './BootGate.css'

export default function BootGate({ onEnter }) {
  const [now, setNow] = useState(() => new Date())
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 47)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Enter') triggerEnter(true)
      if (e.key === 'Escape') triggerEnter(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  function triggerEnter(withSound) {
    if (leaving) return
    setLeaving(true)
    setTimeout(() => onEnter(withSound), 260)
  }

  const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(now.getMilliseconds()).padStart(3, '0')}`

  return (
    <div className={`boot-gate ${leaving ? 'leaving' : ''}`} role="dialog" aria-modal="true" aria-label="SoundForce Audios studio entry">
      <div className="boot-top">
        <div className="boot-meta">
          <span>KOTTAYAM STUDIO</span>
          <strong className="tabular">{dateStr}</strong>
        </div>
        <div className="boot-meta boot-meta--right">
          <strong className="tabular">{timeStr}</strong>
          <span>IST UTC+05:30</span>
        </div>
      </div>

      <div className="boot-center">
        <img src="/logo.png" alt="SoundForce Audios" className="boot-logo" />
        <div className="boot-actions">
          <button type="button" className="btn-primary boot-enter-btn" onClick={() => triggerEnter(true)}>
            ENTER <ArrowRight size={14} strokeWidth={2} />
          </button>
          <button type="button" className="btn-secondary boot-skip-btn" onClick={() => triggerEnter(false)}>
            ENTER MUTED
          </button>
        </div>
        <p className="boot-hint">HEADPHONES RECOMMENDED</p>
      </div>

      <div className="boot-terminal" aria-hidden="true">
        <div>SOUNDFORCE@KOTTAYAM:~$ ./BOOT --ACOUSTIC-STUDIO</div>
        <div><span className="boot-ok">[ OK ]</span> ZERO-CUT OEM HARNESSES</div>
        <div><span className="boot-ok">[ OK ]</span> RTA &amp; DSP CALIBRATION</div>
        <div><span className="boot-ok">[ OK ]</span> CUSTOM SUBWOOFER FABRICATION</div>
        <div>[███████████████████] 100%</div>
        <div><span className="boot-yellow">[ OK ]</span> READY — PRESS ENTER</div>
      </div>
    </div>
  )
}
