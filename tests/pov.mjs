import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { stops } from '../src/story.js';
const url = process.env.JOURNEY_URL || 'http://localhost:4321/';
const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];
const isBundle = (url) => /\/ride\.[\w-]+\.js/.test(url);
async function open(width, mode = 'no-preference') {
  const page = await browser.newPage({
    viewport: { width, height: width === 390 ? 844 : 900 },
    hasTouch: width === 390,
    reducedMotion: mode,
  });
  page.setDefaultTimeout(15000);
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  return page;
}
try {
  for (const width of [1440, 390]) {
    const p = await open(width);
    let loads = 0;
    p.on('request', (r) => {
      if (isBundle(r.url())) loads++;
    });
    await p.goto(url + '?season=summer');
    await p.waitForSelector('#ride3d');
    assert.equal(loads, 0);
    await p.click('#ride3d');
    await p.waitForSelector('#school.active');
    await p.waitForSelector('canvas.pov:visible');
    assert.equal(loads, 1);
    assert.equal(new URL(p.url()).searchParams.get('view'), '3d');
    const frame = () => p.locator('.pov').screenshot();
    const before = await frame();
    await p.evaluate(() => scrollBy(0, 365));
    await p.waitForTimeout(360);
    assert.ok(!before.equals(await frame()), 'camera did not advance');
    await p.evaluate(() => scrollBy(0, -365));
    await p.waitForTimeout(1250);
    const back = await frame();
    assert.ok(back.equals(before), 'camera did not return to first frame');
    // Returning from the back-forward cache rechecks the Copenhagen calendar.
    await p.evaluate(() => {
      history.replaceState(null, '', '?season=blossom&view=3d#school');
      window.dispatchEvent(new Event('pageshow'));
    });
    await p.waitForSelector('body[data-season="blossom"]');
    assert.ok(!before.equals(await frame()), 'spring trees kept summer foliage');
    for (const stop of stops) {
      await p.waitForSelector('#' + stop.slug + '.active');
      if (stop.slug === 'airport') {
        await p.click('#wide');
        await p.waitForSelector('.wide');
        assert.equal(await p.locator('.notes').isVisible(), false);
        await p.keyboard.press('Escape');
        await p.waitForSelector('#airport.active:visible');
        await p.click('#view');
        await p.waitForSelector('.world:visible');
        await p.waitForSelector('#airport.active');
        await p.click('#view');
        await p.waitForSelector('.pov:visible');
        const day = await frame();
        await p.click('#light');
        assert.ok(!day.equals(await frame()));
      }
      if (stop.slug === 'devices') {
        await p.click('.active .side');
        await p.click('#flip');
        await p.keyboard.press('Escape');
        await p.waitForSelector('.active .side:focus');
      }
      await p.focus('.active .steps a:last-child');
      await p.keyboard.press('Enter');
    }
    assert.equal(new URL(p.url()).hash, '#arrival');
    await p.click('#arrival .cta');
    await p.waitForSelector('.brand:focus');
    await p.goto(url + '?view=3d#tests');
    await p.waitForSelector('#tests.active');
    await p.waitForSelector('.pov:visible');
    await p.click('#wide');
    await p.setViewportSize({ width: 844, height: 390 });
    await p.click('#wide');
    await p.waitForSelector('#tests.active:visible');
    await p.click('#motion');
    await p.waitForSelector('#city:not([data-paced])');
    assert.equal(await p.locator('.pov').isVisible(), false);
    await p.click('#motion');
    await p.waitForSelector('#tests.active');
    await p.waitForSelector('.pov:visible');
    await p.evaluate(() =>
      document
        .querySelector('.pov')
        .getContext('webgl2')
        .getExtension('WEBGL_lose_context')
        .loseContext(),
    );
    await p.waitForSelector('.world:visible');
    assert.equal(await p.locator('#tests.active').isVisible(), true);
    assert.match(await p.locator('#view-status').innerText(), /unavailable/);
    await p.click('#motion');
    await p.waitForSelector('#city:not([data-paced])');
    assert.equal(await p.locator('#view-status').isVisible(), false);
    await p.close();
    console.log(
      width,
      '3D route, reversal, wide, classic, reading, night, replay and context loss passed',
    );
  }
  const p = await open(390, 'reduce');
  let loads = 0;
  p.on('request', (r) => {
    if (isBundle(r.url())) loads++;
  });
  await p.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (name, ...args) {
      return name === 'webgl2' ? null : original.call(this, name, ...args);
    };
  });
  await p.goto(url + '?view=3d#hooks');
  await p.waitForSelector('#hooks:visible');
  assert.equal(loads, 0);
  assert.equal(await p.locator('#view').isVisible(), false);
  await p.emulateMedia({ reducedMotion: 'no-preference' });
  await p.waitForSelector('#view-status:not(:empty)');
  await p.waitForSelector('#hooks.active');
  await p.waitForSelector('.world:visible');
  assert.equal(new URL(p.url()).searchParams.has('view'), false);
  assert.deepEqual(errors, []);
  console.log('Reduced motion and no-WebGL fallback passed');
} finally {
  await browser.close();
}
