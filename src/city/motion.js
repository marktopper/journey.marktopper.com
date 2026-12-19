// Bike-local coordinates: forward, across the axle, up.
export const tilt = 0.52;
const rise = Math.sqrt(1 - tilt * tilt);
export const tau = 2 * Math.PI;
export const blend = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const offset = (a, x, y, z) => [a[0] + x, a[1] + y, a[2] + z];

export function project(angle) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return ([x, y, z]) => [x * c - y * s, tilt * (x * s + y * c) - rise * z];
}

// Bend the knees forward and elbows down, keeping hands and feet attached.
function joint(a, b, bone, pole) {
  const axis = b.map((v, i) => v - a[i]);
  const span = Math.hypot(...axis);
  const mid = blend(a, b, 0.5);
  const dot = axis.reduce((sum, v, i) => sum + v * pole[i], 0);
  const normal = pole.map((v, i) => v - (axis[i] * dot) / Math.max(0.001, span ** 2));
  const bend = Math.sqrt(Math.max(0, bone ** 2 - span ** 2 / 4));
  const ratio = bend / Math.max(0.001, Math.hypot(...normal));
  return normal.map((v, i) => mid[i] + v * ratio);
}

export const pedal = (side, phase) => [
  side * Math.cos(phase) * 6.5,
  side * 5,
  14 - side * Math.sin(phase) * 6.5,
];
export const handle = (side) => [17, side * 10, 41];

export function pose(phase) {
  const hip = [-7, 0, 39 + Math.sin(phase * 2) * 0.65];
  const shoulder = offset(hip, 7, 0, 17);
  const head = offset(shoulder, 3, 0, 12);
  const limbs = [-1, 1].map(side => {
    const leg = offset(hip, 0, 3.6 * side, 0);
    const foot = offset(pedal(side, phase), 0, 0, 2.4);
    const knee = joint(leg, foot, 18.6, [1, side * 0.12, 0]);
    const sleeve = offset(shoulder, 0, side * 6, 0);
    const hand = handle(side);
    const elbow = joint(sleeve, hand, 12.2, [-0.6, side * 0.25, -1]);
    return { leg, knee, foot, sleeve, elbow, hand, arc: 0 };
  });
  return { hip, shoulder, head, limbs, size: 1, lean: 7 };
}
