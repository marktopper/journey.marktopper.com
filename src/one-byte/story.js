import { stops } from '../story.js';

export const title = 'One Byte';
export const intro =
  'Follow a signal through my career. Steer between the rails to catch the gold fragments.';
export const chapters = [
  [
    'school teach',
    '2011 · Roskilde',
    'One Byte',
    'I’m Mark Topper. I began contributing to open source while studying web integration. After graduation I came back to teach.',
  ],
  [
    'debug devices',
    'PHP · Larapack',
    'Stop the clock',
    'I packaged Laravel’s dd() helper for plain PHP. Two letters let me inspect a value and stop the program before it changed.',
  ],
  [
    'airport',
    'Novasa · Copenhagen Airport',
    'Gate B8',
    'I ran the APIs that brought flight changes and security wait times to passengers already on their way.',
  ],
  [
    'vigo company',
    'Novasa · REMA 1000',
    'Order 42',
    'I built APIs for Vigo. The customer, the local shopper and the checkout all needed to agree on which order was changing hands.',
  ],
  [
    'voyager hooks',
    'Voyager · Hooks',
    'Branch out',
    'I maintained Laravel Voyager and built tools for adding features without keeping a separate copy of the project.',
  ],
  [
    'puzzible lamps',
    'Puzzible · Interaction',
    'Reassemble',
    'I built a puzzle generator and the services behind it. The message was a photograph that your friend had to put back together.',
  ],
  [
    'team exchange shipper',
    'ABOUT YOU · SCAYLE',
    'At scale',
    'I led full-stack development at ABOUT YOU and continued at SCAYLE. My responsibilities grew from architecture and delivery to running production systems.',
  ],
  [
    'contest credentials cases patches',
    'GetPatched · In development',
    'Back in time',
    'I’m building GetPatched to bring selected security fixes back to older packages while teams prepare for an upgrade. Scaling it is a 2027 goal.',
  ],
  [
    'tests outcall',
    'Ulties · TestParity',
    'Find the gap',
    'I worked on the parser behind TestParity. Matching a test to its own file reveals gaps a whole suite can hide.',
  ],
  [
    'eupry',
    'Eupry · January 2026',
    '4.2 degrees',
    'I work on backend systems and infrastructure for temperature monitoring. A reading becomes useful when you know where it came from and how the instrument was calibrated.',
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
export function ease(x, a = 0, b = 1) {
  const f = clamp((x - a) / (b - a));
  return f * f * (3 - 2 * f);
}
export function frame(p) {
  p = Math.max(0, Math.min(n, p));
  const from = Math.min(n - 1, Math.floor(p));
  const phase = p - from,
    move = from === n - 1 ? 0 : ease(phase, 0.59, 1);
  const i = from + (move >= 0.5 ? 1 : 0);
  return {
    p,
    from,
    i,
    phase,
    move,
    position: from + move,
    action: i === from ? ease(phase, 0.06, 0.52) : 0,
    end: p >= n - 0.001,
  };
}
