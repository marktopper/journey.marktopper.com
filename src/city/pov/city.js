import * as T from 'three';
import { center, bearing, bridge, end } from './road.js';
import { work, storefrontZone, insideAirport } from './work.js';

import { landmarks } from './landmarks.js';

const iron = 0x25203b,
  tile = 0x813943,
  cream = 0xf5c591,
  gold = '#ffbd60',
  lamp = '#fff2ac';
const walls = [0xd45948, 0xe29d44, 0x37868c, 0xa65063, 0xe6b27d, 0x526fa4, 0xb44f34];
const light = (i) => (i % 5 === 0 ? iron : i % 3 === 0 ? gold : '#ffde89');

function house({ box }, x, s, w, h, i, bank = false) {
  const front = x + (bank ? -3 : 3),
    z = -s,
    c = walls[Math.abs(i) % walls.length];
  box(c, x, h / 2, z, 6, h, w);
  box(iron, x, h + 0.19, z, 6.42, 0.38, w + 0.08);
  for (const sign of [-1, 1]) {
    box(
      i % 3 ? tile : iron,
      x + sign * 1.52,
      h + 1.23,
      z,
      3.98,
      0.22,
      w + 0.12,
      0,
      0,
      -sign * 0.57,
    );
    box(c, x + sign * 0.94, h + 0.76, z, 2.1, 1, w);
  }
  box(tile, x, h + 1.95, z, 1.9, 1, w);
  box(iron, x, h + 2.36, z, 0.44, 0.27, w + 0.25);
  box(tile, x + 0.6, h + 2.62, z - 1.6, 0.6, 1.3, 0.66);
  box(iron, x + 0.6, h + 3.28, z - 1.6, 0.75, 0.19, 0.81);
  box(cream, front, h - 0.12, z, 0.2, 0.26, w + 0.04);
  const rows = Math.floor((h - 2.8) / 2.5);
  for (let j = 0; j < rows; j++) {
    const y = h - 1.56 - j * 2.5;
    for (let k = -1; k <= 1; k++) {
      const dz = z + k * w * 0.3;
      box(iron, front, y, dz, 0.1, 1.69, 1.18);
      box(light(3 * i + j + k), front + (bank ? -0.067 : 0.067), y, dz, 0.04, 1.39, 0.92);
      if (bank) continue;
      box(cream, front + 0.13, y - 0.83, dz, 0.24, 0.14, 1.4);
      box(iron, front + 0.1, y, dz, 0.05, 1.45, 0.075);
      box(iron, front + 0.1, y + 0.23, dz, 0.05, 0.083, 0.99);
    }
  }
  if (bank) return;
  box(iron, front, 0.23, z, 0.13, 0.43, w);
  box(cream, front, 2.99, z, 0.25, 0.13, w);
  box(iron, front, 1.4, z, 0.15, 2.57, w - 0.6);
  for (let j = -2; j < 3; j++) {
    box(j === 0 ? 0x316273 : light(i + j), front + 0.08, 1.48, z + j * 1.37, 0.11, 1.96, 1.22);
    box(iron, front + 0.16, 1.95, z + j * 1.37, 0.06, 0.085, 1.25);
  }
  for (let j = -5; j <= 5; j++) {
    const awning = j % 2 ? cream : i % 2 ? 0xb83c36 : 0x167679;
    box(awning, front + 0.65, 2.69, z + j * 0.65, 1.48, 0.08, 0.65, 0, 0, -0.32);
    box(awning, front + 1.32, 2.35, z + j * 0.65, 0.09, 0.26, 0.65);
  }
  // Twin dormers and rain pipe.
  for (const k of [-1, 1]) {
    box(c, front - 1, h + 0.81, z + k * 1.78, 1.7, 1.48, 1.16);
    box(iron, front - 1, h + 1.56, z + k * 1.78, 1.87, 0.14, 1.43);
    box(gold, front - 0.14, h + 0.94, z + k * 1.78, 0.07, 0.87, 0.79);
  }
  box(iron, front + 0.05, h / 2, z + w * 0.48, 0.18, h, 0.14);
}
function tree({ round, crown }, x, s, i) {
  round(0x592f3a, x, 1.35, -s, 0.29, 2.7, 0.3);
  for (const k of [-1, 0, 1]) {
    crown(
      (i + k + 6) % 3,
      x + 0.43 * k,
      3.14 + (k === 0 ? 1 : 0),
      -s + k * 0.57,
      2.1,
      2.8,
      2.2,
      0,
      i + k,
      k * 0.4,
    );
  }
}
function lantern({ round, box, cone }, x, s) {
  round(iron, x, 1.63, -s, 0.085, 3.26, 0.085);
  round(iron, x, 0.33, -s, 0.21, 0.65, 0.21);
  for (const y of [0.64, 2.97, 3.18]) round(0xe49d48, x, y, -s, 0.165, 0.062, 0.165);
  box(iron, x, 3.21, -s, 0.48, 0.12, 0.48);
  box(lamp, x, 3.54, -s, 0.36, 0.57, 0.36);
  cone(iron, x, 3.98, -s, 0.84, 0.35, 0.84);
  round(iron, x, 4.14, -s, 0.068, 0.25, 0.068);
}
function boat({ box, round, cone }, x, s, i) {
  box(iron, x, -0.47, -s, 2.64, 0.8, 6.8);
  box(cream, x, -0.24, -s, 2.68, 0.17, 6.94);
  box(tile, x, -0.05, -s, 2.83, 0.14, 7.15);
  box(cream, x, 0.36, -s, 1.78, 0.76, 3.01);
  box(iron, x, 0.85, -s, 1.94, 0.27, 3.28);
  box(gold, x, 0.48, -s + 1.52, 1.34, 0.34, 0.06);
  round(cream, x, 3.45, -s, 0.087, 7.5, 0.087);
  if (i % 3 === 0) {
    cone(cream, x, 3.75, -s - 0.94, 2.85, 5.9, 3.13);
  }
  // Danish ensign
  box(0xe33836, x + 0.62, 6.81, -s, 1.24, 0.82, 0.05);
  box(0xffefcf, x + 0.45, 6.81, -s, 0.12, 0.82, 0.07);
  box(0xffefcf, x + 0.62, 6.81, -s, 1.24, 0.12, 0.07);
}
function tower({ box, cone, round }, x, s, i) {
  box(0xa34b46, x, 6, -s, 3.6, 12, 3.62);
  for (const y of [10, 12, 14]) box(cream, x, y, -s, 3.9, 0.26, 3.9);
  box(iron, x, 13, -s, 3.43, 2, 3.43);
  for (const k of [-1, 0, 1]) box(gold, x + k, 13, -s + 1.72, 0.41, 1.36, 0.1);
  cone(0x38717b, x, 18, -s, 5.4, 8 + (i % 4), 5.4);
  round(iron, x, 22.2, -s, 0.13, 3.6, 0.13);
  round(gold, x, 23.7, -s, 0.36, 0.35, 0.36);
}
function span({ box, round }, x, s, w, h) {
  for (const sign of [-1, 1]) {
    box(iron, x + sign * w, h / 2, -s, 0.29, h, 0.35);
    box(0xd96345, x + sign * w, h / 2, -s + 0.19, 0.18, h, 0.07);
    round(lamp, x + sign * w, h + 0.2, -s, 0.26, 0.37, 0.26);
    box(iron, x + sign * (w - 0.54), h - 0.54, -s, 0.19, 1.6, 0.24, 0, 0, sign * 0.78);
  }
  box(iron, x, h, -s, w * 2 + 0.38, 0.32, 0.38);
  box(gold, x, h - 0.14, -s + 0.21, w * 2, 0.04, 0.05);
}

function block(kit, scene, start) {
  const group = new T.Group();
  scene.add(group);
  const batch = kit.batch(group);
  const { box } = batch;
  const water = 0x365679;
  const rail = 0x363049;
  for (let s = start; s < start + 40; s += 8) {
    const i = s / 8,
      x = center(s + 4),
      z = -s - 4,
      cross = bridge(s);
    // Deep foundations meet beneath the pavement, with no cracks on bends.
    box(water, 0, -0.97, z, 320, 0.26, 8.05);
    if (cross) {
      house(batch, x - 29, s + 4, 7.9, 10 + (i % 3) * 2, i);
      box(iron, x - 36, -0.48, z, 24, 1.12, 8.02);
    }
    const shop = storefrontZone(s + 4),
      hall = insideAirport(s + 4) || insideAirport(s + 8);
    if (!cross) {
      box(0x685069, x - 15, -0.57, z, 34, 1.1, 8.02);
      house(batch, x - (shop ? 19 : 10), s + 4, 7.78, 8 + ((i * 7) % 3) * 2.5, i);
      if (shop && i % 2) tree(batch, x - 12, s + 4, i);
      if (!shop && i % 3 === 1) tree(batch, x - 3.74, s + 4, i);
      if (i % 4 === 0) boat(batch, x + 8, s + 4, i);
      if (i % 4 === 2) tree(batch, x + 3.33, s + 4, i);
    } else if (!hall && i % 2 === 0) span(batch, x, s + 4, 2.73, 5.64);
    if (!hall && i % 2 === 1) lantern(batch, x + 2.65, s + 4);
    if (!shop && !hall && i % 4 === 2) lantern(batch, x - 2.65, s + 4);
    if (i % 5 === 0) {
      box(iron, x + 28, -0.48, z, 7, 1.12, 6);
      tower(batch, x + 28, s + 4, i);
    }
    house(batch, x + 39, s + 4, 7.85, 6 + (i % 3) * 3, i + 3, true);
    box(iron, x + 42, -0.48, z, 24, 1.12, 8.02);
    // Facets and broken reflections on the inner harbour.
    for (let k = 0; k < 34; k++) {
      const a = s + ((k * 1.37) % 8),
        b = x + 5 + ((k * 9.3 + i) % 26);
      box(
        [0x626099, 0x91709b, 0x517b92, 0xe59972][k % 4],
        b,
        -0.825,
        -a,
        0.4 + (k % 7) * 0.5,
        0.015,
        0.11,
      );
    }
    for (let j = 0; j < 8; j++) {
      const a = s + j + 0.5,
        mid = center(a),
        yaw = -bearing(a);
      function strip(dx, y, w, h, d, c) {
        box(c, mid + dx, y, -a, w, h, d, 0, yaw);
      }
      const indoors = insideAirport(a);
      strip(0, -0.12, 4, 0.24, 1.16, indoors ? 0x316679 : cross ? 0x99624d : 0x874c5a);
      if (!cross) strip(-3.55, -0.34, 1.7, 0.67, 1.18, 0x685069);
      if (!cross) {
        const seam = Math.sin(a * 3.43);
        strip(1.47 * seam, 0.003, 0.11, 0.003, 0.024, 0xb06c68);
        strip(-1.27 * seam, 0.003, 0.19, 0.003, 0.026, 0x683f55);
      }
      strip(0, 0.004, 0.046, 0.006, 0.56, cream);
      if (!cross && j === 2 && i % 2 === 0) {
        strip(0.89, 0.008, 0.076, 0.006, 0.8, cream);
        for (const k of [-1, 1])
          box(cream, mid + 0.89 + k * 0.11, 0.008, -a - 0.28, 0.08, 0.006, 0.42, 0, yaw + k * 0.61);
      }
      if (cross && !indoors) strip(0, 0.004, 3.98, 0.004, 0.019, iron);
      for (const sign of [-1, 1]) {
        strip(sign * 1.84, 0.006, 0.057, 0.006, 1.15, cream);
        strip(sign * 2.53, -0.093, 1.1, 0.24, 1.17, 0x795b77);
        strip(sign * 2.07, 0.037, 0.14, 0.08, 1.17, cream);
        if (!indoors && (sign === 1 || cross)) {
          if (!cross) strip(3.43, -0.44, 1, 0.91, 1.19, 0x58435b);
          const edge = sign * (cross ? 2.89 : 3.74);
          for (const y of [0.34, 0.87]) strip(edge, y, 0.061, 0.061, 1.15, rail);
          if (j % 2 === 0) {
            strip(edge, 0.47, 0.105, 1, 0.11, rail);
            strip(edge, 0.983, 0.125, 0.065, 0.13, 0xe69d55);
          }
        }
      }
    }
  }
  batch.finish();
  return group;
}

export function city(kit, scene) {
  const blocks = [];
  for (let s = 0; s < end + 120; s += 40) blocks.push(block(kit, scene, s));
  const place = landmarks(kit, scene);
  const projects = work(kit, scene);
  let previous = null;
  return (s, season, aspect) => {
    if (previous !== season) {
      const leaf =
        season === 'blossom'
          ? [0xffabbe, 0xc45988, 0xe07276]
          : ['summer', 'constitution'].includes(season)
            ? [0x498970, 0x659744, 0x235562]
            : [0xd76538, 0xf5a33b, 0x9f3242];
      kit.setFoliage(leaf);
      previous = season;
    }
    place(s);
    projects(s, aspect);
    blocks.forEach((g, i) => (g.visible = i * 40 < s + 110 && i * 40 + 40 > s - 15));
  };
}
