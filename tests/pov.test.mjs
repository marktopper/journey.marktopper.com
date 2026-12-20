import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bearing, bridge, center, end, metres } from '../src/city/pov/road.js';
import { storefronts, crossings, cameraTurn } from '../src/city/pov/work.js';
import { terminal } from '../src/city/pov/airport.js';
import { projects, cues } from '../src/city/projects.js';
import { stops } from '../src/story.js';

test('every chapter has a 3D location and a short contribution', () => {
  assert.deepEqual(Object.keys(projects).sort(), stops.map((s) => s.slug).sort());
  stops.forEach(({ slug, at }, i) => {
    assert.ok(projects[slug].every(Boolean));
    assert.ok(storefronts[slug] || crossings[slug] || ['lamps', 'airport'].includes(slug), slug);
    if (cues[slug]) assert.ok(cues[slug][1] > 0 && cues[slug][1] < 10);
    assert.ok(metres(at) + 10 < (stops[i + 1] ? metres(stops[i + 1].at) : end), slug);
  });
  assert.equal(bridge(metres(stops.find((s) => s.slug === 'airport').at)), true);
});
test('camera bearings stay continuous along the ride, including both bridges', () => {
  for (let s = 0; s <= end; s += 0.25) {
    for (const aspect of [0.46, 1.6])
      assert.ok(Math.abs(cameraTurn(s + 0.25, aspect) - cameraTurn(s, aspect)) < 0.055);
    assert.ok(Number.isFinite(center(s)));
    assert.ok(Math.abs(bearing(s + 0.25) - bearing(s)) < 0.01);
    assert.ok(Math.abs(bearing(s)) < Math.PI / 6);
  }
});

// Inspect the same text that the real panel painter receives. No GPU required.
for (const [slug, build, start, finish] of [
  ['airport', terminal, 'Gate A4', 'New gate B8'],
  ['vigo', storefronts.vigo, 'PICKUP', 'MATCHED'],
  ['patches', storefronts.patches, 'Review pending', 'Fix applied'],
]) {
  test(slug + ' changes in the street and reverses with distance', () => {
    const panels = [];
    function part() {
      return {
        box() {},
        round() {},
        finish() {},
        part,
        node: { rotation: {}, position: {} },
        panel(x, y, z, w, h, color, rows) {
          const i = panels.length;
          const write = (lines) => {
            panels[i] = lines.map((line) => line[0]).join(' ');
          };
          write(rows);
          return write;
        },
      };
    }
    const pose = build(part());
    const initial = panels.slice();
    for (const [d, expected] of [
      [0, start],
      [cues[slug][1], finish],
      [0, start],
    ]) {
      pose(d);
      if (slug === 'patches')
        assert.equal(panels.filter((text) => text.includes(expected)).length, 2);
      if (d === 0) assert.deepEqual(panels, initial);
      assert.ok(
        panels.some((text) => text.includes(expected)),
        expected,
      );
    }
  });
}
