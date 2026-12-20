import { PI, group, white, glass, ink, random } from './kit.js';
import { car } from './travel.js';
import { ease } from './story.js';
const walls = [0xc04938, 0xe89b32, 0xfbce83, 0x68a4a4, 0xf6d8b0, 0x9a5645, 0xe68565, 0x607a93],
  red = 0xc14b2d;
export function streets(scene, k) {
  const { box, ball, cyl, peak, poly, rod, pack, sign } = k;
  const rng = random(101);
  const blocks = [];
  function zone(at, span = 24) {
    const g = group(scene, 0, 0, -at);
    blocks.push({ at, span, g });
    return g;
  }
  function house(p, x, z, w, d, h, color, back = false) {
    const q = group(p, x, 0, z);
    q.rotation.y = back ? PI / 2 : -PI / 2;
    box(q, 0, h / 2, 0, w, h, d, color);
    box(q, 0, h + 0.016, 0, w + 0.36, 0.28, d + 0.4, white);
    box(q, 0, 1.52, 0, w + 0.07, 3.04, d + 0.12, 0xe7be96);
    const slate = rng() > 0.57 ? ink : red;
    for (const a of [-1, 1]) {
      const roof = box(q, 0, h + d * 0.168, a * d * 0.253, w + 0.37, 0.19, d * 0.634, slate);
      roof.rotation.x = a * 0.548;
    }
    box(q, 0, h + d * 0.156, 0, w - 0.02, d * 0.32, d * 0.54, color);
    box(q, w * 0.28, h + d * 0.31, 0, 0.9, 2.52, 1.1, 0x92503b);
    box(q, w * 0.28, h + d * 0.31 + 1.23, 0, 1.11, 0.22, 1.32, white);
    for (const side of [-1, 1]) {
      box(q, side * w * 0.5, h * 0.5, 0, 0.22, h, d + 0.11, 0xf6d9ac);
      for (let j = 0; j < 3; j++)
        box(q, side * (w * 0.5 + 0.021), 1.53, j * 2.7 - 2.7, 0.12, 2.6, 2.17, glass);
    }
    const front = d / 2;
    const count = Math.floor(w / 2.5);
    for (let j = 0; j < count; j++) {
      const a = w * ((j + 0.5) / count - 0.5);
      box(q, a, 1.52, front + 0.075, w / count - 0.36, 2.69, 0.13, glass);
      box(q, a, 1.6, front + 0.16, 0.067, 2.53, 0.036, 0xecc589);
      box(q, a, 0.183, front + 0.18, w / count - 0.35, 0.24, 0.14, ink);
      for (const side of [-1, 1]) {
        box(
          q,
          a + side * 0.61,
          1.648,
          front + 0.149,
          0.94,
          2.09,
          0.025,
          rng() > 0.57 ? 0x3c6170 : 0x233d50,
        );
        box(q, a + side * 0.61, 1.833, front + 0.173, 0.966, 0.083, 0.045, 0xacc7c2);
      }
      for (let floor = 1; floor < h / 3; floor++) {
        const y = floor * 3 + 1.46;
        box(q, a, y, front + 0.052, 1.37, 1.96, 0.115, white);
        box(q, a, y, front + 0.126, 1.15, 1.71, 0.085, rng() > 0.25 ? glass : 0x507785);
        box(q, a, y, front + 0.18, 0.061, 1.78, 0.047, white);
        box(q, a, y + 0.24, front + 0.18, 1.24, 0.063, 0.046, white);
        box(q, a, y - 1, front + 0.18, 1.63, 0.133, 0.35, white);
      }
    }
    if (rng() > 0.46 && (x < 0 || p.position.z < -32)) {
      const flag = group(q, 0, 4.74, front + 0.2);
      rod(flag, [0, 0, 0], [0, 0.66, 2.12], 0.049, white);
      box(flag, 0, -0.074, 1.32, 0.031, 1.165, 1.68, 0xcf1731);
      box(flag, 0, -0.074, 1.02, 0.049, 1.164, 0.165, white);
      box(flag, 0, -0.074, 1.32, 0.051, 0.157, 1.681, white);
    }
    for (let f = 0; f < h / 3; f++)
      box(q, 0, f * 3 + 0.06, front + 0.053, w, 0.156, 0.198, 0xffd8a8);
    for (let a = 0; a < 12; a++)
      box(
        q,
        ((a - 5.5) * w) / 12,
        3,
        front + 0.625,
        w / 12,
        0.15,
        1.26,
        a % 2 ? white : slate,
      ).rotation.x = 0.26;
  }
  function tree(p, x, z, r = 1) {
    const g = group(p, x, 0, z);
    g.scale.setScalar(r);
    cyl(g, 0, 1.6, 0, 0.255, 3.2, 0.25, 0x6f4535);
    for (const j of [-1, 1]) rod(g, [0, 1.85, 0], [j * 0.86, 3.54, 0.48], 0.166, 0x764b32);
    for (let j = 0; j < 11; j++) {
      const a = 2.4 * j,
        off = j < 6 ? 0.9 : 0.55;
      poly(
        g,
        Math.sin(a) * off,
        j < 6 ? 3.49 : 4.44,
        Math.cos(a) * off,
        1.85,
        2.14,
        1.82,
        [0x447752, 0x3e8753, 0x77a343, 0x98b74f, 0x98b051][j % 5],
      ).rotation.y = j;
    }
  }
  function pole(p, x, z) {
    cyl(p, x, 2.84, z, 0.108, 5.68, 0.108, ink);
    cyl(p, x, 0.4, z, 0.21, 0.8, 0.21, ink);
    rod(p, [x, 5.61, z], [x - 1.42, 5.92, z], 0.085, ink);
    box(p, x - 1.49, 5.94, z, 0.878, 0.16, 0.39, ink);
    box(p, x - 1.49, 5.83, z, 0.66, 0.095, 0.35, white);
  }
  function ground(start, end) {
    const g = zone((start + end) / 2, (end - start) / 2),
      d = end - start;
    box(g, 1, -1.23, 0, 25, 2.18, d, 0x847b76);
    box(g, 0, -0.116, 0, 8.35, 0.2, d, 0x515663);
    for (const a of [-1, 1]) {
      box(g, a * 4.86, -0.106, 0, 1.49, 0.21, d, 0x697273);
      box(g, a * 8.95, -0.1, 0, 6.69, 0.2, d, 0xcac1b2);
      box(g, a * 4.164, 0.002, 0, 0.083, 0.012, d, white);
      box(g, a * 5.61, 0.011, 0, 0.137, 0.025, d, 0xebe0c5);
      for (let j = -d / 2; j < d / 2; j += 2.05)
        box(g, a * 8.74, 0.0001, j, 6.1, 0.003, 0.021, 0x958882);
    }
    for (let j = -d / 2; j < d / 2 - 2; j += 5) box(g, 0, -0.012, j + 1, 0.127, 0.013, 2.9, white);
    pack(g);
  }
  ground(-39, 268);
  ground(455, 581);
  for (const a of [-1, 1]) {
    for (let s = -22; s < 559; s += 12) {
      if (s > 217 && s < 474) continue;
      if (a < 0 && (s < 48 || (s > 140 && s < 188))) continue;
      if (a > 0 && ((s > 96 && s < 132) || (s > 469 && s < 509) || s > 523)) continue;
      const g = zone(s, 12);
      house(
        g,
        a * 13.4,
        0,
        11.86,
        8.45,
        3 * (3 + Math.floor(rng() * 4)),
        walls[Math.floor(rng() * 8)],
        a < 0,
      );
      if (s < 220 || s >= 502) {
        if (s === 2 && a > 0) pole(g, 8.6, 6);
        else if (s % 24 === 2) tree(g, a * 8.34, 1, 0.84 + rng() * 0.19);
        else pole(g, a * 8.36, 2.8);
      }
      pack(g);
    }
  }
  // The old quay gives way to an industrial road with a control tower.
  for (const s of [0, 18, 34, 148, 164, 180]) {
    const g = zone(s);
    tree(g, -8.33, 1);
    tree(g, -6.76, -4, 0.71);
    for (let j = -8; j < 8; j += 2) cyl(g, -10.51, 0.58, j, 0.114, 1.16, 0.114, ink);
    box(g, -10.51, 1.08, -1, 0.145, 0.096, 16, ink);
    pack(g);
  }
  for (const s of [16, 36, 81, 127, 178, 204, 503, 527]) {
    const g = zone(s);
    for (let x = -3.63; x < 4; x += 0.79) box(g, x, 0.002, 0, 0.43, 0.01, 2.72, white);
    pack(g);
  }
  // The water is uninterrupted beneath the flight path.
  const water = group(scene);
  box(water, 0, -2.16, -290, 900, 0.62, 1100, 0x138ca6);
  for (let j = 0; j < 1100; j++) {
    const x = (rng() - 0.5) * 475;
    box(
      water,
      x,
      -1.84,
      -rng() * 682,
      1 + rng() * 5,
      0.01,
      0.1 + rng() * 0.4,
      rng() > 0.48 ? 0x42b1b8 : 0x1e9dac,
    );
  }
  pack(water);
  for (const s of [0, 57, 127, 213, 312, 408, 512, 570, 632]) {
    const g = zone(s, 50);
    for (let j = 0; j < 26; j++) {
      const x = (j % 2 ? 1 : -1) * (39 + rng() * 66),
        z = -rng() * 54;
      if (x < 0 && s < 60) continue;
      const h = 6 + rng() * 18;
      box(g, x, -0.92, z, 24, 1.83, 32, 0x747c72);
      box(g, x, h / 2, z, 12, h, 12, walls[j % walls.length]);
      for (let a = 2; a < h; a += 2.71) box(g, x, a, z, 12.12, 1.1, 12.16, 0x49647a);
    }
    pack(g);
  }
  const clouds = group(scene);
  for (let j = 0; j < 48; j++) {
    const x = (rng() - 0.5) * 490,
      y = 54 + rng() * 41,
      z = 110 - rng() * 1100;
    for (let a = 0; a < 5; a++)
      poly(clouds, x + a * 9, y + rng() * 4, z, 26, 6 + rng() * 9, 18, 0xfffaf0);
  }
  pack(clouds);
  for (const s of [82, 193, 491, 572]) {
    const g = zone(s);
    cyl(g, -18, 12, 0, 5, 24, 5, 0xcf7551);
    peak(g, -18, 31, 0, 5.3, 15, 5.3, 0x33716d);
    cyl(g, -18, 38, 0, 0.17, 6, 0.17, 0xc99548);
    pack(g);
  }
  const boats = [];
  for (const [x, s] of [
    [-18, 12],
    [-16, 22],
    [10, 300],
    [14, 381],
    [-8, 409],
    [1, 450],
  ]) {
    const g = zone(s);
    ball(g, x, -1.54, 0, 4.52, 2.49, 11.51, 0xfff0ce);
    box(g, x, -0.31, 0, 2.74, 0.91, 4.38, 0xd66a33);
    cyl(g, x, 5, 0, 0.121, 13, 0.121, ink);
    for (let j = 0; j < 16; j++)
      box(g, x, 1 + j * 0.631, 1.65 - j * 0.102, 0.079, 0.657, 3.27 - j * 0.2, white);
    pack(g);
    boats.push(g);
  }
  const turbines = [];
  for (let j = 0; j < 7; j++) {
    const g = zone(310 + j * 17),
      x = -14 - j * 4;
    cyl(g, x, 14, 0, 0.984, 31, 0.984, white);
    const rotor = group(g, x, 29, 1.3);
    for (let b = 0; b < 3; b++) {
      const arm = group(rotor);
      arm.rotation.z = (b * 2 * PI) / 3;
      box(arm, 0, 6, 0, 0.71, 12, 0.31, white);
      box(arm, 0, 12, 0, 0.61, 1.13, 0.31, red);
    }
    ball(rotor, 0, 0, 0, 2, 2, 2, white);
    pack(rotor);
    turbines.push(rotor);
  }
  const traffic = [];
  for (const [j, s] of [28, 60, 92, 146, 193, 234, 517, 562].entries()) {
    const m = group(scene, -2, 0, -s);
    m.rotation.y = PI;
    car(m, k, [0x008477, 0xb83c24, white, 0x42678c][j % 4]);
    traffic.push([s, m]);
  }
  const people = [];
  for (const [j, s] of [
    6, 15, 22, 25, 41, 59, 61, 72, 86, 94, 129, 133, 164, 203, 217, 476, 501, 518, 531,
  ].entries()) {
    const g = zone(s),
      a = group(g, j % 4 === 0 ? -6.34 : 8.09, 0, 0);
    ball(a, 0, 1.579, 0, 0.312, 0.373, 0.319, 0xbd825d);
    ball(a, 0, 1.68, 0.014, 0.346, 0.24, 0.347, ink);
    const color = [0xe45134, 0xeab33c, 0x44638d, 0x3e9b87][j % 4];
    cyl(a, 0, 1.115, 0, 0.453, 0.651, 0.3, color);
    const parts = [];
    for (const q of [-1, 1]) {
      const leg = group(a, q * 0.11, 0.873, 0),
        arm = group(a, q * 0.258, 1.39, 0);
      cyl(leg, 0, -0.4, 0, 0.15, 0.8, 0.15, ink);
      box(leg, 0, -0.803, 0, 0.17, 0.13, 0.237, white);
      cyl(arm, 0, -0.287, 0, 0.142, 0.574, 0.142, color);
      parts.push([arm, leg, q]);
    }
    people.push([a, parts]);
  }
  return ({ s }) => {
    for (const { at, span, g } of blocks) g.visible = at + span > s - 22 && at - span < s + 202;
    traffic.forEach(([at, m]) => {
      m.position.z = -at + Math.min(18, Math.max(-18, (s - at + 14) * 0.72));
      m.visible = Math.abs(s + m.position.z) < 106;
    });
    for (const [i, t] of turbines.entries()) t.rotation.z = s * 0.033 + i;
    for (const [i, b] of boats.entries()) b.rotation.z = 0.046 * Math.sin(s * 0.37 + i);
    for (const [a, parts] of people) {
      a.position.z = 2.1 * Math.sin(s * 0.082);
      for (const [arm, leg, q] of parts)
        arm.rotation.x = -(leg.rotation.x = q * 0.42 * Math.sin(s * 0.84));
    }
  };
}
