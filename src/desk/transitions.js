import { lens, last } from './timeline.js';
import * as T from 'three';
import { group, mesh, finish, glow } from './kit.js';
import { spacing, lit, footprint } from './studio.js';

// The lens and orbit at each end of a bridge are exactly the adjoining
// poses. No switch of camera, world, clipping plane or background.
export function track(camera, state, width, height) {
  const { from, travel, cut } = state;
  const a = cut > 0 ? 1 : travel;
  const b = Math.min(last, from + 1);
  const first = lens(width, height, from, a, 0),
    second = lens(width, height, b, 0, 0);
  const mix = (x, y) => x + (y - x) * cut;
  const bow = Math.sin(cut * Math.PI);
  const side = from % 2 ? 1 : -1;
  const pitch = mix(0.19 + 0.043 * a, 0.19) + bow * ([0, 4, 8, 11].includes(from) ? 0.22 : 0.084);
  const yaw = side * (0.169 * a * (1 - cut) + 0.14 * bow);
  const distance = 1600 + bow * (first.stacked ? 690 : 330);
  const position = from + cut;
  const focusX = mix(first.x + first.w / 2, second.x + second.w / 2);
  const focusY = mix(first.y + first.h / 2, second.y + second.h / 2);
  const w = mix(first.w, second.w),
    h = mix(first.h, second.h);
  const x = focusX - w / 2,
    y = focusY - h / 2;
  camera.setViewOffset(1672, 941, x, y, w, h);
  camera.rotation.set(-pitch, yaw, 0, 'YXZ');
  camera.position.set(0, 0, distance).applyQuaternion(camera.quaternion);
  camera.position.x += position * spacing;
  return { view: { x, y, w, h, stacked: first.stacked }, position };
}

// A folded note glides across the intervening desk. Its travel, bank and
// reflection all scrub backwards with the camera. The two sides of each
// fold catch different highlights as the nose rises.
export function paperFlight(parent) {
  const plane = group(parent),
    gold = finish(0xb86725, 0.45, 0.34);
  const page = finish(0xffdf9a, 0.12, 0.43);
  page.side = gold.side = T.DoubleSide;
  const nose = [99, 0, 0];
  for (const k of [-1, 1]) {
    const creases = [
      [-66, -27, 0],
      [-60, 0, 12 * k],
      [-95, 11, 77 * k],
      [-87, 19, 80 * k],
    ];
    for (let i = 0; i < 3; i++) {
      const geo = new T.BufferGeometry();
      geo.setAttribute(
        'position',
        new T.Float32BufferAttribute([...nose, ...creases[i], ...creases[i + 1]], 3),
      );
      geo.computeVertexNormals();
      mesh(plane, geo, i === 1 ? page : gold).castShadow = true;
    }
  }
  const pulse = glow(plane, 93, 0, 4, 91, 91, 0xff950c, 0.6);
  mesh(plane, new T.SphereGeometry(3, 10, 8), lit(0xffebad), 95, 0, 0);
  const shade = footprint(parent, 0, 576, 404, 120);
  return (position, t) => {
    const rise = Math.sin(t * Math.PI);
    plane.position.set(
      position * spacing + 190 + 92 * Math.sin(t * 2 * Math.PI),
      -306 + 464 * rise,
      576 + 65 * rise,
    );
    plane.rotation.set(
      0.34 + 0.68 * Math.sin(t * 6.28),
      -0.45 + 0.69 * rise,
      0.73 * Math.cos(t * Math.PI) * rise,
    );
    pulse.material.opacity = 0.4 + 0.53 * rise;
    shade.position.x = plane.position.x;
    shade.material.opacity = 0.86 * (1 - rise);
  };
}
