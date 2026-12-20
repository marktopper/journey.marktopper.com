import { ink, milk, brass, mint, progress } from './set.js';

// Suspended exhibits leave the sightline and cycle lane open.
function beam({ box }, height) {
  for (const k of [-1, 1]) {
    box(ink, 2.52 * k, height / 2, 0, 0.146, height, 0.174);
    box(milk, 2.52 * k, 0.785, 0, 0.169, 0.418, 0.191);
  }
  box(ink, 0, height, 0, 5.24, 0.155, 0.191);
}
export function puzzle(base) {
  beam(base, 5.42);
  const fragments = [];
  for (let k = 0; k < 3; k++) {
    const p = base.part((k - 1) * 1.47, 4.14, 0.074);
    p.box('#dda16b', 0, 0, 0, 1.42, 1.62, 0.12);
    p.box(0x256578, 0, -0.624, 0.078, 1.435, 0.426, 0.068);
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 0.477,
        h = 0.419 + 0.288 * ((k + i) % 3);
      p.box([0x407873, 0xc24c35, 0xc79039][(k + i) % 3], x, h / 2 - 0.399, 0.115, 0.44, h, 0.058);
      p.box(ink, x, h - 0.399, 0.13, 0.462, 0.119, 0.076);
      p.box('#ffd978', x, h - 0.632, 0.157, 0.13, 0.115, 0.036);
    }
    p.finish();
    fragments.push(p.node);
  }
  base.panel(0, 5.165, 0.14, 4.37, 0.54, '#133d57', [['Puzzible']]);
  return (d) =>
    fragments.forEach((f, i) => {
      const part = 1 - progress(d, -0.456 + i * 0.47, 3.8 + i * 0.43);
      f.rotation.y = (i - 1) * part * 1.268;
      f.position.y = 4.107 - (i === 1 ? 0.79 : 0.19) * part;
    });
}
export function parity(base) {
  beam(base, 5.52);
  const label = base.panel(0, 4.921, 0.104, 4.96, 0.987, '#17243a', [
    ['TestParity'],
    ['Whole suite    8 / 10', mint],
  ]);
  const blocks = [];
  for (let i = 0; i < 10; i++) {
    const x = (i - 4.5) * 0.443;
    base.box(ink, x, 4.028, 0.051, 0.412, 0.705, 0.142);
    const part = base.part(x, 4.028, 0.132);
    part.box(mint, 0, 0, 0, 0.325, 0.624, 0.04);
    part.finish();
    blocks.push(part.node);
  }
  let single = false;
  return (d) => {
    const f = progress(d, 0.54, 3.61);
    blocks.forEach((b, i) => (b.visible = i < 8 - Math.round(5 * f)));
    if (single === f > 0.55) return;
    single = f > 0.55;
    label([['TestParity'], [single ? 'One test    3 / 10' : 'Whole suite    8 / 10', mint]]);
  };
}
export function call(base) {
  beam(base, 4.81);
  base.box(ink, 0, 3.906, 0, 4.08, 1.79, 0.215);
  const screen = base.panel(0, 3.906, 0.123, 3.912, 1.6, '#233047', [
    ['Outcall'],
    ['Waiting for approval', '#ffc174'],
  ]);
  let done = false;
  return (d) => {
    if (done === d > 2) return;
    done = d > 2;
    screen([
      ['Outcall'],
      [done ? 'Approved   ✓' : 'Waiting for approval', done ? mint : '#ffc174'],
    ]);
  };
}
export function deploy(base) {
  beam(base, 5.47);
  const { box, panel } = base;
  const crate = base.part(0, 4.411, 0);
  crate.box(0x28867a, 0, 0, 0, 2.02, 0.919, 1.01);
  crate.panel(0, 0, 0.524, 1.787, 0.624, '#133644', [['NEW SITE']]);
  crate.finish();
  for (const k of [-1, 1]) {
    box(brass, k * 1.11, 4.55, 0, 0.085, 1.589, 0.095);
    for (let i = 0; i < 3; i++)
      base.round(0x497fa3, 3.55 * k, 0.36 + i * 0.56, 0, 1.35, 0.49, 1.35);
  }
  panel(0, 5.35, 0.17, 4.475, 0.62, '#14283d', [['Shipper']]);
  const sign = panel(0, 3.453, 0.725, 4.325, 0.694, '#14283d', [['Keep database', mint]]);
  let done = false;
  return (d) => {
    const f = progress(d, 0.25, 3.75);
    crate.node.position.x = 2.41 * f;
    if (done === f > 0.795) return;
    done = f > 0.795;
    sign([[done ? 'Database kept  ✓' : 'Keep database', mint]]);
  };
}
export function release(base, slug) {
  beam(base, 4.79);
  const gate = slug === 'voyager';
  const display = base.panel(0, 4.092, 0.131, 4.472, 1.236, '#203c55', [
    [gate ? 'Voyager' : 'Hooks'],
    [gate ? 'Extensions' : 'Package   1.0', mint],
  ]);
  const leaves = [];
  for (const k of [-1, 1]) {
    const p = base.part(k * 1.19, 1.39, 0);
    for (let i = -3; i <= 3; i++) p.box(ink, i * 0.349, 0, 0, 0.054, 2.66, 0.102);
    for (const y of [-1.23, 0.89]) p.box(brass, 0, y, 0, 2.387, 0.087, 0.164);
    p.finish();
    leaves.push(p.node);
  }
  let done = false;
  return (d) => {
    const f = progress(d, -0.1, 5.3);
    leaves.forEach((p, i) => {
      p.position.x = (i ? 1 : -1) * (1.19 + 2.42 * f);
      p.visible = gate && f < 1;
    });
    if (done === f > 0.56) return;
    done = f > 0.56;
    display([
      [gate ? 'Voyager' : 'Hooks'],
      [gate ? (done ? 'Welcome' : 'Extensions') : done ? 'Package   1.1' : 'Package   1.0', mint],
    ]);
  };
}
