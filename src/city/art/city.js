import { readFileSync } from 'node:fs';
import {
  shade,
  at,
  repeat,
  path,
  oval,
  line,
  use,
  paint,
  palette,
  lights,
  gilt,
  light,
  ink,
} from './palette.js';
import { groceries, pier, accents } from './details.js';
import { train } from './train.js';
import { streetKit } from './street.js';
import { kit, streets, festoons, keepsake, windowScene, festivalSprites } from './festivals.js';
import { harbour, railings, kerbs } from './quays.js';
import { market, house, harbourOffice, bookshop, chimneyStack } from './houses.js';
import { gatehouse, terminal, exchange, skywalk, railway, observatory, luggageTrain, refractor, departure } from './landmarks.js';
import { streetSprites } from './street-sprites.js';

// The canopy needs a less regular silhouette at street scale. Embed once in the static back layer.
const linden = `<g id="linden">${shade(0, 0, 35, 10)}<image x="-60" y="-120" width="120" height="120" href="data:image/png;base64,${readFileSync('src/city/art/linden.png', 'base64')}"/></g>`;

function quays(theme) {
  return (
    harbour() +
    house(-31, 163, 66, 128, '', 0.41, 1) +
    house(34, 192, 85, 146, '', 0.36, 1) +
    use('tree', 264, 152, 1.1) +
    market() +
    use('linden', 336, 234, 1.07) +
    use('lamp', 98, 231, 0.88) +
    groceries() +
    terminal() +
    exchange() +
    observatory() +
    house(274, 2508, 112, 118, '', 0.11, -1) +
    use('tree', 268, 2507, 0.62) +
    use('pot', 311, 2514, 0.91) +
    harbourOffice() +
    pier() +
    streets(theme)
  );
}

function foreground(theme) {
  return gatehouse() + railway() + skywalk() + festoons(theme) + railings() + kerbs();
}

function birds(swan) {
  const plumage = swan ? '#ffe2a1' : '#c47b36';
  const wing =
    path('M-16 -7Q-12 -14 -6 -11L3 -13 14 -10 23 -11Q15 1 4 1L-9 0Z', swan ? '#b37760' : '#59273b', ink, 2) +
    path('M-12 -8Q-4 -15 5 -11L20 -10 11 -4 0 -3 8 -7 -8 -2Z', plumage) +
    line('M-6 -5L0 -9 12 -9M3 -6L11 -8', swan ? '#fffbd8' : '#ffb545', 1.5);
  const neck = swan ? 'M-12 -6C-21 -12 -5 -21 -9 -27Q-11 -31 -15 -27' : 'M-12 -5L-15 -13';
  return repeat(swan ? 2 : 3, (i) =>
    at(
      29 + i * (swan ? 72 : 31),
      swan ? 50 - i * 15 : 29 + (i % 2) * 10,
      line('M-31 6Q-25 11 11 9T30 4M-30 2Q-22 -1 -11 0M-21 12Q-1 16 19 11', '#51223d', 1.3) +
        line('M-20 5H-8M-5 4H5M7 6H21M-12 9H1M-3 13H6', '#ae5245', 1.4) +
        line('M-15 5h4M-1 4h6M10 6h4M-4 9h3', gilt, 1.3) +
        wing +
        line(neck, ink, 8) +
        line(neck, swan ? '#cc9161' : '#14534a', 5) +
        at(-1, -1, line(neck, plumage, 2.4)) +
        at(
          -15,
          swan ? -27 : -14,
          oval(0, 0, 4.7, 4.4, swan ? plumage : '#28634b') +
            path('M-3 0L-10 3H-4Z', '#fd9533') +
            oval(-2, -0.5, 1.35, 1.35, ink),
        ),
      `scale(${swan ? 0.76 : 0.52})`,
    ),
  );
}

export const drawings = {
  quays: [724, 2662, quays],
  foreground: [724, 2662, foreground],
  train: [290, 124, train],
  swans: [144, 72, () => birds(true)],
  ducks: [114, 52, () => birds(false)],
  departure: [108, 56, departure],
  baggage: [82, 34, luggageTrain],
  telescope: [106, 82, refractor],
  bookshop: [304, 192, bookshop],
  ...streetSprites,
  ...festivalSprites,
};

export function draw(name, theme) {
  if (name === 'window') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 610"><defs>${lights + kit(theme, true)}</defs>${windowScene(theme)}</svg>`;
  }
  if (name === 'motif') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-22 -41 44 44" stroke-linejoin="round"><defs>${theme === 'halloween' ? lights : ''}</defs>${keepsake(theme)}</svg>`;
  }
  const [w, h, body] = drawings[name];
  const illustration = body(theme);
  const scene = name === 'quays' || name === 'foreground' || name === 'bookshop';
  const defs = scene
    ? palette(theme) + accents + (theme ? kit(theme) : '') + streetKit(theme) + (name === 'quays' ? linden + chimneyStack : '')
    : illustration.includes('url(#') ? lights : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" stroke-linejoin="round">
    <defs>${defs}</defs>${illustration}</svg>`;
}
