/* Homepage v2: one requestAnimationFrame loop drives every scroll scene.
   Each scene turns its position on screen into a progress from 0 to 1, and the loop eases towards it,
   so movement settles softly without taking over the browser's own scrolling. */

const root = document.querySelector<HTMLElement>('[data-v2]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wide = window.matchMedia('(min-width: 901px)');

const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const setVar = (el: Element | null | undefined, name: string, value: number | string) => {
  if (!el) return;
  (el as HTMLElement).style.setProperty(name, typeof value === 'number' ? value.toFixed(4) : value);
};

type Scene = {
  el: HTMLElement;
  progress: (r: DOMRect, vh: number) => number;
  update: (p: number) => void;
  measure?: () => void;
  ease?: number;
  cur: number;
};

/** Progress through a section that holds the screen: 0 when it arrives at the top, 1 when it lets go. */
const pinned = (r: DOMRect, vh: number) => {
  const span = r.height - vh;
  if (span <= 0) return r.top < 0 ? 1 : 0;
  return clamp(-r.top / span);
};
/** Progress of a section passing through the screen: 0 as it enters at the bottom, 1 as it leaves at the top. */
const passing = (r: DOMRect, vh: number) => clamp((vh - r.top) / (vh + r.height));

/* Size the hero wordmark so it runs exactly edge to edge */
function fitWordmark() {
  const word = document.querySelector<HTMLElement>('[data-fit]');
  if (!word) return;
  const parts = [...word.children] as HTMLElement[];
  if (!parts.length) return;
  word.style.fontSize = '100px';
  const first = parts[0];
  const last = parts[parts.length - 1];
  const natural = last.offsetLeft + last.offsetWidth - first.offsetLeft;
  if (natural <= 0) return;
  word.style.fontSize = `${((100 * word.clientWidth) / natural) * 0.996}px`;
}

/* Split a paragraph into its rendered lines, so each line can fill on its own */
function splitLines(el: HTMLElement) {
  const source = el.dataset.source ?? el.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  el.dataset.source = source;
  el.textContent = '';
  const words = source.split(' ').map((w, i) => {
    const span = document.createElement('span');
    span.textContent = w;
    if (i) el.append(' ');
    el.append(span);
    return span;
  });
  const lines: string[][] = [];
  let top = -Infinity;
  for (const w of words) {
    if (w.offsetTop > top + 2) {
      lines.push([]);
      top = w.offsetTop;
    }
    lines[lines.length - 1].push(w.textContent ?? '');
  }
  el.textContent = '';
  lines.forEach((line, i) => {
    const span = document.createElement('span');
    span.className = 'ln';
    span.style.setProperty('--i', String(i));
    span.textContent = line.join(' ');
    el.append(span);
  });
  el.style.setProperty('--n', String(lines.length));
}

/* Scenes */

function heroScene(el: HTMLElement): Scene {
  const after = el.querySelector<HTMLElement>('[data-after]');
  return {
    el,
    cur: 0,
    ease: 0.16,
    progress: pinned,
    update(p) {
      setVar(el, '--p', p);
      after?.classList.toggle('is-live', p > 0.55);
    },
  };
}

function statementScene(el: HTMLElement): Scene {
  const text = el.querySelector<HTMLElement>('[data-fill]');
  return {
    el,
    cur: 0,
    measure: () => text && splitLines(text),
    // Starts as the first line rises past the lower part of the screen, done as the last passes the middle
    progress: (_r, vh) => {
      if (!text) return 1;
      const r = text.getBoundingClientRect();
      return clamp((vh * 0.86 - r.top) / (vh * 0.42 + r.height));
    },
    update: (p) => setVar(text, '--p', p),
  };
}

function railScene(el: HTMLElement): Scene {
  const viewport = el.querySelector<HTMLElement>('[data-rail-viewport]');
  const track = el.querySelector<HTMLElement>('[data-rail-track]');
  const panels = [...el.querySelectorAll<HTMLElement>('[data-rail-panel]')].map((panel) => ({
    panel,
    media: panel.firstElementChild?.firstElementChild as HTMLElement | null,
  }));
  let travel = 0;
  let spots: { left: number; width: number }[] = [];
  return {
    el,
    cur: 0,
    ease: 0.12,
    measure() {
      spots = panels.map(({ panel }) => ({ left: panel.offsetLeft, width: panel.offsetWidth }));
      if (!wide.matches || !viewport || !track) {
        el.style.height = '';
        travel = 0;
        track?.style.removeProperty('--x');
        return;
      }
      travel = Math.max(0, track.scrollWidth - viewport.clientWidth);
      // The section is as tall as the sideways travel, plus a short hold at each end
      el.style.height = `${Math.round(travel + window.innerHeight * 1.2)}px`;
    },
    progress: (r, vh) => (wide.matches ? pinned(r, vh) : 0),
    update(p) {
      if (!wide.matches || !track) return;
      const t = clamp((p - 0.08) / 0.84);
      const x = t * travel;
      setVar(track, '--x', x);
      setVar(el, '--p', t);
      const mid = window.innerWidth / 2;
      panels.forEach(({ media }, i) => {
        const spot = spots[i];
        if (!spot) return;
        setVar(media, '--mx', (spot.left - x + spot.width / 2 - mid) * -0.07);
      });
    },
  };
}

function journeyScene(el: HTMLElement): Scene {
  const map = el.querySelector<HTMLElement>('[data-journey-map]');
  const ghost = el.querySelector<SVGPathElement>('[data-journey-ghost]');
  const box = el.querySelector<HTMLElement>('[data-journey-box]');
  const list = el.querySelector<HTMLElement>('ol');
  const stops = [...el.querySelectorAll<HTMLElement>('[data-journey-stop]')];
  const caps = [...el.querySelectorAll<HTMLElement>('[data-journey-cap]')];
  const W = Number(map?.style.getPropertyValue('--w')) || 1200;
  const H = Number(map?.style.getPropertyValue('--h')) || 360;
  let total = 0;
  let marks: number[] = [];
  let active = -1;
  let tops: number[] = [];

  const setActive = (i: number) => {
    if (i === active) return;
    active = i;
    caps.forEach((c, k) => c.classList.toggle('is-on', k === Math.max(0, i)));
  };

  return {
    el,
    cur: 0,
    measure() {
      if (!ghost) return;
      total = ghost.getTotalLength();
      // Where along the path each stop sits, found by halving the search until the x position matches
      marks = stops.map((s) => {
        const x = Number(s.dataset.x);
        let lo = 0;
        let hi = total;
        for (let k = 0; k < 24; k++) {
          const m = (lo + hi) / 2;
          if (ghost.getPointAtLength(m).x < x) lo = m;
          else hi = m;
        }
        return lo / total;
      });
    },
    progress(r, vh) {
      if (wide.matches) return pinned(r, vh);
      tops = stops.map((s) => s.getBoundingClientRect().top);
      const lr = (list ?? el).getBoundingClientRect();
      return clamp((vh * 0.72 - lr.top) / lr.height);
    },
    update(p) {
      if (!wide.matches) {
        setVar(el, '--draw', p);
        const line = window.innerHeight * 0.72;
        stops.forEach((s, i) => s.classList.toggle('is-on', (tops[i] ?? Infinity) < line));
        return;
      }
      const draw = clamp((p - 0.05) / 0.85);
      setVar(el, '--draw', draw);
      stops.forEach((s, i) => s.classList.toggle('is-on', draw >= marks[i] - 0.002));
      let reached = -1;
      marks.forEach((m, i) => {
        if (draw >= m - 0.002) reached = i;
      });
      setActive(reached);

      if (!ghost || !map || !box || !total) return;
      const len = draw * total;
      const pt = ghost.getPointAtLength(len);
      const a = ghost.getPointAtLength(Math.max(0, len - 3));
      const b = ghost.getPointAtLength(Math.min(total, len + 3));
      const sx = map.clientWidth / W;
      const sy = map.clientHeight / H;
      const angle = (Math.atan2((b.y - a.y) * sy, (b.x - a.x) * sx) * 180) / Math.PI;
      setVar(box, '--bx', `${(pt.x * sx).toFixed(1)}px`);
      setVar(box, '--by', `${(pt.y * sy).toFixed(1)}px`);
      setVar(box, '--br', `${angle.toFixed(1)}deg`);
      setVar(box, '--bo', clamp(draw * 30));
    },
  };
}

function numbersScene(el: HTMLElement): Scene {
  const wheels = [...el.querySelectorAll<HTMLElement>('[data-wheel]')].map((w) => ({
    w,
    delay: Number(w.dataset.delay) || 0,
  }));
  return {
    el,
    cur: 0,
    progress: passing,
    update(p) {
      setVar(el, '--p', p);
      // Every wheel has settled by the time the figures reach the middle of the screen
      for (const { w, delay } of wheels) setVar(w, '--roll', easeOut(clamp((p - 0.15 - delay * 0.5) / 0.16)));
    },
  };
}

function simpleScene(el: HTMLElement, progress = passing, live?: number): Scene {
  const after = el.querySelector<HTMLElement>('[data-after]');
  return {
    el,
    cur: 0,
    progress,
    update(p) {
      setVar(el, '--p', p);
      if (live !== undefined) after?.classList.toggle('is-live', p > live);
    },
  };
}

/* Loop */

function start() {
  if (!root) return;
  fitWordmark();
  if (reduceMotion || !root.classList.contains('v2-motion')) {
    window.addEventListener('resize', fitWordmark);
    return;
  }

  const make: Record<string, (el: HTMLElement) => Scene> = {
    hero: heroScene,
    statement: statementScene,
    rail: railScene,
    journey: journeyScene,
    numbers: numbersScene,
    gallery: (el) => simpleScene(el),
    expand: (el) => simpleScene(el, pinned, 0.66),
  };
  const scenes = [...root.querySelectorAll<HTMLElement>('[data-scene]')]
    .map((el) => make[el.dataset.scene ?? '']?.(el))
    .filter((s): s is Scene => Boolean(s));

  let raf = 0;
  const tick = () => {
    raf = 0;
    const vh = window.innerHeight;
    let moving = false;
    let tone = 'canvas';
    // Read every position first, then write, so the browser lays the page out once per frame
    const targets = scenes.map((s) => {
      const r = s.el.getBoundingClientRect();
      if (r.top <= vh * 0.5 && r.bottom > vh * 0.5) tone = s.el.dataset.tone ?? 'canvas';
      return s.progress(r, vh);
    });
    scenes.forEach((s, i) => {
      const target = targets[i];
      const gap = target - s.cur;
      if (Math.abs(gap) < 0.0004) {
        if (gap !== 0) {
          s.cur = target;
          s.update(target);
        }
        return;
      }
      s.cur += gap * (s.ease ?? 0.14);
      s.update(s.cur);
      moving = true;
    });
    if (root.dataset.tone !== tone) root.dataset.tone = tone;
    if (moving) raf = requestAnimationFrame(tick);
  };
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };

  const measure = () => {
    fitWordmark();
    for (const s of scenes) s.measure?.();
    for (const s of scenes) s.update(s.cur);
    kick();
  };

  measure();
  // Jump straight to where the page is (after a reload part-way down), then ease from there
  const vh = window.innerHeight;
  for (const s of scenes) {
    s.cur = s.progress(s.el.getBoundingClientRect(), vh);
    s.update(s.cur);
  }
  kick();

  document.fonts?.ready.then(measure);
  window.addEventListener('scroll', kick, { passive: true });
  let width = window.innerWidth;
  let timer = 0;
  window.addEventListener('resize', () => {
    const widthChanged = window.innerWidth !== width;
    width = window.innerWidth;
    if (!widthChanged && !wide.matches) return kick();
    window.clearTimeout(timer);
    timer = window.setTimeout(measure, 120);
  });
}

start();

export {};
