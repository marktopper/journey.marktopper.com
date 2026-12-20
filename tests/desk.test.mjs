import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { chapters, art, still } from '../src/desk/chapters.js';
import { stops } from '../src/story.js';
import { frame, last, lens } from '../src/desk/timeline.js';

test('the desk retains every source story exactly once, with an independent HTML reading path', () => {
  const html = readFileSync('dist/desk/index.html', 'utf8');
  assert.deepEqual(chapters.flatMap((c) => c.stories).sort(), stops.map((s) => s.slug).sort());
  assert.equal(new Set(chapters.map((c) => c.id)).size, chapters.length);
  for (const c of chapters) {
    assert.ok(html.includes('id="' + c.id + '"'));
    assert.ok(existsSync('dist' + art(c)));
    assert.ok(existsSync('dist' + still(c)));
    assert.ok(html.includes('src="' + still(c) + '"'));
    if (c.art) assert.notEqual(still(c), art(c));
  }
  assert.ok(existsSync('dist/desk/photo.webp'));
  for (const s of stops) if (s.url) assert.ok(html.includes('href="' + s.url + '"'));
  assert.ok(!readFileSync('dist/index.html', 'utf8').includes('/desk/'));
});
test('direct entry and rewind work in each world, even at fractional native scroll coordinates', () => {
  assert.equal(frame(-1).index, 0);
  assert.equal(frame(last + 1).index, last);
  for (let i = 0; i < last; i++) {
    const entry = frame(i);
    assert.equal(entry.index, i);
    assert.equal(entry.travel, 0);
    assert.equal(frame(i + 0.635).travel, 1);
    assert.equal(frame(i + 0.84).index, i);
    assert.equal(frame(i + 0.88).index, i + 1);
    for (const offset of [-0.0005, 0.0005]) {
      assert.deepEqual(frame(i + 1 + offset), frame(i + 1));
    }
    assert.deepEqual(frame(i), entry);
  }
});
test('chapter focal points stay inside the lens in desktop and phone crops', () => {
  for (const [w, h] of [
    [320, 568],
    [390, 844],
    [768, 1024],
    [844, 390],
    [1440, 900],
    [2560, 1080],
  ]) {
    for (const [i, c] of chapters.entries()) {
      for (const t of [0, 0.5, 1]) {
        const view = lens(w, h, i, t, 0);
        const sx = (1672 * c.focus[0] - view.x) / view.w;
        const sy = (941 * c.focus[1] - view.y) / view.h;
        assert.ok(sx > 0.15 && sx < 0.93 && sy > 0.09 && sy < 0.8, c.id + ' ' + w);
      }
    }
  }
});

import { positionAt, timeAt, duration } from '../src/desk/playback.js';
import { PerspectiveCamera } from 'three';
import { track } from '../src/desk/transitions.js';

test('autoplay stays reversible and gives every story a reading interval', () => {
  assert.equal(positionAt(-1), 0);
  assert.equal(positionAt(duration + 1), last);
  for (let i = 0; i < last; i++) {
    assert.ok(timeAt(i + 0.53) - timeAt(i) > 4000);
    assert.ok(timeAt(i + 0.72) - timeAt(i + 0.55) > 4000);
    assert.ok(timeAt(i + 1) - timeAt(i + 0.72) > 3000);
    for (let j = 0; j <= 100; j++) {
      const x = i + j / 100;
      assert.ok(Math.abs(positionAt(timeAt(x)) - x) < 1e-8);
    }
  }
});
test('the same camera path crosses each caption handoff and chapter boundary in both directions', () => {
  for (const [w, h] of [
    [1440, 900],
    [390, 844],
    [844, 390],
  ]) {
    const pose = (x) => {
      const camera = new PerspectiveCamera(33, 1672 / 941, 6, 10500);
      const { position } = track(camera, frame(x), w, h);
      return { camera, position };
    };
    for (let i = 0; i < last; i++) {
      for (const boundary of [0.86, 1]) {
        const x = i + boundary,
          a = pose(x - 0.000001),
          b = pose(x + 0.000001);
        assert.ok(a.camera.position.distanceTo(b.camera.position) < 0.05);
        assert.ok(a.camera.quaternion.angleTo(b.camera.quaternion) < 0.0001);
        assert.ok(
          a.camera.projectionMatrix.elements.every(
            (n, j) => Math.abs(n - b.camera.projectionMatrix.elements[j]) < 0.0001,
          ),
        );
      }
      const mid = pose(i + 0.86);
      assert.ok(Math.abs(mid.position - (i + 0.5)) < 0.00001);
      const from = pose(i),
        to = pose(i + 1);
      assert.ok(from.position < mid.position && to.position > mid.position);
      assert.ok(mid.camera.position.z > from.camera.position.z);
    }
  }
});
