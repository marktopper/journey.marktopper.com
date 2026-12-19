import test from 'node:test';
import assert from 'node:assert/strict';
import { canal, market, garden, gravel, directionAt, position, rideDistance, rideFrame, start, finish, travelForOffset } from '../src/city/route.js';
import { handle, pedal, pose, tau } from '../src/city/motion.js';

test('the cyclist follows the crossings from REMA to the Eupry racks', () => {
  assert.deepEqual(position(start - 500), [164, 270]);
  assert.deepEqual(position(finish + 500), [539, 2566]);
  for (const [s, x, y] of [...canal, ...market, ...garden, ...gravel]) {
    assert.deepEqual(position(s), [x, y]);
  }
  for (let s = start; s < finish; s++) {
    const [x, y] = position(s);
    const [u, v] = position(s + 1);
    assert.ok(Math.hypot(u - x, v - y) < 10, 'discontinuity at ' + s);
    if (x > 724) assert.ok((s > 700 && s < 800) || (s > 2300 && s < 2450));
  }
});

test('visible stretches keep their five-to-one scroll pace at every size', () => {
  for (const [width, windowHeight] of [[320, 586], [390, 780], [820, 960], [1240, 810]]) {
    const pixel = width / 724;
    const distance = rideDistance(pixel);
    const height = 2662 * pixel;
    const frame = y => rideFrame(distance, y, height, windowHeight);
    assert.deepEqual(frame(-50), { target: start, offset: 0 });
    assert.deepEqual(frame(distance + 50), { target: finish, offset: height - windowHeight });
    const halfway = frame(rideDistance(pixel, (start + finish) / 2));
    assert.ok(Math.abs(halfway.offset - (height - windowHeight) / 2) < .001);
    for (const s of [350, 1360, 2490]) {
      for (const dy of [100, -100]) {
        const moved = frame(rideDistance(pixel, s) + dy).target - s;
        assert.ok(Math.abs(moved * pixel - dy / 5) < 0.001);
      }
    }
  }
});

test('the Laravel passage takes longer in both directions without slowing the visible approach or exit', () => {
  for (const pixel of [390 / 724, 1240 / 724]) {
    const travel = s => rideDistance(pixel, s);
    const target = y => rideFrame(rideDistance(pixel), y, 2662 * pixel, 740).target;
    for (const direction of [1, -1]) {
      const entry = direction === 1 ? 518 : 535;
      const exit = direction === 1 ? 535 : 518;
      const step = direction * 5 * pixel;
      const inside = target(travel(entry) + 34 * step);
      assert.ok(inside > 518 && inside < 535);
      assert.ok(Math.abs(target(travel(entry) - 10 * step) - (entry - 10 * direction)) < .001);
      assert.ok(Math.abs(target(travel(exit) + 10 * step) - (exit + 10 * direction)) < .001);
    }
  }
});

test('the bike spends longer beyond the edge on the longer return to Eupry', () => {
  const frame = travel => rideFrame(rideDistance(1), travel, 2662, 650);
  let previousExtra = 0;
  for (const [from, to] of [[745, 765], [2362, 2389]]) {
    const begin = rideDistance(1, from), end = rideDistance(1, to);
    const extra = end - begin - 5 * (to - from);
    assert.ok(extra > previousExtra);
    previousExtra = extra;
    for (const direction of [1, -1]) {
      const step = direction * (end - begin) / 20;
      const first = direction === 1 ? begin : end;
      let prev = frame(first);
      for (let i = 1; i <= 20; i++) {
        const next = frame(first + i * step);
        assert.ok(position(next.target)[0] >= 764);
        assert.ok((next.target - prev.target) * direction > 0);
        assert.ok((next.offset - prev.offset) * direction > 0);
        prev = next;
      }
    }
  }
});

test('the slowed camera keeps the rider in frame at the airport and Eupry and between stops', () => {
  for (const [width, height] of [[320, 586], [390, 780], [844, 326], [915, 328], [1240, 810]]) {
    const pixel = width / 724;
    const distance = rideDistance(pixel);
    for (let s = start; s <= finish; s++) {
      const { offset, target } = rideFrame(distance, rideDistance(pixel, s), 2662 * pixel, height);
      assert.ok(Math.abs(target - s) < .001);
      const [x, y] = position(s);
      if (x > 724) continue;
      const ground = y * pixel - offset;
      assert.ok(ground >= 70 * pixel && ground < height, `${width} × ${height} at ${s}`);
    }
  }
});

test('the first marker fits in the initial frame of a short split window', () => {
  const viewport = 260;
  const pixel = viewport * 2.75 / 724;
  const { offset } = rideFrame(rideDistance(pixel), 0, 2662 * pixel, viewport);
  assert.ok(89 * pixel - offset >= 0);
  assert.ok(277 * pixel - offset <= viewport);
});

test('landmark focus can reach both camera turns on a landscape phone', () => {
  const pixel = 812 / 724;
  const distance = rideDistance(pixel);
  const height = 2662 * pixel;
  for (const center of [843, 2447]) {
    const offset = center * pixel - 311 / 2;
    const travel = travelForOffset(offset, distance, height, 311);
    assert.ok(Math.abs(rideFrame(distance, travel, height, 311).offset - offset) < 1);
  }
});

test('slow scrolling turns the rider in either direction without reacting to jitter', () => {
  let state = directionAt(undefined, 960);
  for (const target of [959, 960, 958, 959]) {
    state = directionAt(state, target);
    assert.equal(state.reverse, false);
  }
  for (let s = 960; s >= 870; s -= 0.5) state = directionAt(state, s);
  assert.equal(state.reverse, true);
  assert.equal(directionAt(state, 872).reverse, true);
  for (let s = 870; s <= 960; s += 0.5) state = directionAt(state, s);
  assert.equal(state.reverse, false);
});

test('both hands and feet stay attached through the entire crank cycle', () => {
  for (let i = 0; i < 32; i++) {
    const angle = tau * i / 32;
    const { limbs } = pose(angle);
    for (const [index, side] of [-1, 1].entries()) {
      const { hand, foot, knee, elbow } = limbs[index];
      const [x, y, z] = pedal(side, angle);
      assert.deepEqual(foot, [x, y, z + 2.4]);
      assert.deepEqual(hand, handle(side));
      assert.ok([...knee, ...elbow].every(Number.isFinite));
    }
  }
});
