// Run against a local production preview. Set ENGINE to firefox or webkit
// after installing the corresponding Playwright browser.
import { chromium, firefox, webkit } from 'playwright';
import assert from 'node:assert/strict';
import { stops } from '../src/story.js';
const engine = process.env.ENGINE || 'chrome';
const browser = await { chrome: chromium, chromium, firefox, webkit }[engine].launch(
  engine === 'chrome' ? { channel: 'chrome' } : {},
);
const url = 'http://localhost:4321/';
try {
  for (const width of [390, 768, 1440]) {
    const viewport = { width, height: width === 390 ? 844 : 900 };
    const page = await browser.newPage({ viewport, hasTouch: width === 390 });
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    page.setDefaultTimeout(4500);
    const releases = [];
    if (width === 390) {
      for (const part of ['head', 'jacket']) {
        const delayed = new Promise((resolve) => releases.push(resolve));
        await page.route('**/cyclist-' + part + '.webp', async (route) => {
          await delayed;
          await route.continue();
        });
      }
    }
    await page.goto(url + '?season=easter#devices', { waitUntil: 'domcontentloaded' });
    const active = async (slug) => page.locator('#' + slug + '.active').waitFor();
    await active('devices');
    if (width === 390) {
      const rider = () => page.locator('canvas').evaluate((canvas) => canvas.toDataURL());
      await page.waitForTimeout(300);
      for (const release of releases) {
        const placeholder = await rider();
        release();
        await page.waitForFunction(
          (blank) => document.querySelector('canvas').toDataURL() !== blank,
          placeholder,
        );
      }
      const initial = await rider();
      await page.evaluate(() => scrollBy(0, 810));
      await active('company');
      await page.evaluate(() => scrollBy(0, -810));
      await active('devices');
      assert.ok(initial !== (await rider()), 'The bike should turn after a large reverse flick');
    }
    if (width === 390 && ['chrome', 'chromium'].includes(engine)) {
      const touch = await page.context().newCDPSession(page);
      const before = await page.evaluate(() => scrollY);
      const bikeBefore = await page.locator('canvas').evaluate((bike) => bike.style.transform);
      const swipe = () =>
        touch.send('Input.synthesizeScrollGesture', {
          x: 180,
          y: 370,
          yDistance: -245,
          speed: 750,
          gestureSourceType: 'touch',
        });
      await swipe();
      assert.ok((await page.evaluate(() => scrollY)) > before + 180, 'Swipe did not scroll');
      await page.waitForFunction(
        (start) => document.querySelector('canvas').style.transform !== start,
        bikeBefore,
      );
      for (let count = 1; count < 4 && !(await page.locator('#company.active').count()); count++) {
        await swipe();
      }
      await active('company');
      await touch.detach();
    }
    for (const slug of ['devices', 'hooks', 'tests', 'puzzible']) {
      await page.click('#map');
      await page.click('#desktop [href="#' + slug + '"]');
      await active(slug);
      await page.click('.active .side');
      await page.locator('dialog[open] button:not(form button)').first().click();
      await page.keyboard.press('Escape');
      await page.waitForSelector('.active .side:focus');
      assert.equal(
        await page.evaluate(() => document.activeElement.dataset.side),
        await page.getAttribute('.active .side', 'data-side'),
      );
    }
    await page.click('#motion');
    if (width === 390) {
      await page.waitForTimeout(140);
      await page.setViewportSize({ width: 844, height: 390 });
      await page.waitForTimeout(220);
      assert.ok(Math.abs((await page.locator('#puzzible').boundingBox()).y - 52) < 3);
      for (const height of [550, 720]) {
        await page.setViewportSize({ width: 844, height });
        await page.waitForTimeout(150);
        assert.ok(Math.abs((await page.locator('#puzzible').boundingBox()).y - 52) < 3);
      }
      await page.setViewportSize(viewport);
      await page.waitForTimeout(220);
    }
    assert.equal(await page.locator('.stop:visible').count(), stops.length);
    await page.evaluate(() => scrollBy(0, 100));
    const y = await page.evaluate(() => scrollY);
    await page.setViewportSize({ ...viewport, height: viewport.height - 55 });
    await page.waitForTimeout(150);
    assert.ok(Math.abs(y - (await page.evaluate(() => scrollY))) < 2, 'resize moved reader');
    await page.click('#motion');
    await active('puzzible');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForSelector('#city:not([data-paced])');
    await page.click('#puzzible .steps a:last-child');
    await page.waitForSelector('#desktop a[aria-current][href="#lamps"]', { state: 'attached' });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await active('lamps');
    await page.click('#map');
    await page.click('#desktop [href="#school"]');
    if (width === 390) {
      await active('school');
      await page.setViewportSize({ width: 844, height: 390 });
      await page.waitForTimeout(220);
      assert.ok((await page.locator('#school').boundingBox()).y < 390);
      await page.setViewportSize(viewport);
      await page.waitForTimeout(220);
    }
    for (const s of stops) {
      await active(s.slug);
      await page.focus('.active .steps a:last-child');
      await page.keyboard.press('Enter');
    }
    assert.equal(new URL(page.url()).hash, '#arrival');
    if (width === 390) {
      await page.waitForTimeout(150);
      for (let i = 0; i < 2; i++) {
        await page.click('#motion');
        await page.waitForTimeout(150);
        assert.ok(Math.abs((await page.locator('#arrival').boundingBox()).y - 52) < 3);
      }
      await page.evaluate(() => scrollBy(0, -700));
      await page.waitForTimeout(180);
      for (const size of [{ width: 844, height: 390 }, viewport]) {
        await page.setViewportSize(size);
        await page.waitForTimeout(200);
        assert.equal(await page.locator('.active').getAttribute('id'), 'eupry');
      }
      await page.waitForTimeout(180);
      await page.click('#motion');
      await page.waitForTimeout(180);
      assert.ok(Math.abs((await page.locator('#eupry').boundingBox()).y - 52) < 3);
      await page.click('#motion');
      await active('eupry');
      await page.click('.active .steps a:last-child');
    }
    await page.focus('#arrival .cta');
    await page.keyboard.press('Enter');
    await page.waitForSelector('.brand:focus');
    assert.ok((await page.evaluate(() => scrollY)) < 10, 'Replay did not reach the studio');
    const current = async (slug) =>
      page.waitForSelector('#desktop a[aria-current][href="#' + slug + '"]', { state: 'attached' });
    await current('home');
    await page.click('.intro a[href="#arrival"]');
    await current('arrival');
    await page.setViewportSize(viewport);
    await page.waitForTimeout(200);
    await current('arrival');
    assert.ok(
      Math.abs(
        (await page.locator('#arrival').boundingBox()).y -
          (await page.locator('.mast').boundingBox()).height,
      ) < 3,
    );
    assert.equal(await page.locator('#skyline .lit').count(), 0);
    await page.focus('#arrival .cta');
    await page.keyboard.press('Enter');
    await page.waitForSelector('.brand:focus');
    await page.keyboard.press('Tab');
    // WebKit's default Tab order skips links and buttons. In that case
    // the first eligible element is the school chapter's disclosure.
    const first = await page.evaluate(() =>
      document.activeElement.matches('.mast *, #hero *, #school summary'),
    );
    assert.ok(
      first,
      'Replay focus: ' +
        (await page.evaluate(() => [
          scrollY,
          document.activeElement.tagName,
          document.activeElement.closest('article')?.id,
        ])),
    );
    assert.deepEqual(errors, []);
    console.log(engine, width, 'route, detours, resize, keyboard and reduced motion passed');
    await page.close();
  }
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto(url);
  assert.equal(await page.locator('.stop:visible').count(), stops.length);
  assert.equal(
    await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length),
    0,
  );
  console.log('Full reading route available without scripts');
} finally {
  await browser.close();
}
