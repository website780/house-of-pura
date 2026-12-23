// Draws the homepage globe's map as thin horizontal strokes:
//   src/data/globe-land.json       all land
//   src/data/globe-countries.json  the shape of each country in src/data/routes.ts, so it can light up
// Coastlines only for the rest, on purpose: no other borders are drawn, and India's shape is never cut out
// (the common free maps show India's borders wrongly).
// Outline: Natural Earth 1:50m (public domain) through the world-atlas package.
// Run from the project folder: node research/globe-land.mjs <folder that has world-atlas and topojson-client installed>
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { destinations } from '../src/data/routes.ts';
const dir = path.resolve(process.argv[2]);
const { feature } = createRequire(dir + '/x.js')('topojson-client');
const load = (name) => {
  const topo = JSON.parse(fs.readFileSync(`${dir}/node_modules/world-atlas/${name}-50m.json`, 'utf8'));
  const shape = feature(topo, topo.objects[name]);
  return shape.features ?? [shape];
};
const STEP = 1.25, NORTH = 83, SOUTH = -56;
function strokes(features, shortest) {
  const rings = features.flatMap((f) => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates).flat());
  const rows = [];
  for (let lat = SOUTH; lat <= NORTH; lat += STEP) {
    const y = lat + 1e-6, hits = [];
    for (const r of rings) for (let i = 1; i < r.length; i++) {
      const [x1, y1] = r[i - 1], [x2, y2] = r[i];
      if (y1 > y !== y2 > y) hits.push(x1 + ((y - y1) / (y2 - y1)) * (x2 - x1));
    }
    hits.sort((a, b) => a - b);
    const row = [];
    for (let i = 0; i + 1 < hits.length; i += 2) if (hits[i + 1] - hits[i] > shortest) row.push(+hits[i].toFixed(1), +hits[i + 1].toFixed(1));
    if (row.length) rows.push([+lat.toFixed(2), ...row]);
  }
  return rows;
}
const save = (file, data) => { fs.writeFileSync(file, JSON.stringify(data)); console.log(file, fs.statSync(file).size, 'bytes'); };
save('src/data/globe-land.json', strokes(load('land'), 0.35));
const all = load('countries');
save('src/data/globe-countries.json', Object.fromEntries(destinations.map((d) => {
  const found = all.filter((f) => f.properties.name === d.atlas);
  if (!found.length) throw new Error('No country called ' + d.atlas);
  const rows = strokes(found, 0.2);
  if (d.atlas !== 'France') return [d.name, rows];
  // Mainland France only: the map counts French Guiana and other far-off islands as part of it
  return [d.name, rows.filter(([lat]) => lat > 41).map(([lat, ...e]) => [lat, ...e.filter((lon) => lon > -20 && lon < 20)]).filter((r) => r.length > 1)];
})));
