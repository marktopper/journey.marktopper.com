import * as T from 'three';
import { center, metres } from './road.js';
import { stops } from '../../story.js';

export const destinations = {
  school: 'Roskilde',
  teach: 'Skolen',
  debug: 'PHP',
  devices: 'Larapack',
  company: 'Ulties',
  vigo: 'Vigo',
  team: 'Bærnholdt',
  voyager: 'Voyager',
  hooks: 'Hooks',
  airport: 'CPH',
  puzzible: 'Puzzible',
  lamps: 'Stationen',
  patches: 'GetPatched',
  cases: 'HackerOS',
  exchange: 'SCAYLE',
  shipper: 'Shipper',
  contest: 'Capture IT',
  credentials: 'PHP',
  tests: 'TestParity',
  outcall: 'Outcall',
  eupry: 'Eupry',
};
const iron = 0x251d36,
  red = 0xb5382e,
  ivory = 0xffe6bc,
  lit = '#ffcf6f';

// Enamel street signs point down the cycle path. Use painted lettering in the
// scene so signs recede, turn and occlude just like their supporting posts.
function sign(group, { box }, name, index, x, s) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#153646';
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = g.fillStyle = '#fff0c8';
  g.lineWidth = 5;
  g.strokeRect(8, 8, 496, 112);
  g.textBaseline = 'middle';
  g.font = 'bold 64px sans-serif';
  g.textAlign = 'center';
  g.fillText(name, 262, 68, 295);
  g.font = 'bold 44px monospace';
  g.fillStyle = '#ffbe56';
  g.fillText(String(index + 1).padStart(2, '0'), 62, 68);
  g.fillRect(100, 25, 4, 78);
  g.beginPath();
  g.moveTo(420, 65);
  g.lineTo(451, 32);
  g.lineTo(482, 65);
  g.lineWidth = 10;
  g.stroke();
  g.fillRect(446, 39, 10, 57);
  const texture = new T.CanvasTexture(c);
  texture.colorSpace = T.SRGBColorSpace;
  const panel = new T.Mesh(new T.PlaneGeometry(3, 0.75), new T.MeshBasicMaterial({ map: texture }));
  panel.position.set(x - 1.22, 3.54, -s + 0.12);
  group.add(panel);
  box(iron, x - 2.52, 1.98, -s, 0.12, 4, 0.12);
  box(iron, x - 1.22, 3.54, -s, 3.06, 0.81, 0.21);
  box(ivory, x - 2.52, 0.62, -s, 0.14, 0.32, 0.14);
}
function bikes({ box, round }, x, s) {
  for (let i = 0; i < 4; i++) {
    const z = -s + i * 0.81;
    const c = [0x239ca3, red, 0xeca931, iron][i];
    for (const k of [-1, 1]) {
      const ax = x + k * 0.56;
      round(iron, ax, 0.39, z, 0.73, 0.079, 0.73, Math.PI / 2);
      round(0x87758a, ax, 0.39, z, 0.59, 0.085, 0.59, Math.PI / 2);
      box(c, ax - k * 0.16, 0.61, z, 0.047, 0.63, 0.055, 0, 0, k * 0.57);
      box(iron, ax - k * 0.27, 0.98, z, 0.1, 0.074, 0.31);
    }
    box(c, x, 0.73, z, 0.68, 0.069, 0.056);
    box(c, x, 0.51, z, 0.7, 0.073, 0.06, 0, 0, 0.4);
    box(iron, x - 0.32, 1, z, 0.25, 0.079, 0.14);
  }
}
function gate({ box }, x, s) {
  for (const sign of [-1, 1]) {
    box(0xb34d40, x + sign * 3.47, 2.88, -s, 2, 5.9, 2.5);
    for (let i = 0; i < 6; i++) box(0xf6a272, x + sign * 3.47, 0.9 + i * 0.9, -s, 2.11, 0.15, 2.58);
    box(iron, x + sign * 3.47, 6, -s, 2.28, 0.58, 2.8);
    box(lit, x + sign * 3.47, 6.45, -s, 0.4, 0.4, 0.4);
  }
  box(0x973b3c, x, 5.35, -s, 5.1, 1.45, 2.45);
  box(iron, x, 6.04, -s, 5.38, 0.35, 2.64);
  for (let k = -4; k <= 4; k++)
    box(0xf7ae6a, x + k * 0.54, 4.59 - k * k * 0.048, -s, 0.56, 0.63, 2.52, 0, 0, -k * 0.163);
}
function train({ box }, x, s) {
  box(iron, x, 4.8, -s, 43, 0.62, 3.5);
  for (const k of [-1, 1]) box(iron, x + k * 3.26, 2.5, -s, 0.59, 5, 2);
  for (let j = -1; j <= 1; j++) {
    const a = x + j * 10.4;
    box(red, a, 6.65, -s, 10, 2.9, 2.8);
    box(iron, a, 8.05, -s, 9.82, 0.38, 2.74);
    box(ivory, a, 5.65, -s, 10.05, 0.14, 2.94);
    for (let k = -3; k <= 3; k++)
      box(k % 3 ? lit : iron, a + k * 1.27, 6.96, -s + 1.43, 1, 1.06, 0.14);
  }
}
function market({ box }, x, s) {
  for (let j = 0; j < 3; j++) {
    const z = -s - j * 3.4;
    box(0x9c5b46, x, 0.47, z, 1.59, 0.94, 3.2);
    for (let k = -1; k <= 1; k += 2) box(iron, x, 1.5, z + k * 1.52, 0.09, 2.4, 0.09);
    for (let k = -4; k <= 4; k++) {
      box(k % 2 ? red : ivory, x, 2.5, z + k * 0.36, 2.32, 0.17, 0.36, 0, 0, -0.17);
      box([0xff9933, 0xe75834, 0x8eaa4c][j], x + 0.5, 1.01, z + k * 0.31, 0.47, 0.3, 0.28);
    }
  }
}
function stringLights({ box, round }, x, s) {
  for (const k of [-1, 1]) box(iron, x + 3.1 * k, 2.42, -s, 0.099, 4.95, 0.099);
  for (let i = -6; i <= 6; i++) {
    const y = 4 + 0.022 * i * i;
    box(iron, x + 0.48 * i, y, -s, 0.55, 0.033, 0.036, 0, 0, i * 0.09);
    round(i % 2 ? lit : '#ffed93', x + 0.48 * i, y - 0.108, -s, 0.126, 0.184, 0.128);
  }
}
function parcel({ box }, x, s) {
  box(0xde823d, x, 0.59, -s, 1.17, 1.17, 1);
  box(0xffde8a, x, 0.59, -s, 0.17, 1.2, 1.03);
  box(0xffde8a, x, 0.66, -s, 1.21, 0.17, 1.05);
  box(ivory, x + 0.31, 0.88, -s + 0.52, 0.35, 0.19, 0.04);
}
// Crossing the flight path is tied to distance, including when rewinding.
function flight(kit, scene) {
  const plane = new T.Group();
  scene.add(plane);
  const { box, round, cone, finish } = kit.batch(plane);
  round(ivory, 0, 0, 0, 0.81, 7, 0.81, 0, 0, Math.PI / 2);
  cone(ivory, 3.98, 0, 0, 0.8, 1, 0.8, 0, 0, -Math.PI / 2);
  box(red, -3.04, 0.71, 0, 0.88, 1.34, 0.12, 0, 0, 0.37);
  box(ivory, -2.88, 0.18, 0, 0.74, 0.075, 3.15);
  for (const k of [-1, 1]) {
    box(ivory, -0.45, 0, k * 2, 1.05, 0.13, 4, 0, -k * 0.39);
    round(iron, 0.2, -0.34, k * 1.72, 0.44, 0.92, 0.44, 0, 0, Math.PI / 2);
    box(red, -1.23, 0.14, k * 3.86, 0.55, 0.44, 0.11);
  }
  finish();
  const crossing = metres(stops.find((stop) => stop.slug === 'airport').at);
  return (at) => {
    const t = at - crossing;
    plane.visible = Math.abs(t) < 26;
    plane.position.set(center(crossing) + t * 1.9, 11.1 + t * 0.15, -crossing - 27);
    plane.rotation.z = 0.09;
  };
}

export function landmarks(kit, scene) {
  const fly = flight(kit, scene);
  const signs = stops.map(({ slug, at }, index) => {
    const s = metres(at) + 10;
    const group = new T.Group();
    scene.add(group);
    const b = kit.batch(group);
    sign(group, b, destinations[slug], index, center(s), s);
    const x = center(s + 7);
    if (slug === 'school' || slug === 'eupry') bikes(b, center(s - 3) - 4.5, s - 3);
    if (slug === 'hooks' || slug === 'eupry') parcel(b, center(s - 4) + 2.68, s - 4);
    if (slug === 'voyager') gate(b, x, s + 7);
    if (slug === 'lamps') train(b, x, s + 7);
    if (slug === 'vigo' || slug === 'exchange') market(b, center(s) - 4.54, s);
    if (['teach', 'company', 'team', 'puzzible', 'cases', 'outcall', 'eupry'].includes(slug)) {
      for (let j = 0; j < 3; j++) stringLights(b, center(s + 4 + j * 4), s + 4 + j * 4);
    }
    b.finish();
    return { group, s };
  });
  return (at) => {
    fly(at);
    for (const { group, s } of signs) group.visible = s > at - 30 && s < at + 100;
  };
}
