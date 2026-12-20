import * as T from 'three';
import { paint } from './kit.js';

// Dust catches the lamp as the camera travels. It moves only with the scroll
// coordinate. Reversing the scene restores the same particle positions.
export function atmosphere(parent) {
  const { map } = paint(48, 48, (g) => {
    const light = g.createRadialGradient(24, 24, 0, 24, 24, 24);
    light.addColorStop(0, '#ffecb7');
    light.addColorStop(0.21, '#ffd7a166');
    light.addColorStop(1, '#ffbf8700');
    g.fillStyle = light;
    g.fillRect(0, 0, 48, 48);
  });
  const geometry = new T.BufferGeometry();
  const points = [];
  for (let i = 0; i < 175; i++)
    points.push(((i * 361.73) % 1550) - 694, ((i * 183.211) % 800) - 400, ((i * 23.4) % 698) + 30);
  geometry.setAttribute('position', new T.Float32BufferAttribute(points, 3));
  const dust = new T.Points(
    geometry,
    new T.PointsMaterial({
      map,
      size: 14,
      opacity: 0.58,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  );
  parent.add(dust);
  return (state) => {
    const p = state.from + state.phase;
    dust.position.set(Math.sin(p) * 44, Math.cos(p * 1.3) * 42, Math.sin(p * 2) * 43);
    dust.rotation.z = 0.14 * p;
    dust.material.opacity = 0.52 * Math.cos(state.cut * Math.PI) ** 2;
  };
}
