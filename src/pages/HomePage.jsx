import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import gsap from 'gsap';
import { useScrollAnimations } from '../hooks/useScrollAnimations';
import Footer from '../components/Footer';
import './HomePage.css';

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   PRELOADER â€” counting 00 â†’ 100
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const EQ_BAR_COUNT = 80;
const EQ_COLORS = ['#FFA228', '#FF8C00', '#FF6A00', '#FF4500', '#E63900'];

function Preloader({ onComplete }) {
  const [leaving, setLeaving] = useState(false);
  const canvasLeftRef = useRef(null);
  const canvasRightRef = useRef(null);
  const logoRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    // Pulsate logo with gsap
    if (logoRef.current) {
      gsap.fromTo(logoRef.current,
        { scale: 0.85, opacity: 0.4 },
        {
          scale: 1.1, opacity: 1, duration: 1.2,
          ease: 'power1.inOut', yoyo: true, repeat: -1,
        }
      );
      gsap.fromTo(logoRef.current,
        { filter: 'drop-shadow(0 0 12px rgba(255,162,40,0.3))' },
        {
          filter: 'drop-shadow(0 0 40px rgba(255,162,40,0.8))',
          duration: 1.2, ease: 'power1.inOut', yoyo: true, repeat: -1,
        }
      );
    }

    // EQ animation setup
    const canvases = [canvasLeftRef.current, canvasRightRef.current];
    const contexts = canvases.map(c => {
      if (!c) return null;
      const dpr = window.devicePixelRatio || 1;
      const rect = c.getBoundingClientRect();
      c.width = rect.width * dpr;
      c.height = rect.height * dpr;
      const ctx = c.getContext('2d');
      ctx.scale(dpr, dpr);
      return ctx;
    });

    const barsLeft = Array.from({ length: EQ_BAR_COUNT }, () => ({
      h: 0, target: 0, speed: 0.04 + Math.random() * 0.06, nextChange: 0,
    }));
    const barsRight = Array.from({ length: EQ_BAR_COUNT }, () => ({
      h: 0, target: 0, speed: 0.04 + Math.random() * 0.06, nextChange: 0,
    }));

    const drawEQ = (ctx, canvas, bars, mirror) => {
      if (!ctx || !canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      const barWidth = Math.max(1, (w / EQ_BAR_COUNT) * 0.15);
      const gap = (w - barWidth * EQ_BAR_COUNT) / (EQ_BAR_COUNT - 1);
      const maxH = h * 2;
      const now = Date.now();

      bars.forEach((bar, i) => {
        if (now > bar.nextChange) {
          const distFromCenter = mirror
            ? (EQ_BAR_COUNT - 1 - i) / EQ_BAR_COUNT
            : i / EQ_BAR_COUNT;
          const centerBias = 0.3 + 0.7 * (1 - distFromCenter);
          bar.target = (0.15 + Math.random() * 0.85) * centerBias * maxH;
          bar.nextChange = now + 80 + Math.random() * 200;
          bar.speed = 0.06 + Math.random() * 0.1;
        }
        bar.h += (bar.target - bar.h) * bar.speed;

        const x = i * (barWidth + gap);
        const barH = Math.max(2, bar.h);
        const y = (h - barH) / 2;

        const grad = ctx.createLinearGradient(x, y, x, y + barH);
        const colorIdx = Math.floor((barH / maxH) * (EQ_COLORS.length - 1));
        const primaryColor = EQ_COLORS[Math.min(colorIdx, EQ_COLORS.length - 1)];
        grad.addColorStop(0, primaryColor);
        grad.addColorStop(0.5, '#FFA228');
        grad.addColorStop(1, primaryColor);

        ctx.fillStyle = grad;
        ctx.shadowColor = 'rgba(255,162,40,0.3)';
        ctx.shadowBlur = 6;

        const radius = Math.min(barWidth / 2, 2);
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + barWidth - radius, y);
        ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + radius);
        ctx.lineTo(x + barWidth, y + barH - radius);
        ctx.quadraticCurveTo(x + barWidth, y + barH, x + barWidth - radius, y + barH);
        ctx.lineTo(x + radius, y + barH);
        ctx.quadraticCurveTo(x, y + barH, x, y + barH - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.fill();

        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
      });
    };

    const animate = () => {
      drawEQ(contexts[0], canvases[0], barsLeft, false);
      drawEQ(contexts[1], canvases[1], barsRight, true);
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    // Auto-complete after 2.5s
    const timer = setTimeout(() => {
      setLeaving(true);
      setTimeout(onComplete, 800);
    }, 2500);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(timer);
      gsap.killTweensOf(logoRef.current);
    };
  }, []);

  return (
    <div style={{
      position: 'fixed', inset: 0, background: '#060505', zIndex: 99999,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      transition: leaving ? 'opacity 0.8s ease' : 'none',
      opacity: leaving ? 0 : 1, pointerEvents: leaving ? 'none' : 'all',
      overflow: 'hidden',
    }}>
      {/* Subtle radial glow */}
      <div style={{
        position: 'absolute', width: '600px', height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,162,40,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Left EQ */}
      <canvas
        ref={canvasLeftRef}
        style={{
          width: 'clamp(150px, 35vw, 450px)',
          height: 'clamp(30px, 8vw, 80px)',
          marginRight: 'clamp(16px, 3vw, 40px)',
        }}
      />

      {/* Center Logo */}
      <div ref={logoRef} style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <img
          src="/logoSEMBER.svg"
          alt="SoundForce"
          style={{
            height: 'clamp(150px, 45vw, 550px)',
            width: 'auto',
            objectFit: 'contain',
          }}
        />
      </div>

      {/* Right EQ */}
      <canvas
        ref={canvasRightRef}
        style={{
          width: 'clamp(150px, 35vw, 450px)',
          height: 'clamp(30px, 8vw, 80px)',
          marginLeft: 'clamp(16px, 3vw, 40px)',
        }}
      />
    </div>
  );
}


/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   DIAGONAL LINES CANVAS â€” mouse proximity glow
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function LinesCanvas() {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, lines = [], rafId;

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
      buildLines();
    };
    const buildLines = () => {
      lines = [];
      const count = Math.ceil((W + H) / 72);
      for (let i = 0; i <= count; i++) {
        lines.push({
          offset: i * 72 - H,
          baseOpacity: 0.025 + Math.random() * 0.025,
        });
      }
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      lines.forEach(l => {
        const x1 = l.offset, y1 = 0, x2 = l.offset + H, y2 = H;
        const num = (y1 - y2) * mouse.current.x - (x1 - x2) * mouse.current.y + x2 * y1 - y2 * x1;
        const den = Math.sqrt((y1 - y2) ** 2 + (x1 - x2) ** 2);
        const dist = den > 0 ? Math.abs(num) / den : 9999;
        const glow = Math.max(0, 1 - dist / 110);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = `rgba(255,162,40,${l.baseOpacity + glow * 0.28})`;
        ctx.lineWidth = glow > 0.55 ? 1.3 : 0.4;
        ctx.stroke();
      });
      rafId = requestAnimationFrame(draw);
    };
    const onMouse = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouse);
    resize();
    draw();
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        zIndex: 0, pointerEvents: 'none',
      }}
    />
  );
}

/* ────────────────────────────────────────────
   SLEEK BOTTOM EQ LINES
──────────────────────────────────────────── */
function BottomEQ() {
  const bars = Array.from({ length: 500 });
  return (
    <div className="bottom-eq-container">
      {bars.map((_, i) => (
        <div key={i} className="eq-bar" style={{ animationDelay: `${Math.random() * -1.2}s`, animationDuration: '3s' }} />
      ))}  
    </div>
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   THREE.JS â€” particle field + 3D subwoofer
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function HeroThreeCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 60;
    camera.position.x = 6;

    /* ─ Particles from Logo ─ */
    const pGeo = new THREE.BufferGeometry();
    const pMat = new THREE.PointsMaterial({
      size: 0.18, transparent: true, opacity: 0.45,
      color: 0xFFA228, sizeAttenuation: true,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const points = new THREE.Points(pGeo, pMat);
    // Center the points slightly to balance visual weight
    points.position.set(0, 0, 0);
    scene.add(points);

    let particleCount = 0;
    let basePositions = new Float32Array();
    let scatteredPositions = new Float32Array();
    let positions = new Float32Array();
    let speeds = new Float32Array();
    let phases = new Float32Array();

    const img = new Image();
    img.src = '/logo.png'; // Use official logo
    img.onload = () => {
      const cvs = document.createElement('canvas');
      const ctx = cvs.getContext('2d', { willReadFrequently: true });
      const targetWidth = 180;
      const scale = targetWidth / img.width;
      const w = targetWidth;
      const h = Math.round(img.height * scale);
      cvs.width = w;
      cvs.height = h;
      ctx.drawImage(img, 0, 0, w, h);
      const imgData = ctx.getImageData(0, 0, w, h).data;

      const pts = [];
      const scatterPts = [];
      for (let y = 0; y < h; y += 1) {
        for (let x = 0; x < w; x += 1) {
          const idx = (y * w + x) * 4;
          const a = imgData[idx + 3]; // Check Alpha channel
          const isBlack = imgData[idx] < 50 && imgData[idx + 1] < 50;

          // Use pixel if it is opaque (alpha > 128) OR it's a dark pixel (in case it's a jpeg)
          if (a > 128 || (a === 255 && isBlack)) {
            if (Math.random() > 0.15) {
              const px = (x - w / 2) * 0.6;
              const py = -(y - h / 2) * 0.6;
              const pz = (Math.random() - 0.5) * 8;
              pts.push(px, py, pz);

              const sx = (Math.random() - 0.5) * 160;
              const sy = (Math.random() - 0.5) * 100;
              const sz = (Math.random() - 0.5) * 90;
              scatterPts.push(sx, sy, sz);
            }
          }
        }
      }

      particleCount = pts.length / 3;
      basePositions = new Float32Array(pts);
      scatteredPositions = new Float32Array(scatterPts);
      positions = new Float32Array(pts);
      speeds = new Float32Array(particleCount);
      phases = new Float32Array(particleCount);
      for (let i = 0; i < particleCount; i++) {
        speeds[i] = 0.2 + Math.random() * 0.6;
        phases[i] = Math.random() * Math.PI * 2;
      }

      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    };
    /* â”€ Mouse tracking â”€ */
    let mouseX = 0, mouseY = 0;
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMouseMove);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    /* â”€ Animation loop â”€ */
    const clock = new THREE.Clock();
    let targetRotX = 0, targetRotY = 0;
    let rafId;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const posAttr = pGeo.attributes.position;
      if (posAttr && particleCount > 0) {
        // Global animation cycle going from -1 to 1 (slowed down slightly)
        const cycle = Math.sin(t * 0.7);

        for (let i = 0; i < particleCount; i++) {
          // Add phase offset for organic, staggered assembly
          let phaseShift = cycle + Math.sin(phases[i]) * 0.35;

          // Clamp phaseShift aggressively so particles spend a lot of time 
          // at exactly 1 (perfect logo) and exactly 0 (scattered cloud)
          let morph = (phaseShift + 0.4) * 2.0;
          morph = Math.max(0, Math.min(1, morph));

          // Smoothstep for elegant ease-in and ease-out
          morph = morph * morph * (3 - 2 * morph);

          const sx = scatteredPositions[i * 3], sy = scatteredPositions[i * 3 + 1], sz = scatteredPositions[i * 3 + 2];
          const lx = basePositions[i * 3], ly = basePositions[i * 3 + 1], lz = basePositions[i * 3 + 2];

          const bx = sx + (lx - sx) * morph;
          const by = sy + (ly - sy) * morph;
          const bz = sz + (lz - sz) * morph;

          const sp = speeds[i];
          const dx = bx - mouseX * 40, dy = by + mouseY * 25;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const force = Math.max(0, 1 - dist / 22) * 5;

          // Organic drifting + mouse repulse
          posAttr.array[i * 3] = bx + Math.sin(t * sp * 0.4 + i) * 1.4 + (dx / Math.max(dist, 0.1)) * force;
          posAttr.array[i * 3 + 1] = by + Math.cos(t * sp * 0.3 + i * 1.3) * 1.4 + (dy / Math.max(dist, 0.1)) * force;
          posAttr.array[i * 3 + 2] = bz + Math.sin(t * sp * 0.2 + i) * 2;
        }
        posAttr.needsUpdate = true;
      }

      targetRotY += (mouseX * 0.15 - targetRotY) * 0.03;
      targetRotX += (mouseY * 0.1 - targetRotX) * 0.03;
      points.rotation.y = targetRotY * 0.3;
      points.rotation.x = targetRotX * 0.3;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      pGeo.dispose(); pMat.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}
    />
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   PAGE DOT NAVIGATION (right side)
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const PAGE_LABELS = ['Home', 'Services', 'Work', 'Contact'];

function PageDotNav({ activeIdx, snapRef }) {
  const scrollTo = (i) => {
    const pages = snapRef.current?.querySelectorAll('.snap-page');
    if (pages && pages[i]) pages[i].scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <div className="page-index">
      {PAGE_LABELS.map((label, i) => (
        <div key={i} className="pi-item" onClick={() => scrollTo(i)}>
          <span className="pi-label">{label}</span>
          <span className={`pi-dot ${i === activeIdx ? 'active' : ''}`} />
        </div>
      ))}
    </div>
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   MARQUEE STRIP
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const MARQUEE_WORDS = ['Bespoke builds', 'Signature packages', 'DSP tuning', 'Sound deadening', 'Complete audio solutions', 'Kottayam, Kerala'];
function MarqueeStrip() {
  const doubled = [...MARQUEE_WORDS, ...MARQUEE_WORDS];
  return (
    <div className="marquee-strip-sf">
      <div className="marquee-track-sf">
        {doubled.map((w, i) => (
          <span key={i}><em>âœ¦</em>{w}</span>
        ))}
      </div>
    </div>
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   MAIN HOME PAGE
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
export default function HomePage() {
  const [loaded, setLoaded] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const snapRef = useRef(null);

  // Hero text rise animation after load
  useEffect(() => {
    if (!loaded) return;
    const ctx = gsap.context(() => {
      document.querySelectorAll('.kinetic-title .row span').forEach((el, i) => {
        setTimeout(() => el.classList.add('risen'), i * 150 + 100);
      });
      gsap.fromTo('.hero-eyebrow', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.1 });
      gsap.fromTo('.hero-foot', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, delay: 0.65 });
    });
    return () => ctx.revert();
  }, [loaded]);

  // All scroll animations (adapted for snap container)
  useScrollAnimations(loaded);

  // Active page tracking
  useEffect(() => {
    if (!snapRef.current) return;
    const container = snapRef.current;
    const pages = Array.from(container.querySelectorAll('.snap-page'));
    const handleScroll = () => {
      const scrollPos = container.scrollTop;
      let idx = 0;
      pages.forEach((page, i) => {
        if (scrollPos >= page.offsetTop - window.innerHeight / 2) idx = i;
      });
      setActiveIdx(idx);
    };
    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [loaded]);

  return (
    <>
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}

      {loaded && (
        <>

          <div className="grain" />
          <PageDotNav activeIdx={activeIdx} snapRef={snapRef} />

          {/* â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• 
              SNAP CONTAINER
          â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â• â•  */}
          <div className="snap-container" ref={snapRef}>

            {/* â”€â”€ PAGE 1: HERO â”€â”€ */}
            <section className="snap-page" data-label="Home"
              style={{ padding: '0 48px', justifyContent: 'center', background: '#060505', zIndex: 2, position: 'relative', overflow: 'hidden' }}>

              {/* Particles and 3D effects strictly contained to Hero */}
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
                <HeroThreeCanvas />
              </div>

              {/* Diagonal lines canvas â€” mouse proximity glow */}
              <LinesCanvas />

              <div style={{ position: 'relative', zIndex: 3 }}>
                <div className="hero-eyebrow" style={{ opacity: 0 }}>
                  <span className="red-dot" />
                  Complete audio solutions â€” automotive sound studio
                </div>

                <h1 className="kinetic-title">
                  <div className="row"><span className="outline">Built</span></div>
                  <div className="row"><span className="outline">to be</span></div>
                  <div className="row"><span className="fill-red">felt.</span></div>
                </h1>

                <div className="hero-foot" style={{ opacity: 0 }}>
                  <p className="hero-desc">
                    Bespoke sound systems, signature audio packages, DSP tuning, and sound deadening â€” engineered in silence, tuned for the road.
                  </p>
                  <div className="hero-cta-row">
                    <Link to="/booking" className="btn-sf btn-sf-primary">Book a consultation</Link>
                    <Link to="/services" className="btn-sf btn-sf-ghost">View our work</Link>
                  </div>
                </div>
              </div>

              {/* Sleek lines at bottom of Hero */}
              <BottomEQ />
            </section>


            {/* ── PAGE 2: SERVICES ── */}
            <section className="snap-page" data-label="Services" style={{ background: '#060505', position: 'relative' }}>
              <div className="sf-section" style={{ paddingTop: '100px', paddingBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: '1320px', margin: '0 auto 28px', width: '100%' }}>
                  <div>
                    <div className="section-tag" data-fade>[ <b>02</b> ] What we do</div>
                    <h2 className="section-title" data-split style={{ marginBottom: 0 }}>Four disciplines. One obsession.</h2>
                  </div>
                </div>

                <div data-line style={{ height: '1px', background: 'rgba(245,240,232,0.07)', maxWidth: '1320px', margin: '0 auto 24px', width: '100%' }} />

                <div className="stats-row" style={{ maxWidth: '1320px', margin: '0 auto 24px', width: '100%' }}>
                  {[
                    { num: <><span>â€”</span></>, label: 'Years tuning cars' },
                    { num: <><span>â€”</span></>, label: 'Vehicles completed' },
                    { num: <>100<span>%</span></>, label: 'Custom calibrated' },
                    { num: <>01</>, label: 'Studio, Kottayam' },
                  ].map((s, i) => (
                    <div key={i} className="stat">
                      <div className="stat-num">{s.num}</div>
                      <div className="stat-label">{s.label}</div>
                    </div>
                  ))}
                </div>

                <div className="services-grid" style={{ maxWidth: '1320px', margin: '0 auto', width: '100%' }}>
                  {[
                    { num: '[ 01 ] BUILD', title: 'Bespoke sound systems', desc: 'Fully custom builds designed around your car, your ears, and how you listen.' },
                    { num: '[ 02 ] CURATE', title: 'Signature audio packages', desc: 'Proven, curated combinations of components for exceptional sound at every tier.' },
                    { num: '[ 03 ] CALIBRATE', title: 'DSP tuning', desc: 'Precision digital signal processing â€” every frequency dialled to your cabin.' },
                    { num: '[ 04 ] TREAT', title: 'Sound deadening', desc: 'Eliminate road noise and resonance, so the only thing you hear is the music.' },
                  ].map((s, i) => (
                    <div key={i} className="service-card">
                      <span className="pulse-dot-sf" />
                      <span className="pulse-ring-sf" />
                      <span className="pulse-ring-sf" />
                      <span className="pulse-ring-sf" />
                      <span className="service-num">{s.num}</span>
                      <h3>{s.title}</h3>
                      <p>{s.desc}</p>
                      <div className="service-line" />
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
                <MarqueeStrip />
              </div>
            </section>

            {/* ─── PAGE 3: TESTIMONIALS ─── */}
            <section className="snap-page" data-label="Testimonials" style={{ background: '#09080a' }}>
              <div className="sf-section" style={{ paddingTop: '80px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: '1320px', margin: '0 auto 20px', width: '100%' }}>
                  <div>
                    <div className="section-tag" data-fade>[ <b>03</b> ] Testimonials</div>
                    <h2 className="section-title" data-split style={{ marginBottom: 0 }}>What they say.</h2>
                  </div>
                </div>

                <div data-line style={{ height: '1px', background: 'rgba(245,240,232,0.07)', maxWidth: '1320px', margin: '0 auto 24px', width: '100%' }} />

                <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', width: '100%', padding: '10px 0', position: 'relative' }}>
                  <div style={{ display: 'inline-flex', animation: 'marquee 40s linear infinite', gap: '20px' }}>
                    {[
                      { text: "Absolutely phenomenal sound quality. The DSP tuning completely transformed my daily commute.", author: "Rahul Menon", car: "Toyota Fortuner" },
                      { text: "Clean installation, zero rattles, and the signature package hits harder than I ever expected.", author: "Arun Thomas", car: "Honda City" },
                      { text: "Professional from start to finish. They truly understand the acoustics of modern cars.", author: "Sijo Varghese", car: "Hyundai Creta" },
                      { text: "Very courteous staff and prompt in providing assistance. They did a custom fabrication for my boot that looks factory-made.", author: "Mathew Kurian", car: "Kia Seltos" },
                      { text: "One-stop destination for complete audio solutions in Kottayam. Reasonable prices and excellent after-sales support.", author: "Vishnu Prasad", car: "Maruti Swift" },
                      { text: "Highly knowledgeable team. They guided me to the perfect amp and speaker combo without upselling.", author: "Deepak N", car: "Volkswagen Polo" },
                    ].concat([
                      { text: "Absolutely phenomenal sound quality. The DSP tuning completely transformed my daily commute.", author: "Rahul Menon", car: "Toyota Fortuner" },
                      { text: "Clean installation, zero rattles, and the signature package hits harder than I ever expected.", author: "Arun Thomas", car: "Honda City" },
                      { text: "Professional from start to finish. They truly understand the acoustics of modern cars.", author: "Sijo Varghese", car: "Hyundai Creta" },
                      { text: "Very courteous staff and prompt in providing assistance. They did a custom fabrication for my boot that looks factory-made.", author: "Mathew Kurian", car: "Kia Seltos" },
                      { text: "One-stop destination for complete audio solutions in Kottayam. Reasonable prices and excellent after-sales support.", author: "Vishnu Prasad", car: "Maruti Swift" },
                      { text: "Highly knowledgeable team. They guided me to the perfect amp and speaker combo without upselling.", author: "Deepak N", car: "Volkswagen Polo" },
                    ]).map((t, i) => (
                      <div key={i} style={{ background: '#111013', border: '1px solid rgba(255,255,255,0.07)', padding: '32px', borderRadius: '12px', width: '400px', flexShrink: 0, whiteSpace: 'normal', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ fontSize: '32px', color: '#c91f1f', marginBottom: '8px', fontFamily: 'serif', lineHeight: 1 }}>"</div>
                        <p style={{ color: '#f5f0e8', fontSize: '15px', lineHeight: '1.6', marginBottom: '24px', fontStyle: 'italic', flex: 1 }}>{t.text}</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(201,31,31,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', color: '#c91f1f', fontWeight: 'bold' }}>
                            {t.author.charAt(0)}
                          </div>
                          <div>
                            <div style={{ color: '#f5f0e8', fontSize: '13px', fontWeight: 'bold' }}>{t.author}</div>
                            <div style={{ color: '#7a7480', fontSize: '11px', fontFamily: "'Space Mono', monospace", marginTop: '4px' }}>{t.car}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ─── PAGE 4: WORK ─── */}
            <section className="snap-page" data-label="Work" style={{ background: '#060505' }}>
              <div className="sf-section" style={{ paddingTop: '80px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: '1320px', margin: '0 auto 20px', width: '100%' }}>
                  <div>
                    <div className="section-tag" data-fade>[ <b>04</b> ] Selected work</div>
                    <h2 className="section-title" data-split style={{ marginBottom: 0 }}>Builds we're proud of.</h2>
                  </div>
                  <Link to="/services" className="btn-sf btn-sf-ghost" data-fade style={{ marginBottom: 4 }}>View all →</Link>
                </div>

                <div data-line style={{ height: '1px', background: 'rgba(245,240,232,0.07)', maxWidth: '1320px', margin: '0 auto 20px', width: '100%' }} />

                <div className="archive-grid" style={{ maxWidth: '1320px', margin: '0 auto', width: '100%' }}>
                  {[
                    { num: '[ 01 ]', icon: '⌂', title: 'SUV Signature Build', sub: '3-way component · DSP tuned' },
                    { num: '[ 02 ]', icon: '⌂', title: 'Sedan Bespoke System', sub: 'Full deadening · Subwoofer' },
                    { num: '[ 03 ]', icon: '⌂', title: 'DSP Recalibration', sub: 'Reference tuned · RTA verified' },
                  ].map((item, i) => (
                    <div key={i} className="archive-item">
                      <span className="archive-num">{item.num}</span>
                      <div className="archive-icon-bg">{item.icon}</div>
                      <div className="archive-item-overlay">
                        <div className="archive-title">{item.title}</div>
                        <div className="archive-sub">{item.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ─── PAGE 5: CTA + FOOTER ─── */}
            <section className="snap-page" data-label="Contact"
              style={{ background: '#060505', textAlign: 'center' }}>
              <div className="sf-section" style={{ alignItems: 'center' }}>
                <div className="section-tag" data-fade style={{ display: 'flex', justifyContent: 'center', marginBottom: '28px' }}>
                  [ <b style={{ color: '#FFA228', margin: '0 4px' }}>05</b> ] Get started
                </div>
                <h2 className="cta-title-sf">
                  <div style={{ overflow: 'hidden' }}><span className="cta-line" data-fade>Ready to</span></div>
                  <div style={{ overflow: 'hidden' }}><span className="cta-line fill-red" data-fade data-delay="0.15">hear it?</span></div>
                </h2>
                <p data-fade data-delay="0.3" style={{
                  fontFamily: "'Space Mono', monospace", fontSize: '11px',
                  letterSpacing: '0.1em', color: 'var(--muted)',
                  marginTop: '24px', textTransform: 'uppercase',
                }}>Book a consultation â€” Kottayam, Kerala</p>
                <div data-fade data-delay="0.45" style={{ marginTop: '40px', display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <Link to="/booking" className="btn-sf btn-sf-primary">Book a consultation</Link>
                  <a href="https://wa.me/917907077063" className="btn-sf btn-sf-ghost">WhatsApp us</a>
                </div>
              </div>

              {/* Footer */}
              <Footer />
            </section>

          </div>
          {/* end snap-container */}
        </>
      )}
    </>
  );
}

