import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { scenes, duration } from '../src/film/edit.js';
const browser = await chromium.launch({ channel: 'chrome' });
const url = process.env.FILM_URL || 'http://localhost:4321/film/';
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [768, 1024],
  ]) {
    const p = await browser.newPage({ viewport: { width, height }, hasTouch: width < 1000 });
    const errors = [];
    p.on('pageerror', (err) => errors.push(err.message));
    p.setDefaultTimeout(5000);
    const wait = (t) =>
      p.waitForFunction((t) => {
        const v = document.querySelector('video');
        return !v.seeking && v.readyState >= 2 && Math.abs(v.currentTime - t) < 0.06;
      }, t);
    const scroll = async (t) =>
      p.evaluate(
        (f) => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * f),
        t / duration,
      );
    await p.goto(url);
    await wait(0);
    assert.equal(await p.locator('video').evaluate((v) => v.duration), duration);
    for (const s of scenes) {
      await scroll(s.at + 1);
      await wait(s.at + 1);
      assert.match(await p.locator('.cue:visible').innerText(), new RegExp(s.heading));
    }
    for (const scene of scenes.slice(1)) {
      await scroll(scene.at);
      await wait(scene.at);
      await p.waitForFunction(
        () => getComputedStyle(document.querySelector('.cue:not([hidden])')).opacity === '1',
      );
    }
    for (const t of [0, duration, 3, duration - 1, 2]) await scroll(t);
    await wait(2);
    await p.click('#play');
    await p.waitForFunction(() => document.querySelector('video').currentTime > 2.3);
    await p.mouse.wheel(0, 240);
    await p.waitForFunction(() => document.querySelector('video').paused);
    await p.click('#chapters');
    await p.locator('dialog a[href="#lab"]').click();
    const last = scenes.at(-1).at + 0.48;
    await wait(last);
    await p.setViewportSize({ width: height, height: width });
    await wait(last);
    await p.reload();
    await wait(last);
    await p.click('#text');
    assert.equal(await p.locator('.captions').isVisible(), false);
    await p.locator('input').focus();
    await p.keyboard.press('End');
    await wait(duration);
    assert.equal(await p.innerText('#play'), 'Replay');
    // Read before the first playback frame, even when media is still buffering.
    assert.equal(
      await p.locator('#play').evaluate((button) => {
        button.click();
        return window.scrollY;
      }),
      0,
    );
    await p.waitForFunction(
      () =>
        !document.querySelector('video').paused && document.querySelector('video').currentTime < 2,
    );
    await p.click('#play');
    await p.keyboard.press('Home');
    await wait(0);
    await p.emulateMedia({ reducedMotion: 'reduce' });
    await p.locator('#reading').waitFor();
    assert.equal(await p.locator('article h3').count(), 21);
    await p.setViewportSize({ width, height });
    await p.evaluate(() => document.fonts.ready);
    assert.deepEqual(
      await p.locator('article :is(h1,h2,h3,p,a)').evaluateAll((els) =>
        els
          .filter((el) => {
            const rect = el.getBoundingClientRect();
            return (
              rect.left < -1 || rect.right > innerWidth + 1 || el.scrollWidth > el.clientWidth + 1
            );
          })
          .map((el) => el.textContent.slice(0, 40)),
      ),
      [],
    );
    assert.deepEqual(errors, []);
    console.log(width, 'passed');
    await p.close();
  }
  for (const mode of ['failed', 'no-range', 'no-js', 'reduce']) {
    const p = await browser.newPage({
      javaScriptEnabled: mode !== 'no-js',
      reducedMotion: mode === 'reduce' ? 'reduce' : 'no-preference',
    });
    let requests = 0;
    await p.route('**/*.mp4', (r) => {
      requests++;
      if (mode === 'no-range')
        return r.fulfill({
          status: 200,
          contentType: 'video/mp4',
          path: 'dist/film/small-hours.mp4',
        });
      return r.abort();
    });
    await p.goto(url + '#airport');
    const failed = mode === 'failed' || mode === 'no-range';
    if (failed) await p.locator('#notice').waitFor({ timeout: 5000 });
    assert.equal(await p.locator('#reading').isVisible(), true);
    assert.equal(requests > 0, failed);
    await p.close();
    console.log(mode, 'passed');
  }
} finally {
  await browser.close();
}
