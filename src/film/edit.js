import { stops } from '../story.js';
export const scenes = [
  {
    id: 'desk',
    at: 0,
    label: 'Copenhagen  ·  2012',
    heading: 'Small',
    accent: 'Hours',
    line: 'I’m Mark Topper. I started writing open source software while I was still at school.',
    alt: 'A lamp lights a computer beside a rain-streaked attic window.',
    stories: ['school', 'teach'],
  },
  {
    id: 'keys',
    at: 5.25,
    label: 'Larapack  /  PHP',
    heading: 'Two',
    accent: 'letters',
    line: 'I packaged Laravel’s dd() for PHP. Two letters to stop a program and inspect a variable.',
    alt: 'The camera comes down to the keys of the computer.',
    stories: ['debug', 'devices'],
  },
  {
    id: 'airport',
    at: 9.5,
    label: 'Novasa  /  Copenhagen Airport',
    heading: 'Gate',
    accent: 'change',
    line: 'I ran the APIs that gave passengers flight updates and security wait times.',
    alt: 'A folded boarding pass opens onto a miniature airport.',
    stories: ['airport'],
  },
  {
    id: 'lab',
    at: 16.875,
    label: 'Eupry  /  2026',
    heading: 'One',
    accent: 'reading',
    line: 'At Eupry I work on temperature records. One number needs a place, a time and a calibrated instrument.',
    alt: 'A small laboratory stands under a glass dome.',
    stories: ['eupry'],
  },
];
export const more = [
  'company',
  'vigo',
  'team',
  'voyager',
  'hooks',
  'puzzible',
  'lamps',
  'patches',
  'cases',
  'exchange',
  'shipper',
  'contest',
  'credentials',
  'tests',
  'outcall',
];
export const duration = 26.5;
export const clock = (t) =>
  [Math.floor(t / 60), Math.floor(t % 60)].map((n) => String(n).padStart(2, '0')).join(':');

// The original ride has bike-specific cues. Keep the work and its sources here.
const copy = {
  devices: {
    story:
      'The library identifies the device from the request. My package gave a Laravel application a convenient way to use that answer.',
  },
  hooks: {
    line: 'A team could install a feature without editing Voyager itself. Composer could deliver the next update separately, too.',
    story:
      'My packages passed 1.8 million downloads combined. That count includes automated installs and updates.',
  },
  puzzible: {
    story:
      'The picture was both the message and the puzzle. The services behind the app handled the exchange between the players.',
  },
  lamps: {
    story:
      'On the original bicycle ride I moved the work of positioning 174 pieces of scenery into the build. I wrote a test to check that one lamp passes in front of my bike and the others stay behind it.',
  },
  tests: { story: 'At Ulties we built the TestParity documentation around working examples.' },
  airport: {
    story:
      'The app had to keep up with changes while passengers were already moving through the airport.',
  },
};
export const records = Object.fromEntries(stops.map((s) => [s.slug, { ...s, ...copy[s.slug] }]));
