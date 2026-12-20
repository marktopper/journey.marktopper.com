import * as T from 'three';
import { insideAirport, storefrontZone } from './work.js';
import { center } from './road.js';

// Shared falloff for the lanterns and the pool of light below each one.
export function lights(scene) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const gradient = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, '#fff');
  gradient.addColorStop(0.24, 'rgba(255,255,255,.52)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gradient;
  g.fillRect(0, 0, 64, 64);
  const texture = new T.CanvasTexture(c);
  const mesh = new T.PlaneGeometry();
  function make(color) {
    const material = new T.MeshBasicMaterial({
      map: texture,
      color,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const pool = new T.Mesh(mesh, material);
    scene.add(pool);
    return pool;
  }
  const beam = make(0xffda94);
  beam.rotation.x = -Math.PI / 2;
  beam.scale.set(3.9, 8, 1);
  const lamps = Array.from({ length: 6 }, () => [make(0xff8030), make(0xff9140)]);
  return (s, night) => {
    beam.visible = night;
    beam.position.set(center(s + 3.1) + 0.48, 0.018, -s - 3.1);
    beam.material.opacity = 0.29;
    for (let i = 0; i < lamps.length; i++) {
      const index = Math.max(0, Math.floor((s - 4) / 8)) + i;
      const at = index * 8 + 4;
      const [halo, pool] = lamps[i];
      const side = index % 2 ? 1 : -1;
      const x = center(at) + side * 2.65;
      const alpha =
        index % 4 === 0 ||
        insideAirport(at) ||
        insideAirport(at + 4) ||
        (side < 0 && storefrontZone(at))
          ? 0
          : Math.min(1, Math.max(0, (40 - at + s) / 14));
      halo.material.opacity = alpha * (night ? 0.83 : 0.44);
      halo.position.set(x, 3.54, -at + 0.31);
      halo.scale.setScalar(2.6);
      pool.material.opacity = alpha * (night ? 0.34 : 0.17);
      pool.position.set(x, 0.081, -at);
      pool.rotation.x = -Math.PI / 2;
      pool.scale.set(5, 6, 1);
    }
  };
}
