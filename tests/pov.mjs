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
    // The school fills the phone view. The contest has a tree in both frames.
    await p.click('#map');
    await p.click('#desktop [href="#contest"]');
    await p.waitForSelector('#contest.active');
    const summer = await frame();
    // Returning from the back-forward cache rechecks the Copenhagen calendar.
    await p.evaluate(() => {
      history.replaceState(null, '', '?season=blossom&view=3d#contest');
      window.dispatchEvent(new Event('pageshow'));
    });
    await p.waitForSelector('body[data-season="blossom"]');
    assert.ok(!summer.equals(await frame()), 'spring trees kept summer foliage');
    await p.click('#map');
    await p.click('#desktop [href="#school"]');
    for (const stop of stops) {
      await p.waitForSelector('#' + stop.slug + '.active');
      assert.ok(await p.locator('.active .ride-caption').isVisible(), stop.slug);
      const box = await p.locator('.pov').boundingBox();
      assert.ok(
        Math.abs(box.x) < 1 &&
          Math.abs(box.y) < 1 &&
          Math.abs(box.width - width) < 1 &&
          Math.abs(box.height - p.viewportSize().height) < 1,
        JSON.stringify(box),
      );
      if (['airport', 'vigo', 'patches'].includes(stop.slug)) {
        const cue = p.locator('.active .see-work');
        const trigger = async () => {
          if (width === 390) await cue.tap();
          else await cue.press('Enter');
        };
        const position = await p.evaluate(() => scrollY);
        await trigger();
        if (stop.slug === 'airport') await p.keyboard.press('Shift');
        await p.waitForSelector('.active [data-rewind]');
        assert.ok((await p.evaluate(() => scrollY)) > position);
        const result = p.locator('.active .ride-caption [role=status]');
        await p.waitForSelector('.active .cue-result:not(:empty)', { state: 'attached' });
        assert.match(
          await result.innerText(),
          { airport: /A4 to B8/, vigo: /order 42/, patches: /fix applied/ }[stop.slug],
        );
        await result.evaluate((el) => {
          const observer = new MutationObserver(() => {
            if (!el.textContent.startsWith('Rewound')) return;
            el.dataset.announcedAt = String(scrollY);
            observer.disconnect();
          });
          observer.observe(el, { childList: true });
        });
        await trigger();
        await p.waitForFunction((y) => Math.abs(scrollY - y) < 2, position);
        await p.waitForSelector('.active .see-work:not([data-rewind])');
        await p.waitForSelector('.active .cue-result[data-announced-at]', { state: 'attached' });
        assert.ok(Math.abs(Number(await result.getAttribute('data-announced-at')) - position) < 2);
        assert.match(await result.innerText(), /Rewound/);
      }
      if (stop.slug === 'airport') {
        if (await p.isVisible('#screen')) {
          await p.click('#screen');
          await p.waitForFunction(() => !!document.fullscreenElement);
          await p.click('#screen');
          await p.waitForFunction(() => !document.fullscreenElement);
        }
        await p.click('.active .open-story');
        await p.waitForSelector('.story-open');
        assert.equal(await p.locator('.active .ride-caption').isVisible(), false);
        assert.equal(await p.locator('.active > p').isVisible(), true);
        await p.keyboard.press('Escape');
        await p.waitForSelector('#airport.active .open-story:focus');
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
        assert.equal(await p.isVisible('.active .side'), false);
        await p.click('.active .open-story');
        await p.click('.active .side');
        await p.click('#flip');
        await p.keyboard.press('Escape');
        await p.waitForSelector('.active .side:focus');
        await p.click('#close-story');
      }
      await p.focus('.active .steps a:last-child');
      await p.keyboard.press('Enter');
    }
    assert.equal(new URL(p.url()).hash, '#arrival');
    await p.click('#souvenirs [href="#puzzible"]');
    await p.waitForSelector('#puzzible .side:focus');
    await p.keyboard.press('Enter');
    await p.waitForSelector('#tiles[open]');
    await p.keyboard.press('Escape');
    await p.click('#map');
    await p.click('#desktop [href="#arrival"]');
    await p.click('#arrival .cta');
    await p.waitForSelector('.brand:focus');
    await p.goto(url + '?view=3d#tests');
    await p.waitForSelector('#tests.active');
    await p.waitForSelector('.pov:visible');
    await p.click('.active .open-story');
    await p.setViewportSize({ width: 844, height: 390 });
    await p.click('#close-story');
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
      '3D route, reversal, project cues, fullscreen, classic, reading, night, replay and context loss passed',
    );
  }
  const small = await open(320);
  await small.setViewportSize({ width: 320, height: 480 });
  await small.goto(url + '?view=3d#airport');
  await small.waitForSelector('#airport.active .ride-caption');
  const heading = await small.locator('.active .ride-caption h2').boundingBox();
  const action = await small.locator('.active .see-work').boundingBox();
  assert.ok(heading.y + heading.height <= action.y);
  await small.click('.active .open-story');
  const close = await small.locator('#close-story').boundingBox();
  const district = await small.locator('.active > small').boundingBox();
  assert.ok(close.y + close.height <= district.y);
  await small.close();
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
