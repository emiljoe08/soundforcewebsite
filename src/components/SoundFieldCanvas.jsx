import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function createGlowTexture() {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)')
  grad.addColorStop(0.28, 'rgba(255, 255, 255, 0.72)')
  grad.addColorStop(0.65, 'rgba(255, 255, 255, 0.14)')
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  return new THREE.CanvasTexture(canvas)
}

export default function SoundFieldCanvas({ breathing }) {
  const mountRef = useRef(null)
  const breathingRef = useRef(breathing)

  useEffect(() => {
    breathingRef.current = breathing
  }, [breathing])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    )
    camera.position.z = 9.5

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    container.appendChild(renderer.domElement)

    const count = 6400
    const shapeA = new Float32Array(count * 3) // Organic acoustic torus-sphere
    const shapeB = new Float32Array(count * 3) // Flowing wave ribbon
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    const bone = new THREE.Color('#F5F5F3')
    const yellow = new THREE.Color('#ffd900')
    const mint = new THREE.Color('#9ae6b4')

    for (let i = 0; i < count; i++) {
      // Shape A: organic acoustic cloud
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const r = 2.7 + Math.sin(phi * 6) * 0.55 + Math.cos(theta * 3) * 0.25 + (Math.random() - 0.5) * 0.45

      const ax = r * Math.sin(phi) * Math.cos(theta)
      const ay = r * Math.sin(phi) * Math.sin(theta) * 0.85
      const az = r * Math.cos(phi)

      shapeA[i * 3] = ax
      shapeA[i * 3 + 1] = ay
      shapeA[i * 3 + 2] = az

      // Shape B: wide frequency ribbon
      const u = (i / count) * Math.PI * 8 - Math.PI * 4
      const v = ((i % 40) / 40 - 0.5) * 3.2
      shapeB[i * 3] = u * 0.55
      shapeB[i * 3 + 1] = Math.sin(u * 0.9) * 1.4 + v * 0.4
      shapeB[i * 3 + 2] = Math.cos(u * 0.6) * 1.5 + (Math.random() - 0.5) * 0.6

      positions[i * 3] = ax
      positions[i * 3 + 1] = ay
      positions[i * 3 + 2] = az

      const c = i % 19 === 0 ? yellow : i % 31 === 0 ? mint : bone
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const sprite = createGlowTexture()
    const material = new THREE.PointsMaterial({
      size: 0.095,
      map: sprite,
      vertexColors: true,
      transparent: true,
      opacity: 0.68,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const points = new THREE.Points(geometry, material)
    scene.add(points)

    let mouseX = 0
    let mouseY = 0
    let scrollRatio = 0
    function onPointerMove(e) {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    function onScroll() {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollRatio = Math.min(1, window.scrollY / maxScroll)
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    function onResize() {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    let breatheScale = 1
    let morph = 0
    const clock = new THREE.Clock()

    function animate() {
      rafId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()
      const targetScale = breathingRef.current ? 1.42 : 1
      breatheScale += (targetScale - breatheScale) * 0.06
      const targetMorph = Math.sin(scrollRatio * Math.PI)
      morph += (targetMorph - morph) * 0.05

      const posAttr = geometry.attributes.position
      const arr = posAttr.array
      for (let i = 0; i < count; i++) {
        const ix = i * 3
        const bx = shapeA[ix] + (shapeB[ix] - shapeA[ix]) * morph
        const by = shapeA[ix + 1] + (shapeB[ix + 1] - shapeA[ix + 1]) * morph
        const bz = shapeA[ix + 2] + (shapeB[ix + 2] - shapeA[ix + 2]) * morph
        const ripple = Math.sin(bx * 1.2 + t * 1.5) * Math.cos(by * 1.2 - t * 1.1) * (breathingRef.current ? 0.36 : 0.14)
        const s = breatheScale + ripple
        arr[ix] = bx * s
        arr[ix + 1] = by * s
        arr[ix + 2] = bz * s
      }
      posAttr.needsUpdate = true

      points.rotation.y = t * 0.10 + mouseX * 0.32 + scrollRatio * 1.6
      points.rotation.x = mouseY * 0.20 - scrollRatio * 0.55
      camera.position.z += (9.5 - scrollRatio * 1.8 - camera.position.z) * 0.05
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      sprite.dispose()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} className="sound-field-canvas" aria-hidden="true" />
}
