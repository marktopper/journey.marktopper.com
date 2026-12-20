import { test } from 'node:test';
import assert from 'node:assert/strict';
import { statSync, readFileSync } from 'node:fs';
import { scenes, more, duration, records } from '../src/film/edit.js';
import { stops } from '../src/story.js';
test('The film and reading edition cover each story exactly once', () => {
  const ids = [...scenes.flatMap((s) => s.stories), ...more];
  assert.deepEqual(ids.sort(), stops.map((s) => s.slug).sort());
  for (const slug of ids) assert.ok(records[slug].line && records[slug].story);
});
test('Scene list stays ordered and each scene has a still', () => {
  assert.equal(scenes[0].at, 0);
  assert.equal(new Set(scenes.map((s) => s.id)).size, scenes.length);
  for (const [i, s] of scenes.entries()) {
    assert.ok(s.at < (scenes[i + 1]?.at ?? duration));
    assert.ok(s.alt && s.line && s.stories.length);
    assert.ok(statSync('public/film/' + s.id + '.jpg').size > 0);
  }
  assert.ok(statSync('public/film/small-hours.mp4').size > 0);
});
test('Each anchor targets a single element in the built film', () => {
  const ids = Array.from(
    readFileSync('dist/film/index.html', 'utf8').matchAll(/\sid="([^"]+)"/g),
    (match) => match[1],
  );
  assert.ok(ids.includes('desk'));
  assert.equal(new Set(ids).size, ids.length);
});
