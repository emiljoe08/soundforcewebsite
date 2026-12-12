import { useEffect, useRef } from 'react'
import './ReticleCursor.css'

export default function ReticleCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    const canvas = canvasRef.current
    const ctx = canvas ? canvas.getContext('2d') : null

    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    function resize() {
      width = window.innerWidth
      height = window.innerHeight
      if (!canvas || !ctx) return
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    let mx = -100
    let my = -100
    let rx = -100
    let ry = -100
    let lastX = -100
    let lastY = -100
    let rafId = 0

    const trail = []
    const sparks = []
    const MAX_TRAIL = 22

    function onMove(e) {
      mx = e.clientX
      my = e.clientY

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`
      }

      const target = e.target.closest('a, button, [role="button"], input, textarea')
      if (ringRef.current) {
        ringRef.current.classList.toggle('expanded', Boolean(target))
      }

      trail.push({ x: mx, y: my, life: 1 })
      if (trail.length > MAX_TRAIL) trail.shift()

      if (lastX >= 0) {
        const dx = mx - lastX
        const dy = my - lastY
        const speed = Math.hypot(dx, dy)
        if (speed > 8 && sparks.length < 40) {
          sparks.push({
            x: mx,
            y: my,
            vx: (Math.random() - 0.5) * 1.4 - dx * 0.04,
            vy: (Math.random() - 0.5) * 1.4 - dy * 0.04,
            life: 1,
            size: Math.random() * 1.8 + 0.8,
            yellow: Math.random() < 0.45,
          })
        }
      }
      lastX = mx
      lastY = my
    }

    function loop() {
      rx += (mx - rx) * 0.16
      ry += (my - ry) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`
      }

      if (ctx) {
        ctx.clearRect(0, 0, width, height)

        // Tapered luminous ribbon
        for (let i = trail.length - 1; i >= 0; i--) {
          trail[i].life -= 0.055
          if (trail[i].life <= 0) trail.splice(i, 1)
        }

        if (trail.length > 1) {
          for (let i = 1; i < trail.length; i++) {
            const p0 = trail[i - 1]
            const p1 = trail[i]
            const alpha = Math.max(0, p1.life * 0.55)
            ctx.beginPath()
            ctx.moveTo(p0.x, p0.y)
            ctx.lineTo(p1.x, p1.y)
            ctx.strokeStyle = i > trail.length - 6
              ? `rgba(255, 217, 0, ${alpha})`
              : `rgba(245, 245, 243, ${alpha * 0.75})`
            ctx.lineWidth = Math.max(0.6, p1.life * 2.6)
            ctx.lineCap = 'round'
            ctx.stroke()
          }
        }

        // Subtle acoustic sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i]
          s.x += s.vx
          s.y += s.vy
          s.life -= 0.04
          if (s.life <= 0) {
            sparks.splice(i, 1)
            continue
          }
          ctx.beginPath()
          ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2)
          ctx.fillStyle = s.yellow
            ? `rgba(255, 217, 0, ${s.life * 0.75})`
            : `rgba(245, 245, 243, ${s.life * 0.6})`
          ctx.fill()
        }
      }

      rafId = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="nu-cursor-trail" aria-hidden="true" />
      <div ref={ringRef} className="nu-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="nu-cursor-dot" aria-hidden="true" />
    </>
  )
}
