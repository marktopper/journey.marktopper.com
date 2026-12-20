import * as T from 'three';
import {
  block,
  group,
  mesh,
  finish,
  disk,
  ring,
  glow,
  cable,
  rad,
  gold,
  ivory,
  ink,
} from './kit.js';
import { floor, footprint, enamel, brass, timber, label, lit } from './studio.js';
import { ease } from './timeline.js';

function slab(root, x, y, z, w, h, d, c, r = 5) {
  const o = block(root, x, y, z, w, h, d, c, r);
  o.castShadow = o.receiveShadow = true;
  return o;
}
function base(g, x, w, d, color = enamel) {
  footprint(g, x, 0, w * 1.65, d * 1.65);
  slab(g, x, floor + 20, 0, w, 40, d, 0x331915, 16);
  slab(g, x, floor + 42, 0, w - 7, 7, d - 6, finish(brass, 0.72), 3);
  slab(g, x, floor + 50, 0, w - 10, 15, d - 10, color);
}
function displayStand(g, x, w) {
  base(g, x, w, 360);
  for (const side of [-1, 1]) {
    const X = x + side * w * 0.32;
    slab(g, X, -137, -134, 17, 362, 26, finish(brass, 0.75));
    slab(g, X, -115, -70, 18, 22, 150, timber);
  }
}
function terminal(g) {
  const x = 328;
  base(g, x, 530, 484);
  slab(g, x, -63, -214, 453, 421, 394, 0xb19970, 36);
  slab(g, x, 44, -64, 472, 386, 122, 0xe2c393, 27);
  slab(g, x, 74, -9, 351, 281, 34, 0x705543, 20);
  slab(g, x, 74, 7, 299, 243, 9, 0x101715, 4);
  slab(g, x, -203, -128, 458, 119, 331, 0xc0a37c, 12);
  for (let i = 0; i < 17; i++) block(g, x - 170 + 9 * i, -202, 40, 4, 43, 5, 0x341e11);
  slab(g, x + 92, -195, 39, 139, 14, 9, ink);
  label(g, 'TOPPER    /    01', x - 115, -95, 0, 131, 24, '#402918', '#edd9b7');
  disk(g, x + 164, -94, 3, 7, 9, 0x9ceb75);
  const kb = group(g, x, -243, 236);
  kb.rotation.x = 0.22;
  slab(kb, 0, 0, 0, 490, 28, 185, 0xd7b383, 11);
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 13; i++)
      block(kb, i * 35 - 209, 24, j * 36 - 54, 31, 24, 32, (i + j) % 9 ? 0xddc69f : 0x9a7148, 3);
  cable(
    g,
    [
      [493, -235, 251],
      [639, -303, 160],
      [601, -298, -170],
      [484, -245, -205],
    ],
    6,
    ink,
  );
}
function keys(g) {
  const kb = group(g, 355, -124, -60);
  kb.rotation.x = 0.57;
  base(g, 355, 971, 628);
  slab(kb, 0, -94, 0, 949, 90, 615, 0xb79974, 24);
  block(kb, 0, -45, 0, 906, 7, 570, 0x124b41);
  for (let j = -1; j < 2; j++)
    for (let i = -1; i < 2; i++) {
      if (!i && !j) continue;
      const x = i * 244,
        z = j * 191;
      slab(kb, x, 28, z, 219, 119, 169, i === 1 && j === 0 ? 0xb95326 : 0xe9c999, 14);
      label(
        kb,
        ['Q', 'W', 'E', 'A', '', 'D', 'Z', 'X', 'C'][(j + 1) * 3 + i + 1],
        x,
        89,
        z,
        91,
        99,
        null,
        '#321a11',
      ).rotation.x = -rad / 2;
    }
  for (let i = -2; i <= 2; i++) block(kb, 0, -40, i * 10, 230, 4, 4, brass);
}
function plane(g) {
  const body = group(g);
  const porcelain = finish(0xf8efe0, 0.16);
  const hull = mesh(body, new T.SphereGeometry(1, 32, 24), porcelain);
  hull.scale.set(196, 24, 23);
  for (const k of [-1, 1]) {
    const wing = block(body, -15, -4, 74 * k, 63, 7, 147, porcelain, 3);
    wing.rotation.y = -k * 0.48;
    const nacelle = mesh(
      body,
      new T.CylinderGeometry(11, 10, 49, 20),
      finish(0x155f86),
      41,
      -22,
      k * 64,
    );
    nacelle.rotation.z = rad / 2;
    block(body, -139, 11, 26 * k, 25, 4, 56, porcelain, 1).rotation.y = -k * 0.38;
  }
  block(body, -148, 34, 0, 47, 63, 8, 0x155780, 4).rotation.z = 0.51;
  for (let i = -7; i <= 8; i++) block(body, i * 15, 6, 0, 6, 6, 47, 0x193442);
  return body;
}
function airport(g) {
  base(g, 300, 1080, 745, 0x435263);
  const deck = group(g, 300, -277, 0);
  for (let j = -4; j <= 4; j++) block(deck, j * 98, 3, 254, 51, 2, 6, ivory);
  for (const z of [180, 329]) block(deck, 0, 2, z, 984, 2, 3, 0xe5b747);
  // Glass terminal with a barrel roof and structural ribs.
  const hall = group(deck, -52, 0, -172);
  slab(hall, 0, 110, -56, 666, 216, 185, 0x17425c);
  for (let i = -7; i <= 7; i++) {
    const x = 45 * i;
    block(hall, x, 107, 39, 40, 204, 3, lit(i % 4 ? 0x266385 : 0xd19252));
    for (let k = 1; k <= 3; k++) block(hall, x, k * 51, 43, 48, 4, 8, 0x172b32);
    block(hall, x, 115, 53, 6, 230, 14, 0xd8bd89);
    const beam = cable(
      hall,
      [
        [x, 196, -253],
        [x, 254, -124],
        [x, 268, -4],
        [x, 237, 78],
        [x, 0, 102],
      ],
      5,
      brass,
    );
    beam.castShadow = true;
  }
  slab(hall, 0, 212, -68, 701, 17, 393, 0x1f3542);
  for (let i = -6; i <= 6; i++) {
    block(hall, i * 46, 41, 97, 35, 81, 4, finish(0x244863, 0.66));
    block(hall, i * 46, 83, 98, 35, 3, 7, lit(0xffcd6e));
  }
  for (let i = -10; i <= 10; i++)
    for (const z of [190, 318]) {
      const light = mesh(deck, new T.SphereGeometry(3, 8, 7), lit(0xffbd56), i * 48, 6, z);
      if (i % 2 === 0) glow(light, 0, 1, 2, 34, 32, 0xffaa44, 0.78);
    }
  for (let i = 0; i < 12; i++) {
    const a = (i * rad) / 6;
    block(deck, 391 + 92 * Math.sin(a), 438, -117 + 92 * Math.cos(a), 8, 71, 7, 0x18202d);
  }
  for (let i = 0; i < 7; i++)
    mesh(
      deck,
      new T.CylinderGeometry(33 + i * 3, 34 + i * 3, 4, 12),
      finish(enamel),
      391,
      336 - i * 48,
      -117,
    );
  block(hall, 0, 222, 127, 701, 5, 8, lit(0xffc15c));
  label(hall, 'C P H     /     K Ø B E N H A V N', 0, 192, 132, 359, 32, '#11212b', '#fff5d5');
  const tower = group(deck, 391, 0, -117);
  mesh(tower, new T.CylinderGeometry(29, 55, 374, 12), finish(0x9ca4a7), 0, 184, 0);
  for (const [a, b, y, h, c] of [
    [85, 48, 379, 45, ink],
    [101, 82, 438, 74, 0x206388],
    [109, 110, 481, 13, ink],
    [97, 100, 470, 5, 0xffbd54],
    [5, 7, 524, 90, ivory],
  ]) {
    mesh(
      tower,
      new T.CylinderGeometry(a, b, h, 12),
      c === 0xffbd54 ? lit(c) : finish(c, 0.44),
      0,
      y,
      0,
    );
  }
  glow(tower, 0, 570, 0, 49, 49, 0xff4821, 1);
  block(g, 297, 138, -9, 192, 73, 25, ink, 6);
  for (const x of [214, 380]) block(g, x, 38, -13, 7, 222, 8, brass);
  label(g, '14:25    OSLO', 297, 188, -3, 180, 28, '#121a24', '#fff2c8', 0.72);
  const jet = plane(deck);
  const contact = footprint(deck, 0, 238, 551, 168, 4);
  return (t) => {
    const f = ease(t, 0.1, 0.99);
    jet.position.set(-210 + 390 * f, 52 + 109 * f * f * f, 238 - 154 * f);
    jet.rotation.set(0.04, 0.1 + f * 0.42, 0.29 * f * f);
    contact.position.x = jet.position.x;
    contact.position.z = jet.position.z;
    contact.material.opacity = 0.8 - 0.64 * f;
  };
}
function market(g) {
  base(g, 279, 877, 665, 0x44332b);
  const shop = group(g, 280, -276, -193);
  slab(shop, 0, 172, -61, 734, 355, 227, 0x8d3c28);
  slab(shop, 0, 150, 55, 716, 303, 18, 0x271c1a);
  for (const sign of [-1, 1]) {
    const rack = group(shop, sign * 221, 21, 80);
    for (let j = 0; j < 4; j++) {
      block(rack, 0, j * 59, 0, 223, 10, 93, 0xe4c69c);
      block(rack, 0, j * 59 - 6, 40, 221, 5, 6, lit(0xffb954));
      for (let i = -4; i <= 4; i++)
        block(
          rack,
          i * 23,
          22 + j * 59,
          7,
          20,
          30 + ((i + 4) % 2) * 13,
          27,
          [0xbd3325, 0xc68717, 0xefddb6, 0x559149, 0x275782][(i + 4 + j * 2) % 5],
          2,
        );
    }
    block(shop, sign * 345, 149, 137, 20, 302, 33, 0xabb9bf);
  }
  const doors = [-1, 1].map((s) =>
    slab(shop, 50 * s, 115, 111, 97, 227, 10, finish(0x2d5663, 0.51), 3),
  );
  slab(shop, 0, 305, 98, 773, 92, 167, 0x0d2c73, 8);
  label(shop, 'REMA 1000', 0, 305, 183, 448, 84, '#122c72', '#fffcea', 0.87);
  for (const y of [258, 353]) block(shop, 0, y, 180, 779, 6, 12, lit(0xed382f));
  slab(shop, 0, 365, 0, 791, 16, 422, 0x35312c);
  for (let i = -4; i <= 4; i++) block(shop, i * 79, 247, 153, 49, 5, 31, lit(0xffcf89));
  const counter = group(g, 194, -277, 56);
  slab(counter, 0, 69, 0, 449, 139, 156, 0x13346b);
  slab(counter, 0, 145, 0, 469, 18, 178, 0x1a2327);
  label(counter, 'V I G O', 0, 67, 80, 224, 53, null, '#fff9d6');
  const scanner = group(counter, 156, 151, -47);
  block(scanner, 0, 51, 0, 18, 102, 22, ink);
  block(scanner, 0, 103, 33, 20, 17, 89, ink);
  return (t) =>
    doors.forEach((door, i) => (door.position.x = (i ? 1 : -1) * (50 + 98 * Math.sin(t * rad))));
}
function compass(g) {
  const pivot = group(g, 312, 71, -16);
  displayStand(g, 312, 521);
  disk(pivot, 0, 0, -24, 277, 64, brass);
  disk(pivot, 0, 0, 8, 255, 6, enamel);
  ring(pivot, 0, 0, 16, 248, 5, gold);
  for (let j = 0; j < 60; j++) {
    const tick = group(pivot);
    tick.rotation.z = (j * rad) / 30;
    block(tick, 0, 228, 14, j % 5 ? 2 : 6, j % 5 ? 10 : 24, 2, gold);
  }
  for (const [i, letter] of ['N', 'E', 'S', 'W'].entries())
    label(
      pivot,
      letter,
      179 * Math.sin((i * rad) / 2),
      179 * Math.cos((i * rad) / 2),
      17,
      66,
      59,
      null,
      '#ffdea2',
      0.85,
    );
  ring(pivot, 0, 303, -15, 33, 8, brass);
}
function warehouse(g) {
  base(g, 280, 997, 930, 0x403839);
  for (const k of [-1, 1]) {
    const rack = group(g, 238 + k * 346, -281, -188);
    for (let i = 0; i < 4; i++) {
      slab(rack, 0, i * 109, 0, 214, 11, 268, 0x953c14);
      for (let j = -1; j <= 1; j++) {
        const parcel = group(rack, j * 63, i * 109 + 48, 77);
        block(parcel, 0, 0, 0, 61, 83, 100, (i + j) % 2 ? 0xa35e2d : 0xc79552);
        block(parcel, 0, 0, 51, 11, 82, 2, timber);
        block(parcel, -13, -10, 52, 16, 10, 2, ivory);
      }
    }
    for (const x of [-106, 106]) block(rack, x, 221, 123, 12, 450, 21, 0x1c4868);
  }
  const belt = group(g, 191, -99, -53);
  belt.name = 'rollers';
  belt.rotation.set(0.46, 0.51, 0, 'YXZ');
  for (const k of [-1, 1]) block(belt, k * 130, 0, 0, 18, 35, 702, brass);
  const rollers = [];
  for (let i = -12; i <= 12; i++) {
    const roll = mesh(
      belt,
      new T.CylinderGeometry(12, 12, 252, 14),
      finish(i % 2 ? 0x798692 : 0x4c5158, 0.47),
      0,
      0,
      i * 27,
    );
    roll.rotation.z = rad / 2;
    rollers.push(roll);
  }
  for (const x of [30, 333]) slab(g, x, -108, -224, 14, 586, 14, enamel);
  label(g, 'S C A Y L E', 196, 199, -189, 395, 76, '#151c22', '#e7e1d7');
  // A roller turns by belt displacement divided by radius.
  return (t) => rollers.forEach((r) => r.rotation.set((258 * t) / 12, 0, rad / 2));
}
function timepiece(g) {
  displayStand(g, 306, 538);
  const rim = group(g, 306, 60, -59);
  disk(rim, 0, 0, 0, 292, 84, brass);
  disk(rim, 0, 0, 41, 270, 9, ivory);
  disk(rim, 0, 0, 47, 211, 8, 0x472517);
  ring(rim, 0, 0, 49, 272, 9, gold);
  ring(rim, 0, 0, 52, 210, 4, gold);
  for (let j = 1; j <= 12; j++) {
    const a = (j * rad) / 6;
    label(rim, String(j), 240 * Math.sin(a), 240 * Math.cos(a), 49, 53, 43, null, '#2c1711', 0.84);
  }
  const gears = [];
  for (const [x, y, r] of [
    [-105, 58, 77],
    [-30, -63, 71],
    [-93, -141, 35],
    [35, 92, 67],
    [6, 20, 21],
  ]) {
    const gear = group(rim, x, y, 55);
    ring(gear, 0, 0, 0, r * 0.82, 7, brass);
    disk(gear, 0, 0, 3, 14, 7, gold);
    for (let i = 0; i < 18; i++) {
      const spoke = group(gear);
      spoke.rotation.z = (i * rad) / 9;
      block(spoke, 0, r * 0.93, 0, r * 0.17, r * 0.21, 11, brass);
      if (i % 3 === 0) block(spoke, 0, r * 0.45, 0, 9, r * 0.83, 12, gold);
    }
    gears.push(gear);
  }
  return (t) => gears.forEach((gear, i) => (gear.rotation.z = (i % 2 ? 1 : -1) * t * 2.7));
}
function lab(g) {
  base(g, 343, 883, 660, 0x426071);
  const room = group(g, 343, -277, -198);
  slab(room, 0, 198, -29, 751, 402, 57, 0x6a899a);
  for (let i = -2; i <= 2; i++) {
    slab(room, i * 139, 339, 46, 132, 98, 85, 0xbdced1, 3);
    block(room, i * 139, 306, 90, 31, 4, 6, enamel);
  }
  block(room, 0, 279, 70, 710, 6, 43, lit(0x9bfff9));
  slab(room, 0, 69, 94, 711, 119, 165, 0x699899);
  for (let i = -3; i <= 3; i++) slab(room, i * 98, 69, 180, 89, 102, 12, ivory, 3);
  slab(room, 0, 135, 105, 734, 13, 201, 0xdee3e5);
  for (let i = 0; i < 14; i++) {
    const x = -311 + i * 19;
    mesh(
      room,
      new T.CylinderGeometry(8, 8, 52 + (i % 3) * 13, 16),
      finish(i % 2 ? 0x417cb1 : 0x66ccbf, 0.37),
      x,
      166,
      133,
    );
    block(room, x, 194 + ((6 * i) % 18), 133, 16, 9, 17, 0xeeeeee);
  }
  slab(g, 446, 44, -16, 179, 103, 34, ink, 8);
  label(g, 'E U P R Y', 446, 124, -34, 173, 39, '#14283a', '#7fffe8');
  for (const k of [-1, 1]) {
    block(g, 345 + k * 381, -52, 44, 12, 458, 14, 0x608e95);
    block(g, 345 + k * 381, 177, -49, 17, 13, 293, 0x9ae6ed);
  }
  const robot = group(g, 219, -247, 101);
  mesh(robot, new T.CylinderGeometry(69, 83, 56, 30), finish(enamel));
  const arm = group(robot, 0, 34, 0);
  slab(arm, 0, 79, 0, 41, 169, 44, ivory, 12);
  const elbow = group(arm, 0, 160, 0);
  disk(elbow, 0, 0, 0, 32, 54, enamel);
  slab(elbow, 79, 0, 0, 162, 28, 30, 0xeddfaa);
  const pipette = group(elbow, 158, 0, 0);
  block(pipette, 0, -29, 0, 19, 66, 20, 0xe7d999);
  block(pipette, 0, -80, 0, 5, 40, 5, 0xb5e1f3);
  const lamp = glow(g, 400, 0, 10, 465, 320, 0x66ffff, 0.11);
  return (t) => {
    arm.rotation.z = 1.16 - 1.42 * ease(t, 0.15, 0.86);
    elbow.rotation.z = -arm.rotation.z + 0.4 * Math.sin(t * rad);
    pipette.rotation.z = -elbow.rotation.z - arm.rotation.z;
    lamp.material.opacity = 0.1 + 0.16 * Math.sin(t * rad);
  };
}
function dawn(g) {
  base(g, 235, 1051, 501);
  // A scale model of the same workspace completes the loop.
  const miniature = group(g, 73, -134, 0);
  miniature.scale.setScalar(0.43);
  terminal(miniature);
  const stand = group(g, -94, -273, 9);
  slab(stand, 0, 66, 0, 246, 136, 137, 0x874624);
  slab(stand, 0, 103, 63, 254, 51, 48, 0x103582);
  label(stand, 'REMA 1000', 0, 104, 89, 198, 45, '#122c72', '#fff', 0.78);
  for (let i = 0; i < 4; i++)
    block(stand, -90 + i * 61, 37, 70, 53, 64, 5, lit(i === 1 ? 0x2a455b : 0xde9f50));
  const clock = group(g, 548, -135, 0);
  disk(clock, 0, 0, 0, 132, 42, gold);
  disk(clock, 0, 0, 24, 118, 9, enamel);
  block(clock, 0, 42, 30, 5, 82, 4, ivory);
  block(clock, 34, 0, 30, 68, 6, 5, ivory);
  const phone = group(g, 420, -172, 139);
  phone.rotation.z = -0.19;
  slab(phone, 0, 0, 0, 105, 192, 19, ink, 11);
  label(phone, '06:12', 0, 11, 10, 92, 96, '#23414e', '#ffe0ac', 0.33);
  const jet = plane(g);
  jet.scale.setScalar(0.59);
  jet.position.set(152, 74, 1);
  jet.rotation.set(0.42, -0.49, 0.21);
  block(g, 153, 16, -14, 6, 117, 6, brass);
  for (const x of [482, 617]) slab(g, x, -228, -13, 15, 113, 23, brass);
  label(
    g,
    'C O P E N H A G E N     /     0 6 : 1 2',
    217,
    -299,
    253,
    477,
    46,
    '#392718',
    '#ffe3a2',
  );
  for (const [id, x, y, z] of [
    ['desk', 214, -103, 14],
    ['airport', 149, 90, 20],
    ['vigo', -89, -216, 96],
    ['clock', 553, -104, 40],
    ['outcall', 411, -205, 169],
  ]) {
    group(g, x, y, z).name = 'return-' + id;
  }
}
export function buildModel(g, index) {
  return [
    terminal,
    keys,
    airport,
    market,
    compass,
    (r) => displayStand(r, 259, 719),
    warehouse,
    timepiece,
    (r) => displayStand(r, 301, 619),
    (r) => displayStand(r, 240, 600),
    (r) => displayStand(r, 281, 346),
    lab,
    dawn,
  ][index](g);
}
