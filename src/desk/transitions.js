import { block, group, finish, rad } from './kit.js';
import { fold } from './paper.js';

export function transition(parent, index) {
  if ([1, 2, 7].includes(index)) return fold(parent, index);
  // Build moving scenery in local frame units at a fixed distance from the lens.
  // The cut happens behind an opaque surface, avoiding blended or warped photos.
  const mount = group(parent);
  const draw = [
    keys,
    null,
    null,
    iris,
    iris,
    carton,
    iris,
    null,
    shutters,
    shutters,
    iris,
    shutters,
  ][index](mount, index);
  return (t, view) => {
    const ratio = 0.15;
    mount.position.set(
      (view.x + view.w / 2 - 836) * ratio,
      (470.5 - view.y - view.h / 2) * ratio,
      1600 * (1 - ratio),
    );
    const radius = ratio * Math.hypot(view.w, view.h) * 0.5;
    mount.scale.set(radius, radius, Math.min(175, radius));
    draw(t);
  };
}
function keys(parent) {
  const row = group(parent);
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 0.503;
    block(row, x, 0, 0, 0.502, 2.4, 0.15, 0x4c3021, 0.028);
    block(row, x, 0, 0.07, 0.45, 2.4, 0.13, 0x221814, 0.036);
    block(row, x, 0, 0.136, 0.013, 2.39, 0.015, 0xffae51);
  }
  block(row, 0, 0, -0.08, 2.6, 2.4, 0.02, 0x170e09);
  return (t) => {
    row.rotation.z = 0.21;
    row.position.y = (t - 0.5) * 5.8;
    row.rotation.x = Math.cos(t * rad) * 0.45;
  };
}
// A macro lens closes and reopens as we change scale. The broad tails
// of the blades overlap outside the aperture, never crossing its centre at rest.
function iris(parent, index) {
  const blades = [];
  const lab = index === 10;
  for (let i = 0; i < 12; i++) {
    const arm = group(parent);
    arm.rotation.z = (i * rad) / 6;
    const blade = group(arm);
    const metal = finish(lab ? 0x183134 : 0x282222, 0.65, 0.36);
    block(blade, 1.4, 0, 0, 2.8, 1.4, 0.018, metal, 0.008);
    block(blade, 0.012, 0, 0.013, 0.022, 1.4, 0.01, lab ? 0x65bcbf : 0xc29256);
    blades.push(blade);
  }
  return (t) => {
    const f = Math.sin(t * rad);
    parent.rotation.z = (index % 2 ? -1 : 1) * t * 1.35;
    blades.forEach((blade, i) => {
      blade.position.set(1.48 - 1.6 * f, 0, i * 0.003);
      blade.rotation.set(0.16, 0.01, 0.4);
    });
  };
}
function carton(parent) {
  const lids = [];
  for (const k of [-1, 1]) {
    const flap = group(parent);
    block(flap, k * 0.62, 0, 0, 1.26, 2.8, 0.028, 0x875638);
    block(flap, k * 0.07, 0, 0.015, 0.15, 2.8, 0.01, 0x4c2715);
    for (let i = -1; i <= 1; i++)
      block(flap, k * 0.31, i * 0.071, 0.02, 0.168, 0.02, 0.01, 0x351b0b);
    lids.push({ k, flap });
  }
  return (t) => {
    parent.rotation.z = (t - 0.5) * 0.81;
    for (const { k, flap } of lids) {
      flap.rotation.y = k * (t - 0.5) * 1.5;
      flap.position.x = k * 1.68 * (1 - Math.sin(t * rad));
    }
  };
}
function shutters(parent, index) {
  const bars = [];
  for (let i = 0; i < 8; i++) {
    const bar = group(parent, 0, (i - 3.5) * 0.29, 0);
    block(bar, 0, 0, 0, 2.38, 0.298, 0.05, index === 11 ? 0x5b3922 : 0x152432);
    block(bar, 0, 0.137, 0.03, 2.38, 0.009, 0.007, index === 11 ? 0xf9bd69 : 0x799291);
    bars.push(bar);
  }
  return (t) => {
    parent.rotation.z = index === 8 ? -0.16 : index === 9 ? 0.19 : 0;
    bars.forEach((bar, i) => {
      const offset = (t - 0.5) * 2;
      bar.position.x = (i % 2 === 0 ? -1 : 1) * 3 * offset * Math.abs(offset);
      bar.rotation.x = offset * 0.68;
    });
  };
}
