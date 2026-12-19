import test from 'node:test';
import assert from 'node:assert/strict';
import { isFriday, readPreview, seasonFor, themes } from '../src/seasons.js';
import { readFileSync } from 'node:fs';
import { drawings } from '../src/city/art/city.js';

test('production CSS preserves flight paths and discrete baggage turns', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  const styles = [...html.matchAll(/href="(\/_astro\/[^"]+\.css)"/g)]
    .map(([, file]) => readFileSync('dist' + file, 'utf8')).join('\n');
  const baggage = styles.split('@keyframes luggage-run')[1]?.split('@keyframes')[0];
  assert.equal((baggage?.match(/step-end|steps\(1(?:,\s*end)?\)/g) ?? []).length, 2);
  // Mixing transform and individual translate in a keyframe can cause the
  // CSS optimizer to drop the translation, leaving the wings beating in place.
  for (const flight of ['bat-flight', 'garden-flight', 'gull-glide', 'harbour-wind']) {
    const frames = styles.split('@keyframes ' + flight)[1]?.split('@keyframes')[0];
    assert.ok(frames && (frames.match(/translate\s*:/g) ?? []).length >= 3, flight);
  }
});

test('moving city parts are small, self-contained and keep their depth around the cyclist', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  const rider = html.indexOf('<canvas', html.indexOf('id="city"'));
  const position = name => {
    const index = html.indexOf('data-part="' + name + '"');
    assert.ok(index > 0, name);
    return index;
  };
  const water = html.slice(html.indexOf('class="painting"'), html.indexOf('data-layer="quays"'));
  assert.equal((water.match(/detail channel/g) ?? []).length, 2);
  assert.equal((water.match(/data-part="glints"/g) ?? []).length, 9);
  assert.equal((html.match(/detail breeze/g) ?? []).length, 7);
  const foreground = html.indexOf('data-layer="foreground"');
  assert.ok(rider < foreground && foreground < position('departure'));
  for (const name of ['baggage', 'telescope', 'rotor']) assert.ok(position(name) < rider, name);
  for (const name of ['sweep', 'cursor', 'reflection', 'bookshop']) assert.ok(position(name) > rider, name);

  for (const [name, [width, height]] of Object.entries(drawings)) {
    if (['quays', 'foreground'].includes(name)) continue;
    const svg = readFileSync('dist/art/copenhagen/' + name + '.svg', 'utf8');
    assert.ok(width <= 320 && height <= 200, name);
    assert.doesNotMatch(svg, /NaN|undefined|<animate|<filter\b|href="https?:/, name);
    const ids = new Set([...svg.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
    for (const [, id] of svg.matchAll(/(?:href="#|url\(#)([\w-]+)/g)) assert.ok(ids.has(id), name + '#' + id);
  }
});

test('developer overrides respect the hostname and preserve existing season links', () => {
  const check = (hostname, search) => readPreview({ hostname, search });
  const automatic = { theme: '', friday: null };
  assert.deepEqual(readPreview(), automatic);
  assert.deepEqual(check('localhost', '?season=bad&friday=bad'), automatic);
  assert.deepEqual(check('marktopper.com', '?season=none&friday=1'), automatic);
  assert.deepEqual(check('marktopper.com', '?season=easter&friday=0'), { theme: 'easter', friday: null });
  assert.deepEqual(check('localhost', '?season=none&friday=0'), { theme: 'none', friday: false });
  for (const theme of themes) {
    assert.deepEqual(check('preview.vercel.app', '?friday=1&season=' + theme), { theme, friday: true });
  }
});

test('the Friday desk lasts from midnight to midnight in Copenhagen', () => {
  for (const [start, end] of [
    ['2026-12-17T23:00Z', '2026-12-18T23:00Z'],
    ['2027-07-01T22:00Z', '2027-07-02T22:00Z'],
  ]) {
    assert.equal(isFriday(Date.parse(start) - 1), false);
    assert.equal(isFriday(new Date(start)), true);
    assert.equal(isFriday(Date.parse(end) - 1), true);
    assert.equal(isFriday(new Date(end)), false);
  }
});

test('the Copenhagen calendar changes at local midnight including summer time', () => {
  for (const [start, end, theme, before = null, after = null] of [
    ['2026-03-31T22:00Z', '2026-04-30T22:00Z', 'blossom'],
    ['2026-04-01T22:00Z', '2026-04-06T22:00Z', 'easter', 'blossom', 'blossom'],
    ['2027-03-24T23:00Z', '2027-03-29T22:00Z', 'easter'],
    ['2024-03-27T23:00Z', '2024-04-01T22:00Z', 'easter', null, 'blossom'],
    ['2027-05-31T22:00Z', '2027-08-31T22:00Z', 'summer', null, 'autumn'],
    ['2027-06-04T22:00Z', '2027-06-05T22:00Z', 'constitution', 'summer', 'summer'],
    ['2026-08-31T22:00Z', '2026-11-30T23:00Z', 'autumn', 'summer', 'christmas'],
    ['2026-10-23T22:00Z', '2026-10-31T23:00Z', 'halloween', 'autumn', 'autumn'],
    ['2026-11-30T23:00Z', '2026-12-30T23:00Z', 'christmas', 'autumn', 'new-year'],
    ['2026-12-30T23:00Z', '2027-01-01T23:00Z', 'new-year', 'christmas'],
  ]) {
    assert.equal(seasonFor(Date.parse(start) - 1), before);
    assert.equal(seasonFor(new Date(start)), theme);
    assert.equal(seasonFor(Date.parse(end) - 1), theme);
    assert.equal(seasonFor(new Date(end)), after);
  }
});

test('seasonal artwork is self-contained and keeps the two full-size city planes', () => {
  for (const theme of themes) {
    const layers = ['quays', 'foreground', 'motif'];
    if (['blossom', 'autumn', 'constitution', 'christmas', 'new-year'].includes(theme)) layers.push('bookshop');
    if (!['blossom', 'autumn', 'christmas'].includes(theme)) layers.push('window');
    for (const layer of layers) {
      const file = 'dist/art/copenhagen/' + layer + '-' + theme + '.svg';
      const svg = readFileSync(file, 'utf8');
      assert.doesNotMatch(svg, /NaN|undefined|href="https?:|<animate|<filter\b/, file);
      if (layer === 'foreground' || layer === 'quays') {
        assert.match(svg, /viewBox="0 0 724 2662"/);
        assert.ok(svg.length < readFileSync('dist/art/copenhagen/' + layer + '.svg').length + 40000, file);
      }
      const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
      assert.equal(new Set(ids).size, ids.length, file);
      for (const [, id] of svg.matchAll(/(?:href="#|url\(#)([\w-]+)/g)) assert.ok(ids.includes(id), file + '#' + id);
    }
  }
});
