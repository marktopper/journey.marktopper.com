import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { stops, districts } from '../src/story.js';
import { top, lane, northHeight } from '../src/city/north.js';
import { start, finish, position } from '../src/city/route.js';
import { readPreview } from '../src/seasons.js';
const html = readFileSync('dist/index.html', 'utf8');
test('the approach joins the original road and stays inside the painting', () => {
  const [x, y] = position(start);
  assert.deepEqual(lane(start), [x, y + northHeight]);
  for (let s = top; s < start; s++) {
    const [a, b] = lane(s),
      [c, d] = lane(s + 1);
    assert.ok(a > 25 && a < 699 && b <= d && Math.hypot(c - a, d - b) < 4);
  }
});
test('every story has a distinct interval and all local links resolve', () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(stops[0].at, top);
  for (const [i, s] of stops.entries()) {
    assert.ok(s.at < (stops[i + 1]?.at ?? finish) && districts[s.district]);
    assert.ok(ids.includes(s.slug) && html.includes('href="#' + s.slug + '"'));
  }
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), id);
});
test('side trips all have a real dialog with a keyboard exit', () => {
  const sides = [...html.matchAll(/data-side="([^"]+)"/g)];
  assert.equal(sides.length, 4);
  for (const [, id] of sides)
    assert.ok(html.includes('<dialog id="' + id + '"><form method="dialog">'), id);
});
test('production includes reading artwork and hides development overrides', () => {
  for (const file of ['school.svg', 'ride.jpg', 'studio-scene/coffee.svg', 'art/copenhagen/quays.svg'])
    assert.ok(existsSync('dist/' + file));
  assert.deepEqual(
    readPreview({ hostname: 'journey.marktopper.com', search: '?season=none&friday=1' }),
    { theme: '', friday: null },
  );
});
test('school scene contains its own foliage and lamp definitions', () => {
  const svg = readFileSync('dist/school.svg', 'utf8');
  for (const [, id] of svg.matchAll(/(?:href="#|url\(#)([\w-]+)/g))
    assert.ok(svg.includes('id="' + id + '"'), id);
});
test('chapter entry points leave space for the cyclist at both edges', () => {
  for (const s of stops) {
    const [x] = s.at < start ? lane(s.at) : position(s.at);
    assert.ok(x >= 40 && x <= 684, s.slug);
  }
});
