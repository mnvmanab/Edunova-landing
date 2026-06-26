/* Shared behaviour for EduNova sub-pages: nav scrolled state, mobile menu,
   scroll reveals, and the contact form (no backend — demo confirmation). */
(function () {
  'use strict';

  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('is-scrolled', window.scrollY > 30); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  var burger = document.getElementById('burger');
  var links = document.querySelector('.nav__links');
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('is-open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var reveals = document.querySelectorAll('.reveal');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveals.forEach(function (r) { r.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (r) { io.observe(r); });
    // fallback for hidden/embedded views where IntersectionObserver is suppressed
    var showInView = function () {
      reveals.forEach(function (r) {
        var rect = r.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) { r.classList.add('is-in'); }
      });
    };
    window.addEventListener('load', showInView);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) showInView(); });
  }

  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = document.getElementById('formStatus');
      if (status) {
        status.textContent = "Thanks! Your message has been noted — we'll get back to you within 1–2 working days.";
        status.classList.add('show', 'ok');
      }
      form.reset();
    });
  }
})();
