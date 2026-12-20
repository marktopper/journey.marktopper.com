import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { frame, lens } from '../src/desk/timeline.js';
import { chapters } from '../src/desk/chapters.js';

const url = new URL('/desk/', process.env.JOURNEY_URL || 'http://localhost:4321/').href;
const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];
async function open(width, height, opts = {}) {
  const p = await browser.newPage({ viewport: { width, height }, hasTouch: width < 500, ...opts });
  p.setDefaultTimeout(9500);
  p.on('pageerror', (e) => errors.push(e.message));
  return p;
}
async function chapter(p, i, done = false) {
  await p.waitForFunction(
    ([title, copy]) =>
      document.querySelector('#headline').textContent === title &&
      document.querySelector('#line').textContent === copy,
    [chapters[i].title, done ? chapters[i].result : chapters[i].line],
  );
}
async function scrub(p, x) {
  await p.evaluate((n) => window.scrollTo(0, n * Math.max(1350, innerHeight * 2.85)), x);
  await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
}
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
  ]) {
    const p = await open(width, height);
    const visit = async (id) => {
      await p.click('#index');
      await p.click('#chapters a[href="#' + id + '"]');
    };
    await p.goto(url + '#airport');
    await chapter(p, 2);
    await p.waitForTimeout(300);
    assert.equal(await p.getAttribute('#audio', 'aria-pressed'), 'false');
    assert.equal(await p.getAttribute('#auto', 'aria-pressed'), 'false');
    const toggle = () => (width === 390 ? p.tap('#auto') : p.press('#auto', 'Space'));
    const y = () => p.evaluate(() => scrollY);
    const startY = await y();
    await toggle();
    await p.waitForFunction((n) => scrollY > n + 45, startY);
    assert.equal(await p.getAttribute('#auto', 'aria-label'), 'Pause autoplay');
    assert.equal(await p.getAttribute('#audio', 'aria-pressed'), 'false');
    await toggle();
    const paused = await y();
    await p.waitForTimeout(380);
    assert.equal(await y(), paused);
    await toggle();
    await p.waitForFunction((n) => scrollY > n + 45, paused);
    await p.mouse.wheel(0, 100);
    await p.waitForSelector('#auto[aria-pressed="false"]');
    await p.waitForTimeout(200);
    await scrub(p, 2);
    await chapter(p, 2);
    await p.click('#audio');
    assert.equal(await p.getAttribute('#audio', 'aria-pressed'), 'true');
    await p.click('#audio');
    const shot = async () => {
      await p.mouse.move(8, 10);
      return p.locator('canvas').screenshot();
    };
    const before = await shot();
    if (width === 390) await p.tap('.object');
    else await p.press('#action', 'Enter');
    await chapter(p, 2, true);
    assert.ok(!before.equals(await shot()));
    await p.click('#rewind');
    await p.waitForFunction(
      (n) => Math.abs(scrollY - n * Math.max(1350, innerHeight * 2.85)) < 0.8,
      2,
    );
    await p.waitForTimeout(250);
    // Chrome may dither an edge of the progress indicator by one color level.
    const pixels = (bytes) => sharp(bytes).raw().toBuffer();
    const [start, back] = await Promise.all([pixels(before), pixels(await shot())]);
    assert.equal(start.length, back.length);
    assert.ok(
      start.every((v, i) => Math.abs(v - back[i]) <= 1),
      'Rewind must restore every pixel within one color level',
    );
    if (width === 1440) {
      await scrub(p, 2.635);
      await p.press('#action', 'Enter');
      await p.waitForFunction(() => document.querySelector('#caption').hasAttribute('data-cut'));
      await p.keyboard.press('Escape');
      for (const [x, index, done] of [
        [2.85, 2, true],
        [2.87, 3, false],
      ]) {
        await scrub(p, x);
        await chapter(p, index, done);
        assert.equal(await p.locator('#action:focus-visible').count(), 1);
        assert.equal(
          await p.locator('.buttons').evaluate((el) => getComputedStyle(el).opacity),
          '1',
        );
        assert.equal(
          await p.locator('#headline').evaluate((el) => getComputedStyle(el).opacity),
          '0',
        );
      }
      await scrub(p, 2);
      await chapter(p, 2);
    }
    await p.click('#more');
    await p.click('#notes summary');
    await p.keyboard.press('Escape');
    await p.waitForSelector('#more:focus');
    await p.keyboard.press('ArrowRight');
    await chapter(p, 3);
    await p.goBack();
    await chapter(p, 2);
    await p.reload();
    await chapter(p, 2);
    await visit('puzzible');
    await chapter(p, 5);
    await p.click('#try');
    for (const [i, turns] of [3, 0, 2, 0, 1, 0, 3, 0, 1].entries()) {
      for (let j = 0; j < turns; j++) await p.locator('.tiles button').nth(i).click();
    }
    assert.match(await p.innerText('#feedback'), /complete/);
    await p.keyboard.press('Escape');
    await p.waitForSelector('#try:focus');
    for (let i = 0; i < chapters.length; i++) {
      await scrub(p, i);
      await chapter(p, i);
      assert.equal(await p.getAttribute('#track [aria-current]', 'href'), '#' + chapters[i].id);
      if (i === chapters.length - 1) break;
      assert.ok(await p.isVisible('.object'), chapters[i].id);
      // Tap the printed dd() key and the moving label on bag 42, independently
      // of the size and position of the hit area.
      if (i === 1 || i === 3) {
        const position = i === 1 ? 1 : 3.4;
        if (i === 3) await scrub(p, position);
        const view = lens(width, height, i, frame(position).travel, 0);
        const [x, y] = i === 1 ? [1218, 233] : [1147, 530];
        const point = [(width * (x - view.x)) / view.w, (height * (y - view.y)) / view.h];
        if (width === 390) await p.touchscreen.tap(...point);
        else await p.mouse.click(...point);
        await p.waitForFunction(
          (n) => Math.abs(scrollY - n * Math.max(1350, innerHeight * 2.85)) < 0.8,
          i + 0.635,
        );
      } else await scrub(p, i + 0.635);
      await chapter(p, i, true);
      assert.ok((await p.locator('#action').boundingBox()).y < height - 44);
      if (i !== 5 && (await p.isVisible('#try'))) {
        await p.click('#try');
        await p.locator('#game-board>button').last().click();
        assert.ok((await p.innerText('#feedback')).length > 15);
        await p.keyboard.press('Escape');
      }
      await scrub(p, i + 0.86);
    }
    await p.locator('.souvenir:visible').first().click();
    await p.waitForFunction(() => location.hash !== '#return');
    await scrub(p, 11.79);
    await p.click('#auto');
    await chapter(p, 12);
    await p.waitForSelector('#auto[aria-pressed="false"]');
    assert.ok(await p.evaluate(() => scrollY >= document.body.scrollHeight - innerHeight - 1));
    await p.click('#auto');
    await chapter(p, 0);
    await p.click('#index');
    assert.equal(await p.getAttribute('#auto', 'aria-pressed'), 'false');
    await p.keyboard.press('Escape');
    await visit('return');
    await chapter(p, 12);
    await p.click('#action');
    await chapter(p, 0);
    await visit('lab');
    await chapter(p, 11);
    await p.setViewportSize({ width: 844, height: 390 });
    await chapter(p, 11);
    await p.click('#audio');
    await p.click('#auto');
    await p.emulateMedia({ reducedMotion: 'reduce' });
    await p.waitForSelector('#book:visible');
    assert.ok(await p.isHidden('#auto'));
    assert.equal(await p.getAttribute('#auto', 'aria-pressed'), 'false');
    assert.equal(await p.getAttribute('#audio', 'aria-pressed'), 'false');
    await p.emulateMedia({ reducedMotion: 'no-preference' });
    await p.waitForSelector('#player:visible');
    await chapter(p, 11);
    await p.evaluate(() =>
      document
        .querySelector('canvas')
        .getContext('webgl2')
        .getExtension('WEBGL_lose_context')
        .loseContext(),
    );
    await p.waitForSelector('#notice:not(:empty)');
    assert.ok(await p.isVisible('#book'));
    await p.close();
    console.log(
      width,
      'All scenes, side activities, rewind, history, motion and context loss passed',
    );
  }
  for (const config of [{ javaScriptEnabled: false }, { reducedMotion: 'reduce' }, {}]) {
    const p = await open(390, 844, config);
    let loaded = false;
    p.on('request', (req) => {
      if (/\/stage\..*\.js/.test(req.url())) loaded = true;
    });
    await p.goto(url + (Object.keys(config).length ? '' : '?read') + '#airport');
    await p.waitForSelector('#airport:visible');
    assert.equal(loaded, false);
    assert.equal(await p.locator('article section').count(), 21);
    await p.close();
  }
  for (const [width, height] of [
    [667, 375],
    [844, 390],
  ]) {
    const phone = await open(width, height, { hasTouch: true });
    await phone.goto(url + '#vigo');
    await chapter(phone, 3);
    const view = lens(width, height, 3, 0, 0);
    await phone.touchscreen.tap(
      (width * (833 - view.x)) / view.w,
      (height * (551 - view.y)) / view.h,
    );
    await chapter(phone, 3, true);
    await phone.tap('#rewind');
    await chapter(phone, 3);
    await phone.close();
  }
  const slow = await open(390, 844);
  let release;
  const delayed = new Promise((resolve) => {
    release = resolve;
  });
  await slow.route('**/airport.webp', async (r) => {
    await delayed;
    await r.continue();
  });
  await slow.goto(url + '#airport', { waitUntil: 'domcontentloaded' });
  await slow.waitForSelector('#player[inert]:not([hidden])', { state: 'attached' });
  await slow.waitForSelector('#notice:not(:empty)');
  assert.ok(await slow.isVisible('#book'));
  release();
  await slow.waitForLoadState('networkidle');
  assert.ok(await slow.isHidden('#player'));
  await slow.close();
  const later = await open(390, 844);
  let deliver;
  const stalled = new Promise((resolve) => {
    deliver = resolve;
  });
  await later.route('**/airport.webp', async (r) => {
    await stalled;
    await r.continue();
  });
  await later.goto(url);
  await chapter(later, 0);
  const select = async (id) => {
    await later.click('#index');
    await later.click('#chapters a[href="#' + id + '"]');
  };
  await select('airport');
  await later.waitForSelector('#player[inert]');
  assert.equal(await later.getAttribute('#read', 'href'), '?read#airport');
  await select('vigo');
  await chapter(later, 3);
  await later.waitForTimeout(6700);
  assert.ok(await later.isVisible('#player:not([inert])'));
  await select('airport');
  await later.waitForSelector('#notice:not(:empty)');
  assert.ok(await later.isVisible('#book'));
  assert.ok(later.url().endsWith('#airport'));
  deliver();
  await later.waitForLoadState('networkidle');
  await later.close();
  const keyboard = await open(1200, 750);
  let fetchAirport;
  const waitForKey = new Promise((resolve) => {
    fetchAirport = resolve;
  });
  await keyboard.route('**/airport.webp', async (r) => {
    await waitForKey;
    await r.continue();
  });
  await keyboard.goto(url + '#keys', { waitUntil: 'domcontentloaded' });
  await chapter(keyboard, 1);
  await keyboard.focus('#action');
  await keyboard.keyboard.press('ArrowRight');
  await keyboard.waitForSelector('#player[inert]');
  fetchAirport();
  await chapter(keyboard, 2);
  await keyboard.waitForSelector('#action:focus');
  await keyboard.close();
  const p = await open(320, 568);
  await p.route('**/airport.webp', (r) => r.abort());
  await p.goto(url + '#keys');
  await chapter(p, 1);
  await scrub(p, 2);
  await p.waitForSelector('#notice:not(:empty)');
  assert.ok(p.url().endsWith('#airport'));
  assert.ok(await p.isVisible('#book'));
  await p.close();
  assert.deepEqual(errors, []);
  console.log('No script, reduced motion, résumé, asset failure passed');
} finally {
  await browser.close();
}
