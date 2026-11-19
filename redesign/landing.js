/* Navigation and system motion preferences; the page content works without GSAP. */
(() => {
  'use strict';
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.getElementById('en-menu');
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!nav || !toggle || !menu) return;
  document.body.dataset.enhanced = 'true';
  toggle.hidden = false;

  const setMenu = (open, restoreFocus = false) => {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (restoreFocus) toggle.focus();
  };
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) setMenu(false, true);
  });
  document.addEventListener('pointerdown', (event) => {
    if (!menu.hidden && !nav.contains(event.target)) setMenu(false);
  });
  document.addEventListener('focusin', (event) => {
    if (!menu.hidden && !nav.contains(event.target)) setMenu(false);
  });
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    setMenu(false);
    const href = link.getAttribute('href');
    if (href?.startsWith('#')) document.getElementById(href.slice(1))?.focus({ preventScroll: true });
  }));
  window.matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false, menu.contains(document.activeElement)));

  const updateNav = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });

  const setMotion = (paused) => {
    document.body.dataset.motion = paused ? 'paused' : 'running';
    document.dispatchEvent(new Event('edunova:motionchange'));
  };
  setMotion(preference.matches);
  preference.addEventListener('change', (event) => setMotion(event.matches));
})();
