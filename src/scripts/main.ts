const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Navigation: solid background after the hero starts scrolling, and the mobile menu sheet. */
function initNav() {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (!nav) return;

  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 80);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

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

  // Let the first photo settle from its zoom once it has loaded, like every later slide
  const startZoom = () => requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('is-intro')));
  const firstImg = slides[0]?.querySelector('img');
  if (!firstImg || firstImg.complete) startZoom();
  else {
    firstImg.addEventListener('load', startZoom, { once: true });
    firstImg.addEventListener('error', startZoom, { once: true });
  }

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
    return;
  }
  const wide = window.matchMedia('(min-width: 901px)');
  const shelf = document.querySelector<HTMLElement>('[data-shelf]');
  const shelfRow = shelf?.querySelector<HTMLElement>('[data-shelf-row]');
  const shelfTrack = shelf?.querySelector<HTMLElement>('[data-shelf-track]');
  const lit = [...document.querySelectorAll<HTMLElement>('[data-lit]')].map((el) => ({ el, words: [...el.children] }));
  const parallax = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];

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
initReveal();
initCounters();
initScrollEffects();
initAudiences();
initCarousels();
initEnquiryCount();
initEnquiryForm();
