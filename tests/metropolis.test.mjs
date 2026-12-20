import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { frame, chapters, n, interiors } from '../src/metropolis/story.js';
import { stops } from '../src/story.js';

test('the independent route retains each story, its link and an HTML alternative', () => {
  const html = readFileSync('dist/metropolis/index.html', 'utf8');
  assert.equal(new Set(chapters.map((c) => c.id)).size, n);
  assert.deepEqual(
    chapters.flatMap((c) => c.records.map((r) => r.slug)).sort(),
    stops.map((s) => s.slug).sort(),
  );
  for (const c of chapters) assert.ok(html.includes('id="' + c.id + '"'));
  for (const s of stops) if (s.url) assert.ok(html.includes('href="' + s.url + '"'));
  assert.ok(!readFileSync('dist/index.html', 'utf8').includes('/metropolis/'));
});
test('route is continuous and deterministic across boarding and landing', () => {
  assert.equal(frame(-1).s, 0);
  assert.equal(frame(n + 0.1).end, true);
  let last = frame(0);
  for (let j = 1; j <= n * 1000; j++) {
    const t = j / 1000,
      next = frame(t);
    assert.ok(next.s >= last.s && next.s - last.s < 0.17);
    for (const axis of ['x', 'h', 'yaw', 'seat', 'pilot', 'pedal']) {
      assert.ok(Math.abs(next[axis] - last[axis]) < 0.15, axis + ' at ' + t);
    }
    assert.deepEqual(frame(t), next);
    last = next;
  }
  assert.equal(last.s, 545);
  for (const room of interiors) {
    assert.equal(frame(room.visit).room, room);
    assert.equal(frame(room.visit).i, room.chapter);
    if (room.exit) assert.equal(frame(room.exit).room, undefined);
  }
});
test('all five forms of travel are reachable and handoffs occur while parked', () => {
  const modes = new Set();
  for (let j = 0; j <= n * 100; j++) {
    const state = frame(j / 100);
    modes.add(state.mode);
    for (const [key, points] of [
      ['pedal', [46, 100]],
      ['seat', [136, 246]],
      ['pilot', [257, 468]],
    ]) {
      if (state[key] > 0 && state[key] < 1) assert.ok(points.includes(state.s));
    }
  }
  assert.equal(modes.size, 5);
});
