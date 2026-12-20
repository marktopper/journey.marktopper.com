import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { chapters, n } from '../src/signal-room/story.js';
const url = new URL('/signal-room/', process.env.JOURNEY_URL || 'http://localhost:4321/').href;
const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];
async function open(width, height, opts = {}) {
  const p = await browser.newPage({ viewport: { width, height }, hasTouch: width < 500, ...opts });
  p.on('pageerror', (err) => errors.push(err.message));
  p.setDefaultTimeout(9500);
  return p;
}
async function chapter(p, i) {
  await p.waitForFunction(
    (t) => document.querySelector('#heading').textContent === t,
    chapters[i].heading,
  );
}
async function scrub(p, x) {
  await p.evaluate((n) => window.scrollTo(0, n * Math.max(1350, innerHeight * 2.35)), x);
  await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
}
try {
  for (const [w, h] of [
    [1360, 820],
    [390, 844],
  ]) {
    const p = await open(w, h);
    const click = (s) => (w < 500 ? p.tap(s) : p.click(s));
    await p.goto(url + '#airport');
    await chapter(p, 2);
    assert.ok(await p.isVisible('#stage'));
    await click('#notes');
    await p.waitForSelector('#details[open]');
    await p.keyboard.press('Escape');
    await click('#menu');
    await click('#list a[href="#vigo"]');
    await chapter(p, 3);
    await p.goBack();
    await chapter(p, 2);
    await p.reload();
    await chapter(p, 2);
    const y = () => p.evaluate(() => scrollY);
    const initial = await y();
    await click('#auto');
    await p.waitForFunction((a) => scrollY > a + 50, initial);
    await click('#auto');
    const paused = await y();
    await p.waitForTimeout(330);
    assert.equal(await y(), paused);
    await click('#auto');
    await p.waitForFunction((a) => scrollY > a + 40, paused);
    await p.mouse.wheel(0, 35);
    await p.waitForFunction(() => document.querySelector('#auto').innerText.includes('Autoplay'));
    await p.waitForTimeout(260);
    for (let i = 0; i < n; i++) {
      await scrub(p, i + 0.33);
      await chapter(p, i);
      assert.equal(await p.getAttribute('#track [aria-current]', 'href'), '#' + chapters[i].id);
      const layout = await p.evaluate(() => {
        let r = (s) => document.querySelector(s).getBoundingClientRect();
        return (
          r('#copy').top >= r('header').bottom - 8 &&
          r('#go').bottom <= r('#transport').top + 4 &&
          document.body.scrollWidth <= innerWidth + 1
        );
      });
      assert.ok(layout, 'Layout ' + w + ' ' + i);
      const { missions } = await import('../src/signal-room/missions.js');
      if (i === 5)
        assert.equal(await p.getByRole('button', { name: /strip, upside down/ }).count(), 2);
      for (const k of missions[i][2]) await click('#keys button:nth-child(' + (k + 1) + ')');
      await p.waitForFunction(
        (t) => document.querySelector('#answer').textContent === t,
        missions[i][3],
      );
      if (i === 5) assert.equal(await p.getByRole('button', { name: /strip, upright/ }).count(), 3);
      assert.ok((await p.innerText('#points')).includes(i + 1 + ' solved'));
    }
    await scrub(p, n - 0.16);
    await click('#auto');
    await p.waitForFunction(() => document.querySelector('#go').textContent.includes('Replay'));
    await click('#go');
    await chapter(p, 0);
    await p.keyboard.press('ArrowRight');
    await chapter(p, 1);
    await p.setViewportSize({ width: 844, height: 390 });
    await chapter(p, 1);
    await p.emulateMedia({ reducedMotion: 'reduce' });
    await p.waitForSelector('#book:visible');
    await p.emulateMedia({ reducedMotion: 'no-preference' });
    await p.waitForSelector('#stage:visible');
    await chapter(p, 1);
    assert.match(await p.innerText('#points'), /10 solved/);
    await p.close();
    console.log(w, 'navigation, autoplay, activities and reduced motion passed');
  }
  const compact = await open(320, 320);
  await compact.goto(url);
  await chapter(compact, 0);
  for (const [width, height] of [
    [320, 320],
    [320, 400],
    [375, 375],
    [320, 480],
    [375, 500],
    [568, 250],
  ]) {
    await compact.setViewportSize({ width, height });
    await compact.evaluate(() => document.fonts.ready);
    for (let i = 0; i < n; i++) {
      await scrub(compact, i + 0.33);
      await chapter(compact, i);
      const visible = await compact.evaluate(() => {
        const r = (s) => document.querySelector(s).getBoundingClientRect();
        return (
          r('#copy').top >= r('header').bottom - 4 &&
          r('#go').bottom <= r('#transport').top &&
          Array.from(document.querySelectorAll('#go,#notes,#reset,#keys button')).every((el) => {
            const { x, y, width, height } = el.getBoundingClientRect();
            return el.contains(document.elementFromPoint(x + width / 2, y + height / 2));
          })
        );
      });
      if (width === 320 && height === 320) {
        const initial = await compact.innerText('#answer');
        await compact.tap('#keys button:first-child');
        await compact.waitForFunction(
          (before) => document.querySelector('#answer').textContent !== before,
          initial,
        );
        await compact.tap('#reset');
        await compact.waitForFunction(
          (before) => document.querySelector('#answer').textContent === before,
          initial,
        );
      }
      assert.ok(visible, 'Controls at ' + width + '×' + height + ' chapter ' + i);
    }
  }
  await compact.close();
  for (const config of [{ javaScriptEnabled: false }, { reducedMotion: 'reduce' }, {}]) {
    const p = await open(320, 568, config);
    await p.goto(url + (Object.keys(config).length ? '' : '?read') + '#airport');
    await p.waitForSelector('#airport:visible');
    assert.equal(await p.locator('article section').count(), 21);
    assert.ok(await p.isHidden('#stage'));
    assert.doesNotMatch(
      await p.innerText('#book'),
      /Watch for that little parcel|Look closely at the railway/,
    );
    await p.focus('#book ol a[href="#voyager"]');
    await p.keyboard.press('Enter');
    await p.waitForSelector('#voyager:focus');
    await p.keyboard.press('Tab');
    assert.ok(await p.isVisible('#voyager a:focus'));
    await p.close();
  }
  assert.deepEqual(errors, []);
  console.log('HTML reading edition passed');
} finally {
  await browser.close();
}
