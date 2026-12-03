// EFPL flow gallery: accessible auto-rotating banner (WAI-ARIA carousel pattern).
(() => {
  const root = document.querySelector('[data-efpl-gallery]');
  if (!root) return;

  const slides = Array.from(root.querySelectorAll('.efpl-hero__slide'));
  if (slides.length < 2) return;

  const slidesBox = root.querySelector('#efpl-hero-slides');
  const toggle = root.querySelector('[data-efpl-toggle]');
  const toggleIcon = root.querySelector('[data-efpl-toggle-icon]');
  const toggleLabel = root.querySelector('[data-efpl-toggle-label]');
  const dots = Array.from(root.querySelectorAll('[data-efpl-dot]'));
  const captionText = root.querySelector('[data-efpl-caption-text]');
  const captionLink = root.querySelector('[data-efpl-caption-link]');
  const interval = Math.max(4, Number(root.dataset.interval) || 7) * 1000;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let current = 0;
  let timer = null;
  let playing = !reduceMotion.matches;     // the visitor's choice (Play/Pause)
  let hoverPause = false;                  // temporary pause while the pointer is over the banner

  if (reduceMotion.matches) root.classList.add('is-reduced-motion');

  const playVideo = (slide, on) => {
    const v = slide.querySelector('video');
    if (!v) return;
    if (on && playing && !reduceMotion.matches) {
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    } else {
      v.pause();
    }
  };

  const show = (index) => {
    const next = (index + slides.length) % slides.length;
    slides.forEach((s, i) => {
      const active = i === next;
      s.classList.toggle('is-active', active);
      if (active) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
      playVideo(s, active);
    });
    dots.forEach((d, i) => {
      if (i === next) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
    const s = slides[next];
    if (captionText) captionText.textContent = s.dataset.caption || '';
    if (captionLink) {
      const url = s.dataset.linkUrl;
      captionLink.classList.toggle('d-none', !url);
      if (url) {
        captionLink.setAttribute('href', url);
        captionLink.firstChild.textContent = (s.dataset.linkText || 'View paper') + ' ';
      }
    }
    current = next;
  };

  const stopTimer = () => { if (timer) { clearInterval(timer); timer = null; } };
  const startTimer = () => {
    stopTimer();
    if (playing && !hoverPause) timer = setInterval(() => show(current + 1), interval);
  };

  const setPlaying = (on) => {
    playing = on;
    toggleIcon.querySelector('[data-pause]').style.display = on ? '' : 'none';
    toggleIcon.querySelector('[data-play]').style.display = on ? 'none' : '';
    toggleLabel.textContent = on ? 'Pause slideshow' : 'Play slideshow';
    // Announce slide changes only when the visitor is moving through them by hand.
    slidesBox.setAttribute('aria-live', on ? 'off' : 'polite');
    playVideo(slides[current], true);
    startTimer();
  };

  toggle.addEventListener('click', () => setPlaying(!playing));
  root.querySelector('[data-efpl-prev]').addEventListener('click', () => { show(current - 1); startTimer(); });
  root.querySelector('[data-efpl-next]').addEventListener('click', () => { show(current + 1); startTimer(); });
  dots.forEach((d) => d.addEventListener('click', () => { show(Number(d.dataset.efplDot)); startTimer(); }));

  // Pause while the pointer rests on the banner.
  root.addEventListener('mouseenter', () => { hoverPause = true; stopTimer(); });
  root.addEventListener('mouseleave', () => { hoverPause = false; startTimer(); });

  // Keyboard focus entering the banner stops rotation until the visitor presses Play.
  root.addEventListener('focusin', (e) => {
    if (playing && e.target !== toggle) setPlaying(false);
  });

  // Don't keep rotating in a background tab.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopTimer(); else startTimer();
  });

  reduceMotion.addEventListener('change', (e) => {
    root.classList.toggle('is-reduced-motion', e.matches);
    if (e.matches) setPlaying(false);
  });

  setPlaying(playing);
})();
