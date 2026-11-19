/* Keep the retained preview aligned with the system motion preference. */
(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const update = (paused) => {
    document.body.dataset.motion = paused ? 'paused' : 'running';
  };
  update(preference.matches);
  preference.addEventListener('change', (event) => update(event.matches));
})();
