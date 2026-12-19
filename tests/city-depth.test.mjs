import test from 'node:test';
import assert from 'node:assert/strict';
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { createPainter } from '../src/city/draw.js';
import { position, start, finish } from '../src/city/route.js';
import { tilt } from '../src/city/motion.js';
import { draw } from '../src/city/art/city.js';
import sharp from 'sharp';
// Measure the actual outline of each passing pose against the static foreground.
const foreground = await loadImage(
  await sharp(Buffer.from(draw('foreground')))
    .png()
    .toBuffer(),
);
const canvas = createCanvas(320, 280),
  ctx = canvas.getContext('2d');
const paint = createPainter(canvas, {
  head: await loadImage('public/art/quay/cyclist-head.webp'),
  jacket: await loadImage('public/art/quay/cyclist-jacket.webp'),
});
function visible(s, scale, reverse) {
  const [x, y] = position(s),
    [u, v] = position(s - 7),
    [a, b] = position(s + 7);
  const angle = Math.atan2((b - v) / tilt, a - u) + (reverse ? Math.PI : 0);
  paint({ angle, travel: s, night: false });
  const count = () => {
    const data = ctx.getImageData(0, 0, 320, 280).data;
    let n = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] > 128) n++;
    return n;
  };
  const pixels = count();
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.scale(1 / scale, 1 / scale);
  ctx.drawImage(foreground, -x, -y);
  ctx.restore();
  return count() / pixels;
}

test('train passes behind the overhead poles and in front of the cycle bridge', () => {
  const track = createCanvas(724, 2662).getContext('2d');
  const slope = Math.tan((12 * Math.PI) / 180);
  track.drawImage(foreground, 0, 0);
  for (const x of [90, 245, 400, 555, 710]) {
    const y = Math.round(1145 + x * slope);
    assert.ok(track.getImageData(x, y, 1, 1).data[3] > 220, 'missing mast at ' + x);
    assert.ok(track.getImageData(x - 9, y, 1, 1).data[3] < 50, 'blocked window at ' + x);
  }
  // Sample the strip swept by the carriage roofs across the descending cycle bridge.
  for (let x = 265; x <= 360; x++) {
    const top = Math.floor(1114 + x * slope);
    const strip = track.getImageData(x, top, 1, 17).data;
    for (let i = 3; i < strip.length; i += 4) {
      assert.ok(strip[i] < 50, 'railing covers the roof at ' + x);
    }
  }
});

test('only the hanging lantern crosses the rider at the railway arch', () => {
  const arch = createCanvas(140, 90).getContext('2d');
  arch.drawImage(foreground, -280, -1320);
  const alpha = (x, y) => arch.getImageData(x - 280, y - 1320, 1, 1).data[3];
  assert.ok(alpha(349, 1352) > 240, 'lantern must hang in front of the cyclist');
  for (const x of [297, 392]) {
    assert.ok(alpha(x, 1370) < 10, 'side lamps must stay behind the cyclist');
  }
});

test('the route has ground under both the bridges and the street openings', async () => {
  const { data, info } = await sharp(Buffer.from(draw('quays')))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  assert.equal(info.width, 724);
  assert.equal(info.height, 2662);
  for (let s = start; s <= finish; s++) {
    const [x, y] = position(s);
    if (x < 0 || x >= 724) continue;
    const alpha = data[4 * (Math.floor(y) * info.width + Math.floor(x)) + 3];
    assert.ok(alpha > 200, 'missing ground at ' + s);
  }

  // The curved stone return at the east end of the last bridge reaches the waterline.
  for (const [x, y] of [[612, 2213], [630, 2220], [642, 2225], [670, 2236], [695, 2251]]) {
    for (let depth = 1; depth <= 28; depth++) {
      const alpha = data[4 * ((y + depth) * info.width + x) + 3];
      assert.ok(alpha > 200, `open gap in the quay at ${x},${y + depth}`);
    }
  }
});

test('both rider sizes travel behind walls and reappear through the openings in either direction', () => {
  const probes = [
    [150, 0.96, 1],
    [199, 0.99, 1], // Rider passes in front of the REMA streetlamp.
    [344, 0.93, 1], // The tree overlaps the wheels, but the far posts must clear the helmet.
    [420, 0.8, 0.99],
    [519, 0, 0.02],
    [528, 0, 0.01],
    [534, 0, 0.01],
    [590, 0.95, 1],
    [690, 0.85, 0.96], // Near railing only, clear of the flowers behind it.
    [871, 0.8, 0.98],
    [1040, 0.9, 1],
    [1060, 0.99, 1], // The airport quay's last post and chain sit behind the rider.
    [1255, 0, 0.4],
    [1275, 0, 0.04],
    [1290, 0.04, 0.1],
    [1310, 0.2, 0.38],
    [1335, 0.52, 0.65], // The rider passes behind the suspended lantern.
    [1360, 0.71, 0.97],
    [1410, 0.99, 1],
    [1645, 0.99, 1],
    [1710, 0.1, 0.3],
    [1760, 0.99, 1],
    [1830, 0.98, 1],
    [1910, 0.8, 0.99],
    [2024, 0.99, 1], // The boardwalk wraps around the observatory.
    [2044, 0.99, 1],
    [2073, 0.99, 1],
    [2112, 0.99, 1],
    [2183, 0.72, 0.95],
    [2312, 0.99, 1], // Far flower bed at the last bend.
    [2455, 0.99, 1], // The Eupry entrance planter stays behind the rider.
    [2490, 0.85, 1],
    [2570, 0.99, 1],
  ];
  for (const [s, min, max] of probes) {
    for (const scale of [0.74, 1.03])
      for (const reverse of [false, true]) {
        const ratio = visible(s, scale, reverse);
        assert.ok(ratio >= min && ratio <= max, `s=${s} scale=${scale} reverse=${reverse} visible=${ratio}`);
      }
  }
});
