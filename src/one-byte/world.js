import * as T from 'three';
import { setup, group, add, box, metal, unlit, sign, sprite, batch, random } from './kit.js';
import { n } from './story.js';
const codes = ['2012', 'dd()', 'CPH', 'VIGO', 'HOOKS', 'PIXEL', 'SHIP', 'PATCH', 'TEST', 'LAB'];
const data = [
  'FIRST COMMIT',
  'VALUE = 42',
  'OSLO   →   B8',
  'ORDER  042',
  'EXTENSION',
  '5 × 3',
  'SCAYLE',
  'GETPATCHED',
  '3 / 10',
  '4.2 °C',
];
const colors = [
  0x29f2e3, 0x68b4ff, 0x83a6ff, 0xff8573, 0xf892cf, 0xfa76fc, 0x9d8aff, 0x76ffc4, 0x29c3ff,
  0xaffff9,
];
const stride = 64,
  step = 1.36,
  amber = 0xffb444;
function pathway(z) {
  return Math.sin(z * 0.036) * 2.8 + Math.sin(z * 0.095) * 0.52;
}
function point(z, x = 0, y = 0) {
  return new T.Vector3(pathway(z) + x, y, -z);
}
function lane(p, k) {
  const z = p * stride;
  return point(z, k * step, -1.23);
}
function tube(scene, offset, y, r, color) {
  const path = new T.CatmullRomCurve3(
    Array.from({ length: 352 }, (_, i) => point(i * 2 - 12, offset, y)),
  );
  return add(scene, new T.TubeGeometry(path, 1400, r, 6, false), unlit(color));
}
function corridor(scene) {
  const rand = random(101),
    ribs = [],
    lights = [],
    dust = [],
    girders = [];
  for (const side of [-1, 1]) {
    tube(scene, side * 2.35, -1.55, 0.035, 0x55ffe9);
    tube(scene, side * 2.51, -1.53, 0.014, 0x7affff);
    tube(scene, side * 3.48, 1.3, 0.014, 0x2d8195);
    tube(scene, side * 0.68, -1.64, 0.015, 0x247573);
  }
  for (let z = 0; z < 700; z += 2) {
    const x = pathway(z);
    girders.push([x, -1.9, -z, 5.08, 0.42, 2.1, 0x0b2433]);
    lights.push([x, -1.685, -z, 4.7, 0.01, 0.024, 0x185663]);
    for (let j = 0; j < 7; j++) {
      const a = rand() * 6.283;
      const r = 4.62 + rand() * 1.9;
      girders.push([
        x + Math.cos(a) * r,
        Math.sin(a) * r,
        -z,
        0.55 + rand(),
        0.52 + rand() * 0.78,
        1 + rand() * 5,
        rand() > 0.54 ? 0x15344a : 0x101930,
        a,
      ]);
      lights.push([
        x + Math.cos(a) * (r - 0.92),
        Math.sin(a) * (r - 0.92),
        -z,
        0.042,
        0.032,
        rand() * 3 + 0.24,
        rand() > 0.8 ? 0xffba70 : 0x5ca4cc,
        a,
      ]);
    }
    for (const k of [-1, 1]) {
      lights.push([x + k * 2.31, -1.53, -z, 0.135, 0.06, 0.37, 0xf1ffff]);
      for (let j = 0; j < 7; j++)
        dust.push([
          x + k * (rand() * 5 + 0.92),
          rand() * 6 - 2,
          -z,
          0.01,
          0.01,
          rand() * 0.3,
          0xa9d1ff,
        ]);
    }
    if (z % 8 === 0) {
      const r = 4.05;
      for (let j = 0; j < 12; j++) {
        const a = (j * Math.PI) / 6,
          px = x + Math.cos(a) * r,
          py = Math.sin(a) * r;
        ribs.push([px, py, -z, 0.35, 2.24, 0.31, 0x29536d, a]);
        lights.push([px, py, 0.17 - z, 0.033, 2.06, 0.02, colors[Math.floor(z / stride) % n], a]);
      }
    }
  }
  batch(scene, new T.BoxGeometry(), metal(0xffffff), girders.concat(ribs));
  batch(scene, new T.BoxGeometry(), unlit(0xffffff), lights.concat(dust));
}
function portal(scene, i) {
  const z = i * stride + 17,
    root = group(scene, pathway(z), 0, -z);
  const col = colors[i],
    line = unlit(col);
  const rings = group(root, 0, 0.32, 0);
  for (const r of [2.83, 3.15, 3.54]) {
    add(rings, new T.TorusGeometry(r, 0.03, 8, 90, Math.PI * 1.72), line).rotation.z = 11 * r;
  }
  for (let k = 0; k < 36; k++) {
    const a = (k * Math.PI) / 18;
    box(
      rings,
      Math.cos(a) * 3.29,
      Math.sin(a) * 3.29,
      0,
      k % 3 ? 0.13 : 0.3,
      0.052,
      0.04,
      line,
    ).rotation.z = a;
  }
  // A marker above the gate leaves the three lanes open.
  sign(root, 0, 2.36, 0.19, 4.46, 1.13, codes[i], '#021420', '#cffff6');
  sign(root, 0, 1.4, 0.18, 4.6, 0.6, data[i], '#021420', '#ffcc7b');
  for (const k of [-1, 1]) sprite(root, 2.81 * k, 0.36, 0, 2.41, col);
  // Twin kinetic sculptures flank each node. A different silhouette
  // identifies the project before the next gate comes into focus.
  const twins = [];
  for (const side of [-1, 1]) {
    const arm = group(root, side * 3, 0.5, -9);
    twins.push(arm);
    if (i === 2) {
      box(arm, 0, 0, 0, 2.4, 0.13, 0.26, line);
      box(arm, 0, 0, 0, 0.37, 0.11, 2.22, 0xc0e2e4).rotation.y = -0.3;
      box(arm, -1, 0.22, 0, 0.33, 0.51, 0.1, line).rotation.z = 0.22;
    } else if ([0, 5, 8].includes(i)) {
      for (let j = 0; j < 9; j++) {
        const block = box(
          arm,
          ((j % 3) - 1) * 0.49,
          (Math.floor(j / 3) - 1) * 0.49,
          0,
          0.42,
          0.42,
          0.42,
          j % 2 ? line : 0x5577a9,
        );
        block.rotation.y = 0.46;
      }
    } else if ([3, 6].includes(i)) {
      box(arm, 0, 0, 0, 1.36, 1.36, 1.36, 0x964420);
      for (const axis of [0, 1]) {
        const band = box(arm, 0, 0, 0, 0.175, 1.4, 1.4, line);
        band.rotation.z = (axis * Math.PI) / 2;
      }
    } else if (i === 9) {
      for (let k = 0; k < 16; k++) {
        const a = (k * Math.PI) / 4;
        box(arm, 0.44 * Math.cos(a), k * 0.15 - 1, 0.44 * Math.sin(a), 0.13, 0.14, 0.13, line);
        box(arm, 0, k * 0.15 - 1, 0, 0.9, 0.03, 0.03, 0xe7dae9).rotation.y = -a;
      }
    } else {
      add(arm, new T.TorusKnotGeometry(0.49, 0.088, 84, 7), line);
    }
  }
  return (p) => {
    root.visible = Math.abs(p * stride - z) < 105;
    rings.rotation.z = p * 1.67;
    for (const [j, obj] of twins.entries()) {
      obj.rotation.y = p * 4 + j * 2;
      obj.rotation.z = 0.24 * Math.sin(p * 9);
      obj.position.y = 0.36 + 0.49 * Math.sin(p * 9 + j);
    }
  };
}
function shuttle(scene) {
  const body = group(scene);
  const verts = [];
  const nose = [0, 0.03, -0.74],
    tip = [0, 0.31, 0.29];
  for (const d of [-1, 1]) {
    const wing = [d * 0.54, 0.04, 0.47],
      tail = [d * 0.14, -0.045, 0.35];
    verts.push(...wing, ...nose, ...tip, ...tip, ...wing, ...tail, ...tail, ...tip, ...nose);
    box(body, d * 0.154, 0.05, 0.4, 0.19, 0.075, 0.09, unlit(0x9cfff5));
    sprite(body, d * 0.154, 0.05, 0.49, 0.59, 0x20f6ff);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
  geo.computeVertexNormals();
  const paint = metal(0xc3e7ed);
  paint.side = T.DoubleSide;
  add(body, geo, paint);
  add(body, new T.OctahedronGeometry(0.12), unlit(amber), 0, 0.237, 0.134);
  return body;
}
export function create(canvas, request, stop, fail) {
  const { scene, camera, renderer, resize, dispose } = setup(canvas, fail);
  scene.background = new T.Color(0x020815);
  scene.fog = new T.FogExp2(0x061124, 0.036);
  scene.add(new T.HemisphereLight(0xddffff, 0x357f9c, 1.89));
  const key = new T.DirectionalLight(0x9fdfff, 2.05);
  key.position.set(1, 3, 7);
  scene.add(key);
  corridor(scene);
  const hoops = Array.from({ length: n }, (_, i) => portal(scene, i));
  const ship = shuttle(scene);
  const light = new T.PointLight(0x16ffe9, 14, 6, 2);
  scene.add(light);
  const gems = Array.from({ length: 30 }, (_, j) => {
    const p = Math.floor(j / 3) + [0.23, 0.52, 0.84][j % 3];
    const k = [0, 1, -1, 0, -1, 1, 1, 0, -1, -1, 1, 0][j % 12];
    const g = group(scene);
    g.position.copy(lane(p, k));
    g.position.y = -1.05;
    add(g, new T.OctahedronGeometry(0.29), unlit(amber)).scale.y = 1.45;
    add(g, new T.TorusGeometry(0.48, 0.023, 6, 24), unlit(0xffedb5));
    sprite(g, 0, 0, 0.07, 1.83, amber);
    return { p, k, g };
  });
  const $ = (s) => document.querySelector(s);
  const collected = new Set();
  let target = 0,
    current = 0,
    last,
    then,
    demonstrating = false;
  function steer(dir) {
    if (demonstrating) {
      stop();
      demonstrating = false;
      target = Math.round(current);
    }
    target = Math.max(-1, Math.min(1, target + dir));
    request();
  }
  function keydown(e) {
    if (document.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key.toLowerCase() === 'a') steer(-1);
    if (e.key.toLowerCase() === 'd') steer(1);
  }
  $('#left').onclick = () => steer(-1);
  $('#right').onclick = () => steer(1);
  window.addEventListener('keydown', keydown);
  return {
    draw({ p, i, end }, playing) {
      const now = performance.now(),
        dt = Math.min(0.05, (now - (then || now)) * 0.001);
      then = now;
      const { w, h, portrait } = resize();
      const z = p * stride;
      const next = gems.find((item) => item.p >= p - 0.024);
      if (playing) target = next?.k ?? 0;
      demonstrating = playing;
      current += (target - current) * (1 - Math.exp(-dt * 12));
      if (Math.abs(target - current) > 0.003) request();
      else current = target;
      const jump = last === undefined || Math.abs(last - p) > 0.18;
      if (jump && playing) current = target;
      const pos = lane(p, current);
      ship.position.copy(pos);
      ship.rotation.set(0.02, (pathway(z - 1) - pathway(z + 1)) * 0.5, (current - target) * 0.39);
      light.position.copy(pos);
      light.position.y -= 0.11;
      camera.position.copy(point(z - (portrait ? 7.4 : 5.7), 0, 0.24));
      camera.lookAt(point(z + 9, 0, -0.17));
      const offset = portrait ? 0 : -w * 0.18;
      camera.setViewOffset(w, h, offset, portrait ? -h * 0.025 : 0, w, h);
      for (const [j, g] of gems.entries()) {
        if (!jump && p > last && g.p > last && g.p <= p && Math.abs(current - g.k) < 0.56)
          collected.add(j);
        g.g.visible = !collected.has(j) && g.p >= p - 0.025 && g.p - p < 1;
        g.g.rotation.y = p * 10 + j;
      }
      if (last >= n - 0.005 && p < 0.01) collected.clear();
      last = p;
      $('#score').textContent = String(collected.size).padStart(2, '0') + ' / 30';
      $('#lane').textContent = [-1, 0, 1]
        .map((k) => (k === Math.round(current) ? '◆' : '·'))
        .join(' ');
      $('#hint').textContent = end
        ? 'Signal delivered'
        : playing
          ? 'Automatic steering'
          : 'A / D　·　Steer';
      $('#flight').style.setProperty('--beam', '#' + colors[i].toString(16).padStart(6, '0'));
      hoops.forEach((update) => update(p));
      renderer.render(scene, camera);
    },
    dispose() {
      window.removeEventListener('keydown', keydown);
      $('#left').onclick = $('#right').onclick = null;
      dispose();
    },
  };
}
