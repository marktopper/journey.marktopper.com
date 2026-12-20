import * as T from 'three';
export const PI = Math.PI,
  ink = 0x1b2b40,
  white = 0xfff5dd,
  glass = 0x26485a,
  rubber = 0x202235;
export function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
export function group(p, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  p.add(g);
  g.position.set(x, y, z);
  return g;
}
export function geometry() {
  const cube = new T.BoxGeometry(),
    globe = new T.SphereGeometry(0.5, 16, 10),
    leaf = new T.DodecahedronGeometry(0.54),
    tube = new T.CylinderGeometry(0.5, 0.5, 1, 16),
    cone = new T.ConeGeometry(0.5, 1, 8);
  const materials = new Map();
  function material(color) {
    if (color.isMaterial) return color;
    if (!materials.has(color))
      materials.set(color, new T.MeshLambertMaterial({ color, flatShading: true }));
    return materials.get(color);
  }
  function shape(p, geo, x, y, z, w, h, d, c) {
    const m = new T.Mesh(geo, material(c));
    p.add(m);
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }
  const box = (p, ...args) => shape(p, cube, ...args),
    ball = (p, ...args) => shape(p, globe, ...args),
    poly = (p, ...args) => shape(p, leaf, ...args),
    cyl = (p, ...args) => shape(p, tube, ...args),
    peak = (p, ...args) => shape(p, cone, ...args);
  function rod(p, a, b, width, c, depth = width) {
    const u = new T.Vector3(...a),
      v = new T.Vector3(...b),
      mid = u.clone().lerp(v, 0.5);
    const m = cyl(p, ...mid.toArray(), width, u.distanceTo(v), depth, c);
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.sub(u).normalize());
    return m;
  }
  // Bake rigid decorations once, keeping the smaller local bounds for frustum culling.
  function pack(p) {
    p.updateWorldMatrix(true, true);
    const inverse = p.matrixWorld.clone().invert(),
      sets = new Map();
    p.traverse((o) => {
      if (!o.isMesh || o.material.map || o.isInstancedMesh) return;
      if (!sets.has(o.geometry)) sets.set(o.geometry, []);
      sets.get(o.geometry).push(o);
    });
    for (const [geo, list] of sets) {
      if (list.length < 2) continue;
      const batch = new T.InstancedMesh(geo, material(0xffffff), list.length);
      list.forEach((m, i) => {
        batch.setMatrixAt(i, new T.Matrix4().multiplyMatrices(inverse, m.matrixWorld));
        batch.setColorAt(i, m.material.color);
        m.removeFromParent();
      });
      batch.castShadow = batch.receiveShadow = true;
      p.add(batch);
    }
  }
  function sign(p, x, y, z, w, h, top, bg = '#132837', fg = '#ffffff', sub = '', turn = 0) {
    const canvas = document.createElement('canvas');
    canvas.width = w > 3 ? 768 : 384;
    canvas.height = Math.round((canvas.width * h) / w);
    const ctx = canvas.getContext('2d');
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    const m = shape(p, new T.PlaneGeometry(), x, y, z, w, h, 1, new T.MeshBasicMaterial({ map }));
    m.rotation.y = turn;
    m.castShadow = false;
    const W = canvas.width,
      H = canvas.height;
    let previous;
    m.print = (a, b = sub) => {
      if (previous === a + '|' + b) return;
      previous = a + '|' + b;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = fg;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 ' + Math.min(W * 0.25, H * (b ? 0.51 : 0.68)) + 'px Arial';
      ctx.fillText(a, W / 2, H * (b ? 0.395 : 0.54), W * 0.91);
      if (b) {
        ctx.font = 'bold ' + Math.min(W * 0.084, H * 0.195) + 'px monospace';
        ctx.fillText(b, W / 2, H * 0.79, W * 0.91);
      }
      map.needsUpdate = true;
    };
    m.print(top);
    return m;
  }
  function shadow(p, x, y, z, w, d) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const ctx = c.getContext('2d'),
      g = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
    g.addColorStop(0, '#1c1027a0');
    g.addColorStop(0.52, '#1c102768');
    g.addColorStop(1, '#1c102700');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const m = shape(
      p,
      new T.PlaneGeometry(),
      x,
      y,
      z,
      w,
      d,
      1,
      new T.MeshBasicMaterial({
        transparent: true,
        map: new T.CanvasTexture(c),
        depthWrite: false,
      }),
    );
    m.rotation.x = -PI / 2;
    m.castShadow = false;
    return m;
  }
  return { box, ball, poly, cyl, peak, rod, pack, sign, shadow };
}
export function setup(canvas, fail) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(54, 1, 0.09, 510);
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  scene.background = new T.Color(0xffe6c6);
  scene.fog = new T.FogExp2(0xffe4ca, 0.009);
  const sun = new T.DirectionalLight(0xffe5bc, 2.38);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -25,
    right: 25,
    top: 25,
    bottom: -25,
    near: 1,
    far: 135,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(1536, 1536);
  sun.shadow.normalBias = 0.028;
  sun.shadow.bias = -0.0003;
  scene.add(sun, sun.target, new T.HemisphereLight(0xfff8ff, 0xd3becc, 1.96));
  const sky = new T.Mesh(
    new T.SphereGeometry(425, 40, 30),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader:
        'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 dir;void main(){vec3 v=normalize(dir);float y=smoothstep(-.04,.51,v.y);
   vec3 col=mix(vec3(1.,.79,.58),vec3(.11,.52,.92),pow(y,.46));
   float sun=max(0.,dot(v,normalize(vec3(-.55,.29,-1.))));
   gl_FragColor=vec4(col+vec3(1.,.79,.4)*(pow(sun,60.)*.52+step(.9988,sun)),1.);
   #include <colorspace_fragment>
  }`,
    }),
  );
  scene.add(sky);
  function resize() {
    const w = Math.max(1, canvas.clientWidth),
      h = Math.max(1, canvas.clientHeight),
      ratio = Math.min(1.7, devicePixelRatio, Math.sqrt(1760000 / (w * h)));
    const W = Math.round(w * ratio),
      H = Math.round(h * ratio);
    if (W !== canvas.width || H !== canvas.height) renderer.setSize(W, H, false);
    camera.aspect = w / h;
    return w <= h;
  }
  const lost = () => fail(new Error('WebGL context lost'));
  canvas.addEventListener('webglcontextlost', lost);
  function draw(x, s, h) {
    sky.position.copy(camera.position);
    sun.target.position.set(x, h, -s - 9);
    sun.position.set(x - 32, h + 45, -s + 9);
    renderer.render(scene, camera);
  }
  function dispose() {
    canvas.removeEventListener('webglcontextlost', lost);
    const used = new Set();
    scene.traverse((o) => {
      if (o.isInstancedMesh) o.dispose();
      for (const r of [o.geometry, o.material?.map, o.material]) if (r) used.add(r);
    });
    used.forEach((r) => r.dispose());
    sun.shadow.dispose();
    renderer.dispose();
  }
  return { scene, camera, resize, draw, dispose };
}
