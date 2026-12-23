/* Homepage v2. Reveals and counters come from main.ts; this file runs the range panels:
   pointing at a panel, focusing its tab or clicking it opens that panel and closes the others. */

export {};

function initRange() {
  const root = document.querySelector<HTMLElement>('[data-range]');
  if (!root) return;
  const panels = [...root.querySelectorAll<HTMLElement>('[data-range-panel]')];
  const wide = window.matchMedia('(min-width: 901px)');

  const open = (index: number) => {
    panels.forEach((panel, i) => {
      const isOpen = i === index;
      panel.classList.toggle('is-open', isOpen);
      panel.querySelector('[data-range-tab]')?.setAttribute('aria-expanded', String(isOpen));
    });
  };

  panels.forEach((panel, i) => {
    panel.addEventListener('pointerenter', (e) => {
      if (wide.matches && (e as PointerEvent).pointerType === 'mouse') open(i);
    });
    const tab = panel.querySelector<HTMLButtonElement>('[data-range-tab]');
    tab?.addEventListener('click', () => {
      open(i);
      panel.querySelector<HTMLElement>('.rg__lines a')?.focus({ preventScroll: true });
    });
  });
}

/* The opening clip: plays only without a reduced-motion preference, pauses when scrolled out of view,
   and the visitor can pause it at any time. Until it plays, the photo underneath shows. */
function initHeroVideo() {
  const video = document.querySelector<HTMLVideoElement>('[data-hero-video]');
  if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const button = document.querySelector<HTMLButtonElement>('[data-hero-pause]');
  let pausedByVisitor = false;

  const play = () => {
    video.play().catch(() => {
      /* Autoplay refused: the photo stays */
    });
  };
  video.addEventListener('playing', () => video.classList.add('is-playing'), { once: true });

  if (button) {
    button.hidden = false;
    button.addEventListener('click', () => {
      pausedByVisitor = !pausedByVisitor;
      if (pausedByVisitor) video.pause();
      else play();
      button.textContent = pausedByVisitor ? 'Play video' : 'Pause video';
    });
  }

  new IntersectionObserver(([entry]) => {
    if (pausedByVisitor) return;
    if (entry.isIntersecting) play();
    else video.pause();
  }).observe(video);
}

/* The 3D globe: three.js is only downloaded when the visitor scrolls near it. */
function initGlobe() {
  const root = document.querySelector<HTMLElement>('[data-globe]');
  if (!root) return;
  const io = new IntersectionObserver(
    async (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      try {
        const { createGlobe } = await import('./globe');
        createGlobe(root);
        root.classList.add('is-ready');
      } catch {
        root.classList.add('is-failed'); // no 3D here: the logo's triangle shows instead
      }
    },
    { rootMargin: '700px 0px' },
  );
  io.observe(root);
}

initRange();
initHeroVideo();
initGlobe();
