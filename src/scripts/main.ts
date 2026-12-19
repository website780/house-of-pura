const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Navigation: solid background after the hero starts scrolling, and the mobile menu sheet. */
function initNav() {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (!nav) return;

  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 80);
    const busy = nav.classList.contains('is-open') || nav.contains(document.activeElement);
    if (y <= 480 || busy) {
      nav.classList.remove('is-hidden');
      lastY = y;
    } else if (y - lastY > 8) {
      nav.classList.add('is-hidden');
      lastY = y;
    } else if (lastY - y > 8) {
      nav.classList.remove('is-hidden');
      lastY = y;
    }
    const max = document.documentElement.scrollHeight - window.innerHeight;
    nav.style.setProperty('--sp', max > 0 ? (y / max).toFixed(4) : '0');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  nav.addEventListener('focusin', () => nav.classList.remove('is-hidden'));

  const toggle = nav.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = nav.querySelector<HTMLElement>('[data-menu]');
  const label = nav.querySelector<HTMLElement>('[data-menu-label]');
  if (!toggle || !menu || !label) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    label.textContent = open ? 'Close' : 'Menu';
    nav.classList.toggle('is-open', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
  };

  toggle.addEventListener('click', () => setOpen(Boolean(menu.hidden)));
  menu.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.hidden === false) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 1101px)').addEventListener('change', (mq) => {
    if (mq.matches) setOpen(false);
  });
}

/* Section headings: split into lines so each line can rise out of its own mask. */
function initLines() {
  if (reduceMotion) return;
  const heads = [...document.querySelectorAll<HTMLElement>('h2.h[data-reveal]')];
  if (!heads.length) return;
  const escape = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const split = (el: HTMLElement) => {
    const src = el.dataset.linesSrc ?? el.innerHTML;
    el.dataset.linesSrc = src;
    el.innerHTML = src;
    if (!el.hasAttribute('aria-label')) {
      const text = el.cloneNode(true) as HTMLElement;
      text.querySelectorAll('br').forEach((br) => br.replaceWith(' '));
      el.setAttribute('aria-label', (text.textContent ?? '').replace(/\s+/g, ' ').trim());
    }

    // Wrap every word (keeping any <br>), then group the words by the line they land on.
    const words: HTMLSpanElement[] = [];
    const nodes = [...el.childNodes];
    el.textContent = '';
    for (const node of nodes) {
      if (node.nodeName === 'BR') {
        el.append(document.createElement('br'));
        continue;
      }
      for (const w of (node.textContent ?? '').split(/\s+/).filter(Boolean)) {
        const span = document.createElement('span');
        span.textContent = w;
        if (words.length) el.append(' ');
        el.append(span);
        words.push(span);
      }
    }
    const lines: string[][] = [];
    let top = -Infinity;
    for (const w of words) {
      if (w.offsetTop > top + 2) {
        lines.push([]);
        top = w.offsetTop;
      }
      lines[lines.length - 1].push(w.textContent ?? '');
    }
    el.innerHTML = lines
      .map((l, i) => `<span class="ln" aria-hidden="true" style="--l: ${i}"><span>${escape(l.join(' '))}</span></span>`)
      .join('');
    el.dataset.lines = '';
  };

  const run = () => heads.forEach(split);
  document.fonts.ready.then(run);
  let width = window.innerWidth;
  let timer = 0;
  window.addEventListener('resize', () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    window.clearTimeout(timer);
    timer = window.setTimeout(run, 200);
  });
}

/* Reveal on scroll: each element animates in once. */
function initReveal() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-img]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  items.forEach((el) => io.observe(el));
}

/* Hero slideshow: the progress line's CSS animation is the timer, so pausing it pauses the slideshow. */
function initHero() {
  const root = document.querySelector<HTMLElement>('[data-hero]');
  if (!root) return;
  const slides = [...root.querySelectorAll<HTMLElement>('[data-slide]')];
  const dots = [...root.querySelectorAll<HTMLButtonElement>('[data-slide-to]')];
  const caption = root.querySelector<HTMLElement>('[data-hero-caption]');
  if (slides.length < 2) return;
  let current = 0;

  const show = (n: number) => {
    const next = (n + slides.length) % slides.length;
    if (next === current) return;
    slides[current].classList.remove('is-active');
    slides[current].setAttribute('aria-hidden', 'true');
    dots[current].classList.remove('is-active');
    dots[current].setAttribute('aria-current', 'false');
    current = next;
    slides[current].classList.add('is-active');
    slides[current].removeAttribute('aria-hidden');
    dots[current].classList.add('is-active');
    dots[current].setAttribute('aria-current', 'true');
    if (caption) {
      caption.classList.add('is-changing');
      window.setTimeout(() => {
        caption.textContent = slides[current].dataset.caption ?? '';
        caption.classList.remove('is-changing');
      }, 500);
    }
  };

  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
  if (reduceMotion) return;
  root.addEventListener('animationend', (e) => {
    if (e.animationName === 'hero-progress') show(current + 1);
  });
  document.addEventListener('visibilitychange', () => root.classList.toggle('is-paused', document.hidden));
}

/* Numbers count up once when they come into view. */
function initCounters() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-count]')];
  if (!els.length || reduceMotion || !('IntersectionObserver' in window)) return;
  const run = (el: HTMLElement) => {
    const target = Number(el.dataset.count);
    const start = performance.now();
    const duration = 1600 + Math.min(target, 400) * 2;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 4))));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        run(entry.target as HTMLElement);
        io.unobserve(entry.target);
      }
    },
    { threshold: 0.6 },
  );
  els.forEach((el) => {
    el.textContent = '0';
    io.observe(el);
  });
}

/* Scroll-linked effects, all driven from one requestAnimationFrame per scroll. */
function initScrollEffects() {
  if (reduceMotion) {
    document.querySelectorAll('[data-lit] > *').forEach((w) => w.classList.add('is-lit'));
    document.querySelectorAll<HTMLElement>('[data-steps]').forEach((el) => {
      el.style.setProperty('--line', '1');
      [...el.children].forEach((c) => c.classList.add('is-on'));
    });
    return;
  }
  const wide = window.matchMedia('(min-width: 901px)');
  const shelf = document.querySelector<HTMLElement>('[data-shelf]');
  const shelfRow = shelf?.querySelector<HTMLElement>('[data-shelf-row]');
  const shelfTrack = shelf?.querySelector<HTMLElement>('[data-shelf-track]');
  const lit = [...document.querySelectorAll<HTMLElement>('[data-lit]')].map((el) => ({ el, words: [...el.children] }));
  const parallax = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
  const desktop = window.matchMedia('(min-width: 1025px)');
  const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));

  // Photos that drift inside their frames: the image is scaled just enough to cover the travel.
  const depth = [...document.querySelectorAll<HTMLElement>('[data-depth]')].map((el) => {
    const amount = Number(el.dataset.depth) || 0.04;
    el.style.setProperty('--depth-scale', (1 + amount * 2 + 0.02).toFixed(3));
    return { el, amount };
  });
  // Whole elements that lag or lead their section a little (desktop only).
  const drift = [...document.querySelectorAll<HTMLElement>('[data-drift]')];
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const steps = document.querySelector<HTMLElement>('[data-steps]');
  const stepItems = steps ? ([...steps.children] as HTMLElement[]) : [];

  let queued = false;
  const update = () => {
    queued = false;
    const vh = window.innerHeight;

    if (shelf && shelfRow && shelfTrack) {
      const linked = wide.matches;
      shelf.classList.toggle('is-linked', linked);
      if (linked) {
        const r = shelf.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        const overflow = Math.max(0, shelfRow.scrollWidth - shelfTrack.clientWidth + 2 * parseFloat(getComputedStyle(shelfTrack).paddingLeft));
        shelfRow.style.setProperty('--shelf-x', `${(-overflow * progress).toFixed(1)}px`);
      } else {
        shelfRow.style.removeProperty('--shelf-x');
      }
    }

    for (const { el, words } of lit) {
      const r = el.getBoundingClientRect();
      // Starts lighting when the line's top reaches 85% of the screen, done when it reaches 40%.
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.45)));
      const n = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('is-lit', i < n));
    }

    for (const el of parallax) {
      const r = el.parentElement!.getBoundingClientRect();
      const offset = (r.top + r.height / 2 - vh / 2) * Number(el.dataset.parallax);
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    }

    for (const { el, amount } of depth) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) continue;
      const p = clamp((r.top + r.height / 2 - vh / 2) / ((vh + r.height) / 2), -1, 1);
      el.style.setProperty('--dy', `${(-p * amount * r.height).toFixed(1)}px`);
    }

    for (const el of drift) {
      if (!desktop.matches) {
        el.style.removeProperty('transform');
        continue;
      }
      const r = (el.closest('section') ?? el.parentElement!).getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) continue;
      const offset = clamp((r.top + r.height / 2 - vh / 2) * Number(el.dataset.drift), -64, 64);
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    }

    if (hero) {
      const h = hero.offsetHeight;
      if (window.scrollY < h + 80) hero.style.setProperty('--hx', clamp(window.scrollY / h).toFixed(4));
    }

    if (steps) {
      const r = steps.getBoundingClientRect();
      const p = clamp((vh * 0.85 - r.top) / (vh * 0.5));
      steps.style.setProperty('--line', p.toFixed(4));
      stepItems.forEach((item, i) => {
        const on = desktop.matches ? p >= i / stepItems.length + 0.04 : item.getBoundingClientRect().top < vh * 0.72;
        item.classList.toggle('is-on', on);
      });
    }
  };
  const request = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  wide.addEventListener('change', request);
  desktop.addEventListener('change', request);
  update();
}

/* Audience rows: hovering or focusing a row shows its photo in the frame beside the list. */
function initAudiences() {
  const root = document.querySelector<HTMLElement>('[data-aud]');
  if (!root) return;
  const photos = [...root.querySelectorAll<HTMLElement>('[data-aud-photo]')];
  const rows = [...root.querySelectorAll<HTMLElement>('[data-aud-row]')];
  const activate = (i: number) => {
    photos.forEach((p, j) => p.classList.toggle('is-active', j === i));
    rows.forEach((r, j) => r.classList.toggle('is-active', j === i));
  };
  rows.forEach((row, i) => {
    row.addEventListener('mouseenter', () => activate(i));
    row.addEventListener('focus', () => activate(i));
  });
}

/* Testimonials: one quote at a time with previous and next. */
function initCarousels() {
  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
    const items = [...root.querySelectorAll<HTMLElement>('[data-carousel-item]')];
    const index = root.querySelector<HTMLElement>('[data-carousel-index]');
    let current = 0;
    const show = (n: number) => {
      current = (n + items.length) % items.length;
      items.forEach((item, i) => (item.hidden = i !== current));
      if (index) index.textContent = String(current + 1).padStart(2, '0');
    };
    root.querySelector('[data-carousel-prev]')?.addEventListener('click', () => show(current - 1));
    root.querySelector('[data-carousel-next]')?.addEventListener('click', () => show(current + 1));
  });
}

/* Enquiry count in the nav, read from the list saved by product pages. */
function initEnquiryCount() {
  const badge = document.querySelector<HTMLElement>('[data-enquiry-count]');
  if (!badge) return;
  try {
    const list = JSON.parse(localStorage.getItem('hop-enquiry') || '[]') as unknown[];
    if (Array.isArray(list) && list.length > 0) {
      badge.textContent = String(list.length);
      badge.hidden = false;
    }
  } catch {
    /* storage unavailable: leave the badge hidden */
  }
}

/* Enquiry form: buyer or supplier fields, light validation, then post to the site's mail script. */
function initEnquiryForm() {
  document.querySelectorAll<HTMLFormElement>('[data-enquiry-form]').forEach((form) => {
    const status = form.querySelector<HTMLElement>('[data-status]');
    const submit = form.querySelector<HTMLButtonElement>('[data-submit]');

    const syncRole = () => {
      const role = (form.querySelector<HTMLInputElement>('[data-role]:checked')?.value ?? 'buyer') as string;
      form.querySelectorAll<HTMLElement>('[data-for]').forEach((el) => (el.hidden = el.dataset.for !== role));
    };
    form.querySelectorAll('[data-role]').forEach((r) => r.addEventListener('change', syncRole));
    syncRole();

    const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[required], textarea[required]')];
    const check = (el: HTMLInputElement | HTMLTextAreaElement) => {
      const ok = el.checkValidity();
      el.closest('.field')?.classList.toggle('is-invalid', !ok);
      return ok;
    };
    fields.forEach((el) => el.addEventListener('blur', () => el.value && check(el)));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!status || !submit) return;
      const invalid = fields.filter((el) => !check(el));
      if (invalid.length) {
        status.className = 'form__status';
        status.textContent = 'Please fill in the highlighted fields.';
        invalid[0].focus();
        return;
      }

      const data = new FormData(form);
      submit.disabled = true;
      submit.textContent = 'Sending';
      status.className = 'form__status';
      status.textContent = '';

      try {
        const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        syncRole();
        status.className = 'form__status is-ok';
        status.textContent = 'Thank you. Your enquiry is with our team and we will reply by email.';
      } catch {
        const body = [...data.entries()]
          .filter(([k, v]) => k !== 'fax' && String(v).trim())
          .map(([k, v]) => `${k}: ${v}`)
          .join('\n');
        const href = `mailto:info@houseofpura.com?subject=${encodeURIComponent('Enquiry from houseofpura.com')}&body=${encodeURIComponent(body)}`;
        status.className = 'form__status';
        status.innerHTML = `We could not send this from the website just now. <a href="${href}">Send it by email instead</a>.`;
      } finally {
        submit.disabled = false;
        submit.textContent = 'Send enquiry';
      }
    });
  });
}

initNav();
initHero();
initLines();
initReveal();
initCounters();
initScrollEffects();
initAudiences();
initCarousels();
initEnquiryCount();
initEnquiryForm();
