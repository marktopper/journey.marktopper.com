import { ink, milk, person, mint, progress } from './set.js';

const steel = 0x485572,
  blue = 0x254677,
  yellow = '#ffcc4d',
  white = '#fdf1d5';
function trolley(parent, x, z) {
  const t = parent.part(x, 0, z, -0.29);
  t.box(steel, 0, 0.2, 0, 1.08, 0.12, 0.66);
  for (const k of [-1, 1]) {
    t.round(ink, k * 0.39, 0.115, 0, 0.21, 0.56, 0.21, Math.PI / 2);
    t.box(steel, -0.476, 0.63, k * 0.26, 0.044, 0.95, 0.044);
  }
  t.box(steel, -0.476, 1.1, 0, 0.053, 0.05, 0.596);
  t.box(0xd05d39, -0.06, 0.53, 0, 0.79, 0.51, 0.51);
  t.box(milk, -0.26, 0.53, 0, 0.05, 0.53, 0.53);
  t.box(0x397d89, 0.054, 0.913, 0, 0.65, 0.268, 0.46);
  t.finish();
}

export function terminal(base) {
  const { box, round, panel } = base;
  // The bike path continues through an open-sided departures hall.
  box(steel, 0, -0.55, -8.5, 19, 1, 17.1);
  box(0x5c728b, 0, 6.12, -8.5, 19.5, 0.4, 17.4);
  box(blue, 0, 5.32, 0, 19, 1.78, 0.41);
  box(yellow, 0, 4.41, 0, 19, 0.082, 0.48);
  // Put the queue time over the lane when the side boards fall outside the lens.
  const wide = base.part(),
    narrow = base.part();
  wide.panel(0, 5.31, 0.221, 3.8, 1.53, '#152f59', [['CPH', '#fff', 0.85]]);
  wide.panel(-5.3, 5.31, 0.221, 6.6, 1.53, '#152f59', [['Copenhagen', white, 0.61]]);
  wide.panel(5.3, 5.31, 0.221, 6.6, 1.53, '#152f59', [['Airport', white, 0.61]]);
  narrow.panel(0, 5.31, 0.221, 6.37, 1.53, '#152f59', [
    ['CPH   •   København', white, 0.86],
    ['Security   8 min', yellow, 0.74],
  ]);
  wide.finish();
  narrow.finish();
  for (const k of [-1, 1]) {
    box(0x839ca4, 5.71 * k, 0.021, -8.5, 7.44, 0.102, 17);
    box(yellow, 2.073 * k, 0.088, -8.5, 0.13, 0.021, 17);
    for (let i = 0; i < 5; i++) {
      const z = -i * 4.2;
      round(steel, 8.5 * k, 3, z, 0.46, 6, 0.46);
      box(steel, 8.53 * k, 2.35, z, 0.12, 0.155, 4.22);
      box(milk, 6.48 * k, 3, z, 0.21, 6, 0.21);
      box(milk, 7.31 * k, 5.26, z, 0.18, 2.34, 0.174, 0, 0, -k * 0.84);
      if (i < 4) box(white, 3.54 * k, 5.68, z - 2.1, 0.104, 0.094, 3.91);
      box(steel, 5.71 * k, 0.079, z, 7.41, 0.006, 0.031);
    }
    for (let i = 0; i < 3; i++) {
      const z = -4.5 - i * 1.35;
      box(blue, 4.37 * k, 0.56, z, 2.48, 1.04, 0.85);
      box(steel, 4.37 * k, 1.12, z, 2.65, 0.122, 0.99);
      box(ink, 4.37 * k, 1.4, z, 0.667, 0.43, 0.09);
    }
    for (let i = 0; i < 4; i++) {
      const z = -11.7 - i * 1.12;
      box(steel, k * 4.41, 0.32, z, 1.7, 0.415, 0.94);
      box(blue, k * 4.41, 0.56, z, 1.72, 0.133, 0.96);
      box(blue, k * 5.2, 1, z, 0.132, 0.942, 0.96);
    }
    person(base, 3.64 * k, -2.36, k < 0 ? 0xcf593f : 0x239685, { yaw: -k * 0.74 });
    trolley(base, 3.48 * k, -1.34);
  }
  for (const z of [-2, -6, -10, -14]) {
    box(steel, 0, 5.8, z, 17.4, 0.259, 0.26);
    for (const k of [-1, 1]) box(white, 1.4 * k, 5.62, z, 0.146, 0.11, 3.91);
  }
  // Gate and queue information use illustrative data, never a live feed.
  function board(x, y, z, w, h, rows, bg = '#102540') {
    box(ink, x, y, z, w + 0.14, h + 0.14, 0.23);
    for (const k of [-1, 1]) box(steel, x + k * w * 0.38, (y + 6) / 2, z, 0.046, 6 - y, 0.046);
    return panel(x, y, z + 0.125, w, h, bg, rows);
  }
  board(-4.42, 3.05, 0.14, 3.65, 1.08, [['Security   8 min', yellow], ['Check-in    ←']]);
  board(4.5, 3.05, 0.14, 3.65, 1.08, [['Departures   ↑', yellow], ['Bag drop   →']]);
  const gate = board(0, 3.32, -3.3, 5.06, 1.54, [
    ['OSLO    14:25', white],
    ['Gate A4   ↑', yellow],
  ]);
  const next = board(0, 3.29, -13.93, 4.61, 0.91, [['A4   ↑', yellow]]);
  board(4.39, 2.46, -11.1, 3.47, 1.06, [['B8    •    CPH', yellow], ['Boarding']]);
  const passenger = base.part(-2.87, 0.08, -9.6, Math.PI * 0.52);
  person(passenger, 0, 0, 0xd19340, { skin: 0x995840, cap: blue });
  passenger.box(0xab433a, 0.42, 0.41, -0.43, 0.44, 0.77, 0.374);
  passenger.box(ink, 0.42, 0.936, -0.43, 0.06, 0.27, 0.078);
  passenger.finish();
  let changed = false;
  return (d, aspect = 1.6) => {
    wide.node.visible = aspect >= 1.12;
    narrow.node.visible = !wide.node.visible;
    const f = progress(d, 4.1, 10.42);
    passenger.node.position.z = -9.6 - f * 3.1;
    if (changed === d > 4) return;
    changed = d > 4;
    gate([
      ['OSLO    14:25', white],
      [changed ? 'New gate B8   →' : 'Gate A4   ↑', changed ? mint : yellow],
    ]);
    next([[changed ? 'B8    →' : 'A4   ↑', changed ? mint : yellow]]);
  };
}
