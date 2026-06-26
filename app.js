/* ============================================================
   EduNova — Landing Page Interactions
   GSAP + ScrollTrigger: cinematic book hero, reveals,
   counters, particles, navigation.
   ============================================================ */
(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined';

  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  // Always begin at the hero; avoids reloads restoring a mid-page scroll
  // that would leave the scrubbed book frozen in a later pose.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  /* ----------------------------------------------------------
     1. NAVIGATION — scrolled state + mobile menu
     ---------------------------------------------------------- */
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const links = document.querySelector('.nav__links');

  const onScrollNav = () => {
    if (window.scrollY > 30) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  if (burger && links) {
    burger.addEventListener('click', () => {
      const open = links.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    links.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        links.classList.remove('is-open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      })
    );
  }

  /* ----------------------------------------------------------
     2. SCROLL PROGRESS BAR
     ---------------------------------------------------------- */
  const progress = document.getElementById('scrollProgress');
  if (progress) {
    const updateProgress = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
  }

  /* ----------------------------------------------------------
     3. FLOATING KNOWLEDGE PARTICLES
     ---------------------------------------------------------- */
  const particleLayer = document.getElementById('particles');
  if (particleLayer && !prefersReduced) {
    const icons = {
      cap: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 8l10 5 10-5-10-5Z"/><path d="M6 10.5V16c0 1.1 2.7 3 6 3s6-1.9 6-3v-5.5"/></svg>',
      book: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h7v16H4z"/><path d="M13 4h7v16h-7z"/></svg>',
      star: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="m12 2 2.9 6.3L22 9.3l-5 4.6 1.3 6.9L12 17.8 5.7 20.8 7 13.9 2 9.3l7.1-1Z"/></svg>',
      ai: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3v4"/><circle cx="9.5" cy="12.5" r="1.2" fill="currentColor"/><circle cx="14.5" cy="12.5" r="1.2" fill="currentColor"/></svg>'
    };
    const kinds = ['dot', 'dot', 'cap', 'book', 'star', 'ai'];
    const COUNT = window.innerWidth < 640 ? 10 : 18;

    for (let i = 0; i < COUNT; i++) {
      const kind = kinds[i % kinds.length];
      const el = document.createElement('span');
      el.className = 'particle' + (kind === 'dot' ? ' particle--dot' : '');
      if (kind !== 'dot') el.innerHTML = icons[kind];
      el.style.left = Math.random() * 100 + '%';
      const amber = Math.random() > 0.6;
      el.style.color = amber ? '#F4A52A' : '#36A6FF';
      particleLayer.appendChild(el);

      const drift = (Math.random() * 120 - 60);
      gsap.set(el, { y: 0, opacity: 0 });
      gsap.to(el, {
        y: -(window.innerHeight + 120),
        x: drift,
        opacity: 0.7,
        rotation: Math.random() * 220 - 110,
        duration: 12 + Math.random() * 12,
        delay: Math.random() * 12,
        ease: 'none',
        repeat: -1,
        keyframes: { opacity: [0, 0.7, 0.7, 0] }
      });
    }
  }

  /* ----------------------------------------------------------
     4. SCROLL REVEALS (.reveal -> .is-in)
     ---------------------------------------------------------- */
  const reveals = document.querySelectorAll('.reveal');
  if (prefersReduced) {
    reveals.forEach((r) => r.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' }
    );
    // stagger items within the same parent group
    const groups = new Map();
    reveals.forEach((r) => {
      const key = r.parentElement;
      const arr = groups.get(key) || [];
      arr.push(r);
      groups.set(key, arr);
    });
    groups.forEach((arr) => {
      arr.forEach((el, i) => (el.style.transitionDelay = Math.min(i * 70, 420) + 'ms'));
    });
    reveals.forEach((r) => io.observe(r));

    // Fallback: IntersectionObserver is suppressed while a document is hidden
    // (background tab, some embedded previews). Guarantee above-the-fold content
    // still appears once the page is actually shown or finishes loading.
    const revealInView = () => {
      reveals.forEach((r) => {
        const rect = r.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
          r.classList.add('is-in');
          io.unobserve(r);
        }
      });
    };
    window.addEventListener('load', revealInView);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) revealInView(); });
  }

  /* ----------------------------------------------------------
     5. COUNTERS (stats + reward points)
     ---------------------------------------------------------- */
  function animateCount(el, target, suffix) {
    if (prefersReduced || !hasGSAP) { el.textContent = target + (suffix || ''); return; }
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target,
      duration: 1.6,
      ease: 'power2.out',
      onUpdate: () => { el.textContent = Math.round(obj.v) + (suffix || ''); }
    });
  }

  document.querySelectorAll('.stat__num').forEach((el) => {
    const target = +el.dataset.target;
    const suffix = el.dataset.suffix || '';
    new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { animateCount(el, target, suffix); obs.disconnect(); }
      });
    }, { threshold: 0.5 }).observe(el);
  });

  const pts = document.getElementById('ptsCounter');
  const ptsBar = document.getElementById('ptsBar');
  if (pts) {
    new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          animateCount(pts, +pts.dataset.target, '');
          if (ptsBar) {
            if (prefersReduced || !hasGSAP) ptsBar.style.width = '72%';
            else gsap.to(ptsBar, { width: '72%', duration: 1.6, ease: 'power2.out' });
          }
          obs.disconnect();
        }
      });
    }, { threshold: 0.5 }).observe(pts);
  }

  /* ----------------------------------------------------------
     6. THE CINEMATIC BOOK  (main showpiece)
     ---------------------------------------------------------- */
  const stage = document.getElementById('bookStage');
  const book = document.getElementById('book');
  const frontCover = document.getElementById('frontCover');
  const glow = document.getElementById('bookGlow');
  const pageLeft = document.getElementById('pageLeft');
  const pageRight = document.getElementById('pageRight');
  const leftItems = pageLeft ? pageLeft.children : [];
  const rightItems = pageRight ? pageRight.children : [];

  // initial closed-book pose: top-right quadrant, tilted, floating
  const START = { xPct: 30, yPct: -22, rY: -26, rX: 10, rZ: 7, scale: 0.82 };

  // On phones/tablets the open book leans left (the cover swings the left page
  // out), so shift it right AS IT OPENS to keep the open spread centred. On
  // desktop it stays put (the book sits left to leave room for the side caption).
  const OPEN_X = window.matchMedia('(max-width: 1024px)').matches ? 58 : 0;

  function setBookPose(p) {
    if (!book) return;
    gsap.set(book, {
      xPercent: p.xPct, yPercent: p.yPct,
      rotationY: p.rY, rotationX: p.rX, rotationZ: p.rZ,
      scale: p.scale, transformPerspective: 1700
    });
  }

  if (book && hasGSAP) {
    // hide inner page content until the book opens
    gsap.set([leftItems, rightItems], { opacity: 0, y: 16 });
    gsap.set(frontCover, { rotationY: 0 });

    if (prefersReduced || !window.ScrollTrigger) {
      /* ---- Reduced motion / no ScrollTrigger: show open book settled ---- */
      setBookPose({ xPct: OPEN_X, yPct: 0, rY: 0, rX: 0, rZ: 0, scale: 1 });
      gsap.set(frontCover, { rotationY: -158 });
      gsap.set([leftItems, rightItems], { opacity: 1, y: 0 });
      gsap.set('#revealRail', { opacity: 1 });
      gsap.set(glow, { opacity: 0.5, scale: 1 });
      // keep the stage out of the way of lower sections
      setupStageExit();
    } else {
      setBookPose(START);

      /* MASTER TIMELINE — scrubbed by scroll across hero -> book-reveal.
         Phase 1: spiral travel diagonally (top-right -> centre)
         Phase 2: slow + settle dead-centre, glow + shadow rise
         Phase 3: front cover swings open, pages content staggers in   */
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          endTrigger: '#book-reveal',
          end: 'top top',
          scrub: 1.1
        }
      });

      // Phase 1 — magical travel through space (0 -> ~0.45)
      tl.to(book, {
        xPercent: 4, yPercent: 6, rotationY: -26 - 360, rotationX: -6, rotationZ: -10, scale: 1.0,
        duration: 0.42, ease: 'power1.inOut'
      }, 0);
      // mid-air glow begins to bloom
      tl.to(glow, { opacity: 0.35, scale: 0.85, duration: 0.42 }, 0);

      // Phase 2 — settle perfectly centre + camera zoom + lighting (0.45 -> 0.55)
      tl.to(book, {
        xPercent: 0, yPercent: 0, rotationY: -360, rotationX: 0, rotationZ: 0, scale: 1.12,
        duration: 0.13, ease: 'power2.out'
      });
      tl.to(glow, { opacity: 0.6, scale: 1.05, duration: 0.13 }, '<');
      tl.to(stage, { '--shadow': 1, duration: 0.01 }, '<'); // marker; shadow handled via class below
      tl.add(() => {}, '<'); // settle label area

      // Phase 3 — dramatic opening + staggered content (0.55 -> 1)
      tl.to(frontCover, {
        rotationY: -158,
        duration: 0.32,
        ease: 'power2.inOut'
      });
      tl.to(leftItems, { opacity: 1, y: 0, stagger: 0.05, duration: 0.16 }, '-=0.16');
      tl.to(rightItems, { opacity: 1, y: 0, stagger: 0.05, duration: 0.16 }, '<0.04');
      tl.to(book, { scale: 1.16, xPercent: OPEN_X, duration: 0.16 }, '<');
      tl.to('#revealRail', { opacity: 1, duration: 0.16 }, '<');

      // Soft contact shadow under the book — toggle a class as it settles
      ScrollTrigger.create({
        trigger: '#book-travel',
        start: 'top 60%',
        onEnter: () => stage.classList.add('is-settled'),
        onLeaveBack: () => stage.classList.remove('is-settled')
      });

      setupStageExit();
    }
  }

  /* Exit transition for the fixed book stage as Features arrives.
     Premium mode: the whole "Inside EduNova" layer (book + caption + glow)
     slides UP behind the fixed navbar while shrinking and dimming slightly —
     the current chapter archives behind the nav as the next emerges below.
     Reduced-motion: a plain crossfade instead. Scrub-bound so the state is
     always correct, even on a pre-scrolled reload. */
  function setupStageExit() {
    if (!stage || !window.ScrollTrigger) return;

    if (prefersReduced) {
      gsap.fromTo(
        stage,
        { autoAlpha: 1 },
        {
          autoAlpha: 0, ease: 'none', immediateRender: false,
          scrollTrigger: { trigger: '#features', start: 'top 75%', end: 'top 35%', scrub: true }
        }
      );
      return;
    }

    gsap.fromTo(
      stage,
      { yPercent: 0, scale: 1, opacity: 1 },
      {
        yPercent: -108,        // slide fully up, past the top edge / under the navbar
        scale: 0.96,           // recede in depth
        opacity: 0.85,         // dim slightly as it archives
        ease: 'none',
        force3D: true,
        immediateRender: false,
        scrollTrigger: {
          trigger: '#features',
          start: 'top bottom', // begins as Features starts entering from below
          end: 'top top',      // finished once Features reaches the top
          scrub: 1             // smooth momentum, no hard cut
        }
      }
    );
  }

  /* ----------------------------------------------------------
     7. SUBTLE PARALLAX on section backdrops (depth)
     ---------------------------------------------------------- */
  if (hasGSAP && window.ScrollTrigger && !prefersReduced) {
    gsap.utils.toArray('.hero__bg').forEach((el) => {
      gsap.to(el, {
        yPercent: 12, ease: 'none',
        scrollTrigger: { trigger: el.closest('.section'), start: 'top top', end: 'bottom top', scrub: true }
      });
    });
    // Recompute trigger positions after every layout-shifting milestone:
    // the load event, web-font load (shifts section heights), and resize.
    window.addEventListener('load', () => { window.scrollTo(0, 0); ScrollTrigger.refresh(); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
  }
})();
