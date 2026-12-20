import { stops } from '../story.js';
export const title = 'City in Motion';
export const intro =
  'Walk, ride, drive and fly through Mark Topper’s work in a fictional Copenhagen.';
export const chapters = [
  [
    'school teach',
    '2011–2014 · Copenhagen',
    'City in Motion',
    'I’m Mark Topper. I started contributing to open source as a student, then went back to teach. Scroll to walk the waterfront.',
  ],
  [
    'debug devices',
    'Larapack · PHP',
    'Two letters',
    'I packaged Laravel’s dd() for plain PHP. Two letters let me stop a program and see what was inside a variable.',
  ],
  [
    'voyager hooks',
    'Open source · Laravel',
    'Voyager',
    'I maintained Voyager and built tools for adding features without changing the original code. Look for the yellow bus.',
  ],
  [
    'vigo company',
    'Novasa · REMA 1000',
    'One order',
    'I built APIs for Vigo. The customer, the shopper and the checkout all had to agree on which order was changing hands.',
  ],
  [
    'team exchange',
    'ABOUT YOU · SCAYLE',
    'After release',
    'I led full-stack development at ABOUT YOU and continued at SCAYLE. Our work went from design and delivery to running production systems.',
  ],
  [
    'airport',
    'Novasa · CPH',
    'Gate change',
    'I ran the APIs that brought flight changes and security wait times to passengers already on their way. Watch for the Oslo flight.',
  ],
  [
    'puzzible lamps',
    'Puzzible · Photos',
    'In pieces',
    'I built a puzzle generator and the services behind it. To see the picture a friend sent you, you had to put it back together.',
  ],
  [
    'shipper',
    'Ulties · Deployment',
    'Shipper',
    'I helped design a demo that puts a deployment plan beside the terminal output. Check what changes before you commit.',
  ],
  [
    'patches contest credentials cases',
    'GetPatched · In development',
    'Patch café',
    'I’m building GetPatched to bring selected fixes to older packages while teams prepare for an upgrade. Scaling it is a 2027 goal.',
  ],
  [
    'tests outcall',
    'Ulties · Developer tools',
    'TestParity',
    'I worked on the parser that connects each test to its own file. A whole suite can make coverage look better than it is.',
  ],
  [
    'eupry',
    'Eupry · January 2026',
    'The lab',
    'I work on backend systems and infrastructure for temperature monitoring. A reading needs context. Which room? Which instrument? When was it calibrated?',
  ],
].map(([ids, label, heading, line]) => ({
  id: ids.split(' ')[0],
  label,
  heading,
  line,
  records: ids.split(' ').map((id) => stops.find((s) => s.slug === id)),
}));
export const n = chapters.length;
export const number = (i) => String(i + 1).padStart(2, '0');
export const clamp = (x) => Math.max(0, Math.min(1, x));
export function ease(t, a = 0, b = 1) {
  const f = clamp((t - a) / (b - a));
  return f * f * (3 - 2 * f);
}
export const mix = (a, b, t) => a + (b - a) * t;
export const interiors = [
  { chapter: 3, start: 110, end: 123, task: 'Collect', visit: 3.55, exit: 3.94 },
  { chapter: 8, start: 482, end: 495, task: 'Review', visit: 8.61, exit: 8.98 },
  { chapter: 10, start: 533, end: 551, task: 'Check', visit: 10.84 },
];
// Scroll keyframes. Distances level off during boarding so the actor and vehicle meet.
const keys = [
  [0, 0],
  [1, 18],
  [1.87, 46],
  [2, 46],
  [2.86, 100],
  [3, 100],
  [4, 130],
  [4.18, 136],
  [4.33, 136],
  [5, 193],
  [5.61, 246],
  [5.74, 246],
  [5.92, 257],
  [6, 257],
  [7, 366],
  [7.82, 468],
  [8, 468],
  [9, 500],
  [10, 525],
  [11, 545],
];
function station(p) {
  let j = keys.findIndex(([time]) => time >= p);
  if (j <= 0) return j === 0 ? 0 : 545;
  const [a, x] = keys[j - 1],
    [b, y] = keys[j];
  let t = (p - a) / (b - a);
  const start = keys[j - 2]?.[1] === x,
    end = keys[j + 1]?.[1] === y;
  // Quadratic ramps join a constant-speed middle section.
  const l = start ? 0.19 : 0,
    r = end ? 0.19 : 0;
  t =
    (t < l ? (t * t) / (2 * l) : t > 1 - r ? 1 - (l + r) / 2 - (1 - t) ** 2 / (2 * r) : t - l / 2) /
    (1 - (l + r) / 2);
  return mix(x, y, t);
}
export function frame(value) {
  const p = Math.min(n, Math.max(value, 0)),
    i = Math.min(n - 1, Math.floor(p + 0.00045)),
    s = station(p);
  const pedal = ease(p, 1.87, 2) - ease(p, 2.86, 3);
  const seat = ease(p, 4.18, 4.33) - ease(p, 5.61, 5.74);
  const pilot = ease(p, 5.92, 6) - ease(p, 7.82, 8);
  const h = (ease(p, 6, 6.42) - ease(p, 7.39, 7.82)) * 34;
  const drift = (ease(p, 6.08, 6.71) - ease(p, 7.04, 7.78)) * 24;
  const dodge = (at, mid, finish) => ease(s, at, mid) - ease(s, mid, finish);
  const lane =
    1.09 * dodge(24, 30, 36) +
    1.61 * dodge(72, 79, 86) +
    2.26 * dodge(149, 166, 184) +
    1.31 * dodge(198, 207, 218) +
    0.95 * dodge(504, 511, 518);
  const x =
    6.4 -
    lane -
    0.7 * (ease(p, 1.73, 1.87) - ease(p, 2.94, 3.07)) -
    0.72 * pedal -
    2.85 * ease(p, 4, 4.18) -
    1.65 * seat +
    0.15 * (ease(p, 5.61, 5.74) - ease(p, 5.92, 6)) -
    1.65 * pilot +
    2.85 * ease(p, 7.94, 8.13) +
    drift;
  const turn = (at, mid, finish) =>
    s < at || s > finish
      ? 0
      : s < mid
        ? Math.sin((Math.PI * (s - at)) / (mid - at))
        : -Math.sin((Math.PI * (s - mid)) / (finish - mid));
  const yaw =
    0.21 * turn(24, 30, 36) +
    0.27 * turn(72, 79, 86) +
    0.18 * turn(149, 166, 184) +
    0.19 * turn(198, 207, 218) +
    0.194 * turn(504, 511, 518);
  const mode =
    p >= 5.97 && p < 7.91
      ? 'Flying'
      : p >= 4.25 && p < 5.68
        ? 'Driving'
        : p >= 1.94 && p < 2.94
          ? 'Cycling'
          : (p >= 1 && p < 1.9) || i === 9
            ? 'Running'
            : 'Walking';
  return {
    p,
    i,
    s,
    x,
    h,
    yaw,
    mode,
    seat,
    pilot,
    pedal,
    phase: clamp(p - i),
    end: p >= n - 0.0005,
    room: interiors.find((r) => s >= r.start && s < r.end),
  };
}
