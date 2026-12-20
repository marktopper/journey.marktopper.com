import * as T from 'three';
import { cameraTurn, insideAirport } from './work.js';
import { kit } from './meshes.js';
import { city } from './city.js';
import { lights } from './lights.js';
import { sky } from './sky.js';
import { handlebars } from './bike.js';
import { metres, center, bearing } from './road.js';

export function createRide(canvas) {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: false });
  if (!context) throw new Error('WebGL 2 unavailable');
  const renderer = new T.WebGLRenderer({ canvas, context });
  const scene = new T.Scene();
  scene.fog = new T.Fog(0xffaa85, 12, 100);
  const camera = new T.PerspectiveCamera(68, 1, 0.028, 180);
  scene.add(camera);
  const dome = sky();
  scene.add(dome);
  const bars = handlebars(camera);
  const fill = new T.HemisphereLight(0xffeafa, 0x765086, 1.8);
  const sun = new T.DirectionalLight(0xffd597, 2.1);
  sun.position.set(6, 7, 3);
  scene.add(fill, sun);
  const glow = lights(scene);
  const pieces = kit();
  const cull = city(pieces, scene);
  let width, height;
  function draw(at, night) {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    if (w !== width || h !== height) {
      width = w;
      height = h;
      const ratio = Math.min(devicePixelRatio, 1.6, Math.sqrt(1800000 / (w * h)));
      renderer.setSize(Math.round(w * ratio), Math.round(h * ratio), false);
      camera.aspect = w / h;
      const portrait = camera.aspect < 0.94;
      camera.fov = portrait ? 86 : 68;
      const size = Math.min(0.563, camera.aspect * (portrait ? 0.81 : 0.52));
      bars.scale.setScalar(size);
      const stacked = w <= 550 || (w <= 1020 && h > 500);
      // Leave space for the text and controls below the bell on short phones.
      const rise = stacked && h > 500 ? Math.min(0.22, Math.max(0, (740 - h) / 800)) : 0;
      bars.position.set(0, stacked ? (portrait ? -0.441 : -0.36) + rise : -0.565, -1);
      camera.updateProjectionMatrix();
    }
    const s = metres(at);
    canvas.parentElement.classList.toggle('indoors', insideAirport(s));
    camera.position.set(center(s) + 0.48, 1.58, -s);
    const glance = cameraTurn(s, camera.aspect);
    camera.rotation.set(-0.04, -bearing(s + 3) + glance, 0, 'YXZ');
    bars.rotation.z = (bearing(s + 6) - bearing(s)) * 0.44;
    bars.rotation.y = (bearing(s + 6) - bearing(s)) * 0.8 - glance * 0.4;
    bars.position.x = glance * 0.173;
    dome.position.copy(camera.position);
    dome.material.uniforms.night.value = +night;
    scene.fog.color.set(night ? 0x403665 : 0xffaa85);
    fill.color.set(night ? 0x7d80cd : 0xffeafa);
    sun.color.set(night ? 0xa38bb2 : 0xffd597);
    sun.intensity = night ? 0.59 : 2.1;
    cull(s, document.body.dataset.season, camera.aspect);
    glow(s, night);
    renderer.render(scene, camera);
  }
  return {
    draw,
    dispose() {
      scene.traverse((obj) => {
        if (obj.isInstancedMesh) obj.dispose();
        else if (obj.isMesh) {
          obj.geometry.dispose();
          obj.material.map?.dispose();
          obj.material.dispose();
        }
      });
      pieces.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
