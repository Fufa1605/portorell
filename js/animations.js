/* ==========================================================================
   FARELL OCTARIANDY — EDITORIAL MOTION, PARALLAX & LENIS SMOOTH SCROLL
   Engine: GSAP 3 + ScrollTrigger + Lenis (Controlled, Zero-Bounce Craft)
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  if (prefersReducedMotion || !hasGSAP) {
    // Graceful fallback: native anchor scrolling when reduced motion is preferred
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      });
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ------------------------------------------------------------------------
     1. Lenis Smooth Scrolling Synced Directly with GSAP Ticker
     ------------------------------------------------------------------------ */
  let lenis = null;
  if (typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5
    });

    window.portfolioLenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // Smooth anchor scrolling via Lenis (non-sticky header)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(targetEl, {
          offset: targetId === '#home' ? 0 : -24,
          duration: 1.15
        });
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ------------------------------------------------------------------------
     2. Hero Editorial Entrance (LCP-Safe: Never Holds Hero at opacity: 0)
     ------------------------------------------------------------------------ */
  const heroTl = gsap.timeline({
    defaults: { ease: 'power3.out' }
  });

  heroTl
    .from('.nav-shell', {
      y: -12,
      duration: 0.55
    })
    .from(
      '.hero-line',
      {
        yPercent: 28,
        duration: 0.65,
        stagger: 0.08
      },
      '-=0.4'
    )
    .from(
      '.hero-portrait-wrap',
      {
        y: 18,
        scale: 0.985,
        duration: 0.7,
        ease: 'power3.out'
      },
      '-=0.55'
    )
    .from(
      '.hero-fade',
      {
        y: 14,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out'
      },
      '-=0.5'
    );

  /* ------------------------------------------------------------------------
     3. Hero Smooth Interactive Depth Motion (60fps GPU quickTo, Zero Lag)
     ------------------------------------------------------------------------ */
  const heroSection = document.getElementById('home');
  const heroWatermarkWrap = document.querySelector('.hero-watermark-wrap');
  const heroPortraitStage = document.querySelector('.hero-portrait-stage');
  const heroGridLayer = document.querySelector('.hero-grid-layer');

  // Subtle ambient drift on background watermark (independent of scroll layer)
  if (heroWatermarkWrap) {
    gsap.to(heroWatermarkWrap, {
      y: -8,
      duration: 4.5,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      force3D: true
    });
  }

  // Silky-smooth cursor parallax inside hero (desktop fine pointer only)
  if (heroSection && window.matchMedia('(pointer: fine)').matches) {
    const moveWatermarkX = heroWatermarkWrap
      ? gsap.quickTo(heroWatermarkWrap, 'x', { duration: 1.1, ease: 'power3.out' })
      : null;
    const movePortraitX = heroPortraitStage
      ? gsap.quickTo(heroPortraitStage, 'x', { duration: 0.9, ease: 'power3.out' })
      : null;
    const movePortraitY = heroPortraitStage
      ? gsap.quickTo(heroPortraitStage, 'y', { duration: 0.9, ease: 'power3.out' })
      : null;
    const moveGridX = heroGridLayer
      ? gsap.quickTo(heroGridLayer, 'x', { duration: 1.2, ease: 'power3.out' })
      : null;
    const moveGridY = heroGridLayer
      ? gsap.quickTo(heroGridLayer, 'y', { duration: 1.2, ease: 'power3.out' })
      : null;

    heroSection.addEventListener(
      'mousemove',
      (e) => {
        const rect = heroSection.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        if (moveWatermarkX) moveWatermarkX(nx * -26);
        if (movePortraitX) movePortraitX(nx * 14);
        if (movePortraitY) movePortraitY(ny * 8);
        if (moveGridX) moveGridX(nx * -10);
        if (moveGridY) moveGridY(ny * -8);
      },
      { passive: true }
    );

    heroSection.addEventListener('mouseleave', () => {
      if (moveWatermarkX) moveWatermarkX(0);
      if (movePortraitX) movePortraitX(0);
      if (movePortraitY) movePortraitY(0);
      if (moveGridX) moveGridX(0);
      if (moveGridY) moveGridY(0);
    });
  }

  /* ------------------------------------------------------------------------
     4. Multi-Layer Editorial Parallax (Scroll-Scrubbed Depth)
     ------------------------------------------------------------------------ */
  // Hero oversized background watermark parallax
  gsap.to('.hero-watermark', {
    yPercent: 34,
    xPercent: -4,
    ease: 'none',
    scrollTrigger: {
      trigger: '#home',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.1
    }
  });

  // Hero portrait subtle depth parallax
  gsap.to('.hero-portrait-wrap', {
    y: 42,
    ease: 'none',
    scrollTrigger: {
      trigger: '#home',
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    }
  });

  // About section portrait subtle vertical glide inside frame
  const aboutPortrait = document.querySelector('#about .parallax-img');
  if (aboutPortrait) {
    gsap.fromTo(
      aboutPortrait,
      { y: -16 },
      {
        y: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '#about .about-frame',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.1
        }
      }
    );
  }

  // Desktop-only asymmetric Portfolio column differential parallax
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    gsap.fromTo(
      '.portfolio-col-left',
      { y: 18 },
      {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: '#portfolio',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.15
        }
      }
    );

    gsap.fromTo(
      '.portfolio-col-right',
      { y: 42 },
      {
        y: -48,
        ease: 'none',
        scrollTrigger: {
          trigger: '#portfolio',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.15
        }
      }
    );
  });

  // CTA pop-out portrait anchored cleanly to bottom edge (scales subtly upward without overflowing bottom)
  const ctaPortrait = document.querySelector('.cta-portrait');
  if (ctaPortrait) {
    gsap.fromTo(
      ctaPortrait,
      { scale: 0.94, opacity: 0.75, transformOrigin: 'bottom center' },
      {
        scale: 1,
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.cta-banner',
          start: 'top 90%',
          end: 'center center',
          scrub: 0.9
        }
      }
    );
  }

  // Footer oversized wordmark smooth reveal
  const footerWordmark = document.querySelector('.footer-wordmark');
  if (footerWordmark) {
    gsap.fromTo(
      footerWordmark,
      { yPercent: 42, opacity: 0.25 },
      {
        yPercent: 0,
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: 'footer',
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 0.9
        }
      }
    );
  }

  /* ------------------------------------------------------------------------
     4. Editorial Section & Staggered Card Reveals
     ------------------------------------------------------------------------ */
  gsap.utils.toArray('.reveal-block').forEach((block) => {
    gsap.from(block, {
      y: 28,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: block,
        start: 'top 86%',
        once: true
      }
    });
  });

  // Staggered Hard Skill & Soft Skill Cards
  const skillCards = gsap.utils.toArray('.skill-logo-card');
  if (skillCards.length) {
    gsap.from(skillCards, {
      y: 18,
      opacity: 0,
      duration: 0.55,
      stagger: 0.035,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#skills',
        start: 'top 82%',
        once: true
      }
    });
  }

  const softCards = gsap.utils.toArray('.soft-skill-card');
  if (softCards.length) {
    gsap.from(softCards, {
      y: 22,
      opacity: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: softCards[0],
        start: 'top 86%',
        once: true
      }
    });
  }

  // Staggered Service Cards
  const serviceCards = gsap.utils.toArray('.service-card');
  if (serviceCards.length) {
    gsap.from(serviceCards, {
      y: 34,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#services',
        start: 'top 74%',
        once: true
      }
    });
  }

  // Experience Timeline Rows
  const expItems = gsap.utils.toArray('.exp-item');
  if (expItems.length) {
    gsap.from(expItems, {
      y: 24,
      opacity: 0,
      duration: 0.75,
      stagger: 0.11,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#experience',
        start: 'top 74%',
        once: true
      }
    });
  }

  // Portfolio Cards
  gsap.utils.toArray('.project-card').forEach((card) => {
    gsap.from(card, {
      y: 36,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        once: true
      }
    });
  });

  // CTA Banner entrance
  const ctaBanner = document.querySelector('.cta-banner');
  if (ctaBanner) {
    gsap.from(ctaBanner, {
      y: 32,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ctaBanner,
        start: 'top 84%',
        once: true
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Tactile Restrained Magnetic Buttons (Fine-Pointer Desktop Only)
     ------------------------------------------------------------------------ */
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      const maxShift = 5;
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(btn, {
          x: relX * maxShift * 2,
          y: relY * maxShift * 2,
          duration: 0.35,
          ease: 'power2.out'
        });
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: 'power3.out'
        });
      });
    });
  }

  // Refresh ScrollTrigger once all fonts & images are settled
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
})();
