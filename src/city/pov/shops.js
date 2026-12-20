import { ink, brass, milk, wood, glow, mint, person, progress } from './set.js';

export function shop(set, wall, trim, board, rows) {
  const { box, panel } = set;
  box(0x554055, 0, -0.13, -2, 9, 0.29, 7.4);
  box(wall, 0, 2.4, -3.65, 7.84, 4.8, 5.4);
  box(ink, 0, 2.68, -2, 8.35, 0.24, 4.9);
  box(wood, 0, 0.15, -1.15, 7.9, 0.26, 2.5);
  for (const k of [-1, 1]) {
    box(trim, k * 3.77, 1.44, -0.7, 0.32, 2.88, 1.85);
    for (let i = 0; i < 3; i++) {
      const x = k * (i + 0.5) * 1.17;
      box(glow, x, 1.41, -0.94, 1.09, 2.11, 0.07);
      box(ink, x, 1.91, -0.892, 1.12, 0.06, 0.042);
      box(brass, x, 2.48, -0.325, 0.78, 0.045, 0.29);
    }
    box(trim, 0, 3.54 + k * 0.64, -0.39, 8.34, 0.1, 0.26);
  }
  box(wall, 0, 3.54, -0.54, 8.24, 1.34, 0.28);
  panel(0, 3.53, -0.387, 8, 1.16, board, rows);
  box(ink, 0, 4.39, -2, 8.4, 0.29, 4.34);
  box(trim, 0, 4.57, -2, 8.57, 0.14, 4.51);
  for (let i = -9; i <= 9; i++) {
    const c = i % 2 === 0 ? trim : milk;
    box(c, i * 0.426, 2.91, 0.068, 0.429, 0.1, 1.28, 0.197);
    box(c, i * 0.426, 2.66, 0.68, 0.429, 0.29, 0.087);
  }
}
function bag(parent, x, y, z) {
  const b = parent.part(x, y, z);
  b.box(0xc9894c, 0, 0.196, 0, 0.395, 0.393, 0.28);
  b.box(0xa56633, 0, 0.352, 0, 0.413, 0.064, 0.29);
  b.box(0xf6b752, -0.083, 0.454, 0, 0.113, 0.338, 0.119, 0.1, 0, 0.225);
  b.round(0x46934d, 0.082, 0.39, 0, 0.199, 0.188, 0.19);
  b.panel(0, 0.18, 0.142, 0.34, 0.138, '#143c89', [['VIGO', '#ffffff']]);
  b.finish();
  return b.node;
}
export function groceries(base) {
  const { box, panel } = base;
  const blue = 0x16478f;
  shop(base, blue, 0xc32e37, '#123b88', [['REMA 1000', '#ffffff', 0.87]]);
  // Produce crates and the checkout share the same pickup number.
  for (let i = 0; i < 3; i++) {
    const x = -2.96 + i * 0.74;
    box(wood, x, 0.52, -0.092, 0.718, 0.71, 0.67);
    for (let j = 0; j < 3; j++) box(brass, x, 0.32 + j * 0.245, 0.253, 0.697, 0.145, 0.05);
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 2; k++)
        base.round(
          [0xe34232, 0x699c36, 0xee9626][i],
          x + (j - 1) * 0.216,
          0.924,
          -0.17 + k * 0.242,
          0.206,
          0.246,
          0.209,
        );
  }
  box(blue, 0.87, 0.49, 0.575, 3.65, 0.93, 0.72);
  box(ink, 0.87, 0.99, 0.575, 3.78, 0.11, 0.82);
  box(milk, 0.87, 0.865, 0.956, 3.5, 0.073, 0.03);
  panel(-0.19, 0.562, 0.948, 1.16, 0.5, '#123b88', [['Vigo', '#fff', 0.87]]);
  panel(1.61, 0.565, 0.95, 1.92, 0.52, '#102345', [['ORDER  42', '#ffe084']]);
  person(base, 0.03, -0.034, blue, { cap: blue });
  const shopper = person(base, 2.56, 0.092, 0x278e82, {
    yaw: -0.34,
    skin: 0x9b593f,
    hair: 0x211735,
  });
  const order = bag(base, 0.35, 1.056, 0.63);
  box(ink, 1.24, 2.03, -0.228, 2.02, 0.712, 0.171);
  const display = panel(1.24, 2.03, -0.129, 1.94, 0.634, '#0e2031', [
    ['42   •   PICKUP', '#ffe086'],
  ]);
  let handed = false;
  return (d) => {
    const f = progress(d, 0.45, 4.7);
    order.position.x = 0.35 + 1.86 * f;
    order.position.y = 1.056 + 0.085 * Math.sin(Math.PI * f);
    shopper.rotation.x = -0.26 * f;
    if (handed !== f > 0.74) {
      handed = f > 0.74;
      display([[handed ? '42   ✓   MATCHED' : '42   •   PICKUP', handed ? mint : '#ffe086']]);
    }
  };
}
export function cafe(base) {
  const { box, panel, round } = base;
  shop(base, 0x8e4533, 0x166062, '#133737', [['CAFÉ   ✦   HAVN', '#ffdf9a', 0.78]]);
  for (const i of [-3, -1.92, 1.4, 3]) {
    round(ink, i, 2.424, 0, 0.033, 0.52, 0.033);
    round(0xad552f, i, 2.15, 0, 0.417, 0.173, 0.417);
    round(glow, i, 2.05, 0, 0.265, 0.11, 0.27);
  }
  box(wood, -2.53, 0.61, 0.012, 1.88, 1.2, 0.62);
  for (let i = 0; i < 4; i++) {
    round(milk, -3.18 + 0.41 * i, 1.426, 0.095, 0.23, 0.262, 0.23);
    round(wood, -3.18 + 0.41 * i, 1.564, 0.095, 0.208, 0.016, 0.208);
  }
  panel(-2.536, 0.72, 0.344, 1.52, 0.62, '#422a30', [['KAFFE', '#ffdb91'], ['25 KR.']]);
  // One seat, a mug and a laptop. A larger wall display mirrors its status.
  box(wood, 1.1, 0.498, 0.16, 2.18, 0.15, 0.78);
  const hands = person(base, 1.464, 0.02, 0x236b67, { seated: true, glasses: true, yaw: -0.395 });
  box(wood, 1.19, 0.68, 0.839, 2.66, 0.127, 0.96);
  for (const k of [-1, 1]) box(ink, 1.19 + k * 1.15, 0.346, 0.83, 0.094, 0.688, 0.77);
  round(milk, 1.992, 0.867, 0.951, 0.187, 0.241, 0.187);
  round(wood, 1.992, 0.99, 0.951, 0.17, 0.014, 0.17);
  box(0x67637c, 0.826, 0.763, 0.806, 0.817, 0.032, 0.577);
  box(ink, 0.812, 1.015, 0.979, 0.834, 0.539, 0.046, -0.104);
  const screen = panel(0.812, 1.018, 1.035, 0.787, 0.454, '#14283d', [
    ['GetPatched', mint],
    ['Review pending'],
  ]);
  box(ink, -0.273, 1.86, -0.551, 2.46, 1.236, 0.17);
  const board = panel(-0.273, 1.86, -0.452, 2.36, 1.16, '#14283d', [
    ['GetPatched', mint, 0.81],
    ['DEBIAN   /   BACKPORT'],
    ['Review pending', '#ffc379'],
  ]);
  let phase = 0;
  return (d) => {
    const f = progress(d, 0.4, 4.5);
    hands.rotation.x = -0.22 + 0.15 * Math.sin(30 * f);
    const next = f > 0.75 ? 2 : f > 0.14 ? 1 : 0;
    if (phase === next) return;
    phase = next;
    const state = ['Review pending', 'Applying fix…', '✓  Fix applied'][phase];
    screen([['GetPatched', mint], [state]]);
    board([
      ['GetPatched', mint, 0.81],
      ['DEBIAN   /   BACKPORT'],
      [state, phase === 2 ? mint : '#ffc379'],
    ]);
  };
}
