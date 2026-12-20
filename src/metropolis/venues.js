import { PI, group, white, glass, ink, rubber } from './kit.js';
import { interiors, ease, clamp } from './story.js';
const yellow = 0xffc72b,
  red = 0xe73c28,
  blue = 0x11458b;
const grape = '#332151',
  cream = '#fff0c8';
function shop(scene, k, room) {
  const { box, ball, cyl, sign, pack } = k;
  const { start, end, chapter } = room,
    market = chapter === 3,
    cafe = chapter === 8,
    lab = chapter === 10;
  const shell = group(scene, 6.4, 0, -start),
    fixed = group(shell),
    span = end - start;
  const wall = market ? blue : cafe ? 0x75392e : 0x286367;
  const bg = market ? '#193b86' : cafe ? '#592b29' : '#145957';
  const title = market ? 'REMA 1000' : cafe ? 'GetPatched' : 'eupry';
  const doors = [];
  box(fixed, 2.1, 0.02, -span / 2, 9.1, 0.04, span, lab ? 0xe1e7de : 0xd9aa79);
  box(fixed, 2.1, 5.62, -span / 2, 9.1, 0.42, span, 0xf6dab2);
  box(fixed, 6.5, 2.78, -span / 2, 0.27, 5.63, span, wall);
  for (const z of [0, -span]) {
    box(fixed, 2.1, 4.78, z, 9.12, 2.35, 0.31, wall);
    if (!z) {
      box(fixed, 4.161, 1.772, 0.24, 4.11, 2.89, 0.12, glass);
      for (const a of [2.26, 4.09, 6.11]) box(fixed, a, 1.772, 0.33, 0.13, 2.93, 0.16, white);
      for (let i = 0; i < 14; i++)
        box(
          fixed,
          2.01 + i * 0.313,
          3.52,
          0.679,
          0.318,
          0.179,
          1.34,
          i % 2 ? white : market ? red : wall,
        ).rotation.x = 0.224;
      sign(
        fixed,
        4.13,
        1.952,
        0.35,
        3.32,
        1.299,
        market ? 'VIGO' : cafe ? 'KAFFE' : 'LAB 04',
        bg,
        cream,
        market ? 'PICKUP    42' : cafe ? 'OPEN    07 – 18' : 'INSTRUMENTS',
      );
    }
    box(fixed, -2.16, 1.82, z, 0.63, 3.69, 0.34, wall);
    box(fixed, 4.23, 1.82, z, 4.75, 3.69, 0.34, wall);
    sign(
      fixed,
      1.94,
      4.77,
      z + 0.176,
      8.52,
      1.93,
      title,
      bg,
      cream,
      market
        ? 'VIGO    /    PICK UP & GO'
        : cafe
          ? 'COFFEE   +   MAINTENANCE'
          : 'TEMPERATURE     /     LAB 04',
    );
    for (const q of [-1, 1]) {
      const leaf = group(shell, q * 0.939, 0, z);
      box(leaf, 0, 1.8, 0, 1.88, 3.6, 0.126, glass);
      box(leaf, 0, 1.92, 0.08, 1.88, 0.113, 0.028, white);
      sign(leaf, 0, 1.5, 0.075, 1.44, 0.32, q > 0 ? 'OPEN  →' : '←  OPEN', bg, cream);
      pack(leaf);
      doors.push({ leaf, z, q });
    }
  }
  for (let z = -1; z > -span; z -= 2.2) {
    box(fixed, -2.33, 2.69, z, 0.23, 5.46, 0.22, wall);
    box(fixed, 1.75, 5.39, z, 7.27, 0.065, 0.187, white);
    box(fixed, 0.05, 0.05, z, 4.46, 0.012, 0.02, 0xad8a65);
  }
  let display, status;
  if (!lab) {
    box(fixed, 2.87, 3.42, -span + 1.57, 4.617, 1.796, 0.15, ink);
    display = sign(fixed, 2.87, 3.42, -span + 1.671, 4.47, 1.71, '', bg, cream);
  }
  if (market) {
    for (const z of [-3.1, -6.8, -10.51]) {
      box(fixed, 3.9, 0.61, z, 3.96, 1.22, 1.78, white);
      for (let j = 0; j < 20; j++)
        ball(
          fixed,
          2.28 + (j % 5) * 0.79,
          1.43,
          z - 0.6 + Math.floor(j / 5) * 0.39,
          0.53,
          0.49,
          0.53,
          [yellow, 0x68af4c, red][j % 3],
        );
      sign(fixed, 3.9, 0.9, z + 0.904, 3.91, 0.533, 'VIGO    •    FRESH', bg, cream);
    }
    for (const z of [-4, -8]) box(fixed, -1.62, 0.68, z, 0.58, 1.29, 3.41, blue);
  } else if (cafe) {
    for (const z of [-3, -7]) {
      cyl(fixed, 3.61, 0.99, z, 3.06, 0.115, 2.1, 0x8c4c33);
      cyl(fixed, 3.61, 0.49, z, 0.222, 1, 0.222, ink);
      cyl(fixed, 3.141, 1.21, z + 0.436, 0.224, 0.32, 0.224, white);
      box(fixed, 4.36, 1.94, z, 0.47, 0.583, 0.486, 0xc17b53);
      ball(fixed, 4.36, 2.18, z, 0.591, 0.352, 0.644, ink);
      box(fixed, 4.43, 1.37, z, 0.671, 0.644, 0.661, 0x278773);
      box(fixed, 3.751, 1.395, z, 1.22, 0.756, 0.072, ink);
      sign(fixed, 3.751, 1.395, z + 0.046, 1.127, 0.641, '✓ FIX', '#12233b', '#66e4ab', 'REVIEWED');
    }
  } else {
    for (const x of [2.91, 4.68]) {
      for (const z of [-5, -9, -13]) {
        box(fixed, x, 1.59, z, 1.45, 3.14, 1.78, white);
        for (let i = 0; i < 7; i++) {
          box(fixed, x, 0.41 + i * 0.405, z + 0.92, 1.21, 0.321, 0.036, ink);
          for (let j = 0; j < 4; j++)
            box(
              fixed,
              x - 0.48 + 0.1 * j,
              0.404 + i * 0.405,
              z + 0.947,
              0.052,
              0.059,
              0.02,
              j === 3 ? yellow : 0x04e991,
            );
        }
      }
    }
    // Center the lab reading at the end of the aisle, clear of the racks.
    display = sign(fixed, 0, 2.9, -span + 0.246, 3.68, 1.39, '', '#122b39', '#4ef6cd');
    status = sign(fixed, 0, 1.79, -span + 0.246, 3.68, 0.83, '', '#122b39', '#4ef6cd');
  }
  pack(fixed);
  return ({ s, completed }) => {
    shell.visible = s > start - 125 && s < end + 18;
    for (const { leaf, z, q } of doors) {
      const outside = Math.abs(s - start + z);
      const opened = ease(outside, 1.22, 5.43);
      leaf.position.x = q * (2.941 - 2 * opened);
      // The camera follows through the same opening as the visitor.
      if (s >= start - z && s < start - z + 8)
        leaf.position.x = q * (2.941 - 2 * ease(s - start + z, 6.18, 8));
    }
    const done = completed.has(chapter);
    if (market) display.print('ORDER  42', done ? '✓   PICKED UP' : 'READY FOR COLLECTION');
    if (cafe) display.print('BACKPORT', done ? '✓   FIX REVIEWED' : 'REVIEW REQUESTED');
    if (lab) {
      display.print(done ? '4.2 °C' : 'LAB 04');
      status.print(done ? 'CALIBRATED' : 'CONNECTED');
    }
  };
}
function bus(scene, k, base, heading, tag, bg, fg) {
  const { box, cyl, sign, pack, shadow } = k;
  const g = group(scene, 1.38, 0, -base);
  box(g, 0, 1.742, 0, 2.62, 2.96, 11.43, yellow);
  box(g, 0, 3.26, 0, 2.61, 0.099, 11.42, white);
  box(g, 0, 2.28, 0, 2.67, 1.292, 11.49, glass);
  box(g, 0, 2.44, 5.795, 2.51, 1.1, 0.13, ink);
  sign(g, 0, 2.49, 5.881, 2.39, 0.87, '5C  KØBENHAVN', '#172333', '#ffd155');
  sign(g, 0, 1.241, 5.738, 2.56, 1.34, heading, bg, fg, tag);
  for (const q of [-1, 1]) {
    for (let j = -5; j < 6; j++) box(g, q * 1.35, 2.3, j, 0.07, 1.33, 0.092, ink);
    for (const z of [3.77, -3.88]) {
      cyl(g, q * 1.239, 0.491, z, 0.973, 0.35, 0.973, rubber).rotation.z = PI / 2;
      cyl(g, q * 1.422, 0.491, z, 0.479, 0.03, 0.479, white).rotation.z = PI / 2;
    }
    box(g, q * 0.919, 0.387, 5.738, 0.42, 0.161, 0.064, red);
  }
  sign(g, 1.374, 1.315, 0.026, 6.51, 1.509, heading, bg, fg, tag, PI / 2);
  shadow(g, 0, 0.009, 0, 4.65, 14.07);
  pack(g);
  return ({ s }) => {
    const delta = s - base;
    g.position.z = -base - 9 * clamp((delta + 20) / 34);
    g.visible = delta > -121 && delta < 43;
  };
}
export function venues(scene, k) {
  const { box, cyl, rod, ball, sign, pack } = k;
  const shops = interiors.map((r) => shop(scene, k, r));
  const buses = [
    bus(scene, k, 15, 'OPEN SOURCE', '2012    /    FIRST COMMIT', '#176257', cream),
    bus(scene, k, 67, 'VOYAGER', 'LARAVEL    /    HOOKS', grape, '#ffb42c'),
  ];
  const fixed = group(scene),
    gates = [];
  for (const [x, s] of [
    [6.94, 30],
    [4.99, 79],
    [2.99, 164],
    [3.17, 207],
    [6.91, 511],
  ]) {
    for (const j of [-1, 0, 1]) {
      const z = -s + j * 1.25;
      box(fixed, x, 0.049, z, 0.51, 0.094, 0.51, ink);
      k.peak(fixed, x, 0.447, z, 0.475, 0.852, 0.475, 0xff6214);
      cyl(fixed, x, 0.428, z, 0.25, 0.106, 0.25, white);
    }
  }
  function banner(x, s, w, y, name, tag, bg, fg) {
    const g = group(scene, x, y, -s);
    box(g, 0, 0, 0, w + 0.18, w * 0.34 + 0.21, 0.133, ink);
    box(g, 0, 0, -0.116, 13.85, 0.204, 0.17, ink);
    sign(g, 0, 0, 0.08, w, w * 0.34, name, bg, fg, tag);
    for (const q of [-1, 1])
      box(g, q * Math.max(6.87, w * 0.5 - 0.16), -y / 2, 0, 0.116, y, 0.168, ink);
    pack(g);
    gates.push({ s, g });
  }
  banner(1.1, 25, 11.92, 6.15, 'KØBENHAVN', '01  /  THE WATERFRONT', '#075555', cream);
  banner(0.2, 43, 9.86, 6.41, 'dd( )', 'LARAPACK   /   PHP', '#eb5230', cream);
  banner(0.2, 90, 11.82, 6.7, 'VOYAGER', 'LARAVEL   +   HOOKS', grape, '#ffbf35');
  banner(0, 164, 11.96, 6.73, 'ABOUT YOU', 'COMMERCE   /   ENGINEERING', '#301f33', cream);
  banner(0, 188, 12.24, 6.8, 'SCAYLE', 'PLATFORM   /   OPERATIONS', '#0a3540', '#70ffbc');
  banner(0, 221, 11.91, 6.69, 'CPH    ✈', 'TERMINAL  3     ↑', '#113563', '#fefcf3');
  banner(0.46, 521, 10.03, 6.73, 'TestParity', '03  /  08    LINES', '#442778', '#afffe9');
  // Airport canopy, control tower, flight information and two landing pads.
  const airport = group(scene, 0, 0, -234);
  for (const q of [-1, 1]) {
    for (let j = 0; j < 7; j++) {
      cyl(airport, q * 6.66, 4, -j * 3 + 9, 0.44, 8, 0.44, white);
      box(airport, q * 9, 3.87, -j * 3 + 9, 1, 7.75, 2.83, glass);
      box(airport, q * 8.46, 4.6, -j * 3 + 9, 0.13, 0.161, 3, white);
    }
    box(airport, q * 7.82, 5.63, 0, 3.56, 0.543, 21.5, 0xb7c4c8);
  }
  box(airport, 0, 8.2, 0, 19.5, 0.5, 20, white);
  for (let j = 0; j < 7; j++) box(airport, 0, 7.881, -j * 3 + 9, 16, 0.21, 0.23, 0xffcf53);
  const board = sign(
    airport,
    0,
    5.79,
    -7.11,
    10.6,
    3.31,
    'OSLO    A4',
    '#172843',
    '#ffe77c',
    'DEPARTURES    /    14:55',
  );
  cyl(airport, -14, 10, -16, 3.98, 20, 3.98, 0xd4c4a4);
  cyl(airport, -14, 20, -16, 8.51, 3.35, 8.51, glass);
  cyl(airport, -14, 21.74, -16, 9.83, 0.41, 9.83, white);
  cyl(airport, -14, 24, -16, 0.125, 7, 0.125, ink);
  pack(airport);
  for (const s of [257, 468]) {
    cyl(fixed, 1.9, 0.014, -s, 14, 0.04, 14, 0x505664);
    cyl(fixed, 1.9, 0.045, -s, 11.89, 0.025, 11.89, yellow);
    cyl(fixed, 1.9, 0.067, -s, 11.32, 0.022, 11.32, 0x45566c);
    for (const q of [-1, 1]) box(fixed, 1.9 + q * 1.62, 0.089, -s, 0.52, 0.021, 5.8, white);
    box(fixed, 1.9, 0.09, -s, 3.5, 0.021, 0.64, white);
  }
  const freighter = group(scene, 10, 0, -416);
  box(freighter, 0, 1, 0, 19, 5.21, 46, 0x193449);
  box(freighter, 0, 3.39, 0, 19.5, 1.04, 46.6, red);
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 5; j++) {
      const h = 1 + ((i + j) % 3);
      box(
        freighter,
        (i - 2.5) * 3,
        3.91 + h * 1.23,
        (j - 2) * 8.55,
        2.92,
        h * 2.46,
        8.41,
        [0xe05926, blue, 0x196957, yellow][(i + j) % 4],
      );
    }
  sign(
    freighter,
    0,
    5.769,
    23.51,
    17.828,
    5.51,
    'SHIPPER',
    '#103245',
    '#ffbc35',
    'ULTIES    /   DEPLOYMENT',
  );
  sign(
    freighter,
    0,
    12.11,
    0,
    18,
    9,
    'SHIPPER',
    '#103245',
    '#ffbc35',
    'ULTIES     /     CLI',
  ).rotation.x = -PI / 2;
  pack(freighter);
  const puzzle = group(scene, 25, 0, -337),
    tiles = [];
  box(puzzle, 0, -0.353, 0, 29, 2.46, 25, 0x092744);
  for (let j = 0; j < 9; j++) {
    const a = group(puzzle, ((j % 3) - 1) * 8, 1, (Math.floor(j / 3) - 1) * 6);
    box(a, 0, 0, 0, 7.85, 0.78, 5.88, [red, yellow, blue, 0x31a084][j % 4]);
    sign(a, 0, 0.409, 0, 7, 5, 'PUZZIBLE!'.charAt(j), '#1c344b', cream).rotation.x = -PI / 2;
    tiles.push(a);
  }
  sign(puzzle, 0, 3.64, 12.67, 28, 5.12, 'PUZZIBLE', '#633992', cream);
  pack(fixed);
  return (state) => {
    const { s } = state;
    for (const fn of [...shops, ...buses]) fn(state);
    gates.forEach(({ s: at, g }) => (g.visible = at > s - 24 && at < s + 192));
    board.print(
      s > 226 ? 'OSLO    B8' : 'OSLO    A4',
      s > 226 ? 'GATE CHANGED    /    14:55' : 'DEPARTURES    /    14:55',
    );
    tiles.forEach((a, j) => {
      a.position.y = 1 + (j % 4) * 2.12 * (1 - ease(s, 282 + j, 322 + j));
    });
  };
}
