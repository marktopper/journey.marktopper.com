import * as T from 'three';
import {
  block,
  place,
  group,
  face,
  paint,
  text,
  glow,
  shadow,
  signal,
  gold,
  ink,
  finish,
  mesh,
  rad,
  cable,
  disk,
} from './kit.js';
import { ease } from './timeline.js';

export function computer(root) {
  const monitor = place(root, 1164, 395, 10);
  monitor.name = 'interactive';
  monitor.rotation.y = -0.035;
  monitor.rotation.z = -0.004;
  const script = '> hello.php\n\n  Hello, world.\n\n> _';
  const screen = paint(480, 380, (g, count = 1) => {
    g.shadowColor = '#ffbf5d';
    g.shadowBlur = 12;
    script
      .slice(0, count)
      .split('\n')
      .forEach((line, i) => text(g, line, 38, 86 + i * 48, 37, '#ffdb8d', 'monospace', 'left'));
    for (let y = 0; y < 380; y += 5) {
      g.fillStyle = '#120e0a3b';
      g.fillRect(0, y, 480, 2);
    }
  });
  face(monitor, 0, 0, 3, 259, 209, screen.map);
  const lit = glow(monitor, 0, 0, 2, 380, 283, 0xefa45c);
  const byte = signal(root, [
    [1179, 661],
    [1126, 618],
    [1072, 634],
    [1026, 616],
    [1092, 547],
    [1194, 506],
    [1170, 441],
  ]);
  let prev = -1;
  return (t) => {
    const count = 1 + Math.round(ease(t, 0.17, 0.9) * (script.length - 1));
    if (count !== prev) {
      screen.repaint(count);
      prev = count;
    }
    lit.material.opacity = 0.16 + ease(t, 0, 0.4) * 0.26;
    byte(ease(t, 0, 0.42));
  };
}

export function keycap(root) {
  const socket = place(root, 1210, 487);
  const shade = shadow(socket, 0, 0, 1, 356, 160);
  const key = group(socket);
  key.name = 'interactive';
  const cap = block(key, 0, 0, 0, 218, 98, 195, finish(0xb29370, 0.06, 0.43), 18);
  // Taper the top of the key and scoop its contact surface.
  const pos = cap.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const k = 1 - (pos.getY(i) + 49) * 0.00155;
    pos.setX(i, pos.getX(i) * k);
    pos.setZ(i, pos.getZ(i) * k);
    if (pos.getY(i) > 45) pos.setY(i, pos.getY(i) - 6 * (1 - (pos.getX(i) / 104) ** 2));
  }
  cap.geometry.computeVertexNormals();
  block(key, 0, -64, 0, 64, 42, 63, finish(gold, 0.67), 6);
  const print = paint(320, 210, (g, pressed) =>
    text(g, pressed ? '42' : 'dd()', 160, 105, 106, '#46220f', 'monospace'),
  );
  face(key, 0, 51, 0, 157, 113, print.map).rotation.x = -rad / 2;
  const light = glow(socket, 0, 0, 13, 400, 276, 0xffa029);
  const pulse = signal(root, [
    [1207, 520, 120],
    [1127, 574, 120],
    [1035, 605, 104],
    [1063, 674, 118],
    [1152, 702, 104],
    [1364, 793, 118],
  ]);
  let last;
  return (t) => {
    const f = ease(t, 0.05, 0.6);
    key.rotation.set(0.63 + 0.16 * (1 - f), 0.28, 0.04 * (1 - f), 'XYZ');
    key.position.set(-42 * (1 - f), 186 - 211 * f + 67 * ease(t, 0.6, 0.83), 122 + 55 * (1 - f));
    light.material.opacity = 0.2 + 0.8 * Math.sin(f * rad);
    shade.material.opacity = 0.45 + f * 0.42;
    if (last !== t > 0.59) {
      last = t > 0.59;
      print.repaint(last);
    }
    pulse(ease(t, 0.54, 1));
  };
}

export function airport(root) {
  const frame = place(root, 1133, 333);
  const board = group(frame, 0, 0, 6);
  board.name = 'interactive';
  const letter = paint(544, 162, (g, b) => {
    g.fillStyle = '#150f0a';
    g.fillRect(0, 0, 544, 162);
    g.shadowBlur = 15;
    g.shadowColor = '#ffad09';
    text(g, b ? 'B8  →' : 'A4  ↑', 272, 93, 135, '#ffd12d');
    g.fillStyle = '#16100b77';
    g.fillRect(0, 81, 544, 3);
  });
  face(board, 0, 0, 0, 170, 51, letter.map);
  const beacon = glow(frame, 0, 0, 8, 296, 105, 0xffb941);
  const pulse = signal(root, [
    [1196, 604],
    [1150, 561],
    [1039, 521],
    [1004, 496],
    [1061, 472],
    [1144, 460],
    [1210, 424],
    [1191, 382],
    [1143, 357],
  ]);
  const flares = [
    [1549, 513],
    [1584, 190],
    [1264, 250],
    [916, 339],
  ].map(([x, y]) => glow(root, x - 836, 470.5 - y, 1, 55, 47, 0xff943b));
  let prev;
  return (t) => {
    const f = ease(t, 0.32, 0.5);
    if (prev !== f > 0.5) {
      prev = f > 0.5;
      letter.repaint(prev);
    }
    board.rotation.x = (f - (f > 0.5 ? 1 : 0)) * rad;
    beacon.material.opacity = 0.09 + 0.51 * Math.sin(f * rad);
    pulse(ease(t, 0.02, 0.56));
    flares.forEach((v, i) => (v.material.opacity = 0.18 + 0.49 * Math.sin(i + 12 * t) ** 4));
  };
}

export function shop(root) {
  const checkout = place(root, 1060, 569);
  const bag = group(checkout);
  bag.name = 'interactive';
  const shade = shadow(checkout, 0, 0, 2, 202, 48);
  block(bag, 0, 43, 0, 86, 86, 60, finish(0xb68146), 3);
  block(bag, 0, 84, 0, 89, 10, 63, 0xe1b066, 1);
  for (const k of [-1, 1])
    cable(
      bag,
      [
        [-18, 86, k * 18],
        [-13, 110, k * 18],
        [0, 115, k * 18],
        [13, 110, k * 18],
        [18, 86, k * 18],
      ],
      1.8,
      0x915529,
    );
  const fruit = (x, y, z, c) => mesh(bag, new T.SphereGeometry(12, 18, 14), finish(c), x, y, z);
  fruit(-23, 89, 5, 0xa31f12);
  fruit(0, 92, -6, 0x7f9e30);
  fruit(20, 88, 10, 0xdb661b);
  const bread = block(bag, 23, 99, -6, 14, 68, 17, 0xe3aa52, 7);
  bread.rotation.z = -0.33;
  const sticker = paint(260, 184, (g, done) => {
    g.fillStyle = done ? '#15463c' : '#142562';
    g.fillRect(0, 0, 260, 184);
    text(g, done ? '✓ 42' : '#42', 130, 94, 105, '#fff5cd');
  });
  face(bag, 0, 44, 31, 64, 46, sticker.map);
  const scanner = glow(checkout, 68, 33, 96, 18, 168, 0xff462b);
  let marked;
  return (t) => {
    const f = ease(t, 0.03, 0.87);
    bag.position.set(-234 + 328 * f, -19 + 21 * f, 38);
    bag.rotation.set(0.1, 0.24 - 0.54 * f, 0);
    shade.position.x = bag.position.x;
    shade.position.y = bag.position.y;
    scanner.material.opacity = Math.sin(ease(t, 0.61, 0.855) * rad);
    if (marked !== f > 0.894) {
      marked = f > 0.894;
      sticker.repaint(marked);
    }
  };
}

export function compass(root) {
  const pivot = place(root, 1148, 399, 12);
  pivot.name = 'interactive';
  const needle = group(pivot);
  for (const k of [1, -1]) {
    const arrow = new T.Shape();
    arrow.moveTo(-24, 0);
    arrow.lineTo(0, k * 214);
    arrow.lineTo(24, 0);
    arrow.closePath();
    mesh(
      needle,
      new T.ExtrudeGeometry(arrow, { depth: 9, bevelSize: 2, bevelThickness: 2, bevelSegments: 2 }),
      finish(k === 1 ? 0xaa2a17 : 0xe6cc94, 0.5, 0.21),
    );
    block(needle, 0, k * 65, 13, 2, 131, 1, gold);
  }
  disk(pivot, 0, 0, 13, 31, 15, gold);
  disk(pivot, 0, 0, 22, 18, 10, ink);
  disk(pivot, 0, 0, 29, 8, 5, gold);
  const path = signal(root, [
    [563, 374],
    [710, 248],
    [924, 174],
    [1147, 141],
    [1390, 132],
    [1512, 169],
    [1570, 89],
  ]);
  return (t) => {
    needle.rotation.z =
      0.85 - 2.045 * ease(t, 0, 0.8) + 0.22 * Math.sin(t * 23) * Math.sin(t * rad);
    path(ease(t, 0.1, 0.98));
  };
}
