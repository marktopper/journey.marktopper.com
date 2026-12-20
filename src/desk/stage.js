import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { chapters, still } from './chapters.js';
import { atmosphere } from './atmosphere.js';
import { lens, last } from './timeline.js';
import { computer, keycap, airport, shop, compass } from './begin.js';
import { puzzle, warehouse, clock, caseFile, tests, phone, lab, morning } from './objects.js';
import { group, release } from './kit.js';
import { track, paperFlight } from './transitions.js';
import { studio, exhibit, spacing } from './studio.js';
import { buildModel } from './worlds.js';

const sets = [
  computer,
  keycap,
  airport,
  shop,
  compass,
  puzzle,
  warehouse,
  clock,
  caseFile,
  tests,
  phone,
  lab,
  morning,
];
const fov = (360 / Math.PI) * Math.atan(470.5 / 1600);

export function createStage(canvas, invalidate) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'low-power',
  });
  const room = new RoomEnvironment();
  const generator = new T.PMREMGenerator(renderer);
  const reflection = generator.fromScene(room, 0.05);
  generator.dispose();
  room.dispose();
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(fov, 1672 / 941, 6, 10500);
  scene.background = new T.Color('#100e0e');
  scene.environment = reflection.texture;
  scene.environmentIntensity = 0.29;
  camera.position.z = 1600;
  const sun = new T.DirectionalLight(0xffdeb4, 1.75);
  sun.position.set(6, 9, 5);
  const bounce = new T.DirectionalLight(0x91cfff, 1.14);
  bounce.position.set(-7, 2, 1);
  scene.add(sun, bounce, new T.HemisphereLight(0xffeed9, 0x624326, 0.28));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -1280,
    right: 1280,
    top: 1110,
    bottom: -1110,
    near: 50,
    far: 4200,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias = 2;
  sun.shadow.bias = -0.0002;
  scene.add(sun.target);
  const roomRoot = group(scene);
  const light = studio(roomRoot);
  const fly = paperFlight(roomRoot);
  const air = group(scene);
  const moveDust = atmosphere(air);
  const loaded = new Map();
  let dead = false;
  const load = async (index) => {
    if (loaded.has(index) || !chapters[index]) return;
    const slot = {};
    loaded.set(index, slot);
    try {
      const urls = [still(chapters[index])];
      if (chapters[index].id === 'puzzible') urls.push('/desk/photo.webp');
      const images = await Promise.all(
        urls.map(async (url) => {
          const image = new Image();
          image.src = url;
          await image.decode();
          return image;
        }),
      );
      if (dead || loaded.get(index) !== slot) return;
      const root = group(scene);
      root.visible = false;
      slot.root = root;
      const map = new T.Texture(images[0]);
      map.colorSpace = T.SRGBColorSpace;
      map.needsUpdate = true;
      root.position.x = index * spacing;
      slot.detail = exhibit(root, index, map);
      slot.motion = buildModel(root, index);
      slot.animate = sets[index](root, images[1]);
      slot.target = root.getObjectByName('interactive');
    } catch (error) {
      slot.error = error;
    }
    if (!dead) invalidate();
  };
  // Project after rendering so the hit area follows the animated geometry
  // and camera, including the offset used for portrait layouts.
  const bounds = new T.Box3();
  const projection = new T.Matrix4();
  function draw(state) {
    const { index, from, cut, travel } = state;
    const width = canvas.clientWidth,
      height = canvas.clientHeight;
    if (!width || !height) return;
    for (const [i, slot] of loaded) {
      if (Math.abs(i - index) > 2) {
        if (slot.root) release(slot.root);
        loaded.delete(i);
      }
    }
    load(index);
    const slot = loaded.get(index);
    if (slot.error) throw slot.error;
    if (!slot.animate) return { pending: index };
    if (cut > 0 && from < last) {
      // A stalled destination must not replace the current scene with a gap.
      for (const i of [from, from + 1]) {
        load(i);
        const adjacent = loaded.get(i);
        if (adjacent.error) return { error: adjacent.error, index: i };
        if (!adjacent.animate) return { pending: i };
      }
    }
    const ratio = Math.min(2, devicePixelRatio, Math.sqrt(2350000 / (width * height)));
    const w = Math.round(width * ratio),
      h = Math.round(height * ratio);
    if (w !== canvas.width || h !== canvas.height) renderer.setSize(w, h, false);
    const { view, position } = track(camera, state, width, height);
    const origin = position * spacing;
    light(position, cut);
    fly(position, cut);
    sun.position.set(origin - 900, 1460, 860);
    sun.target.position.x = origin;
    for (const [i, set] of loaded) {
      if (!set.root) continue;
      set.root.visible = Math.abs(i - position) < 1.9;
      if (!set.root.visible) continue;
      const t = i === index ? travel : i < index ? 1 : 0;
      set.animate(t, lens(width, height, i, t, 0));
      set.motion?.(t);
      set.detail?.(position - i);
    }
    moveDust(state);
    air.position.x = origin;
    renderer.render(scene, camera);
    load(index + 1);
    load(index - 1);
    let target;
    if (slot.target && !state.done && cut === 0) {
      projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      bounds.setFromObject(slot.target).applyMatrix4(projection);
      const { min, max } = bounds;
      target = {
        x: ((2 + min.x + max.x) * width) / 4,
        y: ((2 - min.y - max.y) * height) / 4,
        w: ((max.x - min.x) * width) / 2,
        h: ((max.y - min.y) * height) / 2,
      };
    }
    const souvenirs = {};
    if (index === last && cut === 0) {
      for (const node of slot.root.children) {
        if (!node.name.startsWith('return-')) continue;
        const p = node.getWorldPosition(new T.Vector3()).project(camera);
        souvenirs[node.name.slice(7)] = [(1 + p.x) / 2, (1 - p.y) / 2];
      }
    }
    return { view, target, souvenirs };
  }
  function dispose() {
    dead = true;
    for (const slot of loaded.values()) if (slot.root) release(slot.root);
    roomRoot.traverse((o) => {
      if (o.isInstancedMesh) o.dispose();
    });
    release(roomRoot);
    sun.shadow.dispose();
    release(air);
    loaded.clear();
    reflection.dispose();
    renderer.dispose();
  }
  return { draw, dispose };
}
