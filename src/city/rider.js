import { blend, offset } from './motion.js';
import { cream, ink } from './paint.js';

export function leg({ line }, { leg, knee, foot, arc }, size) {
  const heel = offset(foot, -4.3 * size, 0, (-0.7 + arc * 2) * size);
  const toe = offset(foot, 4.2 * size, 0, (-1.25 - arc * 2) * size);
  line(ink, 10 * size, leg, knee);
  line(ink, 8.5 * size, knee, foot);
  line('#30274a', 7.4 * size, leg, knee);
  line('#433467', 5.7 * size, knee, foot);
  line('#775084', 2.35 * size, offset(leg, 1, 0, 1), offset(knee, 1, 0, 1));
  line('#85669a', 1.4 * size, offset(knee, 1.6, 0, -1), offset(foot, 1, 0, 2));
  line(ink, 6 * size, heel, toe);
  line('#654364', 3.7 * size, heel, toe);
  line(cream, 1.8 * size, offset(heel, 0, 0, -1.2 * size), offset(toe, 0, 0, -1.2 * size));
  line('#fca066', 1.55 * size, foot, offset(foot, 2 * size, 0, 0));
}

export function arm({ line, dot }, { sleeve, elbow, hand }, size) {
  line(ink, 9.4 * size, sleeve, elbow, hand);
  line('#d14c19', 6.85 * size, sleeve, elbow, hand);
  line('#ff9514', 5.5 * size, sleeve, elbow, offset(hand, 0, 0, 1));
  line(
    '#ffd348',
    2.6 * size,
    offset(sleeve, 0, 0, 2),
    offset(elbow, 0, 0, 1),
    offset(hand, 0, 0, 2),
  );
  dot(ink, hand, 3.45 * size, 3.4 * size);
  dot('#653756', offset(hand, 0, 0, 1), 2.15 * size, 1.55 * size);
  dot('#ffd078', offset(hand, 1, 0, 2), 1.6 * size, 0.85 * size);
}

// Tightly cropped views and neck registration points in the two 651×217
// ImageGen sprite sheets. Mirror the three right-facing poses for left turns.
const faces = [
  [8, 32, 119, 148, 59],
  [132, 34, 121, 143, 57],
  [259, 36, 124, 139, 57],
  [390, 36, 128, 138, 64],
  [524, 34, 119, 140, 59],
];
const jackets = [
  [12, 54, 109, 115, 55],
  [140, 54, 108, 115, 62],
  [271, 54, 95, 115, 56],
  [401, 54, 104, 115, 55],
  [530, 54, 110, 115, 55],
];

function sprite(ctx, sheet, views, angle, [x, y], height, pitch) {
  const index = Math.round((Math.acos(Math.sin(angle)) * 4) / Math.PI);
  const [u, v, w, h, pivot] = views[index];
  const scale = height / h;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(pitch);
  ctx.scale(Math.cos(angle) < 0 ? -scale : scale, scale);
  ctx.drawImage(sheet, u, v, w, h, -pivot, -h / 2, w, h);
  ctx.restore();
}

export function outfit(brush, body, near, sprites) {
  const { ctx, view, heading, line, dot } = brush;
  const { hip, shoulder, head, size, lean } = body;
  const chest = view(blend(hip, shoulder, 0.56));
  const pitch = Math.cos(heading) * lean * 0.034;
  if (sprites.jacket.naturalWidth) {
    sprite(ctx, sprites.jacket, jackets, heading, chest, 28 * size, pitch);
  } else {
    line(ink, 20 * size, hip, shoulder);
    line('#ffa319', 16 * size, hip, shoulder);
  }
  arm(brush, near, size);
  if (sprites.head.naturalWidth) {
    sprite(ctx, sprites.head, faces, heading, view(head), 30 * size, pitch * 0.32);
  } else {
    dot(ink, head, 12 * size);
    dot('#ffaf71', head, 10 * size);
    dot('#ed3836', offset(head, 0, 0, 6 * size), 12 * size, 7 * size);
  }
}
