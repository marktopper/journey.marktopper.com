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
  ivory,
  finish,
  mesh,
  rad,
  disk,
  ring,
} from './kit.js';
import { ease } from './timeline.js';

export function puzzle(root, image) {
  const desk = place(root, 1095, 442);
  desk.name = 'interactive';
  desk.rotation.z = 0.085;
  shadow(desk, 18, -22, 1, 990, 715);
  block(desk, 0, 0, 10, 724, 495, 12, 0xcfac80, 6);
  const caption = paint(1000, 75, (g) =>
    text(g, 'NYHAVN     /     KØBENHAVN', 500, 41, 33, '#472d1c', 'monospace'),
  );
  face(desk, 0, -213, 18, 615, 46, caption.map);
  const map = new T.Texture(image);
  map.colorSpace = T.SRGBColorSpace;
  map.needsUpdate = true;
  const tiles = [];
  for (let i = 0; i < 15; i++) {
    const col = i % 5,
      row = Math.floor(i / 5);
    const tile = group(desk);
    block(tile, 0, 0, 0, 133, 132, 9, 0x513627, 2);
    const pic = face(tile, 0, 0, 5, 132, 131, map);
    const uv = pic.geometry.attributes.uv;
    for (let j = 0; j < uv.count; j++)
      uv.setXY(j, (col + uv.getX(j)) / 5, (2 - row + uv.getY(j)) / 3);
    tiles.push(tile);
  }
  return (t, view) => {
    desk.scale.setScalar(Math.min(1, view.w / 805));
    tiles.forEach((tile, i) => {
      const x = (i % 5) - 2,
        y = 1 - Math.floor(i / 5);
      const f = 1 - ease(t, ((i * 7) % 15) * 0.042, 0.4 + ((i * 7) % 15) * 0.042);
      tile.position.set(
        x * (134 + 46 * f) + f * 23 * Math.sin(i),
        y * (133 + 92 * f) + 24 + 39 * f * Math.cos(3 * i),
        23 + f * (24 + 12 * (i % 3)),
      );
      tile.rotation.set(f * Math.sin(i) * 0.45, f * Math.cos(i) * 0.57, f * Math.sin(8 * i) * 0.68);
    });
  };
}
export function warehouse(root) {
  const conveyor = place(root, 999, 456, 4);
  conveyor.name = 'interactive';
  const crates = [];
  for (let i = 0; i < 3; i++) {
    const shade = shadow(conveyor, 0, 0, 5, 335, 107);
    const parcel = group(conveyor);
    block(parcel, 0, 0, 0, 174, 134, 143, 0xad6a34, 3);
    block(parcel, 0, 0, 0, 32, 135, 144, 0x965025);
    block(parcel, 0, 0, 0, 174.8, 24, 144, 0xeab773);
    const sticker = paint(240, 149, (g) => {
      g.fillStyle = '#ffedcd';
      g.fillRect(0, 0, 240, 149);
      text(g, 'SCAYLE', 120, 46, 45, '#281d15');
      for (let j = 16; j < 223; j += 6) g.fillRect(j, 82, 1 + (j % 5), 43);
    });
    face(parcel, 21, -4, 73, 93, 58, sticker.map);
    crates.push({ parcel, shade });
  }
  return (t) => {
    for (const [i, { parcel, shade }] of crates.entries()) {
      const f = Math.max(0.035, (t + 0.45 - i * 0.49) / 1.45);
      const d = Math.pow(f, 2);
      const s = 0.055 + d * 1.11;
      const x = d * 236,
        y = -d * 226;
      parcel.position.set(x, y + 70 * s, 121 * s);
      parcel.scale.setScalar(s);
      parcel.rotation.set(0.16 + 0.11 * d, -0.54 + 0.14 * d, 0.002, 'YXZ');
      shade.position.set(x, y, 3);
      shade.scale.setScalar(s);
    }
  };
}

function wheel(parent, r) {
  const path = new T.Shape();
  for (let i = 0; i < 112; i++) {
    const a = (2 * rad * i) / 112;
    const length = i % 4 < 2 ? r : r * 0.87;
    const x = length * Math.cos(a),
      y = length * Math.sin(a);
    if (i === 0) path.moveTo(x, y);
    else path.lineTo(x, y);
  }
  path.closePath();
  for (let i = 0; i < 6; i++) {
    const a = (i * rad) / 3;
    const hole = new T.Path();
    hole.absarc(0.52 * r * Math.cos(a), 0.52 * r * Math.sin(a), 0.206 * r, 0, 2 * rad, true);
    path.holes.push(hole);
  }
  mesh(
    parent,
    new T.ExtrudeGeometry(path, { depth: 9, bevelSize: 1.75, bevelThickness: 2, bevelSegments: 2 }),
    finish(gold, 0.89, 0.23),
  );
  ring(parent, 0, 0, 10, r * 0.81, 1.3, ivory);
  disk(parent, 0, 0, 11, r * 0.245, 14, ink);
  disk(parent, 0, 0, 17, r * 0.16, 17, gold);
  block(parent, 0, 0, 26, r * 0.23, 2, 2, ink);
}

export function clock(root) {
  const center = place(root, 1304, 426, 2);
  const pinion = group(center);
  pinion.name = 'interactive';
  wheel(pinion, 89);
  const tick = place(root, 1142, 411, 6);
  block(tick, 0, 123, 3, 3, 350, 2, 0xa3361b);
  disk(tick, 0, 0, 7, 9, 10, gold);
  const glint = glow(center, 0, 0, 35, 245, 232, 0xfb981a);
  return (t) => {
    const f = 1 - ease(t, 0.06, 0.67);
    pinion.position.set(-29 - 204 * f, 7 - 115 * f, 19 + 236 * f);
    pinion.rotation.set(0.46 * f, -0.72 * f, 0.13 + 1.31 * f + 2.52 * ease(t, 0.6, 1));
    tick.rotation.z = -1.52 - 1.6 * ease(t, 0.66, 0.99);
    glint.material.opacity = 0.53 * Math.sin(rad * ease(t, 0.58, 0.96));
  };
}
export function caseFile(root) {
  const book = place(root, 1138, 498, 40);
  book.name = 'interactive';
  book.rotation.z = 0.112;
  shadow(book, 25, -35, -6, 759, 610);
  const report = paint(800, 600, (g) => {
    g.fillStyle = '#ead6af';
    g.fillRect(0, 0, 800, 600);
    text(g, 'HackerOS   /   FICTIONAL CASE', 54, 67, 30, '#904220', 'monospace', 'left');
    g.fillStyle = '#462319';
    g.fillRect(54, 111, 692, 3);
    text(g, '€1,000,000', 54, 209, 94, '#29170e', 'serif', 'left');
    text(g, 'Transfer approved', 54, 298, 45, '#552b16', 'serif', 'left');
    text(g, 'ACCOUNT     /     YOURS', 54, 407, 36, '#863324', 'monospace', 'left');
    text(g, 'PERSON      /     UNKNOWN', 54, 477, 36, '#863324', 'monospace', 'left');
  });
  face(book, 0, 0, 4, 511, 383, report.map, false);
  const cover = group(book, -255, 0, 10);
  block(cover, 255, 0, 0, 518, 391, 6, 0xc3894b, 3);
  const stamp = paint(640, 181, (g) => {
    g.strokeStyle = '#863a22';
    g.lineWidth = 7;
    g.strokeRect(12, 12, 616, 157);
    text(g, 'CASE   /   01', 320, 100, 68, '#863a22', 'monospace');
  });
  face(cover, 252, 11, 4, 311, 88, stamp.map, false);
  return (t) => {
    cover.rotation.y = -ease(t, 0.025, 0.92) * 2.87;
    book.position.y = -27 + 48 * t;
  };
}

export function tests(root) {
  const report = place(root, 1076, 436, 8);
  report.rotation.z = -0.064;
  shadow(report, 19, -26, 1, 800, 820);
  const paper = paint(720, 760, (g, one) => {
    g.fillStyle = '#ffedc5';
    g.fillRect(0, 0, 720, 760);
    text(g, 'TestParity', 60, 87, 68, '#252426', 'serif', 'left');
    text(g, one ? 'ONE TEST' : 'ALL TESTS', 57, 202, 32, '#99532b', 'monospace', 'left');
    text(g, one ? '3 / 10' : '8 / 10', 658, 199, 57, '#1d5147', 'monospace', 'right');
    for (let i = 0; i < 10; i++) {
      const y = 276 + i * 41;
      g.fillStyle = (one ? [0, 3, 6].includes(i) : i < 8) ? '#2a7761' : '#c3ab84';
      g.fillRect(61, y, 22, 22);
      g.fillRect(110, y + 3, 210 + ((i * 179) % 310), 15);
    }
  });
  face(report, 0, 0, 4, 529, 559, paper.map, false);
  const lens = group(report);
  lens.name = 'interactive';
  ring(lens, 0, 0, 8, 121, 11, gold);
  ring(lens, 0, 0, 6, 105, 6, ink);
  block(lens, 0, -242, 6, 44, 243, 38, finish(0x48291b), 16);
  block(lens, 0, -156, 7, 47, 45, 41, finish(gold, 0.78), 6);
  const glass = mesh(
    lens,
    new T.CircleGeometry(108, 64),
    new T.MeshStandardMaterial({
      color: 0x9fe7fb,
      transparent: true,
      opacity: 0.18,
      roughness: 0.08,
      metalness: 0.65,
    }),
  );
  glass.position.z = 5;
  const highlight = glow(lens, -42, 70, 12, 104, 29, 0xffddb4, 0.54);
  highlight.rotation.z = 0.47;
  let one;
  return (t) => {
    lens.position.set(-144 + 358 * ease(t, 0, 0.92), 94 - t * 198, 56);
    lens.rotation.z = 0.53 + t * 0.39;
    if (one !== t > 0.43) {
      one = t > 0.43;
      paper.repaint(one);
    }
  };
}
export function phone(root) {
  const mount = place(root, 1115, 453, 90);
  const shade = shadow(mount, 28, -19, -80, 591, 884);
  const device = group(mount);
  device.name = 'interactive';
  block(device, 0, 0, 0, 319, 634, 42, finish(0x988673, 0.85, 0.23), 20);
  block(device, 0, 0, 17, 313, 627, 21, 0x100e13, 10);
  const screen = paint(600, 1200, (g, approved) => {
    const bg = g.createLinearGradient(0, 0, 400, 1200);
    bg.addColorStop(0, '#1f3842');
    bg.addColorStop(1, '#0e111c');
    g.fillStyle = bg;
    g.fillRect(0, 0, 600, 1200);
    text(g, '21:08', 300, 170, 102, '#e7e2ce');
    text(g, 'OUTCALL', 300, 313, 34, '#f3bf66', 'monospace');
    text(g, 'Sample request', 300, 398, 33, '#e6e2d5');
    text(g, 'Run tests?', 300, 534, 78, '#fff6df', 'serif');
    g.fillStyle = approved ? '#65ddad' : '#f9cc79';
    g.beginPath();
    g.roundRect(45, 727, 510, 124, 62);
    g.fill();
    text(g, approved ? '✓  Approved' : 'Approve', 300, 794, 51, '#101722');
    text(g, approved ? 'Running tests…' : 'Awaiting reply', 300, 950, 32, '#e8e2d5', 'monospace');
    g.fillStyle = '#fff9';
    g.fillRect(185, 1152, 230, 8);
  });
  face(device, 0, 0, 29, 283, 576, screen.map);
  block(device, 0, 267, 32, 83, 20, 7, 0x08070b, 3);
  let approved;
  return (t) => {
    const done = t > 0.59;
    const f = ease(t, 0, 0.55);
    device.rotation.set(
      -0.21 + 0.21 * f,
      -0.21 + 0.21 * f,
      -0.28 + 0.32 * f + 0.023 * Math.sin(t * 56) * (1 - f),
    );
    device.position.y = -38 + 37 * f;
    device.position.z = -51 + 95 * f;
    shade.material.opacity = 0.8 - f * 0.22;
    if (done !== approved) {
      approved = done;
      screen.repaint(done);
    }
  };
}
export function lab(root) {
  const display = place(root, 1282, 427, 2);
  display.name = 'interactive';
  const chart = paint(480, 240, (g, done) => {
    g.shadowColor = '#07ffe6';
    g.shadowBlur = 6;
    text(g, '4.2 °C', 240, done ? 78 : 121, 100, '#bdfbfe', 'monospace');
    if (done) text(g, '04  /  CALIBRATED', 240, 184, 39, '#6bf2cf', 'monospace');
  });
  face(display, 0, 0, 1, 145, 73, chart.map);
  const pulse = signal(root, [
    [1444, 551],
    [1372, 537],
    [1357, 501],
    [1387, 475],
    [1340, 457],
    [1300, 447],
  ]);
  const led = glow(display, 0, 0, 4, 201, 101, 0x54f0ca);
  let done;
  return (t) => {
    pulse(ease(t, 0, 0.72));
    led.material.opacity = 0.055 + 0.32 * Math.sin(ease(t, 0.49, 0.87) * rad);
    if (done !== t > 0.67) {
      done = t > 0.67;
      chart.repaint(done);
    }
  };
}
export function morning(root) {
  const flares = [
    [719, 531],
    [1070, 590],
    [1248, 544],
    [1391, 501],
    [1510, 580],
  ].map(([x, y]) => glow(root, x - 836, 470.5 - y, 3, 112, 64, 0xffb754, 0.27));
  return (t) =>
    flares.forEach((light, i) => (light.material.opacity = 0.2 + 0.1 * Math.cos(i * 4 + t)));
}
