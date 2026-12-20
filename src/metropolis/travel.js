import { PI, group, white, glass, rubber, ink } from './kit.js';
import { mix, ease, clamp } from './story.js';
const sides = [-1, 1],
  orange = 0xff521a,
  denim = 0x203045,
  coat = 0x06746e,
  skin = 0xb36a44;
export function traveller(scene, k) {
  const { ball, box, cyl, rod, sign, shadow, pack } = k;
  const root = group(scene),
    body = group(root),
    core = group(body);
  ball(core, 0, 0.25, 0, 0.5, 0.68, 0.34, coat);
  cyl(core, 0, 0.16, 0, 0.44, 0.28, 0.325, coat);
  ball(core, 0, 0.44, 0, 0.59, 0.22, 0.355, coat);
  cyl(core, 0, 0.56, 0, 0.16, 0.17, 0.16, skin);
  ball(core, 0, 0.715, -0.015, 0.288, 0.344, 0.298, skin);
  ball(core, 0, 0.774, 0.016, 0.312, 0.313, 0.32, 0x392937);
  ball(core, 0, 0.834, 0.0, 0.335, 0.203, 0.338, 0xf84423);
  ball(core, 0, 0.813, -0.122, 0.336, 0.046, 0.33, 0xea3619);
  ball(core, 0, 0.48, 0.12, 0.43, 0.183, 0.263, 0x074154);
  for (const q of sides) {
    ball(core, 0.132 * q, 0.69, -0.02, 0.054, 0.078, 0.052, skin);
    rod(core, [q * 0.155, 0.5, 0.04], [q * 0.149, 0.192, 0.19], 0.078, ink);
  }
  box(core, 0, 0.251, 0.212, 0.343, 0.387, 0.18, orange);
  ball(core, 0, 0.416, 0.212, 0.343, 0.17, 0.185, orange);
  box(core, 0, 0.15, 0.317, 0.302, 0.13, 0.06, 0xc5331e);
  box(core, 0, 0.225, 0.32, 0.31, 0.023, 0.04, ink);
  box(core, 0, 0.357, 0.308, 0.112, 0.084, 0.013, white);
  sign(core, 0, 0.358, 0.317, 0.105, 0.07, 'MT', '#f9edd2', '#1e3840');
  pack(core);
  const hip = ball(body, 0, 0, 0, 0.419, 0.253, 0.309, denim);
  const limbs = sides.map((q) => {
    const leg = group(body, q * 0.122, 0, 0),
      shin = group(leg, 0, -0.443, 0),
      shoe = group(shin, 0, -0.443, 0);
    for (const [a, width, color] of [
      [leg, 0.19, denim],
      [shin, 0.152, 0x263e56],
    ]) {
      cyl(a, 0, -0.22, 0, width, 0.433, width, color);
      ball(a, 0, -0.435, 0, width, width, width, color);
    }
    ball(shoe, 0, -0.014, -0.048, 0.182, 0.153, 0.31, 0xec5629);
    box(shoe, 0, -0.061, -0.053, 0.177, 0.058, 0.308, white);
    const arm = group(core, q * 0.246, 0.413, 0),
      wrist = group(arm, 0, -0.301, 0);
    cyl(arm, 0, -0.15, 0, 0.151, 0.3, 0.15, coat);
    ball(arm, 0, -0.3, 0, 0.155, 0.152, 0.151, coat);
    cyl(wrist, 0, -0.14, 0, 0.134, 0.28, 0.134, coat);
    ball(wrist, 0, -0.322, 0, 0.108, 0.157, 0.111, skin);
    return (angle, bike, run, bounce, crank, walking) => {
      const a = angle + (q > 0 ? PI : 0),
        b = crank + (q > 0 ? PI : 0);
      const swing = Math.sin(a) * walking;
      const footHeight = 0.09 + Math.max(0, Math.cos(a)) ** 2 * (0.19 + run * 0.26) * walking;
      const bottom = mix(footHeight, 0.42 + 0.169 * Math.cos(b), bike);
      const z = mix(swing * (0.31 + 0.139 * run), -0.13 + 0.169 * Math.sin(b), bike);
      const reach = Math.max(0.15, bounce - bottom),
        bend = Math.acos(clamp(Math.hypot(reach, z) / 0.886));
      leg.rotation.x = Math.atan2(-z, reach) + bend;
      shin.rotation.x = -2 * bend;
      shoe.rotation.x =
        -leg.rotation.x - shin.rotation.x - 0.26 * Math.max(0, Math.cos(a)) * walking;
      arm.rotation.x = mix(-0.27 + swing * (0.53 + 0.35 * run), 0.32, bike);
      wrist.rotation.x = mix(0.43 + run * 0.64, 0.77, bike);
      arm.rotation.z = q * 0.075;
    };
  });
  const shade = shadow(root, 0, 0.012, 0, 1.3, 1.8);
  return ({ s, x, p, pedal, seat, pilot, yaw }) => {
    root.visible = seat < 0.64 && pilot < 0.58;
    const run = ease(p, 0.94, 1.08) - ease(p, 1.76, 1.89) + ease(p, 8.94, 9.12) - ease(p, 9.88, 10);
    const walking = (1 - pedal) * (1 - seat) * (1 - pilot) * (1 - ease(p, 10.92, 11));
    const stride =
      2 *
      PI *
      (s / 1.49 +
        (Math.max(0, Math.min(28, s - 18)) + Math.max(0, Math.min(25, s - 500))) *
          (1 / 2.39 - 1 / 1.49));
    const bounce = 0.907 + (0.035 + 0.036 * run) * Math.cos(2 * stride) * walking + pedal * 0.092;
    root.position.set(x, 0, -s);
    root.rotation.y = yaw;
    root.rotation.z = pedal * yaw * 0.34;
    body.position.y = bounce - 0.64 * ease(seat, 0, 0.49) + 0.13 * pilot;
    core.rotation.x = -0.06 - 0.16 * run - 0.32 * pedal;
    core.rotation.y = 0.108 * Math.sin(stride) * walking;
    body.rotation.y = 0.78 * (Math.sin(seat * PI) + Math.sin(pilot * PI));
    hip.rotation.z = Math.sin(stride) * 0.047 * walking;
    shade.visible = walking > 0.12;
    for (const pose of limbs) pose(stride, pedal, run, bounce, (s - 46) / 0.34 / 2.45, walking);
  };
}
export function bicycle(scene, k) {
  const { box, rod, cyl, sign, shadow } = k;
  const root = group(scene, 4.98, 0, -46),
    wheels = [];
  for (const z of [-0.7, 0.45]) {
    const wheel = group(root, 0, 0.34, z);
    wheels.push(wheel);
    cyl(wheel, 0, 0, 0, 0.68, 0.052, 0.68, rubber).rotation.z = PI / 2;
    for (const q of sides) {
      cyl(wheel, q * 0.028, 0, 0, 0.604, 0.008, 0.604, 0x647781).rotation.z = PI / 2;
      for (let j = 0; j < 7; j++) {
        const a = (PI * j) / 7;
        rod(
          wheel,
          [q * 0.04, 0.3 * Math.sin(a), 0.3 * Math.cos(a)],
          [q * 0.04, -0.3 * Math.sin(a), -0.3 * Math.cos(a)],
          0.011,
          white,
        );
      }
    }
    k.pack(wheel);
  }
  const fixed = group(root);
  for (const [y, z, Y, Z] of [
    [0.34, 0.45, 0.34, -0.13],
    [0.34, 0.45, 0.85, 0],
    [0.34, -0.13, 0.91, 0.01],
    [0.34, -0.13, 0.78, -0.56],
    [0.78, -0.56, 0.74, 0],
    [0.34, -0.7, 1.1, -0.53],
  ]) {
    rod(fixed, [0, y, z], [0, Y, Z], 0.051, 0xff4332);
  }
  rod(fixed, [-0.3, 1.096, -0.53], [0.3, 1.096, -0.53], 0.037, ink);
  box(fixed, 0, 0.89, 0, 0.215, 0.056, 0.231, ink);
  box(fixed, 0, 0.765, 0.43, 0.182, 0.049, 0.46, ink);
  box(fixed, 0, 0.74, 0.66, 0.102, 0.069, 0.037, 0xff1225);
  box(fixed, 0, 1, -0.75, 0.39, 0.27, 0.25, 0xe89c43);
  sign(fixed, 0, 1, -0.62, 0.35, 0.192, 'CPH', '#913728', '#ffe986');
  k.pack(fixed);
  shadow(root, 0, 0.013, -0.1, 0.8, 2.1);
  return ({ s, x, yaw }) => {
    const d = clamp((s - 46) / 54) * 54;
    root.position.z = -46 - d;
    root.position.x = d > 0 && d < 54 ? x : 4.98;
    root.rotation.y = d > 0 && d < 54 ? yaw : 0;
    root.rotation.z = root.rotation.y * 0.34;
    wheels.forEach((w) => (w.rotation.x = -d / 0.34));
  };
}
export function car(root, k, paint, player = false) {
  const { box, ball, cyl, sign, pack, shadow } = k;
  const chassis = group(root);
  box(chassis, 0, 0.575, 0, 1.94, 0.584, 4.12, paint);
  box(chassis, 0, 0.836, -0.07, 1.81, 0.215, 3.8, paint);
  box(chassis, 0, 1.083, 0.22, 1.63, 0.526, 2.18, glass);
  box(chassis, 0, 1.107, -0.872, 1.67, 0.67, 0.12, glass).rotation.x = 0.64;
  box(chassis, 0, 1.123, 1.287, 1.67, 0.63, 0.124, glass).rotation.x = -0.59;
  box(chassis, 0, 1.412, 0.2, 1.71, 0.12, 1.94, paint);
  box(chassis, 0, 0.43, 0, 1.961, 0.183, 4.18, ink);
  for (const q of sides) {
    box(chassis, q * 0.8, 1.16, 0.19, 0.071, 0.456, 0.107, rubber);
    box(chassis, q * 0.923, 0.989, -0.815, 0.26, 0.132, 0.197, paint);
    box(chassis, q * 0.652, 0.725, 2.065, 0.51, 0.159, 0.05, 0xfb1035);
    box(chassis, q * 0.65, 0.75, -2.066, 0.53, 0.127, 0.05, 0xfff9d5);
    box(chassis, q * 0.721, 0.939, 1.68, 0.083, 0.211, 0.12, ink);
    for (const z of [-1.34, 1.34]) {
      cyl(chassis, q * 0.923, 0.366, z, 0.727, 0.214, 0.727, rubber).rotation.z = PI / 2;
      cyl(chassis, q * 1.037, 0.366, z, 0.493, 0.018, 0.493, 0xaabaca).rotation.z = PI / 2;
      cyl(chassis, q * 1.05, 0.366, z, 0.297, 0.022, 0.297, ink).rotation.z = PI / 2;
    }
    ball(chassis, q * 0.62, 0.32, 2.063, 0.17, 0.151, 0.161, 0x877363);
  }
  if (player) {
    box(chassis, 0, 1.036, 1.72, 1.901, 0.056, 0.268, ink);
    for (const q of sides) box(chassis, q * 0.24, 0.956, 1.727, 0.203, 0.021, 0.542, ink);
    sign(chassis, 0, 0.593, 2.08, 0.67, 0.168, 'MT  20 12', '#ffefd7', '#182c43');
  }
  shadow(root, 0, 0.015, 0, 3.34, 5.78);
  pack(chassis);
  if (player) {
    const door = group(root, 0.952, 0, -0.906);
    box(door, 0, 0.653, 0.685, 0.084, 0.524, 1.35, paint);
    box(door, 0, 1.113, 0.685, 0.055, 0.447, 1.31, glass);
    box(door, 0, 1.36, 0.685, 0.071, 0.064, 1.352, paint);
    box(door, 0.05, 0.79, 1.104, 0.065, 0.058, 0.242, ink);
    pack(door);
    return (seat) => (door.rotation.y = 1.124 * Math.sin(PI * seat));
  }
}
export function helicopter(scene, k) {
  const { box, ball, cyl, rod, sign, pack, shadow } = k;
  const root = group(scene),
    hull = group(root),
    rotor = group(root, 0, 3.12, 0),
    tail = group(root, 0.19, 2.25, 5.79);
  ball(hull, 0, 1.52, -0.32, 2.53, 2.19, 4.59, 0xff5d24);
  ball(hull, 0, 1.67, -1.06, 2.43, 1.79, 3.46, glass);
  ball(hull, 0, 2.46, 0.02, 1.55, 0.76, 2.84, white);
  rod(hull, [0, 1.62, 1], [0, 2.13, 5.94], 0.482, 0xe14727);
  box(hull, 0, 2.357, 5.82, 0.149, 1.974, 0.761, orange).rotation.x = 0.358;
  box(hull, 0, 2.014, 4.86, 2.73, 0.11, 0.632, white);
  for (const q of sides) {
    for (const z of [-1.14, 0.91]) rod(hull, [q * 0.69, 0.92, z], [q * 1.13, 0.16, z], 0.086, ink);
    rod(hull, [q * 1.13, 0.1, 1.719], [q * 1.13, 0.1, -1.96], 0.161, ink);
    rod(hull, [q * 1.13, 0.1, -1.96], [q * 1.13, 0.42, -2.31], 0.16, ink);
    box(hull, q * 1.193, 1.58, -0.35, 0.055, 0.888, 1.73, glass);
    box(hull, q * 1.231, 1.58, -0.43, 0.052, 0.93, 0.091, white);
    cyl(hull, q * 0.598, 2.33, 1.033, 0.352, 0.697, 0.352, ink).rotation.x = PI / 2;
  }
  sign(hull, 0, 1.48, 1.989, 1.089, 0.384, 'MT • 01', '#182839', '#ffedd3');
  cyl(hull, 0, 2.77, 0, 0.231, 0.824, 0.231, ink);
  for (let j = 0; j < 2; j++) {
    const g = group(rotor);
    g.rotation.y = (j * PI) / 2;
    box(g, 0, 0, 0, 0.27, 0.073, 11, ink);
    for (const q of sides) box(g, 0, 0, q * 5.31, 0.28, 0.079, 0.376, white);
  }
  box(tail, 0, 0, 0, 0.075, 1.766, 0.142, ink);
  box(tail, 0, 0, 0, 0.076, 0.142, 1.766, ink);
  pack(hull);
  pack(rotor);
  const shade = shadow(scene, 1.9, 0.108, -257, 7, 9);
  return ({ s, p, x, h }) => {
    const z = Math.max(257, Math.min(468, s));
    const flying = p >= 6 && p <= 7.82;
    root.position.set(flying ? x : 1.9, h + 0.096, -z);
    // Keep the landing gear grounded before takeoff and after touchdown.
    root.rotation.y = -0.31 * Math.sin((p - 6.12) * 5) * ease(h, 0, 15);
    root.rotation.z = 0.165 * Math.sin((p - 6.12) * 5) * ease(h, 0, 15);
    hull.rotation.x = -0.12 * ease(h, 1, 25);
    rotor.rotation.y = clamp((p - 5.89) / 2.05) * 338;
    tail.rotation.x = -rotor.rotation.y * 2.7;
    shade.position.z = -z;
    shade.visible = h < 3;
  };
}
export function fleet(scene, k) {
  const hero = traveller(scene, k),
    bike = bicycle(scene, k),
    heli = helicopter(scene, k);
  const auto = group(scene);
  const door = car(auto, k, 0xffa316, true);
  return (state) => {
    hero(state);
    bike(state);
    heli(state);
    door(state.seat);
    const driving = state.s > 136 && state.s < 246;
    auto.rotation.y = driving ? state.yaw : 0;
    auto.position.set(driving ? state.x : 1.9, 0, -Math.min(246, Math.max(136, state.s)));
  };
}
