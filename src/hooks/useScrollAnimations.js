/**
 * useScrollAnimations.js — adapted for snap-scroll container
 *
 * All ScrollTrigger instances use the .snap-container div as the scroller.
 * Page-entry animations fire via IntersectionObserver (more reliable for snap).
 * Within-page animations (stagger, split, counters, lines) fire on scroll within
 * the snap container.
 */
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimations(ready = true) {
  useEffect(() => {
    if (!ready) return;

    const init = setTimeout(() => {
      const snapContainer = document.querySelector('.snap-container');
      if (!snapContainer) return;

      /* ── Tell ScrollTrigger to use our snap container ── */
      ScrollTrigger.defaults({
        scroller: snapContainer,
        toggleActions: 'play none none reset',
      });

      const ctx = gsap.context(() => {

        /* ── 1. Word-by-word split reveal [data-split] ── */
        document.querySelectorAll('[data-split]').forEach(el => {
          if (el.dataset.splitDone) return;
          el.dataset.splitDone = 'true';
          const raw = el.innerHTML;
          const words = raw.split(/(\s+)/);
          el.innerHTML = words.map(w =>
            w.trim().length
              ? `<span style="overflow:hidden;display:inline-block;vertical-align:bottom"><span class="split-word" style="display:inline-block;will-change:transform">${w}</span></span>`
              : w
          ).join('');

          gsap.fromTo(el.querySelectorAll('.split-word'),
            { yPercent: 115, opacity: 0 },
            {
              yPercent: 0, opacity: 1,
              duration: 0.85, ease: 'power3.out', stagger: 0.04,
              scrollTrigger: { trigger: el, start: 'top 90%' },
            }
          );
        });

        /* ── 2. Fade-up [data-fade] ── */
        document.querySelectorAll('[data-fade]').forEach(el => {
          const delay = parseFloat(el.dataset.delay || 0);
          gsap.fromTo(el,
            { y: 40, opacity: 0 },
            {
              y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay,
              scrollTrigger: { trigger: el, start: 'top 92%' },
            }
          );
        });

        /* ── 3. Staggered grids [data-stagger-parent] → [data-stagger-child] ── */
        document.querySelectorAll('[data-stagger-parent]').forEach(parent => {
          const children = parent.querySelectorAll('[data-stagger-child]');
          gsap.fromTo(children,
            { y: 55, opacity: 0, scale: 0.97 },
            {
              y: 0, opacity: 1, scale: 1,
              duration: 0.75, ease: 'power3.out', stagger: 0.1,
              scrollTrigger: { trigger: parent, start: 'top 88%' },
            }
          );
        });

        /* ── 4. Horizontal line expand [data-line] ── */
        document.querySelectorAll('[data-line]').forEach(el => {
          gsap.fromTo(el,
            { scaleX: 0, transformOrigin: 'left center' },
            {
              scaleX: 1, duration: 1.2, ease: 'power4.inOut',
              scrollTrigger: { trigger: el, start: 'top 94%' },
            }
          );
        });

        /* ── 5. Clip-path reveal [data-clip] ── */
        document.querySelectorAll('[data-clip]').forEach(el => {
          gsap.fromTo(el,
            { clipPath: 'inset(100% 0 0 0)' },
            {
              clipPath: 'inset(0% 0 0 0)', duration: 1.0, ease: 'power4.inOut',
              scrollTrigger: { trigger: el, start: 'top 90%' },
            }
          );
        });

        /* ── 6. Animated counters [data-counter] ── */
        document.querySelectorAll('[data-counter]').forEach(el => {
          if (el.dataset.counterDone) return;
          el.dataset.counterDone = 'true';
          const target = parseInt(el.dataset.counter);
          const suffix = el.dataset.suffix || '';
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target, duration: 1.8, ease: 'power2.out',
            onUpdate: () => { el.textContent = Math.round(obj.val) + suffix; },
            scrollTrigger: { trigger: el, start: 'top 88%' },
          });
        });

        /* ── 7. Services rows slide from left ── */
        document.querySelectorAll('.service-card').forEach((el, i) => {
          gsap.fromTo(el,
            { x: -40, opacity: 0 },
            {
              x: 0, opacity: 1, duration: 0.65, ease: 'power3.out', delay: i * 0.08,
              scrollTrigger: { trigger: el.closest('.services-grid') || el, start: 'top 88%' },
            }
          );
        });

        /* ── 8. Archive items stagger up ── */
        const archiveItems = document.querySelectorAll('.archive-item');
        if (archiveItems.length) {
          gsap.fromTo(archiveItems,
            { y: 50, opacity: 0, scale: 0.97 },
            {
              y: 0, opacity: 1, scale: 1,
              duration: 0.7, ease: 'power3.out', stagger: 0.12,
              scrollTrigger: { trigger: archiveItems[0].parentElement, start: 'top 85%' },
            }
          );
        }

        /* ── 9. Stat cards ── */
        document.querySelectorAll('.stat').forEach((el, i) => {
          gsap.fromTo(el,
            { y: 30, opacity: 0 },
            {
              y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: i * 0.07,
              scrollTrigger: { trigger: el.closest('.stats-row') || el, start: 'top 90%' },
            }
          );
        });

        /* ── 10. Marquee speed reacts to scroll velocity ── */
        const tracks = document.querySelectorAll('.marquee-track-sf');
        tracks.forEach(track => {
          ScrollTrigger.create({
            trigger: track.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: self => {
              const v = Math.abs(self.getVelocity());
              track.style.animationDuration = `${Math.max(8, 26 - v / 300)}s`;
            },
          });
        });

        /* ── 11. CTA title word-by-word ── */
        document.querySelectorAll('.cta-title-sf').forEach(el => {
          if (el.dataset.splitDone) return;
          el.dataset.splitDone = 'true';
          const lines = el.querySelectorAll('.cta-line');
          if (!lines.length) return;
          gsap.fromTo(lines,
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0, opacity: 1,
              duration: 0.9, ease: 'power4.out', stagger: 0.15,
              scrollTrigger: { trigger: el, start: 'top 85%' },
            }
          );
        });

        /* ── 12. Section tags + titles fade in ── */
        document.querySelectorAll('.section-tag, .section-title').forEach((el, i) => {
          gsap.fromTo(el,
            { y: 25, opacity: 0 },
            {
              y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: i * 0.06,
              scrollTrigger: { trigger: el, start: 'top 92%' },
            }
          );
        });

      });

      /* ── IntersectionObserver: page-snap entry animations ── */
      /* These fire once per page visit (snap page becomes visible) */
      const pageObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const page = entry.target;

            /* Animate hero bottom text on page 1 re-entry */
            if (page.dataset.label === 'Home') {
              gsap.fromTo(page.querySelector('.hero-desc'),
                { opacity: 0, y: 16 },
                { opacity: 0.75, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.3 }
              );
            }
          });
        },
        { root: snapContainer, threshold: 0.6 }
      );

      document.querySelectorAll('.snap-page').forEach(p => pageObserver.observe(p));

      /* Refresh ScrollTrigger after setup */
      ScrollTrigger.refresh();

      return () => {
        ctx.revert();
        pageObserver.disconnect();
        ScrollTrigger.getAll().forEach(t => t.kill());
      };
    }, 500);

    return () => clearTimeout(init);
  }, [ready]);
}
