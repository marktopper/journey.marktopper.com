import { ink, brass, milk, wood, glow, mint, person, progress } from './set.js';

// Designed for the approach from the cycle lane. All examples use invented
// sample values. Only the captions and field notes describe Mark's work.
export function school(base, slug) {
  const { box, round, panel } = base;
  const brick = 0xaf5242;
  box(brick, 0, 3, -2.14, 8, 6, 3.8);
  box(ink, 0, 6, -2.1, 8.35, 0.27, 4.14);
  for (const k of [-1, 1]) {
    box(ink, k * 0.9, 6.65, -2.1, 2.4, 0.138, 3.98, 0, 0, -k * 0.51);
    box(brick, k * 0.5, 6.34, -2.1, 1, 0.85, 3.82);
    for (let i = 0; i < 2; i++) {
      const x = k * (2.03 + i * 1.24);
      for (const y of [1.73, 4.54]) {
        box(milk, x, y, -0.211, 1.03, 1.85, 0.13);
        box(glow, x, y, -0.12, 0.876, 1.693, 0.08);
        box(ink, x, y, -0.046, 0.064, 1.68, 0.08);
        box(ink, x, y + 0.287, -0.045, 0.851, 0.053, 0.08);
      }
    }
  }
  box(milk, 0, 3.44, -0.095, 8.07, 0.197, 0.49);
  box(ink, 0, 1.41, -0.04, 2.48, 2.78, 0.44);
  for (const k of [-1, 1]) {
    box(0x2d696a, 0.57 * k, 1.3, 0.22, 1.065, 2.52, 0.11);
    box(brass, k * 0.156, 1.18, 0.295, 0.062, 0.36, 0.069);
  }
  round(milk, 0, 5.23, 0.035, 1.39, 0.18, 1.39, Math.PI / 2);
  box(ink, 0, 5.48, 0.142, 0.046, 0.53, 0.064);
  box(ink, 0.132, 5.14, 0.14, 0.37, 0.056, 0.067, 0, 0, -0.63);
  const credentials = slug === 'credentials';
  panel(0, 3.477, 0.19, 5.61, 0.95, '#233c54', [
    [credentials ? 'CERTIFICATES' : 'ROSKILDE   •   TEKNISK SKOLE'],
  ]);
  if (slug === 'school') {
    person(base, 1.87, 0.652, 0x36629c, { cap: 0xd85435 });
    box(0xc89142, 2.178, 0.918, 0.776, 0.42, 0.569, 0.194);
    panel(2.178, 0.947, 0.882, 0.398, 0.246, '#7d3b39', [['PHP']]);
  } else if (slug === 'teach') {
    box(wood, -1, 1.38, 0.739, 3.23, 1.68, 0.17);
    panel(-1, 1.38, 0.839, 3.072, 1.507, '#183b32', [
      ['HTML    +    CSS'],
      ['<h1>Hej!</h1>', mint],
    ]);
    for (const x of [-2.32, 0.32]) box(wood, x, 0.5, 0.75, 0.084, 1, 0.11);
    person(base, 1, 0.84, 0x388790, { glasses: true });
  } else {
    for (const [i, name] of ['Laravel', 'PHP', 'Security'].entries()) {
      const x = (i - 1) * 1.99;
      box(wood, x, 1.25, 1, 1.64, 1.17, 0.179);
      panel(x, 1.25, 1.1, 1.48, 1, '#fff0c9', [
        [name, '#262643'],
        [i === 2 ? '2025' : '2022', '#9a5322'],
      ]);
      box(ink, x, 0.384, 1, 0.148, 0.774, 0.125);
    }
  }
}
function atelier(base, brand, color) {
  const { box, panel } = base;
  box(ink, 0, -0.12, -0.5, 8.2, 0.29, 4.52);
  box(color, 0, 2.23, -1.69, 7.88, 4.46, 2.4);
  for (let i = -5; i <= 5; i++) {
    box(ink, i * 0.679, 2.15, -0.477, 0.615, 3.24, 0.104);
    box(glow, i * 0.679, 2.71, -0.392, 0.46, 1.853, 0.08);
  }
  box(ink, 0, 3.41, 0.06, 8.07, 0.27, 2);
  box(color, 0, 3.96, -0.14, 7.92, 1.16, 1.52);
  panel(0, 3.968, 0.636, 6.85, 0.95, '#171c30', [[brand]]);
  for (const k of [-1, 1]) box(color, k * 3.58, 1.76, 0.66, 0.42, 3.51, 0.7);
}
function monitor(base, x, y, z, w, h, rows) {
  base.box(ink, x, y, z, w + 0.14, h + 0.14, 0.148);
  base.box(0x4c4655, x, y - h * 0.6, z, 0.143, 0.316, 0.095);
  base.box(ink, x, y - h * 0.6 - 0.136, z, 0.543, 0.056, 0.206);
  return base.panel(x, y, z + 0.08, w, h, '#101d33', rows);
}
export function coding(base, slug) {
  const { box } = base;
  const debug = slug === 'debug';
  atelier(
    base,
    debug ? 'PHP    /    dd()' : 'LARAPACK   •   MOBILE DETECT',
    debug ? 0x66568a : 0x287784,
  );
  box(wood, 0, 0.79, 0.574, 5.8, 0.17, 1.186);
  for (const k of [-1, 1]) box(ink, k * 2.7, 0.45, 0.54, 0.11, 0.853, 0.89);
  person(base, -2.05, 0.076, 0xb8524d, { glasses: true });
  if (debug) {
    const show = monitor(base, 0.578, 1.943, 0.614, 3.55, 1.47, [['dd($order)', mint], ['?']]);
    let printed = false;
    return (d) => {
      const next = d > 2.2;
      if (next === printed) return;
      printed = next;
      show([['dd($order)', mint], [next ? 'order  →  42' : '?']]);
    };
  }
  const screen = base.part(0.48, 1.96, 0.535);
  screen.box(ink, 0, 0, 0, 1.63, 2.06, 0.153);
  screen.box('#ffedcd', 0, 0.015, 0.087, 1.48, 1.84, 0.045);
  screen.finish();
  const tiles = [];
  for (const c of [0xc55548, 0xe29d44, 0x398277]) {
    const tile = base.part();
    tile.box(c, 0, 0, 0, 0.984, 0.414, 0.047);
    tile.box(milk, 0, 0, 0.03, 0.533, 0.071, 0.02);
    tile.finish();
    tiles.push(tile.node);
  }
  const name = base.panel(2.42, 1.58, 0.565, 1.45, 0.49, '#133454', [['PHONE']]);
  let wide = false;
  return (d) => {
    const f = progress(d, 1, 4.46);
    screen.node.scale.x = 1 + 0.912 * f;
    tiles.forEach((tile, i) => {
      tile.position.set(0.48 + (i - 1) * 0.92 * f, 1.96 + (0.55 - i * 0.55) * (1 - f), 0.698);
      tile.scale.set(1 - f * 0.18, 1 + f * 2.22, 1);
    });
    if (wide !== f > 0.52) {
      wide = f > 0.52;
      name([[wide ? 'TABLET' : 'PHONE']]);
    }
  };
}

export function office(base, slug) {
  const team = slug === 'team';
  atelier(base, team ? 'BÆRNHOLDT' : 'ULTIES', team ? 0x53779b : 0x9a4935);
  base.box(wood, 0.12, 0.823, 0.63, 5.42, 0.156, 1.042);
  for (const k of [-1, 1]) base.box(ink, k * 2.57, 0.412, 0.631, 0.123, 0.82, 0.884);
  person(base, -1.86, 0.24, 0xbe4a32, { glasses: true, yaw: 0.382 });
  if (team) person(base, 1.89, 0.243, 0x167568, { yaw: -0.587, skin: 0x944f35 });
  const display = monitor(base, 0, 1.883, 0.6, 2.589, 1.294, [
    [team ? 'Code review' : 'Worksome'],
    [team ? 'In review' : 'Deploying…', mint],
  ]);
  let done = false;
  return (d) => {
    if (done === d > 2.61) return;
    done = d > 2.61;
    display([
      [team ? 'Code review' : 'Worksome'],
      [team ? (done ? 'Reviewed ✓' : 'In review') : done ? 'Deployed ✓' : 'Deploying…', mint],
    ]);
  };
}
export function game(base, slug) {
  const contest = slug === 'contest';
  atelier(base, contest ? 'CAPTURE   IT' : 'HackerOS   /   BETA', 0x423e72);
  for (const k of [-1, 1]) {
    const x = k * 1.21;
    base.box(0x674472, x, 1.112, 0.51, 1.875, 2.215, 0.823);
    base.box(ink, x, 1.035, 1.088, 1.89, 0.17, 0.538, 0.121);
    for (let j = 0; j < 3; j++)
      base.round(j ? 0xcb4f42 : brass, x + j * 0.194, 1.157, 1.146, 0.154, 0.082, 0.154);
    monitor(
      base,
      x,
      1.76,
      0.946,
      1.654,
      0.863,
      contest
        ? [[k === 1 ? 'PLAYER 2' : 'PLAYER 1'], ['Ready', mint]]
        : k === 1
          ? [['AUDIT LOG'], ['Approved?', mint]]
          : [['CASE 01'], ['€1,000,000', mint]],
    );
  }
  if (contest) {
    const flag = base.part(0, 1, 0.974);
    flag.box(milk, 0, 0, 0, 0.054, 2.14, 0.056);
    flag.box(0xd64443, 0.378, 0.736, 0, 0.761, 0.465, 0.029);
    flag.finish();
    return (d) => {
      flag.node.position.y = 1 + progress(d, 1, 4) * 1.229;
    };
  }
}
export function commerce(base) {
  const { box } = base;
  atelier(base, 'SCAYLE', 0x265969);
  for (let k = -2; k <= 2; k++) {
    const c = [0xe67846, 0x227e8b, 0x4768ae, 0xad3766, 0x649e6a][k + 2];
    box(c, k * 1.11, 2, 0.079, 0.651, 1.107, 0.058);
    for (const side of [-1, 1])
      box(c, k * 1.11 + side * 0.4, 2.26, 0.079, 0.285, 0.552, 0.057, 0, 0, side * 0.5);
    box(milk, k * 1.11, 2.555, 0.079, 0.258, 0.074, 0.073);
  }
  box(ink, 0, 0.633, 0.864, 6.5, 0.379, 0.92);
  for (let k = -4; k <= 4; k++) box(0x665666, k * 0.676, 0.424, 0.846, 0.1, 0.869, 0.79);
  const crate = base.part();
  crate.box(brass, 0, 1.176, 0.866, 1.126, 0.683, 0.815);
  crate.panel(0, 1.199, 1.28, 0.884, 0.289, '#252341', [['SCAYLE']]);
  crate.finish();
  return (d) => {
    crate.node.position.x = progress(d, 0.54, 4.52) * 4.84 - 2.42;
  };
}
export function lab(base) {
  const { box } = base;
  atelier(base, 'Eupry', 0x206b77);
  box(milk, -0.14, 0.729, 0.22, 5.63, 1.394, 1.086);
  for (let k = 0; k < 6; k++) {
    base.round(0x4f989e, 1 + k * 0.26, 1.664, 0.474, 0.172, 0.51, 0.172);
    base.round(milk, 1 + k * 0.26, 1.941, 0.474, 0.194, 0.069, 0.194);
  }
  const display = monitor(base, -0.819, 2.332, 0.589, 3.18, 1.297, [
    ['4.2 °C', mint],
    ['Sensor  04'],
  ]);
  let done = false;
  return (d) => {
    if (done === d > 2.23) return;
    done = d > 2.23;
    display([['4.2 °C', mint], [done ? 'Lab 04  •  Calibrated' : 'Sensor  04']]);
  };
}
