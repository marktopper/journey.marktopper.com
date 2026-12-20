import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export const gold = 0xcb8840,
  ivory = 0xefd5a2,
  ink = 0x171516;
export const rad = Math.PI;
export function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geometry, material);
  parent.add(m);
  m.position.set(x, y, z);
  return m;
}
export function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}
export const place = (parent, x, y, z = 4) => group(parent, x - 836, 470.5 - y, z);
export function finish(color, metalness = 0.1, roughness = 0.54) {
  return new T.MeshStandardMaterial({ color, roughness, metalness });
}
export function block(parent, x, y, z, w, h, d, color, radius = 0) {
  return mesh(
    parent,
    radius ? new RoundedBoxGeometry(w, h, d, 3, radius) : new T.BoxGeometry(w, h, d),
    color.isMaterial ? color : finish(color),
    x,
    y,
    z,
  );
}
export function disk(parent, x, y, z, r, d, col) {
  const m = mesh(parent, new T.CylinderGeometry(r, r, d, 48), finish(col, 0.68, 0.26), x, y, z);
  m.rotation.x = rad / 2;
  return m;
}
export function ring(parent, x, y, z, r, d, col) {
  return mesh(parent, new T.TorusGeometry(r, d, 10, 64), finish(col, 0.8, 0.25), x, y, z);
}
export function face(parent, x, y, z, w, h, map, lit = true) {
  const m = lit ? new T.MeshBasicMaterial({ map, transparent: true }) : finish(0xffffff);
  m.map = map;
  m.side = T.DoubleSide;
  return mesh(parent, new T.PlaneGeometry(w, h), m, x, y, z);
}
export function paint(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const repaint = (...args) => {
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    draw(ctx, ...args);
    ctx.restore();
    map.needsUpdate = true;
  };
  repaint();
  return { map, repaint };
}
export function text(
  ctx,
  str,
  x,
  y,
  size,
  color = '#ffcb59',
  family = 'sans-serif',
  align = 'center',
) {
  ctx.fillStyle = color;
  ctx.font = 'bold ' + size + 'px ' + family;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
export function glow(parent, x, y, z, w, h, color, opacity = 0.7) {
  const { map } = paint(64, 64, (ctx) => {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, '#fff');
    g.addColorStop(0.26, '#ffffff8a');
    g.addColorStop(1, '#ffffff00');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
  });
  const light = face(parent, x, y, z, w, h, map);
  light.material.color.set(color);
  light.material.blending = T.AdditiveBlending;
  light.material.depthWrite = false;
  light.material.opacity = opacity;
  return light;
}
export function shadow(parent, x, y, z, w, h) {
  const m = glow(parent, x, y, z, w, h, 0x100703, 0.92);
  m.material.blending = T.NormalBlending;
  return m;
}
export function cable(parent, points, r, color, glowing = false) {
  const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
  const geo = new T.TubeGeometry(path, 48, r, 8, false);
  return mesh(
    parent,
    geo,
    glowing ? new T.MeshBasicMaterial({ color }) : finish(color, 0.44, 0.28),
  );
}
// A light pulse follows the path taken by the information in this chapter.
export function signal(parent, points) {
  const path = new T.CatmullRomCurve3(
    points.map(([x, y, z = 6]) => new T.Vector3(x - 836, 470.5 - y, z)),
  );
  const line = mesh(
    parent,
    new T.TubeGeometry(path, 90, 1.35, 6, false),
    new T.MeshBasicMaterial({ color: 0xffc453, transparent: true, opacity: 0.83 }),
  );
  const dot = group(parent);
  glow(dot, 0, 0, 0, 76, 76, 0xff8a15);
  glow(dot, 0, 0, 1, 25, 25, 0xffdd66, 1);
  mesh(dot, new T.SphereGeometry(3.55, 12, 8), new T.MeshBasicMaterial({ color: 0xfff9d3 }));
  return (t) => {
    dot.visible = line.visible = t > 0 && t < 1;
    if (!dot.visible) return;
    dot.position.copy(path.getPointAt(t));
    const end = Math.round(t * 90);
    const start = Math.max(0, end - 21);
    line.geometry.setDrawRange(start * 36, (end - start) * 36);
    line.material.opacity = Math.min(0.85, (1 - t) * 7, t * 7);
  };
}
export function release(root) {
  root.traverse((o) => {
    if (!o.material) return;
    o.geometry.dispose();
    for (const m of [o.material].flat()) {
      m.map?.dispose();
      m.dispose();
    }
  });
  root.removeFromParent();
}
