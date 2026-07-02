import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const raf = useRef(null);
  const particleContainerRef = useRef(null);

  useEffect(() => {
    /* Particle container */
    const container = document.createElement('div');
    container.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:99997;overflow:hidden';
    document.body.appendChild(container);
    particleContainerRef.current = container;

    const spawnParticle = (x, y) => {
      const p = document.createElement('div');
      const size = 3 + Math.random() * 4;
      const angle = Math.random() * Math.PI * 2;
      const dist = 8 + Math.random() * 22;
      p.style.cssText = `
        position:absolute;width:${size}px;height:${size}px;border-radius:50%;
        background:radial-gradient(circle,rgba(255,162,40,0.9),rgba(255,162,40,0));
        left:${x}px;top:${y}px;transform:translate(-50%,-50%);pointer-events:none;
      `;
      container.appendChild(p);
      gsap.to(p, {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist + 18,
        opacity: 0, scale: 0.15,
        duration: 0.5 + Math.random() * 0.3, ease: 'power2.out',
        onComplete: () => p.remove(),
      });
    };

    let lastSpawn = 0;
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
      const now = Date.now();
      if (now - lastSpawn > 28) {
        spawnParticle(e.clientX, e.clientY);
        lastSpawn = now;
      }
    };
    const tick = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.1;
      ring.current.y += (pos.current.y - ring.current.y) * 0.1;
      if (ringRef.current) {
        ringRef.current.style.left = `${ring.current.x}px`;
        ringRef.current.style.top = `${ring.current.y}px`;
      }
      raf.current = requestAnimationFrame(tick);
    };
    const onEnter = () => { gsap.to(ringRef.current, { width: 55, height: 55, duration: 0.3 }); };
    const onLeave = () => { gsap.to(ringRef.current, { width: 38, height: 38, duration: 0.3 }); };
    
    // MutationObserver to attach events to newly added elements (for React navigation)
    const observeDOM = () => {
      const observer = new MutationObserver((mutations) => {
        document.querySelectorAll('a,button,[data-hover]').forEach(el => {
          // Remove to avoid duplicates, then add
          el.removeEventListener('mouseenter', onEnter);
          el.removeEventListener('mouseleave', onLeave);
          el.addEventListener('mouseenter', onEnter);
          el.addEventListener('mouseleave', onLeave);
        });
      });
      observer.observe(document.body, { childList: true, subtree: true });
      return observer;
    };
    
    const observer = observeDOM();

    window.addEventListener('mousemove', move);
    document.querySelectorAll('a,button,[data-hover]').forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });
    raf.current = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', move);
      cancelAnimationFrame(raf.current);
      container.remove();
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor" style={{ background: '#FFA228', boxShadow: '0 0 8px rgba(255,162,40,0.6)' }} />
      <div ref={ringRef} className="cursor-ring" style={{ borderColor: 'rgba(255,162,40,0.5)' }} />
    </>
  );
}
