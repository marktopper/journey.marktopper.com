import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { frame, chapters, n } from '../src/signal-room/story.js';
import { stops } from '../src/story.js';

test('the independent route retains each story, its link and an HTML alternative', () => {
  const html = readFileSync('dist/signal-room/index.html', 'utf8');
  assert.equal(new Set(chapters.map((c) => c.id)).size, n);
  assert.deepEqual(
    chapters.flatMap((c) => c.records.map((r) => r.slug)).sort(),
    stops.map((s) => s.slug).sort(),
  );
  for (const c of chapters) assert.ok(html.includes('id="' + c.id + '"'));
  for (const s of stops) if (s.url) assert.ok(html.includes('href="' + s.url + '"'));
  assert.ok(!readFileSync('dist/index.html', 'utf8').includes('/signal-room/'));
});
test('scrubbing forward and backward is continuous across handoffs', () => {
  assert.equal(frame(-0.1).p, 0);
  assert.equal(frame(n + 0.1).end, true);
  for (let i = 0; i < n; i++) {
    assert.equal(frame(i).i, i);
    assert.equal(frame(i + 0.55).action, 1);
    for (const at of [0.59, 0.795, 1]) {
      const x = i + at;
      const a = frame(x - 0.0001),
        b = frame(x + 0.0001);
      assert.ok(Math.abs(a.position - b.position) < 0.001);
      assert.equal(frame(x - 0.0001).position, a.position);
    }
  }
});
import { missions, newRound, sample, press } from '../src/signal-room/missions.js';
test('each mission is solvable and demo results are separate', () => {
  for (let i = 0; i < n; i++) {
    const round = newRound();
    assert.ok(sample(i, 1).done);
    assert.equal(round.done, false);
    for (const key of missions[i][2]) press(i, round, key);
    assert.ok(round.done);
  }
});
