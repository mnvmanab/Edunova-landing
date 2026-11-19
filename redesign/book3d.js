/* One scroll-driven 3D book on every screen. Mobile reserves a side lane,
   then reflows the same open pages into a readable full-width book. */
(() => {
  'use strict';
  const scene = document.querySelector('[data-book-scene]');
  const slot = document.querySelector('[data-book-slot]');
  const hero = document.querySelector('.en-hero__visual');
  const journey = document.querySelector('.en-journey__book');
  const introduction = document.querySelector('.en-journey__copy');
  const learning = document.getElementById('learning');
  const nav = document.querySelector('[data-nav]');
  if (!scene || !slot || !hero || !journey || !introduction || !learning) return;
  const object = scene.querySelector('[data-book-object]');
  const cover = scene.querySelector('[data-book-cover]');
  const pages = [...scene.querySelectorAll('.en-book-page')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = matchMedia('(max-width: 599px)');
  const BW = 420, BH = 470, PERSPECTIVE = 1700;
  const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
  const smooth = v => { v = clamp(v); return v * v * (3 - 2 * v); };
  const mix = (a, b, t) => a + (b - a) * t;
  const rect = el => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height }; };
  const lane = document.createElement('div');
  lane.className = 'en-book3d-mobile-lane';
  lane.id = 'book-animation';
  journey.before(lane);
  lane.append(journey);
  let active = false, mobile = false, bounds, frame = 0, measureFrame = 0;
  let phase = '', readable = true, smallPages;

  const setReadable = value => {
    if (readable === value) return;
    readable = value;
    scene.dataset.readable = String(value);
    pages.forEach(page => { page.inert = !value; });
    if (value) scene.removeAttribute('aria-hidden');
    else {
      if (scene.contains(document.activeElement)) learning.focus({ preventScroll: true });
      scene.setAttribute('aria-hidden', 'true');
    }
  };

  // Project the corners of the page block and hinged cover, including perspective.
  // This also catches the temporary enlargement halfway through opening.
  const projectedBounds = (scale, ax, ay, az, opening) => {
    const rad = Math.PI / 180;
    const cx = Math.cos(ax * rad), sx = Math.sin(ax * rad);
    const cy = Math.cos(ay * rad), sy = Math.sin(ay * rad);
    const cz = Math.cos(az * rad), sz = Math.sin(az * rad);
    const hinge = -Math.PI * opening;
    const points = [];
    for (const y of [-BH / 2, BH / 2]) {
      for (const x of [-BW / 2, BW / 2]) {
        for (const z of [-32, 3]) points.push([x, y, z]);
      }
      for (const x of [0, BW]) points.push([-BW / 2 + x * Math.cos(hinge), y, 3 - x * Math.sin(hinge)]);
    }
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
    for (const [x, y, z] of points) {
      const x1 = x * cz - y * sz, y1 = x * sz + y * cz;
      const x2 = x1 * cy + z * sy, z2 = -x1 * sy + z * cy;
      const y3 = y1 * cx - z2 * sx, z3 = y1 * sx + z2 * cx;
      const perspective = PERSPECTIVE / (PERSPECTIVE - z3 * scale);
      const px = x2 * scale * perspective, py = y3 * scale * perspective;
      left = Math.min(left, px); right = Math.max(right, px);
      top = Math.min(top, py); bottom = Math.max(bottom, py);
    }
    const shadow = 18 * scale;
    bottom += shadow;
    return { width: right - left, height: bottom - top, centerX: (left + right) / 2, centerY: (top + bottom) / 2 };
  };

  const clearPageTransforms = () => pages.forEach(page => page.style.removeProperty('transform'));
  const physicalPose = (scale, ax, ay, az, opening, centerX, centerY) => {
    const shape = projectedBounds(scale, ax, ay, az, opening);
    scene.style.left = `${centerX - BW / 2 - shape.centerX}px`;
    scene.style.top = `${centerY - BH / 2 - shape.centerY}px`;
    object.style.transform = `rotateX(${ax}deg) rotateY(${ay}deg) rotateZ(${az}deg) scale(${scale})`;
    cover.style.transform = `translateZ(3px) rotateY(${-180 * opening}deg)`;
  };

  // Measure the real pages in their final phone layout, without cloning them.
  // The temporary style changes are restored synchronously before painting.
  const measureReadingPages = () => {
    const parent = scene.parentElement, next = scene.nextSibling;
    const style = scene.getAttribute('style');
    const presentation = scene.dataset.presentation;
    const transforms = pages.map(page => page.style.transform);
    if (scene.parentElement !== slot) slot.append(scene);
    scene.dataset.presentation = 'flat';
    scene.style.cssText = 'position:absolute;left:0;top:0;';
    clearPageTransforms();
    const base = rect(scene);
    const result = { height: base.height, pages: pages.map(page => {
      const r = rect(page);
      return { x: r.x - base.x, y: r.y - base.y, width: r.width, height: r.height };
    }) };
    if (style === null) scene.removeAttribute('style'); else scene.setAttribute('style', style);
    if (presentation) scene.dataset.presentation = presentation; else delete scene.dataset.presentation;
    pages.forEach((page, i) => { page.style.transform = transforms[i]; });
    if (scene.parentElement !== parent || scene.nextSibling !== next) parent.insertBefore(scene, next);
    return result;
  };

  const renderReadingPages = progress => {
    if (!smallPages && progress < 1) {
      delete scene.dataset.presentation;
      clearPageTransforms();
      learning.before(scene);
      scene.style.position = 'fixed';
      physicalPose(bounds.finalScale, 0, -360, 0, 1, bounds.endX - scrollX, bounds.safeCenter);
      smallPages = pages.map(page => {
        const r = page.getBoundingClientRect();
        return { x: r.left, y: r.top, width: r.width, height: r.height };
      });
    }
    if (scene.parentElement !== slot) slot.append(scene);
    scene.dataset.presentation = 'flat';
    scene.dataset.phase = progress >= 1 ? 'open' : 'expanding';
    scene.style.position = 'absolute';
    scene.style.left = '0px';
    scene.style.top = `${bounds.readingOffset}px`;
    scene.style.visibility = 'visible';
    scene.style.setProperty('--book-halo-opacity', '0');
    const t = smooth(progress);
    pages.forEach((page, i) => {
      if (t >= 1) {
        page.style.removeProperty('transform');
        return;
      }
      const small = smallPages[i], final = bounds.reading.pages[i];
      const x = bounds.dockX + final.x - scrollX;
      const y = bounds.dockY + bounds.readingOffset + final.y - scrollY;
      const dx = mix(small.x, x, t) - x, dy = mix(small.y, y, t) - y;
      const sx = mix(small.width / final.width, 1, t);
      const sy = mix(small.height / final.height, 1, t);
      page.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
    });
    setReadable(progress >= 1);
    phase = scene.dataset.phase;
  };

  const render = () => {
    frame = 0;
    if (!active || !bounds) return;
    const y = scrollY;
    if (mobile && y >= bounds.expandStart) {
      renderReadingPages(clamp((y - bounds.expandStart) / (bounds.expandEnd - bounds.expandStart)));
      return;
    }
    if (scene.dataset.presentation === 'flat') {
      delete scene.dataset.presentation;
      clearPageTransforms();
      phase = '';
    }
    const travel = smooth(y / bounds.travelEnd);
    const opening = smooth((y - bounds.openStart) / (bounds.openEnd - bounds.openStart));
    const settling = smooth((y - bounds.travelEnd) / (bounds.openStart - bounds.travelEnd));
    const fullyOpen = y >= bounds.openEnd;
    const finished = !mobile && y >= bounds.releaseEnd;
    const nextPhase = finished ? 'open' : fullyOpen ? 'reading' : opening > 0 ? 'opening' : settling > 0 ? 'settling' : 'revolving';
    if (phase !== nextPhase) {
      phase = nextPhase;
      scene.dataset.phase = phase;
      if (finished) slot.append(scene);
      else learning.before(scene);
      scene.style.position = finished ? 'absolute' : 'fixed';
    }
    setReadable(!mobile && fullyOpen);
    const angleY = -24 - 360 * travel + 24 * settling;
    const angleX = mix(mix(12, -7, travel), 0, Math.max(settling, opening));
    const angleZ = mix(mix(-13, 8, travel), 0, Math.max(settling, opening));
    let centerX, centerY, scale, maxWidth;
    let maxHeight = bounds.availableHeight;
    if (mobile) {
      // Complete the move into the reserved side lane before passing the copy.
      const turn = smooth(y / (bounds.travelEnd * .45));
      const descend = smooth((y - bounds.travelEnd * .45) / (bounds.travelEnd * .55));
      centerX = mix(bounds.startX, bounds.midX, turn);
      centerY = mix(bounds.startY, bounds.midY, descend);
      scale = mix(bounds.startScale, bounds.midScale, turn);
      maxWidth = mix(bounds.heroWidth - 16, bounds.laneWidth - 12, turn);
      if (settling > 0) {
        const down = smooth(settling / .55);
        const across = smooth((settling - .55) / .45);
        centerY = mix(bounds.midY, bounds.endY, down);
        centerX = mix(bounds.midX, bounds.endX, across);
      }
      if (opening > 0) {
        centerX = bounds.endX;
        centerY = bounds.endY;
        scale = mix(bounds.midScale, bounds.finalScale, opening);
        maxWidth = mix(bounds.laneWidth - 12, bounds.dockWidth, opening);
      }
      centerX -= scrollX;
      centerY -= y;
      if (y < bounds.travelEnd * .45) maxHeight = Math.min(maxHeight, bounds.heroHeight - 24);
      if (fullyOpen) centerY = bounds.safeCenter;
    } else {
      scale = mix(mix(bounds.startScale, bounds.midScale, travel), bounds.finalScale, opening);
      maxWidth = mix(bounds.viewportWidth - 32, bounds.dockWidth, opening);
      centerX = mix(mix(bounds.startX, bounds.midX, travel), bounds.endX, opening) - scrollX;
      centerY = mix(mix(bounds.startY, bounds.midY, travel), bounds.endY, opening) - y;
      if (fullyOpen && !finished) centerY = bounds.safeCenter;
    }
    let shape = projectedBounds(scale, angleX, angleY, angleZ, opening);
    for (let i = 0; i < 4; i++) {
      const fit = Math.min(1, maxWidth / shape.width, maxHeight / shape.height);
      if (fit >= .999) break;
      scale *= fit * .995;
      shape = projectedBounds(scale, angleX, angleY, angleZ, opening);
    }
    if (!finished) {
      centerX = clamp(centerX, 16 + shape.width / 2, bounds.viewportWidth - 16 - shape.width / 2);
      if (!mobile && y >= bounds.stageStart) centerY = clamp(centerY, bounds.safeTop + shape.height / 2, bounds.viewportHeight - 24 - shape.height / 2);
    } else {
      centerX = bounds.endX - bounds.dockX;
      centerY = bounds.dockCenterY - bounds.dockY;
    }
    physicalPose(scale, angleX, angleY, angleZ, opening, centerX, centerY);
    scene.style.setProperty('--book-halo-opacity', String(1 - opening));
    scene.style.setProperty('--book-halo-scale', String(scale));
    scene.style.visibility = 'visible';
  };

  const scheduleRender = () => { if (active && !frame) frame = requestAnimationFrame(render); };
  const measure = () => {
    measureFrame = 0;
    if (!active) return;
    const viewportHeight = Math.min(innerHeight, window.visualViewport?.height || innerHeight);
    const safeTop = (nav?.getBoundingClientRect().bottom || 77) + 18;
    const availableHeight = Math.max(1, viewportHeight - safeTop - 24);
    const safeCenter = safeTop + availableHeight / 2;
    const h = rect(hero), j = rect(mobile ? lane : journey);
    const dockWidth = slot.getBoundingClientRect().width;
    const finalScale = Math.min(dockWidth / (BW * 2 + 12), availableHeight / (BH + 24), 1.1);
    const bookHeight = projectedBounds(finalScale, 0, -360, 0, 1).height;
    const hold = Math.min(180, availableHeight * .3);
    if (!mobile) slot.style.setProperty('--book-slot-height', `${bookHeight + hold + 24}px`);
    const s = rect(slot);
    const endY = s.y + 12 + bookHeight / 2;
    const travelEnd = Math.max(140, j.y + j.height / 2 - safeCenter);
    const openEnd = Math.max(travelEnd + (mobile ? 380 : 260), endY - safeCenter);
    const openStart = Math.min(travelEnd + (mobile ? 180 : 70), openEnd - (mobile ? 200 : 180));
    let reading, readingOffset = 0, expandStart = 0, expandEnd = 0;
    let height = bookHeight + hold + 24;
    if (mobile) {
      reading = measureReadingPages();
      expandStart = openEnd + 60;
      const expansion = Math.max(220, safeCenter - safeTop - bookHeight / 2 + 24);
      expandEnd = expandStart + expansion;
      readingOffset = Math.max(12, expandEnd + safeTop - s.y);
      height = readingOffset + reading.height + 24;
    }
    if (Math.abs(parseFloat(slot.style.getPropertyValue('--book-slot-height')) - height) > 1 || !slot.style.getPropertyValue('--book-slot-height')) slot.style.setProperty('--book-slot-height', `${height}px`);
    bounds = { startX: h.x + h.width / 2, startY: h.y + h.height / 2,
      midX: j.x + j.width / 2, midY: mobile ? j.y + j.height / 2 : travelEnd + safeCenter,
      endX: s.x + s.width / 2, endY, dockCenterY: s.y + height - 12 - bookHeight / 2,
      dockX: s.x, dockY: s.y, dockWidth, bookHeight, heroWidth: h.width, heroHeight: h.height,
      laneWidth: j.width, viewportWidth: innerWidth, viewportHeight, safeTop, safeCenter, availableHeight,
      stageStart: Math.max(0, h.y - safeTop),
      startScale: Math.min(h.width / BW * .78, h.height / BH * .98, 1.06),
      midScale: mobile ? (j.width - 12) / BW * .95 : Math.min(dockWidth / BW * .58, availableHeight / Math.hypot(BW, BH) * .9, 1),
      finalScale, travelEnd, openStart, openEnd, releaseEnd: openEnd + hold,
      reading, readingOffset, expandStart, expandEnd };
    smallPages = null;
    scene.style.setProperty('--book-text-scale', String(clamp(1 / finalScale, .9, 1.5)));
    scheduleRender();
  };
  const scheduleMeasure = () => { if (active && !measureFrame) measureFrame = requestAnimationFrame(measure); };
  const refresh = () => {
    cancelAnimationFrame(frame); frame = 0;
    cancelAnimationFrame(measureFrame); measureFrame = 0;
    slot.append(scene);
    scene.removeAttribute('style');
    delete scene.dataset.presentation;
    object.removeAttribute('style'); cover.removeAttribute('style');
    clearPageTransforms();
    slot.style.removeProperty('--book-slot-height');
    setReadable(true);
    mobile = phone.matches;
    active = !reduced.matches && document.body.dataset.motion !== 'paused' && CSS.supports('transform-style', 'preserve-3d');
    document.body.dataset.bookMode = active ? 'animated' : 'static';
    document.body.dataset.bookLayout = mobile ? 'mobile' : 'desktop';
    phase = ''; smallPages = null;
    if (active) measure();
    else scene.dataset.phase = 'static';
  };
  addEventListener('scroll', scheduleRender, { passive: true });
  addEventListener('resize', scheduleMeasure, { passive: true });
  window.visualViewport?.addEventListener('resize', scheduleMeasure, { passive: true });
  addEventListener('pageshow', refresh);
  document.addEventListener('edunova:motionchange', refresh);
  phone.addEventListener('change', refresh);
  reduced.addEventListener('change', refresh);
  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(scheduleMeasure);
    [hero, journey, slot, lane, nav].filter(Boolean).forEach(element => observer.observe(element));
  }
  document.fonts?.ready.then(scheduleMeasure);
  refresh();
})();
