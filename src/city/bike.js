import { handle, offset, pedal, tau } from './motion.js';
import { cream, ink } from './paint.js';

const red = '#ee3d37';
const coral = '#ff9660';
const steel = '#9b94bc';
const rear = [-22, 0, 14];
const front = [22, 0, 14];
const crank = [0, 0, 14];
const seat = [-7, 0, 36];
const stem = [14, 0, 34];

export function lights(brush, night, power) {
  const { ctx, view, glow, fill, dot } = brush;
  if (night && power) {
    ctx.save();
    ctx.globalAlpha = power;
    const beam = ctx.createLinearGradient(...view([28, 0, 0]), ...view([65, 0, 0]));
    beam.addColorStop(0, '#ffd65ea0');
    beam.addColorStop(1, '#ffb44000');
    fill(beam, [26, -2, 0], [64, -14, 0], [70, 0, 0], [64, 14, 0], [26, 2, 0]);
    ctx.restore();
  }
  for (const x of [-22, 0, 22]) {
    const [u, v] = view([x, 0, 0]);
    const shade = ctx.createRadialGradient(u, v, 0, u, v, 18);
    shade.addColorStop(0, '#1c0925ad');
    shade.addColorStop(1, '#1c092500');
    dot(shade, [x, 0, 0], 18, 8);
    if (x) dot('#180c23ac', [x, 0, 0], 6, 1.6);
  }
  if (night && power) glow([-34, 0, 31], 14 * power, '#ff422c99');
}

function wheel(brush, hub, spin, near) {
  const { line, dot } = brush;
  const rim = (angle, radius = 14, side = 0) =>
    offset(hub, radius * Math.cos(angle), side, radius * Math.sin(angle));
  const arc = (start, span, r, side) =>
    Array.from({ length: 33 }, (_, i) => rim(start + (span * i) / 32, r, side));
  const tire = arc(0, tau, 13, 0);
  line(ink, 4.7, ...tire);
  line('#46334d', 2, ...tire);
  line('#ffb86b', 1, ...arc(0.17, 2.1, 14.4, 0));
  for (let i = 0; i < 12; i++) {
    const a = (i * tau) / 12 - spin;
    line(i % 2 ? '#f5bc8da8' : '#a584b5c9', 0.78, hub, rim(a, 11));
  }
  line('#f5bb89', 1.05, ...arc(0, tau, 11.4, near * 0.45));
  line('#fff0bc', 1.1, ...arc(2.9, 1.9, 11.4, near * 0.45));
  line('#fc9b39', 2.2, rim(-spin, 7), rim(-spin, 10));
  dot(ink, hub, 2.9);
  dot(steel, hub, 1.6);
  // Mudguards and their stays continue around the tyre.
  const back = hub === rear;
  const from = back ? 0.8 : 0.48,
    sweep = back ? 2.45 : 2.1;
  line('#61435a', 1.15, hub, rim(from + sweep, 16));
  line(ink, 3.2, ...arc(from, sweep, 16, 0));
  line('#9e3748', 1.8, ...arc(from, sweep, 16, 0));
  line(coral, 0.95, ...arc(from, 0.82, 16, 0));
}

export function bicycle(brush, spin, phase, night, power) {
  const { line, dot, glow, heading } = brush;
  const near = Math.cos(heading) >= 0 ? 1 : -1;
  const [back, fore] = Math.sin(heading) > 0 ? [rear, front] : [front, rear];
  wheel(brush, back, spin, near);
  wheel(brush, fore, spin, near);

  // The frame catches a warm line of light along each top edge.
  const tubes = [
    [rear, seat],
    [rear, crank],
    [crank, seat],
    [seat, stem],
    [crank, stem],
    [front, stem],
  ];
  for (const [a, b] of tubes) line(ink, 4.7, a, b);
  for (const [a, b] of tubes) {
    line(red, 2.55, a, b);
    line(coral, 1, offset(a, 0, 0, 0.7), offset(b, 0, 0, 0.7));
  }
  line(cream, 2.5, [4, 0, 35], [7, 0, 34.8]);
  line(ink, 3.8, [-8, 0, 37], [-2, 0, 22]);
  line('#5dd8d8', 2.4, [-3, 0, 29], [-1, 0, 23]);
  line(cream, 1.1, [-3, 0, 29], [-2.8, 0, 28]);

  // Rear rack, brake light.
  line(ink, 1.75, rear, [-32, 0, 32], [-13, 0, 32], rear);
  line(ink, 3.7, [-34, 0, 32], [-14, 0, 32]);
  line(steel, 1.6, [-34, 0, 32], [-14, 0, 32]);
  line(cream, 0.9, [-34, 0, 33], [-27, 0, 33]);
  dot(ink, [-34, 0, 31], 3);
  dot(night ? '#ffcd61' : '#fe4c3a', [-34, 0, 31], 1.9);
  line(ink, 4, seat, [-7, 0, 39]);
  line(steel, 2, seat, [-7, 0, 39]);
  line(ink, 5.3, [-12, 0, 38], [-3, 0, 38]);
  line('#9d4b40', 3.3, [-12, 0, 39], [-3, 0, 38]);
  line('#f9ad69', 0.95, [-12, 0, 40], [-6, 0, 40]);

  line(ink, 1.9, [-22, near * 2, 16], [0, near * 2, 18], [0, near * 2, 10], [-22, near * 2, 12]);
  line(steel, 0.9, [-22, near * 2, 16], [0, near * 2, 18]);
  dot(ink, crank, 5.6);
  dot('#d79885', crank, 3.8);
  dot(ink, crank, 2);
  for (const side of [-1, 1]) {
    const foot = pedal(side, phase);
    line(ink, 2.9, crank, foot);
    line(steel, 1.35, crank, foot);
    line(ink, 2.5, offset(foot, -3, 0, 0), offset(foot, 3, 0, 0));
  }

  line(ink, 4.4, stem, [18, 0, 41]);
  line('#decaff', 2.1, stem, [18, 0, 41]);
  line(ink, 3.3, handle(-1), [19, 0, 41], handle(1));
  line(steel, 1.55, handle(-1), [19, 0, 41], handle(1));
  for (const side of [-1, 1]) line(ink, 3.6, handle(side), [18, side * 6, 41]);
  line(ink, 1.3, handle(near), [22, near * 3, 35], [20, 0, 30], stem);
  line(ink, 6, [16, 0, 36], [21, 0, 36]);
  dot(steel, [22, 0, 36], 2.4);
  if (!night || !power) return;
  brush.ctx.save();
  brush.ctx.globalAlpha = power;
  glow([22, 0, 36], 15, '#ffe890ec');
  dot('#fbb449', [22, 0, 36], 3.1);
  dot('#fff8d5', [22.5, 0, 36], 2.2);
  brush.ctx.restore();
}
