import fs from 'node:fs';
import path from 'node:path';
import { geoBounds, geoContains } from 'd3-geo';
import { feature } from 'topojson-client';

// Builds a dot-matrix map at build time: one dot per degree of land,
// coloured by whether the country is in the journey list of cv.yaml.
const world = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'node_modules/world-atlas/countries-50m.json'), 'utf8')
);
const countries = feature(world, world.objects.countries).features;

export function buildJourneyMap(places, pad = 3) {
  const kindOf = new Map(places.map((p) => [p.country, p.kind]));
  const missing = places.filter((p) => !countries.some((c) => c.properties.name === p.country));
  if (missing.length) {
    throw new Error(`journey: unknown country name(s): ${missing.map((p) => p.country).join(', ')}`);
  }

  // Frame the map around the listed countries.
  const boxes = countries.filter((c) => kindOf.has(c.properties.name)).map((c) => geoBounds(c));
  const west = Math.floor(Math.min(...boxes.map((b) => b[0][0]))) - pad;
  const east = Math.ceil(Math.max(...boxes.map((b) => b[1][0]))) + pad;
  const south = Math.floor(Math.min(...boxes.map((b) => b[0][1]))) - pad;
  const north = Math.ceil(Math.max(...boxes.map((b) => b[1][1]))) + pad;

  const nearby = countries
    .map((c) => ({ c, b: geoBounds(c) }))
    .filter(({ b }) => b[0][0] > b[1][0] || !(b[1][0] < west || b[0][0] > east || b[1][1] < south || b[0][1] > north));

  const paths = { land: '', visited: '', home: '', current: '' };
  const dot = 0.78;
  for (let lat = north; lat > south; lat--) {
    for (let lon = west; lon < east; lon++) {
      const pt = [lon + 0.5, lat - 0.5];
      const hit = nearby.find(({ c, b }) =>
        (b[0][0] > b[1][0] || (pt[0] >= b[0][0] && pt[0] <= b[1][0])) &&
        pt[1] >= b[0][1] && pt[1] <= b[1][1] && geoContains(c, pt));
      if (!hit) continue;
      const kind = kindOf.get(hit.c.properties.name) ?? 'land';
      paths[kind in paths ? kind : 'land'] += `M${lon - west} ${north - lat}h${dot}v${dot}h-${dot}z`;
    }
  }
  return { width: east - west, height: north - south, paths };
}
