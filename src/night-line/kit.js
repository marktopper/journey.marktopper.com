import * as T from 'three';
export function group(p, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  p.add(g);
  g.position.set(x, y, z);
  return g;
}
export function add(p, geo, mat, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geo, mat);
  p.add(m);
  m.position.set(x, y, z);
  return m;
}
export const unlit = (color) => new T.MeshBasicMaterial({ color });
export const metal = (color) =>
  new T.MeshStandardMaterial({ color, roughness: 0.43, metalness: 0.22 });
export function box(p, x, y, z, w, h, d, c) {
  return add(p, new T.BoxGeometry(w, h, d), c.isMaterial ? c : metal(c), x, y, z);
}
export function batch(p, geo, mat, items) {
  const mesh = new T.InstancedMesh(geo, mat, items.length);
  const temp = new T.Object3D();
  items.forEach(([x, y, z, w, h, d, c, rotation = 0], i) => {
    temp.position.set(x, y, z);
    temp.scale.set(w, h, d);
    temp.rotation.z = rotation;
    temp.updateMatrix();
    mesh.setMatrixAt(i, temp.matrix);
    mesh.setColorAt(i, new T.Color(c));
  });
  p.add(mesh);
  return mesh;
}
export function sprite(p, x, y, z, size, color) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d'),
    g = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
  g.addColorStop(0, '#ffffffea');
  g.addColorStop(0.2, '#ffffff66');
  g.addColorStop(1, '#ffffff00');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const s = new T.Sprite(
    new T.SpriteMaterial({
      map: new T.CanvasTexture(c),
      color,
      depthWrite: false,
      transparent: true,
      blending: T.AdditiveBlending,
    }),
  );
  p.add(s);
  s.position.set(x, y, z);
  s.scale.setScalar(size);
  return s;
}
export function sign(p, x, y, z, w, h, str, bg, ink) {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = Math.round((768 * h) / w);
  const ctx = canvas.getContext('2d');
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const plate = add(
    p,
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map, transparent: true }),
    x,
    y,
    z,
  );
  function print(copy) {
    ctx.clearRect(0, 0, 768, canvas.height);
    if (bg) {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 768, canvas.height);
    }
    ctx.font = 'bold ' + canvas.height * 0.66 + 'px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = ink;
    ctx.fillText(copy, 384, canvas.height * 0.52, 715);
    map.needsUpdate = true;
  }
  print(str);
  return { plate, print };
}
export function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
export function setup(canvas, fail) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(42, 1, 0.05, 160);
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
  function lost() {
    fail(new Error('WebGL context lost'));
  }
  canvas.addEventListener('webglcontextlost', lost);
  function resize() {
    const w = Math.max(1, canvas.clientWidth),
      h = Math.max(1, canvas.clientHeight);
    const ratio = Math.min(2, devicePixelRatio, Math.sqrt(2350000 / (w * h)));
    const W = Math.round(w * ratio),
      H = Math.round(h * ratio);
    if (W !== canvas.width || H !== canvas.height) renderer.setSize(W, H, false);
    camera.aspect = w / h;
    return { w, h, portrait: innerWidth <= innerHeight };
  }
  function dispose() {
    canvas.removeEventListener('webglcontextlost', lost);
    scene.traverse((o) => {
      if (o.isInstancedMesh) o.dispose();
      o.geometry?.dispose();
      o.material?.map?.dispose();
      o.material?.dispose();
    });
    renderer.dispose();
  }
  return { scene, camera, renderer, resize, dispose };
}
