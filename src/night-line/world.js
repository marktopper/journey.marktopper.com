import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { setup, group, add, box, metal, unlit, sign, sprite, batch, random } from './kit.js';
import { ease, number } from './story.js';
const spacing = 31,
  red = 0xb52423,
  coal = 0x152338,
  cream = 0xffdb9b,
  teal = 0x246574;
const places = [
  'ROSKILDE',
  'LARAPACK',
  'CPH · TERMINAL',
  'REMA 1000',
  'VOYAGER',
  'PUZZIBLE',
  'SCAYLE',
  'GETPATCHED',
  'TESTPARITY',
  'EUPRY',
];
const extras = [
  '2011 — 2013',
  'dd(42)',
  'OSLO   A4 → B8',
  'VIGO  #42',
  'HOOKS',
  'NYHAVN',
  'COMMERCE',
  'IN DEVELOPMENT',
  '3 OF 10',
  '4.2 °C',
];
function city(scene) {
  const rand = random(72),
    walls = [],
    windows = [],
    roofs = [],
    supports = [],
    stars = [];
  for (let i = 0; i < 1200; i++)
    stars.push([rand() * 540 - 120, rand() * 44 + 3, -76, 0.05, 0.05, 0.04, 0xffedde]);
  for (let layer = 0; layer < 3; layer++)
    for (let j = -22; j < 117; j++) {
      const x = j * 3.5,
        z = -13 - 12 * layer - rand() * 3;
      const h = 3 + rand() * 5 + layer * 2;
      const color = [0xb8593d, 0xb38441, 0x457a88, 0x91453e, 0x6a8294, 0x95614c][
        Math.floor(rand() * 6)
      ];
      walls.push(
        [x, h / 2, z, 3.47, h, 3, layer ? 0x2d455e : color],
        [x + 1, h + 0.5, z, 0.38, 1.3, 0.46, coal],
      );
      roofs.push([x, h + 0.91, z, 2.44, 1.89, 2.2, 0x281e28]);
      if (rand() > 0.87) roofs.push([x, h + 3, z, 0.91, 6, 0.86, 0x143443]);
      walls.push([x, h, z + 1.5, 3.51, 0.18, 0.16, 0xd3c5a5]);
      for (let k = 0; k < 4; k++)
        for (let y = h - 0.9; y > 0; y -= 1.4) {
          const X = x + (k - 1.5) * 0.81;
          windows.push([
            X,
            y,
            z + 1.52,
            0.47,
            0.77,
            0.09,
            rand() > 0.43 ? [0xffc674, 0xe68c47, 0xffdb98][Math.floor(rand() * 3)] : 0x142444,
          ]);
          if (!layer) walls.push([X, y - 0.42, z + 1.55, 0.59, 0.09, 0.16, 0xe1b68c]);
        }
    }
  for (let x = -32; x < 347; x += 0.5) {
    supports.push([x, 0.92, 0.3, 0.22, 0.11, 1.79, 0x382828]);
    if (Number.isInteger(x)) supports.push([x, 0.05, 1, 0.07, 1.44, 0.06, 0x172b3b]);
    if (x % 6 === 0) {
      supports.push([x, -1.25, 0, 0.92, 3.84, 1.7, 0x203446]);
      if (Math.abs(x - 4 - spacing * Math.round((x - 4) / spacing)) > 6) {
        supports.push([x - 0.4, 2.5, -1.73, 0.08, 4.78, 0.09, coal]);
        windows.push([x - 0.4, 4.89, -1.73, 0.22, 0.23, 0.22, 0xffce84]);
        sprite(scene, x - 0.4, 4.89, -1.7, 1.8, 0xffb452);
      }
    }
  }
  batch(scene, new T.BoxGeometry(), metal(0xffffff), walls.concat(supports));
  batch(scene, new T.BoxGeometry(), unlit(0xffffff), windows.concat(stars));
  batch(scene, new T.ConeGeometry(1, 1, 4, 1, false, Math.PI / 4), metal(0xffffff), roofs);
  for (const z of [-0.22, 0.81]) box(scene, 146, 1, z, 380, 0.1, 0.11, 0x8e8380);
  box(scene, 146, 0.77, 0.12, 380, 0.28, 2.32, coal);
  box(scene, 146, 0.47, 0.12, 380, 0.42, 2.31, 0x203344);
  box(scene, 146, -2.62, 0, 500, 0.17, 100, 0x1c4862);
  const cityLight = new T.HemisphereLight(0xffeadb, 0x4a556d, 1.27);
  scene.add(cityLight);
  const moon = new T.DirectionalLight(0xffd5ab, 1.98);
  moon.position.set(6, 10, 5);
  scene.add(moon);
  const sky = add(
    scene,
    new T.PlaneGeometry(650, 170),
    new T.ShaderMaterial({
      uniforms: { dawn: { value: 0 } },
      vertexShader:
        'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 v;uniform float dawn;
 void main(){
 float h=smoothstep(.43,.64,v.y);
 vec3 a=mix(vec3(.55,.21,.23),vec3(.008,.021,.075),h);
 vec3 b=mix(vec3(1.,.51,.25),vec3(.081,.24,.47),h);
 gl_FragColor=vec4(mix(a,b,dawn),1.);
 #include <colorspace_fragment>
 }`,
    }),
    136,
    21,
    -83,
  );
  const orb = add(scene, new T.SphereGeometry(3, 56, 36), unlit(0xffe6be), 0, 17, -57);
  const halo = sprite(scene, 0, 17, -57, 25, 0xff995d);
  return (p, x) => {
    sky.material.uniforms.dawn.value = ease(p, 6, 9);
    orb.position.x = halo.position.x = x + 25 - 8 * Math.sin(p);
    orb.position.y = halo.position.y = 18 + 3 * Math.sin(p * 0.67);
  };
}
function railway(scene) {
  const train = group(scene),
    wheels = [];
  for (let i = 0; i < 4; i++) {
    const g = group(train, -4.65 * i, 0, 0);
    add(
      g,
      new RoundedBoxGeometry(4.52, 1.46, 1.54, 4, 0.28),
      metal(i === 0 ? red : 0xe9dbb9),
      0,
      2.02,
      0.3,
    );
    box(g, 0, 2.17, 0.3, 4.5, 0.75, 1.57, coal);
    box(g, 0, 1.58, 0.3, 4.39, 0.14, 1.56, red);
    box(g, 0, 2.79, 0.3, 2.47, 0.15, 1.12, coal);
    for (let j = 0; j < 6; j++) {
      const X = -1.85 + j * 0.723;
      box(g, X, 2.17, 1.098, 0.56, 0.52, 0.025, unlit(j % 3 === 0 ? 0xffba57 : 0xffe8b3));
      if (j === 1 || j === 4) {
        box(g, X, 1.97, 1.126, 0.21, 0.27, 0.03, coal);
        add(g, new T.SphereGeometry(0.094, 10, 10), metal(coal), X, 2.19, 1.145);
      }
    }
    for (const x of [-1.57, 1.57]) {
      const wheel = group(g, x, 1.28, 0.94);
      add(wheel, new T.CylinderGeometry(0.239, 0.239, 0.21, 20), metal(coal)).rotation.x =
        Math.PI / 2;
      box(wheel, 0, 0, 0.118, 0.313, 0.066, 0.02, 0xffcf8f);
      wheels.push(wheel);
    }
    if (i === 0) {
      for (const z of [-0.16, 0.76]) {
        box(g, 2.26, 1.84, z, 0.06, 0.19, 0.19, unlit(0xffffc4));
        sprite(g, 2.38, 1.85, z, 1.98, 0xffbe61);
      }
      box(g, 2.257, 2.26, 0.3, 0.025, 0.44, 1.09, 0x204653);
      sign(g, 1.64, 1.64, 1.109, 0.77, 0.23, 'N 01', '#b62328', '#ffefc1');
    }
  }
  return (x) => {
    train.position.x = x;
    for (const wheel of wheels) wheel.rotation.z = -x / 0.239;
  };
}
function hangar(root, i) {
  const g = group(root, 0, 0.9, -6);
  const color = [teal, 0x6a4330, 0x326783, 0x14417b, teal, red, 0x4e3b4e, 0x913629, 0x40516f, teal][
    i
  ];
  box(g, 0, 1.84, -0.6, 9.42, 3.72, 4.6, color);
  box(g, 0, 3.8, -0.6, 9.94, 0.26, 4.9, coal);
  box(g, 0, 3.71, 1.94, 9.88, 0.085, 0.08, unlit(0xffc165));
  const windows = [];
  for (let j = -5; j <= 5; j++) {
    const pane = box(
      g,
      j * 0.81,
      1.61,
      1.74,
      0.698,
      2.61,
      0.12,
      unlit(j % 3 ? 0xffbd63 : 0x195478),
    );
    windows.push(pane);
    box(g, j * 0.81, 1.98, 1.83, 0.78, 0.08, 0.08, coal);
  }
  sign(g, 0, 3.8, 2.19, 7.66, 1.04, places[i], i === 3 ? '#15409a' : '#122835', '#fff1c1');
  const panel = sign(g, 0, 2.59, 2.01, 4.26, 0.79, extras[i], '#101f2a', '#ffb745');
  const shade = group(g, 0, 0, 0);
  for (const side of [-1, 1]) {
    box(shade, side * 1.04, 1.12, 1.98, 2.02, 2.15, 0.06, 0x21536b);
  }
  const shaft = group(g, 0, 0, 0);
  // Station canopies and moving landmarks share the same world coordinates.
  if (i === 0) {
    for (let j = 0; j < 2; j++)
      box(g, j ? 2.36 : -2.36, 4.41, 0, 5.08, 0.23, 4.6, 0x71352c).rotation.z = j ? -0.21 : 0.21;
  }
  if (i === 1 || i === 8) {
    box(g, 0, 5, -0.88, 6.18, 2.68, 0.64, coal);
    sign(g, 0, 5.22, -0.51, 5.88, 1.92, i === 1 ? '<?php' : '3 / 10', '#0e252d', '#9effd4');
    for (const x of [-3.6, 3.6]) box(g, x, 4.26, -1, 0.45, 1.1, 2.2, 0x435269);
  }
  if (i === 2) {
    for (let j = -6; j <= 6; j++) {
      const rib = add(
        g,
        new T.TorusGeometry(2.31, 0.074, 6, 24, Math.PI),
        metal(0xe4cba3),
        j * 0.65,
        3.61,
        -0.3,
      );
      rib.rotation.y = Math.PI / 2;
    }
    for (const z of [-2, -1, 0, 1])
      box(g, 0, 3.61 + Math.sqrt(2.31 ** 2 - (z + 0.3) ** 2), z, 8.2, 0.09, 0.08, cream);
  }
  if (i === 3) {
    for (let j = -8; j <= 8; j++)
      box(g, j * 0.54, 3.15, 2.35, 0.53, 0.13, 1.18, j % 2 ? 0xa7131f : 0xf9dac2).rotation.x = 0.28;
    for (let j = -3; j <= 3; j++) box(g, j, 4.37, 0, 0.33, 0.79, 0.78, coal);
  }
  if (i === 5) {
    for (let j = -2; j <= 2; j++) {
      const c = [0xc7763b, 0x97293e, 0x32717a, 0x9c7541, 0xab4439][j + 2];
      const y = 4.83 + (j % 2) * 0.34;
      box(g, j * 1.83, y, -0.4, 1.79, 2.74, 2.91, c);
      add(g, new T.ConeGeometry(1.63, 1.32, 4), metal(coal), j * 1.83, y + 1.92, -0.4).rotation.y =
        Math.PI / 4;
      for (const k of [-1, 1])
        box(g, j * 1.83 + 0.39 * k, y + 0.47, 1.08, 0.48, 0.95, 0.1, unlit(0xffcb71));
    }
  }
  if (i === 4 || i === 6) {
    for (let j = 0; j < 8; j++) {
      const x = -1.52 + (j % 3) * 2.35,
        y = 4.26 + Math.floor(j / 3) * 0.86;
      box(g, x, y, 0, 2.29, 0.82, 1.47, [red, teal, 0xb87c37][(j + Math.floor(j / 3)) % 3]);
      for (let k = -3; k <= 3; k++) box(g, x + k * 0.29, y, 0.75, 0.03, 0.77, 0.03, coal);
    }
  }
  if (i === 0 || i === 7) {
    box(g, -3, 4.47, -1.28, 1.86, 3.8, 2.05, 0x90392b);
    add(g, new T.ConeGeometry(1.48, 2.27, 4), metal(teal), -3, 7.43, -1.28).rotation.y =
      Math.PI / 4;
    add(g, new T.CylinderGeometry(0.7, 0.7, 0.14, 40), unlit(cream), -3, 5.46, -0.14).rotation.x =
      Math.PI / 2;
    shaft.position.set(-3, 5.46, -0.041);
    box(shaft, 0, 0.24, 0.08, 0.09, 0.5, 0.04, coal);
    box(shaft, -0.14, 0.02, 0.08, 0.34, 0.1, 0.04, coal);
  } else if (i === 2) {
    add(g, new T.CylinderGeometry(0.49, 0.86, 7, 10), metal(0xacafae), 4, 3.5, -2.2);
    add(g, new T.CylinderGeometry(1.34, 0.9, 1.38, 9), metal(coal), 4, 7, -2.2);
    add(g, new T.CylinderGeometry(1.29, 1.12, 0.51, 9), unlit(cream), 4, 7.18, -2.2);
    sprite(g, 4, 7.94, -2.2, 1.25, 0xff380a);
    add(shaft, new T.SphereGeometry(1, 32, 14), metal(0xffead7)).scale.set(2.4, 0.22, 0.27);
    box(shaft, -1.7, 0.26, 0, 0.54, 0.79, 0.07, teal).rotation.z = 0.5;

    for (let j = -5; j <= 5; j++) box(shaft, j * 0.24, 0, 0.26, 0.12, 0.1, 0.05, coal);
    box(shaft, 0, 0, 0, 0.61, 0.09, 4, 0xedece2).rotation.y = -0.12;
    shaft.rotation.z = 0.16;
    shaft.rotation.x = 0.24;
  } else if (i === 4 || i === 6) {
    box(g, -2.7, 5, -2, 0.35, 4, 0.36, 0xc3894b);
    shaft.position.set(-2.7, 6.52, -2);
    box(shaft, 1.88, 0, 0, 7, 0.33, 0.32, 0xda9544);
    box(shaft, 4, -1.1, 0, 0.045, 2.1, 0.04, coal);
    box(shaft, 4, -2, 0, 1.45, 0.82, 0.8, red);
  } else if (i === 9) {
    add(g, new T.SphereGeometry(2.05, 38, 28), metal(0xb7e5ea), 0, 3.51, -0.82);
    for (const k of [-1, 1]) {
      box(g, 3 * k, 4, 0, 1.91, 2.6, 2.39, 0x89b0be);
      for (let j = 0; j < 3; j++)
        box(g, 3 * k, 4.4 + j * 0.34, 1.21, 1.71, 0.19, 0.09, unlit(0x71fff1));
    }
    shaft.position.set(0, 5.29, -0.82);
    box(shaft, 0, 0.55, 0, 0.16, 1.1, 0.16, coal);
    sprite(shaft, 0, 1.03, 0, 1.38, 0x85e9fa);
  }
  let prior;
  return (t) => {
    const done = t > 0.51;
    if (done !== prior) {
      panel.print(
        i === 2
          ? done
            ? 'OSLO   B8 →'
            : 'OSLO   A4'
          : i === 1
            ? done
              ? 'VALUE  42'
              : 'dd(42)'
            : i === 8
              ? done
                ? 'ONE TEST  3 / 10'
                : 'ALL TESTS  8 / 10'
              : extras[i],
      );
      prior = done;
    }
    shade.children.forEach((s, j) => (s.position.x = (j ? 1 : -1) * (1.04 + t * 1.35)));
    if (i === 2) shaft.position.set(-7 + t * 10, 6.6 + t * 2, -2.62);
    if (i === 0 || i === 7) shaft.rotation.z = -t * Math.PI * 1.3;
    if (i === 4 || i === 6) shaft.rotation.y = t * 1.13;
    if (i === 5 || i === 8)
      windows.forEach((o, j) => o.material.color.set(t > j / 11 ? 0x5fe1db : 0xff9b54));
    if (i === 9) shaft.rotation.z = 0.26 * Math.sin(t * Math.PI * 2);
  };
}
export function create(canvas, request, stop, fail) {
  const { scene, camera, renderer, resize, dispose } = setup(canvas, fail);
  scene.fog = new T.FogExp2(0x203550, 0.027);
  const backdrop = city(scene),
    train = railway(scene);
  const stations = places.map((_, i) => {
    const g = group(scene, i * spacing + 4);
    return { g, act: hangar(g, i) };
  });
  const sound = document.querySelector('#whistle'),
    ticket = document.querySelector('#ticket');
  let ac, previous;
  function bell() {
    if (!ac) return;
    for (const [f, d] of [
      [659, 0],
      [494, 0.25],
    ]) {
      const o = ac.createOscillator(),
        v = ac.createGain(),
        start = ac.currentTime + d;
      o.frequency.value = f;
      v.gain.setValueAtTime(0.052, start);
      v.gain.exponentialRampToValueAtTime(0.0001, start + 1.2);
      o.connect(v);
      v.connect(ac.destination);
      o.start(start);
      o.stop(start + 1.3);
    }
  }
  sound.hidden = !window.AudioContext;
  sound.onclick = () => {
    if (ac) {
      ac.close();
      ac = null;
    } else {
      ac = new AudioContext();
      bell();
    }
    sound.textContent = ac ? 'Sound on' : 'Sound off';
    sound.setAttribute('aria-pressed', String(!!ac));
  };
  return {
    draw({ i, p, position, from, phase, action }) {
      const { portrait } = resize();
      const moving = Math.sin(Math.PI * (position - from));
      const dist = position * spacing;
      const x = dist + (portrait ? 3.7 : 0);
      const z = (portrait ? 20 : 15) + moving * 3;
      camera.position.set(x + 4.8, portrait ? 7.53 : 7.18 + moving * 2, z);
      camera.lookAt(x, portrait ? 3.72 : 4.7, 0);
      camera.updateProjectionMatrix();
      train(
        dist + (portrait ? 3.6 : 2.35) + 1.4 * ease(phase, 0.1, 0.59) - 1.4 * ease(phase, 0.59, 1),
      );
      backdrop(p, x);
      stations.forEach(({ g, act }, j) => {
        g.visible = Math.abs(position - j) < 1.17;
        if (g.visible) act(i === j ? action : j < i ? 1 : 0);
      });
      if (previous !== i) {
        ticket.textContent = number(i) + '　' + places[i];
        if (previous !== undefined) bell();
        previous = i;
      }
      renderer.render(scene, camera);
    },
    dispose() {
      ac?.close();
      sound.onclick = null;
      sound.textContent = 'Sound off';
      sound.setAttribute('aria-pressed', 'false');
      dispose();
    },
  };
}
