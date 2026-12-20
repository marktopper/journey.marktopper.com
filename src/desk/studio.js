import * as T from 'three';
import { block, group, mesh, paint, glow, finish, face, shadow, cable, text } from './kit.js';
import { last, ease } from './timeline.js';

export const spacing = 1650;
export const floor = -338;
export const brass = 0xc99049,
  timber = 0x5d3523,
  enamel = 0x173b40;
export const lit = (c) => new T.MeshBasicMaterial({ color: c });
export function label(g, str, x, y, z, w, h, bg, fg, size = 0.61) {
  const density = 2.5;
  const { map } = paint(Math.ceil(w * density), Math.ceil(h * density), (ctx) => {
    const { width, height } = ctx.canvas;
    if (bg) {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
    }
    text(ctx, str, width / 2, height * 0.53, height * size, fg);
  });
  return face(g, x, y, z, w, h, map);
}
export function footprint(parent, x, z, w, d, y = floor + 1) {
  const s = shadow(parent, x, y, z, w, d);
  s.rotation.x = -Math.PI / 2;
  return s;
}
function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
function walnut() {
  const rand = random(31);
  const { map } = paint(1024, 512, (g) => {
    g.fillStyle = '#774322';
    g.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 6200; i++) {
      g.strokeStyle = rand() < 0.52 ? '#ffcd8525' : '#13060a29';
      g.lineWidth = rand() * 1.75;
      const x = rand() * 1450 - 500,
        y = rand() * 512;
      g.beginPath();
      g.moveTo(x, y);
      g.bezierCurveTo(x + 200, y + 5, x + 340, y - 8, x + rand() * 890, y + rand() * 4);
      g.stroke();
    }
    for (let i = 0; i < 512; i += 128) {
      g.fillStyle = '#331814';
      g.fillRect(0, i, 1024, 2);
      g.fillStyle = '#c08346';
      g.fillRect(0, i + 2, 1024, 1);
    }
  });
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.repeat.set(16, 3);
  map.anisotropy = 4;
  return new T.MeshStandardMaterial({
    map,
    bumpMap: map,
    bumpScale: 0.45,
    roughness: 0.39,
    metalness: 0.18,
  });
}
// Multiple layers of real buildings beyond the studio windows. Keep draw calls
// independent of the number of rooftops, window lights and brass fittings.
function instances(parent, geom, material, list) {
  const batch = new T.InstancedMesh(geom, material, list.length);
  const temp = new T.Object3D();
  list.forEach(([x, y, z, w, h, d, c], i) => {
    temp.position.set(x, y, z);
    temp.scale.set(w, h, d);
    temp.updateMatrix();
    batch.setMatrixAt(i, temp.matrix);
    batch.setColorAt(i, new T.Color(c));
  });
  parent.add(batch);
}
export function studio(parent) {
  const root = group(parent),
    length = spacing * (last + 6),
    cx = (last * spacing) / 2,
    rand = random(89);
  const sky = new T.ShaderMaterial({
    uniforms: { dawn: { value: 0 } },
    vertexShader:
      'varying vec2 v;void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 v;uniform float dawn;
  void main(){
   float a=smoothstep(.27,.56,v.y);
   vec3 night=mix(vec3(.122,.23,.41),vec3(.002,.008,.036),a);
   vec3 morning=mix(vec3(1.,.64,.24),vec3(.24,.23,.34),a);
   gl_FragColor=vec4(mix(night,morning,dawn),1.);
   #include <colorspace_fragment>
  }`,
  });
  mesh(root, new T.PlaneGeometry(length + 16000, 6000), sky, cx, 550, -4650);
  const city = [],
    roofs = [],
    lights = [],
    frames = [];
  for (let row = 0; row < 2; row++) {
    for (let x = -5000; x < length; x += 300) {
      const y = rand() * 540 - 340 - row * 175,
        z = -3600 + row * 1180 + rand() * 140;
      const c = row ? 0x0b1628 : 0x172b48;
      city.push([x, y - 590, z, 288, 1180, 275, c]);
      roofs.push([x, y + 54, z, 190, 115, 192, c]);
      city.push([x - 76, y + 62, z, 28, 149, 28, c], [x, y - 9, z + 140, 292, 9, 10, 0x243146]);
      for (let i = 0; i < 5; i++) city.push([x, y - 102 - i * 72, z + 138, 291, 4, 4, 0x233349]);
      if (rand() > 0.82) {
        city.push([x, y + 120, z, 87, 244, 90, c]);
        roofs.push([x, y + 371, z, 63, 269, 64, c]);
        lights.push([x, y + 496, z, 8, 12, 8, 0xffae56]);
      }
      for (let i = 0; i < 6; i++)
        for (let j = 0; j < 4; j++)
          if (rand() > 0.48)
            lights.push([
              x + j * 62 - 96,
              y - i * 72 - 54,
              z + 139,
              24,
              36,
              3,
              rand() > 0.42 ? 0xffba70 : 0x789ccc,
            ]);
    }
  }
  for (let i = -4; i <= last + 4; i++) {
    const x = i * spacing;
    for (const offset of [-560, 105]) frames.push([x + offset, 490, -980, 26, 2600, 60, 0x211c20]);
  }
  instances(root, new T.BoxGeometry(), lit(0xffffff), city);
  instances(root, new T.ConeGeometry(1, 1, 6), lit(0xffffff), roofs);
  // Defocus the far window lights with a soft halo.
  const halo = paint(64, 64, (ctx) => {
    const grad = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
    grad.addColorStop(0, '#ffffffaa');
    grad.addColorStop(0.21, '#ffffff53');
    grad.addColorStop(1, '#ffffff00');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  });
  const lightsMaterial = new T.MeshBasicMaterial({
    map: halo.map,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
  });
  instances(
    root,
    new T.PlaneGeometry(),
    lightsMaterial,
    lights.map(([x, y, z, w, h, d, c]) => [x, y, z + 9, w * 6, h * 5, d, c]),
  );
  const cityLights = lit(0xffffff);
  instances(root, new T.BoxGeometry(), cityLights, lights);
  instances(root, new T.BoxGeometry(), finish(0xffffff), frames);
  for (const y of [-204, 530]) block(root, cx, y, -980, length, 39, 62, 0x1e1d23);
  block(root, cx, -286, -955, length, 144, 135, timber);
  const top = block(root, cx, floor - 35, 115, length, 70, 2300, walnut());
  top.receiveShadow = true;
  for (const z of [423, 438, -530])
    block(root, cx, floor + 1, z, length, 2, 4, finish(brass, 0.75));
  // A continuous cable carries the same point of light from one project to the next.
  const runner = group(root);
  mesh(runner, new T.SphereGeometry(8, 20, 16), lit(0xffedb5));
  glow(runner, 0, 0, 10, 102, 102, 0xffad43);
  const key = new T.PointLight(0xffad56, 249000, 1900, 2);
  root.add(key);
  return (position, cut) => {
    sky.uniforms.dawn.value = ease(position, 9, last);
    cityLights.color.setScalar(0.78 - 0.59 * sky.uniforms.dawn.value);
    lightsMaterial.opacity = 1 - 0.78 * sky.uniforms.dawn.value;
    const x = spacing * position + 290;
    runner.position.set(x, floor + 10, 430);
    key.position.set(x - 306, 330 + Math.sin(cut * Math.PI) * 120, 340);
  };
}

// A framed print sits behind each exhibit. It occupies a small part of the world.
export function exhibit(root, index, map) {
  const x = -355,
    z = -355;
  const photo = group(root, x, floor + 168, z);
  photo.rotation.set(-0.19, 0.28, -0.04);
  block(photo, 0, 0, 0, 400, 270, 24, finish(0x331d17, 0.1), 7);
  block(photo, 0, 0, 12, 380, 251, 5, 0xe3c598);
  face(photo, 0, 11, 16, 351, 197, map);
  label(
    photo,
    'M T    /    ' + String(index + 1).padStart(2, '0'),
    0,
    -106,
    16,
    177,
    25,
    null,
    '#4e2f1e',
  );
  footprint(root, x, z, 720, 380);
  if ([1, 3, 5, 9].includes(index)) return coffee(root, index);
  if ([2, 4, 6, 10].includes(index)) return globe(root, index);
  if ([7, 11].includes(index)) return sandglass(root);
  // Reading lamp made of two articulated arms and a spun shade.
  const stand = group(root, -440, floor, -45);
  const metal = finish(brass, 0.73, 0.32);
  function lathe(x, y, z, r, h, m) {
    return mesh(stand, new T.CylinderGeometry(r * 0.88, r, h, 36), m, x, y, z);
  }
  lathe(0, 15, 0, 85, 30, metal);
  lathe(0, 32, 0, 70, 12, finish(enamel));
  const arm = group(stand, 0, 35, 0);
  for (const d of [-12, 12]) {
    cable(
      arm,
      [
        [d, 0, 0],
        [-100 + d, 150, -30],
        [-158 + d, 306, -60],
      ],
      6,
      brass,
    );
    cable(
      arm,
      [
        [-158 + d, 306, -60],
        [-57 + d, 440, -60],
        [55 + d, 605, -50],
      ],
      6,
      brass,
    );
  }
  for (const [x, y, z] of [
    [0, 0, 0],
    [-157, 306, -60],
    [55, 604, -50],
  ])
    mesh(arm, new T.SphereGeometry(23, 16, 12), metal, x, y, z);
  const hood = group(stand, 88, 598, -50);
  hood.rotation.z = 0.53;
  mesh(hood, new T.CylinderGeometry(56, 127, 116, 40), finish(enamel, 0.42));
  mesh(hood, new T.CylinderGeometry(130, 131, 7, 40), metal, 0, -58, 0);
  mesh(hood, new T.SphereGeometry(34, 16, 12), lit(0xffe6a3), 0, -62, 0);
  glow(hood, 0, -76, 39, 342, 274, 0xffac41, 0.62);
  const pool = glow(root, -300, floor + 2, -30, 680, 662, 0xff9b33, 0.5);
  pool.rotation.x = -Math.PI / 2;
  footprint(root, -438, -45, 330, 228);
}

function coffee(root, index) {
  const pile = group(root, -497, floor, 68);
  footprint(root, -493, 36, 695, 487);
  for (let i = 0; i < 3; i++) {
    const book = group(pile, 0, 22 + i * 45, 0);
    book.rotation.y = Math.sin(index * 3 + i * 8) * 0.21;
    const cover = [0x193a43, 0x743c26, 0x2d2336][i];
    block(book, 0, 0, 0, 302, 38, 195, 0xebd2a9);
    for (const k of [-1, 1]) block(book, 0, 20 * k, 0, 311, 5, 204, cover, 2);
    block(book, 0, 0, 101, 311, 42, 12, cover, 4);
    label(
      book,
      ['OPEN SOURCE', 'KØBENHAVN', 'FIELD NOTES'][i],
      0,
      0,
      108,
      235,
      27,
      null,
      '#efc477',
    );
    for (const x of [-132, -120, 120, 132]) block(book, x, 0, 108, 3, 40, 2, brass);
  }
  const cup = group(pile, 6, 135, 0);
  const porcelain = finish(0xf4deb8, 0.08, 0.23);
  const form = [
    [0, 0],
    [61, 0],
    [76, 18],
    [88, 139],
    [85, 143],
    [79, 140],
    [70, 55],
    [0, 51],
  ].map(([x, y]) => new T.Vector2(x, y));
  mesh(cup, new T.LatheGeometry(form, 48), porcelain);
  mesh(cup, new T.TorusGeometry(43, 10, 12, 40), porcelain, -89, 82, 0);
  mesh(cup, new T.CylinderGeometry(82, 81, 3, 40), finish(0x29160d, 0.1, 0.18), 0, 123, 0);
  label(cup, 'M T', 0, 69, 83, 66, 34, null, '#54311f', 0.78);
}
function globe(root, index) {
  const stand = group(root, -508, floor, 31);
  footprint(root, -508, 34, 518, 351);
  const gold = finish(brass, 0.76, 0.32);
  mesh(stand, new T.CylinderGeometry(83, 111, 39, 40), gold, 0, 20, 0);
  mesh(stand, new T.CylinderGeometry(14, 32, 104, 24), gold, 0, 79, 0);
  const yoke = group(stand, 0, 273, 0);
  yoke.rotation.z = 0.38;
  mesh(yoke, new T.TorusGeometry(168, 7, 10, 70), gold);
  mesh(yoke, new T.CylinderGeometry(7, 7, 381, 12), gold);
  const orb = group(yoke);
  mesh(
    orb,
    new T.SphereGeometry(147, 50, 36),
    finish(index === 10 ? 0x123142 : 0x12525c, 0.37, 0.31),
  );
  for (let j = 0; j < 9; j++) {
    const meridian = mesh(orb, new T.TorusGeometry(148, 1.1, 5, 57), gold);
    meridian.rotation.y = (j * Math.PI) / 9;
  }
  for (let j = -3; j <= 3; j++) {
    mesh(
      orb,
      new T.TorusGeometry(Math.sqrt(148 ** 2 - (j * 40) ** 2), j ? 1.12 : 3, 6, 56),
      gold,
      0,
      j * 40,
      0,
    ).rotation.x = Math.PI / 2;
  }
  const mark = group(orb, 109, 66, 79);
  glow(mark, 0, 0, 12, 85, 85, 0xff8822);
  mesh(mark, new T.SphereGeometry(8, 12, 8), lit(0xffe198));
  return (relative) => (orb.rotation.y = 1.48 - 3.1 * ease(relative, -1, 0));
}
function sandglass(root) {
  const frame = group(root, -511, floor + 241, 0);
  footprint(root, -511, 0, 441, 283);
  const metal = finish(brass, 0.77, 0.31);
  for (const k of [-1, 1]) {
    mesh(frame, new T.CylinderGeometry(134, 134, 25, 36), metal, 0, k * 228, 0);
    const glass = mesh(
      frame,
      new T.CylinderGeometry(110, 6, 197, 36),
      new T.MeshStandardMaterial({
        color: 0xb5e9f4,
        roughness: 0.11,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
        side: T.DoubleSide,
      }),
      0,
      k * 104,
      0,
    );
    if (k < 0) glass.rotation.x = Math.PI;
  }
  for (let j = 0; j < 4; j++)
    mesh(
      frame,
      new T.CylinderGeometry(7, 7, 438, 12),
      metal,
      111 * Math.sin((j * Math.PI) / 2 + 0.63),
      0,
      111 * Math.cos((j * Math.PI) / 2 + 0.63),
    );
  const upper = mesh(frame, new T.CylinderGeometry(90, 4, 163, 32), finish(0xe4ac4b));
  const lower = mesh(frame, new T.CylinderGeometry(4, 108, 176, 32), finish(0xd38c37));
  mesh(frame, new T.CylinderGeometry(2, 2, 208, 8), lit(0xffb345), 0, -97, 0);
  return (relative) => {
    const t = ease(relative, -1, 0.1);
    upper.scale.setScalar(1 - 0.84 * t);
    upper.position.y = 81 * upper.scale.y;
    lower.scale.y = 0.1 + 0.83 * t;
    lower.position.y = -203 + 88 * lower.scale.y;
  };
}
