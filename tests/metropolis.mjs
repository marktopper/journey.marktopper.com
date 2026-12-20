import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { chapters, n, interiors } from '../src/metropolis/story.js';
const url = new URL('/metropolis/', process.env.JOURNEY_URL || 'http://localhost:4321/').href;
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
    await chapter(p, 5);
    assert.ok(await p.isVisible('#stage'));
    await click('#notes');
    await p.waitForSelector('#details[open]');
    await p.keyboard.press('Escape');
    await click('#menu');
    await click('#list a[href="#vigo"]');
    await chapter(p, 3);
    await p.goBack();
    await chapter(p, 5);
    await p.reload();
    await chapter(p, 5);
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
      await chapter(p, i).catch(async (e) => {
        console.log(i, await p.innerText('#heading'), await p.innerText('#mode'));
        throw e;
      });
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
      if ([3, 8, 10].includes(i)) {
        const keyboard = w > 500 && i === 3;
        if (keyboard) {
          await p.focus('#read');
          const initialY = await y();
          await p.keyboard.press('e');
          await p.waitForTimeout(200);
          assert.equal(await y(), initialY);
          await p.focus('#notes');
          await p.keyboard.down('e');
        } else await click('#enter');
        await p.waitForFunction(
          (t) => document.querySelector('#enter').textContent === t,
          { 3: 'Collect', 8: 'Review', 10: 'Check' }[i],
        );
        if (keyboard) {
          await p.keyboard.down('e');
          await p.keyboard.up('e');
          await p.waitForTimeout(120);
          assert.equal(await p.textContent('#enter'), 'Collect');
          await p.keyboard.press('e');
        } else await click('#enter');
        await p.waitForFunction(
          (t) => document.querySelector('#line').textContent.includes(t),
          { 3: 'collected', 8: 'Review complete', 10: 'calibration record' }[i],
        );
        if (i !== 10) {
          await click('#enter');
          await p.waitForFunction(
            (x) => Math.abs(scrollY - x * Math.max(1350, innerHeight * 2.35)) <= 0.55,
            interiors.find((r) => r.chapter === i).exit,
          );
          await p.waitForSelector('#enter[hidden]', { state: 'attached' });
        }
      }
    }
    await scrub(p, 8.5);
    await click('#notes');
    await p.locator('#details').evaluate((el) => (el.scrollTop = el.scrollHeight));
    await p.keyboard.press('Escape');
    await scrub(p, 3.55);
    await click('#notes');
    assert.equal(await p.locator('#details').evaluate((el) => el.scrollTop), 0);
    await p.keyboard.press('Escape');
    for (const [at, mode] of [
      [7.31, 'Flying'],
      [4.62, 'Driving'],
      [2.12, 'Cycling'],
      [1.21, 'Running'],
      [0.28, 'Walking'],
    ]) {
      await scrub(p, at);
      assert.ok((await p.textContent('#mode')).startsWith(mode));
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
    await p.evaluate(() =>
      document
        .querySelector('canvas')
        .getContext('webgl2')
        .getExtension('WEBGL_lose_context')
        .loseContext(),
    );
    await p.waitForSelector('#book:visible');
    await p.close();
    console.log(w, 'navigation, autoplay, activities and reduced motion passed');
  }
  const compact = await open(1360, 820);
  await compact.goto(url);
  await chapter(compact, 0);
  for (const [width, height] of [
    [320, 480],
    [375, 667],
    [768, 1024],
    [844, 390],
    [1920, 730],
    [1920, 830],
    [568, 272],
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
          Array.from(
            document.querySelectorAll('#go,#notes,#enter:not([hidden]),#auto,#menu'),
          ).every((el) => {
            const { x, y, width, height } = el.getBoundingClientRect();
            return el.contains(document.elementFromPoint(x + width / 2, y + height / 2));
          })
        );
      });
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
