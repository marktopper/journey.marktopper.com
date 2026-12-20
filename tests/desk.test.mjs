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
