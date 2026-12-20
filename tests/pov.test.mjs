import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bearing, bridge, center, end, metres } from '../src/city/pov/road.js';
import { destinations } from '../src/city/pov/landmarks.js';
import { stops } from '../src/story.js';

test('each chapter has a street sign before the next stop', () => {
  assert.deepEqual(Object.keys(destinations).sort(), stops.map((s) => s.slug).sort());
  stops.forEach(({ slug, at }, i) => {
    assert.ok(destinations[slug]);
    assert.ok(metres(at) + 10 < (stops[i + 1] ? metres(stops[i + 1].at) : end), slug);
  });
  assert.equal(bridge(metres(stops.find((s) => s.slug === 'airport').at)), true);
});
test('camera bearings stay continuous along the ride, including both bridges', () => {
  for (let s = 0; s <= end; s += 0.25) {
    assert.ok(Number.isFinite(center(s)));
    assert.ok(Math.abs(bearing(s + 0.25) - bearing(s)) < 0.01);
    assert.ok(Math.abs(bearing(s)) < Math.PI / 6);
  }
});
