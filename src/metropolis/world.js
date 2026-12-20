import { setup, geometry } from './kit.js';
import { fleet } from './travel.js';
import { streets } from './streets.js';
import { venues } from './venues.js';
import { ease, mix, clamp } from './story.js';
function interiorView(s) {
  return [110, 482, 533].reduce((a, b) => a + ease(s, b - 1, b + 3) - ease(s, b + 6, b + 10), 0);
}
export function create(canvas, fail) {
  const { scene, camera, resize, draw, dispose } = setup(canvas, fail),
    k = geometry();
  const update = [streets(scene, k), venues(scene, k), fleet(scene, k)];
  const map = document.getElementById('radar').getContext('2d');
  function radar({ x, s, h }) {
    map.fillStyle = '#377b86';
    map.fillRect(0, 0, 240, 240);
    map.save();
    map.translate(120, 146);
    const scale = mix(4.5, 1.28, h / 34);
    map.scale(scale, scale);
    map.translate(-x, s);
    for (const [a, b] of [
      [-39, 268],
      [455, 581],
    ]) {
      map.fillStyle = '#4b4d51';
      map.fillRect(-28, -b, 56, b - a);
      map.fillStyle = '#989583';
      map.fillRect(-4, -b, 8, b - a);
      for (let j = a + 6; j < b; j += 16) {
        map.fillStyle = '#747879';
        map.fillRect(-26, -j, 18, 12);
        map.fillRect(8, -j, 18, 12);
        map.fillStyle = '#969381';
        map.fillRect(-27, -j - 3, 54, 1.9);
      }
    }
    map.strokeStyle = '#ffbf38';
    map.lineWidth = 4 / scale;
    map.lineJoin = 'round';
    map.beginPath();
    for (const [a, b] of [
      [6, 0],
      [6, 42],
      [5, 46],
      [5, 100],
      [6, 105],
      [6, 130],
      [2, 136],
      [2, 257],
      [26, 346],
      [26, 370],
      [2, 468],
      [6, 477],
      [6, 545],
    ])
      map.lineTo(a, -b);
    map.stroke();
    for (const a of [18, 46, 100, 130, 193, 257, 366, 468, 500, 525, 545]) {
      map.fillStyle = '#fff9db';
      map.beginPath();
      map.arc(a < 130 || a > 468 ? 6 : a === 366 ? 26 : 2, -a, 5 / scale, 0, Math.PI * 2);
      map.fill();
    }
    map.restore();
    map.fillStyle = 'white';
    map.strokeStyle = '#1d2534';
    map.lineWidth = 4;
    map.beginPath();
    map.moveTo(120, 124);
    map.lineTo(137, 162);
    map.lineTo(120, 155);
    map.lineTo(103, 162);
    map.closePath();
    map.stroke();
    map.fill();
  }
  return {
    dispose,
    draw(state) {
      const portrait = resize(),
        { p, x, s, h, pedal, seat, pilot } = state;
      update.forEach((fn) => fn(state));
      const overhead = ease(h, 0, 32);
      const air = ease(p, 5.83, 6.09) - ease(p, 7.79, 8.07);
      // A shoulder camera arcs past parked vehicles and pulls back for flight.
      const exitBike = ease(p, 2.88, 3.01) - ease(p, 3.17, 3.32);
      const exitCar = ease(p, 5.6, 5.74) - ease(p, 5.85, 5.93);
      const exitHeli = ease(p, 7.8, 8.04) - ease(p, 8.28, 8.39);
      const behind = portrait ? 4.7 : 4.15;
      const approaching =
        ease(s, 95, 101) -
        ease(s, 121, 127) +
        ease(s, 467, 472) -
        ease(s, 493, 499) +
        ease(s, 521, 526);
      const offset = portrait ? 0.24 : 0.56;
      const boom = behind + pedal * 1.14 + seat * 3.23 + air * 9.88 + overhead * 4;
      const slide = exitBike * 0.72 + exitCar * 1.32 + exitHeli * 1.13;
      const height = 2.14 + 0.43 * pedal + 1.18 * seat + air * 3.44 + overhead * 5.61;
      const side = Math.sin(p * 2.35) * 0.38 * (1 - seat) * (1 - pilot) + state.yaw * 1.35;
      camera.position.set(
        x + offset + side + slide + air * Math.sin(p * 4) * 4.66,
        h + height,
        -s + boom,
      );
      const reveal = interiorView(s);
      camera.lookAt(
        x -
          (portrait ? 0.29 : 0.46) +
          side * 0.4 +
          approaching * (portrait ? 0.68 : 0.53) +
          reveal * (portrait ? 0.36 : 0.62),
        h +
          (portrait ? 0.92 : 1.19) +
          approaching * 0.193 +
          seat * 0.06 +
          air * 1.07 -
          overhead * 10.83,
        -s - 1.6 - seat * 1.98 - air * 3.62 - overhead * 7,
      );
      camera.fov = (portrait ? 76 : 54) + 4 * seat + air * 4;
      camera.setViewOffset(1000, 1000, 0, portrait ? 72 : 0, 1000, 1000);
      camera.aspect = canvas.clientWidth / canvas.clientHeight;
      camera.updateProjectionMatrix();
      scene.fog.density = mix(0.012, 0.006, clamp(h / 34));
      draw(x, s, h);
      radar(state);
    },
  };
}
