import { readPreference, savePreference } from '../dom.js';

export function initAtmosphere(now, themes, effects, onTick) {
  const root = document.documentElement;
  const clock = document.querySelector('#clock');
  const controls = Array.from(document.querySelectorAll('[data-theme]'));
  const saved = readPreference('theme');
  let mode = themes.modes.includes(saved) ? saved : themes.defaultMode;
  let timer;

  function setLight(hour) {
    const phase = themes.phases.find(({ start, end }) => start < end
      ? hour >= start && hour < end
      : hour >= start || hour < end);
    root.dataset.light = mode === 'auto' ? phase.id : mode;
  }

  function syncControls() {
    for (const control of controls) control.setAttribute('aria-pressed', String(mode === control.dataset.theme));
  }

  for (const control of controls) {
    control.addEventListener('click', () => {
      mode = control.dataset.theme;
      savePreference('theme', mode);
      syncControls();
      setLight(now().hour);
    });
  }

  // Minute-aligned clock and visibility handling adapted from Craft Band.
  function scheduleClock() {
    clearTimeout(timer);
    const local = now();
    clock.textContent = local.time;
    clock.dateTime = local.time;
    setLight(local.hour);
    onTick(local);
    if (!document.hidden) timer = setTimeout(scheduleClock, 60_000 - (Date.now() % 60_000) + 10);
  }

  syncControls();
  scheduleClock();
  requestAnimationFrame(() => requestAnimationFrame(() => { root.dataset.themeReady = ''; }));
  clock.closest('.local-clock').hidden = false;
  document.addEventListener('visibilitychange', scheduleClock);

  root.style.setProperty('--orbit-duration', effects.orbitSeconds + 's');
  root.style.setProperty('--steam-duration', effects.steamSeconds + 's');
  if (!('IntersectionObserver' in window)) return;

  const intersecting = new Set();
  const candidates = Array.from(document.querySelectorAll('[data-motion]'));
  const syncMotion = () => {
    for (const candidate of candidates) {
      candidate.classList.toggle('motion-active', intersecting.has(candidate) && !document.hidden);
    }
  };
  const motionObserver = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) intersecting.add(target);
      else intersecting.delete(target);
    }
    syncMotion();
  });
  candidates.forEach((element) => motionObserver.observe(element));
  document.addEventListener('visibilitychange', syncMotion);

  const revealObserver = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('revealed');
      revealObserver.unobserve(target);
    }
  }, { threshold: .12 });
  document.querySelectorAll('.section-head, .about-copy').forEach((element) => revealObserver.observe(element));
}
