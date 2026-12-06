import { useEffect, useRef } from 'react'
import './ReticleCursor.css'

export default function ReticleCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    let mx = -100
    let my = -100
    let rx = -100
    let ry = -100
    let rafId = 0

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
    }

    function loop() {
      rx += (mx - rx) * 0.16
      ry += (my - ry) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="nu-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="nu-cursor-dot" aria-hidden="true" />
    </>
  )
}
