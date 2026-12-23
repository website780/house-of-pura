// The globe in the "Global reach" band: land drawn as fine engraved strokes, turning slowly and without stopping.
// White dashes (shipments) leave Mumbai along each line; the country they reach lights up and sends out a ring.
// It runs only while it is on screen, the visitor can pause it or turn it by hand, and it stands still
// for anyone who has asked their device for reduced motion.
import {
  BufferGeometry, CatmullRomCurve3, CircleGeometry, Color, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial,
  PerspectiveCamera, RingGeometry, Scene, SphereGeometry, TubeGeometry, Vector3, WebGLRenderer,
} from 'three';
import land from '../data/globe-land.json';
import shapes from '../data/globe-countries.json';
import { home, destinations, type Place } from '../data/routes';

const RAD = Math.PI / 180;
const SEA = '#5a0912';
const LAND = '#8f3a46';
const LINE = '#c98a92';
const LIT = new Color('#cf8d95'); // a country we supply, at rest
const PEAK = new Color('#ffe9ea'); // the same country as a shipment lands

const START = 108; // longitude facing the visitor once the opening turn has settled
const TILT = 8;
const TURN_MS = 48000; // one full turn
const INTRO_TURN = 80;
const INTRO_MS = 2800;
const LINE_MS = 1700;
const PULSE_MS = 2600;
const TRIP_MS = PULSE_MS * 2; // one shipment per line, so every second pulse is an arrival
const TRAVEL = 0.5; // share of that time spent moving
const DASH = 0.13; // length of a shipment, in globe radii
const SEGMENTS = 160;
const SIDES = 5;

const at = (lat: number, lon: number, r = 1) =>
  new Vector3(r * Math.cos(lat * RAD) * Math.sin(lon * RAD), r * Math.sin(lat * RAD), r * Math.cos(lat * RAD) * Math.cos(lon * RAD));
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => 1 - (1 - t) ** 3;
const smooth = (t: number) => t * t * (3 - 2 * t);
const wrap = (n: number) => n - Math.floor(n);

/** Map strokes as flat ribbons lying on the sphere, merged into one shape. */
function strokeGeometry(rows: number[][], r: number) {
  const half = 0.27;
  const points: number[] = [];
  const faces: number[] = [];
  for (const [lat, ...ends] of rows) {
    for (let i = 0; i < ends.length; i += 2) {
      const steps = Math.max(1, Math.ceil((ends[i + 1] - ends[i]) / 2.5));
      for (let s = 0; s <= steps; s++) {
        const lon = ends[i] + ((ends[i + 1] - ends[i]) * s) / steps;
        const n = points.length / 3;
        points.push(...at(lat - half, lon, r).toArray(), ...at(lat + half, lon, r).toArray());
        if (s < steps) faces.push(n, n + 2, n + 1, n + 1, n + 2, n + 3);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(points, 3));
  geometry.setIndex(faces);
  return geometry;
}

/** The shortest path over the globe between two places, lifted off the surface in the middle. */
function routePath(from: Place, to: Place) {
  const a = at(from.lat, from.lon);
  const b = at(to.lat, to.lon);
  const angle = a.angleTo(b);
  const lift = 0.02 + (angle / Math.PI) * 0.2;
  const path = Array.from({ length: 33 }, (_, i) => {
    const t = i / 32;
    const p = a.clone().multiplyScalar(Math.sin((1 - t) * angle)).add(b.clone().multiplyScalar(Math.sin(t * angle)));
    return p.normalize().multiplyScalar(1.005 + lift * Math.sin(Math.PI * t));
  });
  return new CatmullRomCurve3(path);
}

/** Lays a flat mark on the surface at a place. */
function lay(mesh: Mesh, place: Place, r: number) {
  mesh.position.copy(at(place.lat, place.lon, r));
  mesh.lookAt(at(place.lat, place.lon, 2));
  return mesh;
}

export function createGlobe(root: HTMLElement) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = root.querySelector('canvas')!;
  const button = root.querySelector<HTMLButtonElement>('[data-globe-pause]');
  const labels = [...root.querySelectorAll<HTMLElement>('[data-globe-label]')];
  const places: Place[] = [home, ...destinations];
  const spots = places.map((p) => at(p.lat, p.lon, 1.006));

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(20, 1, 3, 12);
  camera.position.z = 7;
  const tilted = new Group();
  const globe = new Group();
  tilted.rotation.x = TILT * RAD;
  tilted.add(globe);
  scene.add(tilted);

  const flat = (color: string | Color) => new MeshBasicMaterial({ color: new Color(color) });
  const white = flat('#ffffff');
  const lineColor = flat(LINE);
  globe.add(new Mesh(new SphereGeometry(1, 128, 96), flat(SEA)));
  globe.add(new Mesh(strokeGeometry(land as number[][], 1.002), flat(LAND)));

  // A hairline around the edge, where the sphere ends as seen from the camera
  const edge = Math.sqrt(1 - 1 / camera.position.z ** 2);
  const rim = new Mesh(new RingGeometry(edge, edge + 0.004, 180), flat('#8c444d'));
  rim.position.z = 1 / camera.position.z;
  scene.add(rim);

  const small = root.clientWidth < 480;
  const lineWidth = small ? 0.0036 : 0.0022;
  const dot = new CircleGeometry(small ? 0.017 : 0.0125, 24);
  const ring = new RingGeometry(0.87, 1, 48);
  const routes = destinations.map((place, i) => {
    const path = routePath(home, place);
    const line = new Mesh(new TubeGeometry(path, SEGMENTS, lineWidth, SIDES), lineColor);
    const shipment = new Mesh(new TubeGeometry(path, SEGMENTS, lineWidth * 2, SIDES), white);
    const land = new Mesh(strokeGeometry((shapes as Record<string, number[][]>)[place.name] ?? [], 1.0035), flat(LIT));
    const mark = lay(new Mesh(dot, white), place, 1.007);
    const wave = lay(new Mesh(ring, new MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false })), place, 1.008);
    globe.add(line, shipment, land, mark, wave);
    return { line, shipment, land, mark, wave, dash: DASH / path.getLength(), offset: wrap(i * 0.618) * TRIP_MS };
  });
  globe.add(lay(new Mesh(new RingGeometry(0, 0.046, 3, 1, Math.PI / 2), white), home, 1.014));

  let width = 0;
  let height = 0;
  let sizes: { w: number; h: number }[] = [];
  let clock = still ? 1e6 : 0; // runs only while the globe is moving
  let turned = 0;
  let speed = 0;
  let held = false;
  let begun = still;
  let onScreen = false;
  let paused = false;
  let frame = 0;
  let last = 0;
  const running = () => onScreen && begun && !paused && !still;
  const request = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };

  /** Shows part of a line: from and to are shares of its length. */
  const show = (mesh: Mesh, from: number, to: number) => {
    const step = SIDES * 6;
    const first = Math.round(clamp(from) * SEGMENTS);
    mesh.geometry.setDrawRange(first * step, (Math.round(clamp(to) * SEGMENTS) - first) * step);
  };

  function draw(now: number) {
    frame = 0;
    const passed = last ? Math.min(now - last, 50) : 0;
    if (running()) {
      clock += passed;
      if (!held) turned += (passed / TURN_MS) * 360;
    }
    if (!held && speed) {
      turned += speed;
      speed = Math.abs(speed) > 0.02 ? speed * 0.94 : 0;
    }
    globe.rotation.y = (turned - START - (1 - ease(clamp(clock / INTRO_MS))) * INTRO_TURN) * RAD;

    const arrived = routes.map((r, i) => {
      const drawnAt = 700 + i * 110;
      const drawn = clamp((clock - drawnAt) / LINE_MS);
      const there = drawn > 0.92;
      show(r.line, 0, ease(drawn));

      const trip = clock - drawnAt - LINE_MS - r.offset;
      const moving = trip > 0 && !still ? (wrap(trip / TRIP_MS) / TRAVEL) * (1 + r.dash) : 0;
      const head = moving < 1 + r.dash ? smooth(clamp(moving / (1 + r.dash))) * (1 + r.dash) : 0;
      show(r.shipment, head - r.dash, head);

      // The pulse starts the moment a shipment arrives
      const beat = wrap((trip - TRIP_MS * TRAVEL) / PULSE_MS);
      r.land.visible = r.mark.visible = there;
      r.wave.visible = there && !still;
      r.wave.scale.setScalar(0.014 + ease(beat) * (small ? 0.075 : 0.07));
      (r.wave.material as MeshBasicMaterial).opacity = 1 - beat;
      (r.land.material as MeshBasicMaterial).color.lerpColors(LIT, PEAK, still ? 0 : (1 - beat) ** 2);
      return there;
    });

    renderer.render(scene, camera);
    name(arrived);
    last = now;
    if (running() || speed || held) request();
    else last = 0;
  }

  /** Names are plain HTML placed over the canvas. They show on the near side only, and never on top of each other. */
  function name(arrived: boolean[]) {
    const taken: [number, number, number, number][] = [];
    places.forEach((p, i) => {
      const spot = spots[i].clone().applyMatrix4(globe.matrixWorld);
      const facing = spot.clone().normalize().dot(camera.position.clone().sub(spot).normalize());
      const screen = spot.project(camera);
      const x = ((screen.x + 1) / 2) * width;
      const y = ((1 - screen.y) / 2) * height;
      labels[i].style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      const { w, h } = sizes[i];
      const left = p.side === 'left' ? x - 10 - w : x + 10;
      const top = i === 0 ? y - 10 - h : y - h / 2;
      const free =
        left > -12 && left + w < width + 12 && taken.every(([l, t, r, b]) => left > r + 2 || left + w < l - 2 || top > b + 1 || top + h < t - 1);
      const on = facing > 0.34 && free && (i === 0 ? clock > 900 : arrived[i - 1]);
      if (on) taken.push([left, top, left + w, top + h]);
      if (on && i === 0) taken.push([x - 9, y - 9, x + 9, y + 7]); // keeps other names off the Mumbai marker
      labels[i].classList.toggle('is-on', on);
    });
  }

  const resize = () => {
    width = root.clientWidth;
    height = root.clientHeight;
    sizes = labels.map((l) => ({ w: (l.firstElementChild as HTMLElement).offsetWidth, h: (l.firstElementChild as HTMLElement).offsetHeight }));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    request();
  };
  resize();
  new ResizeObserver(resize).observe(root);
  document.fonts.ready.then(resize);

  new IntersectionObserver(
    (entries) => {
      // Several reports can arrive together while the page is busy: the last one is the current state
      onScreen = entries[entries.length - 1].isIntersecting;
      if (entries.some((e) => e.intersectionRatio > 0.3)) begun = true;
      if (onScreen) request();
    },
    { threshold: [0, 0.35] },
  ).observe(root);

  if (button && !still) {
    button.hidden = false;
    button.addEventListener('click', () => {
      paused = !paused;
      button.textContent = paused ? 'Play globe' : 'Pause globe';
      request();
    });
  }

  // Drag sideways to turn it by hand; up and down still scrolls the page
  let lastX = 0;
  canvas.addEventListener('pointerdown', (e) => {
    held = true;
    speed = 0;
    lastX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
    request();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!held) return;
    speed = ((e.clientX - lastX) / width) * 144;
    turned += speed;
    lastX = e.clientX;
  });
  const release = () => {
    held = false;
    if (still) speed = 0;
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('webglcontextrestored', request);
}
