// [route position, x, y] in the original city painting. Side streets go
// beyond the frame. The bridge artwork uses these same centre lines.
export const canal = [
  [981, 311, 968], [1010, 271, 1000], [1063, 224, 1050],
  [1110, 236, 1101], [1160, 292, 1146], [1202, 336, 1200], [1255, 347, 1285],
];
export const market = [
  [1465, 311, 1465], [1510, 331, 1517], [1568, 427, 1563],
  [1624, 514, 1612], [1670, 543, 1689], [1690, 546, 1720],
];
export const garden = [
  [1880, 272, 1837], [1910, 228, 1866], [1945, 155, 1884],
  [1975, 99, 1918], [2002, 78, 1965], [2024, 73, 2031],
];
export const gravel = [
  [2047, 82, 2091], [2073, 134, 2127], [2100, 207, 2139],
  [2131, 278, 2139], [2150, 316, 2148], [2170, 355, 2152],
];

const route = [
  [150, 164, 270], [205, 87, 261], [249, 32, 286],
  [291, 13, 320], [335, 28, 369], [393, 112, 428],
  [451, 230, 454], [487, 316, 471], [511, 409, 489],
  // Behind the rampart, then out through the Laravel gate.
  [532, 531, 535], [555, 496, 566], [590, 477, 599],
  [614, 490, 621], [668, 606, 661], [718, 717, 695],
  [745, 765, 734], [765, 765, 858], [793, 718, 927],
  // The footbridge in front of CPH.
  [829, 658, 950], [854, 599, 954], [892, 516, 936],
  [928, 435, 956], [960, 362, 964],
  ...canal,
  [1310, 354, 1363], [1360, 348, 1410], [1418, 334, 1440],
  ...market,
  [1718, 554, 1778], [1750, 524, 1820], [1783, 474, 1853],
  [1830, 365, 1849], ...garden,
  ...gravel,
  // Observatory bridge, then behind the Eupry offices to the racks.
  [2212, 447, 2137], [2254, 539, 2166], [2302, 644, 2207],
  [2338, 709, 2233], [2362, 765, 2320], [2389, 765, 2492],
  [2430, 701, 2571], [2485, 641, 2580], [2570, 539, 2566],
];

export const start = route[0][0];
export const finish = route.at(-1)[0];

// Keep detours in route order for routeAt. Inside the Laravel gate even
// the headlight is behind the wall here, so only hidden travel slows down.
const detours = [{ from: 519, to: 534, extra: 28 }];

// Only stretch the part of each side street where the entire bike clears
// the painting. A longer descent or a sharper turn back takes more travel.
const clearOfEdge = 724 + 40;
for (let i = 1; i < route.length - 2; i++) {
  const [from, x, y] = route[i];
  const [to, u, v] = route[i + 1];
  if (x < clearOfEdge || u < clearOfEdge) continue;
  const [, exitX, exitY] = route[i - 1];
  const [, returnX, returnY] = route[i + 2];
  const outgoing = Math.atan2(y - exitY, x - exitX);
  const incoming = Math.atan2(returnY - v, returnX - u);
  const turn = Math.acos(Math.cos(incoming - outgoing));
  // Allow a quarter of the hidden distance plus a 14px turning radius.
  const extra = Math.hypot(u - x, v - y) / 4 + 14 * turn;
  detours.push({ from, to, extra });
}

function ease(from, to, target) {
  const t = Math.max(0, Math.min(1, (target - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

// Ease into and out of each detour without changing the visible 5:1 pace.
const pace = 5;
export function rideDistance(pixel, target = finish) {
  let travel = target - start;
  for (const { from, to, extra } of detours) travel += extra * ease(from, to, target);
  return pace * travel * pixel;
}

// Invert only the short eased stretches. The same scroll position always
// gives the same view, even when reversing halfway through a turn.
function routeAt(travel) {
  let target = start + travel;
  for (const { from, to, extra } of detours) {
    if (target <= from) break;
    if (target >= to + extra) {
      target -= extra;
      continue;
    }
    let low = from, high = to;
    while (high - low > .0001) {
      const mid = (low + high) / 2;
      if (mid + extra * ease(from, to, mid) < target) low = mid;
      else high = mid;
    }
    return (low + high) / 2;
  }
  return target;
}

export function rideFrame(distance, travelled, mapHeight, windowHeight) {
  const pixel = distance / rideDistance(1);
  const target = travelled <= 0 ? start : travelled >= distance ? finish : routeAt(travelled / (pace * pixel));
  const progress = (target - start) / (finish - start);
  const range = Math.max(0, mapHeight - windowHeight);
  // Both side streets descend sharply while the bike is outside the frame.
  // Pan ahead at the airport on short screens, then settle on the Eupry
  // waterfront before the bike returns for the last horizontal stretch.
  const lead = Math.max(0, 130 * pixel - windowHeight * .2);
  const airport = ease(705, 790, target) - ease(835, 1070, target);
  const harbour = ease(2335, 2415, target);
  const pan = range * (progress + (1 - progress) * harbour) + lead * airport;
  // In very short landscape windows even the starting quay can be below
  // the fold. Keep a little space around the tyres and helmet.
  const ground = position(target)[1] * pixel;
  const framed = Math.max(ground + 18 * pixel - windowHeight, Math.min(ground - 76 * pixel, pan));
  const offset = Math.max(0, Math.min(range, framed));
  return { target, offset };
}

// Invert the camera pan for keyboard focus and motion-preference changes.
// Only needed on jumps, never while scrolling.
export function travelForOffset(offset, distance, height, viewport) {
  if (offset <= 0) return 0;
  if (offset >= height - viewport) return distance;
  let low = 0, high = distance;
  while (high - low > 0.5) {
    const mid = (low + high) / 2;
    if (rideFrame(distance, mid, height, viewport).offset < offset) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

// Ignore tiny trackpad oscillations, but accumulate slow movement until the
// rider has travelled three painted pixels away from the last turning point.
export function directionAt(previous, target) {
  if (!previous) return { extreme: target, reverse: false };
  const { extreme, reverse } = previous;
  const advance = reverse ? extreme - target : target - extreme;
  if (advance > 0) return { extreme: target, reverse };
  if (advance <= -3) return { extreme: target, reverse: !reverse };
  return previous;
}

// Catmull–Rom interpolation keeps the bends smooth even when scrubbing back.
export function position(scroll) {
  const s = Math.max(start, Math.min(scroll, finish));
  const i = route.findIndex(p => p[0] >= s);
  if (!i) return route[0].slice(1);
  const a = route[i - 2] ?? route[i - 1], b = route[i - 1];
  const c = route[i], d = route[i + 1] ?? c;
  const t = (s - b[0]) / (c[0] - b[0]);
  return [1, 2].map(k => {
    const m = (c[k] - a[k]) * 0.5;
    const n = (d[k] - b[k]) * 0.5;
    return b[k] + t * (m + t * ((3 - 2 * t) * (c[k] - b[k]) + (t - 2) * m + (t - 1) * n));
  });
}
