import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { chapters, art } from './chapters.js';
import { atmosphere } from './atmosphere.js';
import { lens, last } from './timeline.js';
import { computer, keycap, airport, shop, compass } from './begin.js';
import { puzzle, warehouse, clock, caseFile, tests, phone, lab, morning } from './objects.js';
import { group, mesh, release } from './kit.js';
import { transition as buildTransition } from './transitions.js';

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
    camera = new T.PerspectiveCamera(fov, 1672 / 941, 1, 2000);
  scene.background = new T.Color('#100e0e');
  scene.environment = reflection.texture;
  scene.environmentIntensity = 0.6;
  camera.position.z = 1600;
  const sun = new T.DirectionalLight(0xffdfae, 1.48);
  sun.position.set(6, 9, 5);
  const bounce = new T.DirectionalLight(0x9ecfff, 0.9);
  bounce.position.set(-7, 2, 1);
  scene.add(sun, bounce, new T.HemisphereLight(0xffeed9, 0x92755a, 0.61));
  const air = group(scene);
  const moveDust = atmosphere(air);
  const loaded = new Map();
  let visible,
    transition,
    dead = false;
  const load = async (index) => {
    if (loaded.has(index) || !chapters[index]) return;
    const slot = {};
    loaded.set(index, slot);
    try {
      const urls = [art(chapters[index])];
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
      mesh(root, new T.PlaneGeometry(1672, 941), new T.MeshBasicMaterial({ map }));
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
      if (Math.abs(i - index) > 1 && slot !== visible) {
        if (slot.root) release(slot.root);
        loaded.delete(i);
      }
    }
    load(index);
    const slot = loaded.get(index);
    if (slot.error) throw slot.error;
    if (!slot.animate) return false;
    if (visible !== slot) {
      if (visible) visible.root.visible = false;
      visible = slot;
      slot.root.visible = true;
    }
    const ratio = Math.min(2, devicePixelRatio, Math.sqrt(2350000 / (width * height)));
    const w = Math.round(width * ratio),
      h = Math.round(height * ratio);
    if (w !== canvas.width || h !== canvas.height) renderer.setSize(w, h, false);
    const view = lens(width, height, index, travel, cut);
    camera.setViewOffset(1672, 941, view.x, view.y, view.w, view.h);
    slot.animate(travel, view);
    if (transition && (transition.index !== from || cut === 0)) {
      release(transition.root);
      transition = null;
    }
    if (cut > 0 && from < last) {
      if (!transition) {
        const root = group(scene);
        transition = { root, index: from, animate: buildTransition(root, from) };
      }
      transition.animate(cut, view);
    }
    moveDust(state);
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
    return { view, target };
  }
  function dispose() {
    dead = true;
    for (const slot of loaded.values()) if (slot.root) release(slot.root);
    if (transition) release(transition.root);
    release(air);
    loaded.clear();
    reflection.dispose();
    renderer.dispose();
  }
  return { draw, dispose };
}
