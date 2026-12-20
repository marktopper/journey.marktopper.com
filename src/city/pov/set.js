import * as T from 'three';
import { metres } from './road.js';
import { stops } from '../../story.js';

export const ink = 0x221b37,
  brass = 0xd98c40,
  milk = 0xffe6bb,
  wood = 0x804139,
  glow = '#ffdf95',
  mint = '#89fcd0';
export const at = Object.fromEntries(stops.map((stop) => [stop.slug, metres(stop.at)]));
export const progress = (t, start, end) => {
  const x = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return x * x * (3 - 2 * x);
};

// Each set has a local origin. Its movable parts share the city's batched
// primitives but can be posed from route distance without an animation loop.
export function set(kit, parent, x = 0, y = 0, z = 0, angle = 0) {
  const node = new T.Group();
  parent.add(node);
  node.position.set(x, y, z);
  node.rotation.y = angle;
  const batch = kit.batch(node);
  function part(...args) {
    return set(kit, node, ...args);
  }
  function panel(x, y, z, w, h, background, rows) {
    const c = document.createElement('canvas');
    c.width = w < 1.6 ? 256 : 512;
    c.height = Math.round((c.width * h) / w);
    const g = c.getContext('2d');
    const map = new T.CanvasTexture(c);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    const mesh = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map }));
    mesh.position.set(x, y, z);
    node.add(mesh);
    function write(lines) {
      g.fillStyle = background;
      g.fillRect(0, 0, c.width, c.height);
      const step = c.height / lines.length;
      lines.forEach(([label, color = '#fff0cc', size = 0.72], i) => {
        g.font = '900 ' + Math.round(step * size) + 'px sans-serif';
        g.fillStyle = color;
        g.textBaseline = 'middle';
        g.textAlign = 'center';
        g.fillText(label, c.width / 2, step * (i + 0.54), c.width * 0.92);
      });
      map.needsUpdate = true;
    }
    write(rows);
    return write;
  }
  return { ...batch, node, part, panel };
}

export function person(base, x, z, shirt, options = {}) {
  const {
    seated = false,
    glasses = false,
    cap = false,
    skin = 0xe6a376,
    hair = 0x392136,
  } = options;
  const p = base.part(x, seated ? -0.36 : 0, z, options.yaw ?? 0);
  const { box, round } = p;
  for (const k of [-1, 1]) {
    if (seated) box(ink, k * 0.127, 0.77, 0.17, 0.19, 0.19, 0.49);
    box(ink, k * 0.127, seated ? 0.59 : 0.43, seated ? 0.39 : 0, 0.17, seated ? 0.41 : 0.75, 0.2);
    box(0x403041, k * 0.127, seated ? 0.43 : 0.1, seated ? 0.45 : 0.06, 0.21, 0.115, 0.31);
    box(milk, k * 0.127, seated ? 0.39 : 0.065, seated ? 0.45 : 0.06, 0.21, 0.055, 0.32);
    box(shirt, k * 0.29, 1.19, 0.018, 0.155, 0.38, 0.2, 0, 0, k * 0.128);
  }
  box(shirt, 0, 1.065, 0, 0.49, 0.59, 0.32);
  box(skin, 0, 1.408, 0, 0.17, 0.18, 0.16);
  box(skin, 0, 1.61, 0, 0.371, 0.4, 0.34);
  box(hair, 0, 1.82, -0.03, 0.42, 0.15, 0.41);
  box(hair, 0, 1.654, -0.15, 0.42, 0.34, 0.13);
  box(hair, -0.157, 1.741, 0.121, 0.156, 0.13, 0.11);
  box(skin, 0, 1.568, 0.177, 0.06, 0.062, 0.047);
  box(0x693736, 0, 1.492, 0.174, 0.098, 0.019, 0.012);
  for (const k of [-1, 1]) {
    box(skin, k * 0.198, 1.59, 0, 0.058, 0.094, 0.08);
    box(ink, k * 0.086, 1.643, 0.174, 0.034, 0.049, 0.015);
    box(hair, k * 0.089, 1.698, 0.171, 0.071, 0.019, 0.018);
    if (glasses) {
      box(ink, k * 0.093, 1.645, 0.19, 0.164, 0.107, 0.026);
      box(0x4d6376, k * 0.093, 1.645, 0.206, 0.122, 0.07, 0.012);
      box('#9cbacc', k * 0.093 - 0.034, 1.65, 0.218, 0.019, 0.067, 0.01, 0, 0, -0.34);
    }
  }
  if (glasses) box(ink, 0, 1.65, 0.2, 0.08, 0.026, 0.015);
  if (cap) {
    round(cap, 0, 1.87, 0, 0.49, 0.169, 0.49);
    box(cap, 0, 1.803, 0.192, 0.45, 0.042, 0.27);
  }
  const arms = p.part(0, 1.055, 0.052);
  for (const k of [-1, 1]) {
    arms.box(shirt, k * 0.248, 0, 0.165, 0.141, 0.15, 0.376, 0, -k * 0.32);
    arms.box(skin, k * 0.188, 0, 0.366, 0.12, 0.099, 0.156);
  }
  arms.finish();
  p.finish();
  return arms.node;
}
