// All motifs share the street kit’s baseline and a 40-unit footprint.
// Keep fixed decorations in the scenery and draw moving details separately.
import { at, repeat, random, use, line, path, rect, glow, shade, oval, ink, light, gilt } from './palette.js';

const star = path('M0 -10L3 -3 10 -3 5 2 6 9 0 5 -6 9 -5 2 -10 -3 -3 -3Z', '#ffed91', '#dd7336', 1.6);
const flower =
  repeat(5, (i) =>
    at(
      0,
      0,
      path('M0 0Q-10 -10 -2 -15L0 -12 3 -15Q10 -10 0 0', '#fb88ac', '#8e3356') +
        path('M-3 -10L-1 -5 3 -10 0 -3Z', '#ffe1cc'),
      'rotate(' + i * 72 + ')',
    ),
  ) + oval(0, 0, 3, 3, '#ffe780');
const leaf =
  path(
    'M0 0L1 -8 -15 -10 -10 -14 -19 -23 -9 -21 -8 -27 -3 -22 2 -36 7 -22 11 -26 11 -19 20 -22 12 -12 15 -10 3 -8 2 0Z',
    '#cf4b22',
    '#5b1e33',
    1.6,
  ) +
  path('M1 -8L-11 -20 -6 -16 2 -13 2 -29 5 -15 12 -16Z', '#ff9b27') +
  line('M1 -2L2 -20M2 -12L-7 -16M3 -13L9 -16', light, 1.3);
const butterfly =
  repeat(2, (i) =>
    at(
      0,
      -16,
      path('M0 1Q4 -13 18 -15Q21 -3 13 0Q19 11 7 11Z', '#c7491c', ink, 2) +
        path('M3 -2L10 -10 15 -11 11 -4ZM5 1L11 1 11 6 8 7Z', '#ffd436') +
        line('M0 -5L4 -11M15 -8h2M13 -6h2M11 8h2', light, 1.7),
      'scale(' + (i ? -1 : 1) + ' 1)',
    ),
  ) + oval(0, -16, 2, 8, ink);
const egg =
  path('M0 -37C10 -37 15 -22 15 -15Q15 0 0 0T-15 -15C-15 -22 -10 -37 0 -37Z', '#8b3976', ink, 2) +
  oval(-2, -18, 12, 15, '#f26297') +
  path('M-14 -18L-8 -13 -2 -19 5 -14 14 -19V-13L5 -8 -2 -13 -8 -8 -14 -12Z', '#ffd45c') +
  line('M-11 -24Q0 -20 11 -24M-9 -6Q0 -2 9 -6', '#99ffdd', 3) +
  line('M-8 -26L-5 -31M-3 -32H0', '#ffefbf', 2.5);
const pumpkin =
  line('M-1 -21L-1 -31 5 -35', ink, 6) +
  line('M-2 -23V-32L4 -35', '#968636', 3) +
  oval(0, -14, 19, 14, ink) +
  repeat(3, (i) => oval((i - 1) * 9, -14, 8.6, i === 1 ? 14 : 12, i === 1 ? '#ff8920' : '#db4411')) +
  path(
    'M-13 -21L-3 -15H-11ZM12 -21L3 -15H11ZM-13 -12L-5 -9V-7H-2V-9H8L12 -12 7 -5H-8Z',
    '#fff481',
    '#712025',
    1.3,
  );
const flag =
  line('M-15 0V-38', '#58203c', 4) +
  line('M-16 -1V-36', gilt, 1.6) +
  path('M-14 -35Q-5 -39 3 -35T19 -35V-14Q11 -10 3 -14T-14 -14Z', '#d92342', ink, 1.6) +
  line('M-4 -36V-16M-14 -25Q-5 -29 3 -25T19 -25', '#fff6db', 3.6) +
  oval(-15, -38, 2, 2, light);
const parcel =
  rect(-15, -24, 30, 23, '#ae1e40', ink, 2) +
  rect(-13, -22, 19, 18, '#e63741') +
  rect(-17, -26, 34, 7, '#ff5050', ink, 2) +
  rect(-3, -26, 6, 25, gilt) +
  line('M0 -27Q-19 -41 -11 -28L0 -26Q20 -43 11 -28Z', '#ffde72', 3);

const motifs = {
  'new-year': at(0, -18, star, 'scale(1.7)'),
  blossom: at(0, -17, flower, 'scale(1.2)'),
  easter: egg,
  constitution: flag,
  summer: butterfly,
  autumn: leaf,
  halloween: pumpkin,
  christmas: parcel,
};

const bat =
  path(
    'M0 5Q-4 -2 -9 3Q-11 -4 -21 -3L-13 -10 -4 -5 -3 -10 0 -7 4 -10 4 -5 13 -10 21 -3Q11 -4 9 3Q4 -2 0 5',
    '#22112f',
    '#09061b',
    1.7,
  ) +
  line('M-18 -5L-13 -9 -7 -6M7 -6L13 -9 18 -5', '#a35448', 1.2) +
  line('M-3 -5h2M1 -5h2', gilt, 1.4);
const candle =
  glow(0, -29, 25) +
  rect(-5, -21, 10, 21, '#ffd582', ink, 1.3) +
  rect(1, -20, 3, 18, '#d56b35') +
  line('M-4 -16v-4h5v7M0 -27V-20', light, 1.8) +
  path('M0 -23Q-6 -25 2 -37Q7 -26 0 -23', '#fff9bd', '#ff8b16', 1.2);

export function keepsake(theme) {
  if (theme !== 'halloween') return motifs[theme];
  return at(-14, -2, candle, 'scale(.76)') + at(14, -2, candle) + at(0, 0, pumpkin, 'scale(.7)');
}

const chick =
  shade(0, 0, 13, 4) +
  line('M-3 -6V0H0M4 -6V0H7', '#ff972b', 2) +
  path('M-11 -15L-6 -12Q-5 -19 6 -14Q11 -7 5 -4Q-9 0 -11 -15Z', '#ffb232', ink, 1.5) +
  oval(4, -16, 7, 7, ink) +
  oval(4, -16, 6, 6, '#ffe76c') +
  oval(6, -17, 1.3, 1.5, ink) +
  path('M9 -16L15 -13H9Z', '#ff7921', ink) +
  line('M-7 -10L0 -8', '#fff5a8', 2);

function firework(color) {
  const rand = random(707);
  return (
    glow(0, 0, 35) +
    repeat(28, (i) => {
      const radius = 30 + Math.round(rand() * 22);
      return at(
        0,
        0,
        line('M0 -9V-' + (radius - 14) + 'm0 -4v-5', i % 3 ? color : gilt, 1.5) +
          rect(-1, -radius, 2.5, 3, light) +
          rect(1, -radius - 6, 1.6, 2, color),
        'rotate(' + (i * 360) / 28 + ')',
      );
    }) +
    star
  );
}

const sailboat =
  line('M-41 0H44M-30 6H21M-19 10H8M5 15H25M-12 21H8', '#8f4961', 2) +
  line('M-29 1H-6M2 5H18M-9 12H3M-5 17H20', '#f79860', 1.6) +
  path('M-37 -11L38 -13 25 -2H-25Z', '#ae3730', ink, 2) +
  line('M-34 -10H31M-2 -12V-75', light, 2.4) +
  path('M-6 -68Q-28 -44 -33 -18L-6 -15ZM1 -61L32 -17H1Z', '#ffe6ad', '#502239', 1.6) +
  path('M-9 -56Q-22 -35 -25 -21L-10 -19ZM5 -48L20 -21H5Z', '#ffaa62') +
  path('M-2 -74L16 -70 -2 -66Z', '#ff4545');

const pine =
  shade(0, 0, 39, 9) +
  rect(-6, -18, 12, 17, '#703127', ink) +
  repeat(4, (i) =>
    at(
      0,
      -8 - i * 19,
      path('M-37 0L-24 -14H-28L0 -50 28 -14H23L37 0 8 -4 0 1 -11 -3Z', '#164437', ink, 2) +
        line('M-30 -6L-14 -12 -9 -9 0 -15 10 -10 18 -13 29 -6', '#649475', 4) +
        line('M-28 -7L-14 -13 -9 -10 0 -16 10 -11 18 -14 29 -7', '#ddf4ff', 2.5) +
        repeat(5, (j) =>
          at(
            (j - 2) * 11,
            -9 - Math.abs(j - 2) * 3,
            glow(0, 0, 9) + oval(0, 0, 2.4, 2.4, j % 2 ? '#ff5372' : '#fff696'),
          ),
        ),
      'scale(' + (1 - i * 0.16) + ')',
    ),
  ) +
  glow(0, -92, 22) +
  at(0, -92, star);

function bunting(w, flags = false) {
  const count = Math.round(w / (flags ? 36 : 14));
  return (
    line('M0 0Q' + w / 2 + ' 44 ' + w + ' 0', ink, 2.5) +
    repeat(count, (i) => {
      const t = (i + 0.5) / count;
      return at(
        Math.round(t * w),
        Math.round(88 * t * (1 - t)),
        flags
          ? rect(-12, 0, 24, 17, '#e12740', ink) + line('M-4 0V17M-12 8H12', '#fff6db', 3)
          : glow(0, 4, 10) + oval(0, 4, 2.5, 3, i % 3 ? light : '#fe4344'),
        'rotate(' + (1 - 2 * t) * 16 + ')',
      );
    })
  );
}

const scatter = (id, spots) => spots.map(([x, y, k]) => use(id, x, y, k)).join('');
const group = (name, body) => '<g id="' + name + '">' + body + '</g>';

// Small, self-contained sprite sheets are shared between the studio and map.
export function kit(theme, windowOnly = false) {
  let art = group('motif', motifs[theme]);
  if (windowOnly && theme === 'new-year') art += group('burst', firework('#ff8297')) + group('spark', firework('#7ff5ff'));
  if (theme === 'halloween') art += windowOnly ? group('bat', bat) : group('candle', candle);
  if (theme === 'christmas') art += group('pine', pine);
  if (windowOnly && theme === 'summer') art += group('sailboat', sailboat);
  return art;
}

// Waterline, pavement and tree bases are shared with the animation layer.
export const pools = [
  [151, 353, 0.64],
  [365, 778, 0.81],
  [394, 1114, 0.76],
  [236, 1581, 0.71],
  [391, 1996, 0.8],
  [181, 2308, 0.78],
  [77, 2538, 0.7],
];

export const sites = [
  [305, 267],
  [270, 563],
  [156, 999],
  [491, 1467],
  [615, 1850],
  [167, 2207],
  [315, 2541],
];

export const pines = [
  [319, 267, 0.92],
  [259, 567, 0.78],
  [664, 917, 0.89],
  [660, 1474, 1.05],
  [662, 1848, 0.9],
  [61, 2188, 1.18],
  [221, 2538, 0.97],
];

// Centre each moving illustration on the same anchor as its fixed counterpart.
export const festivalSprites = {
  lantern: [66, 66, () =>
    glow(33, 33, 33) + line('M33 17V8M26 50H40', gilt, 3) +
    path('M18 22L33 13L48 22L43 48H23Z', '#a62637', ink, 2) +
    path('M22 25H44L40 44H26Z', '#ffb63e', ink, 1.5) +
    line('M33 25V44M25 35H42', '#8e2c32', 2) + at(33, 34, star, 'scale(.68)')],
  kite: [66, 66, () =>
    line('M35 42Q28 54 12 49T5 63', '#efbe71', 1.6) +
    path('M15 22L35 5L54 22L35 46Z', '#c81737', ink, 2) +
    line('M15 22H54M31 9V41', '#fff7da', 4) +
    path('M17 43L24 54L16 53L24 44Z', '#f33642')],
  sail: [120, 120, () => at(60, 82, sailboat +
    line('M-36 -12L-2 -72L36 -13M-29 -17H-6M1 -17H31', gilt, 1.4) +
    line('M-24 -42L-7 -39M11 -44L1 -43M-31 -28L-7 -26M22 -29L1 -28', '#cb7147', 1.3) +
    repeat(5, i => oval(-21+i*10, -6, 2, 2, light)) +
    line('M-58 -3H-47M-42 -2H-26M29 -2H41M35 -5H46', light, 1.6))],
  ferry: [120, 120, () =>
    line('M7 78h12m6 0h79M16 84h48m10 0h14M42 89h22', '#b35451', 2) +
    line('M33 80h28m5 0h15M49 85h6m4 0h9', '#ffb663', 2) +
    path('M17 61H106L91 75H25Z', '#8e2436', ink, 2) +
    line('M22 66H97', light, 2) +
    path('M30 61V45H57V32H85L91 61Z', '#f7be69', ink, 2) +
    path('M61 36H82L84 45H61Z', '#16324f', ink, 2) +
    line('M72 36V45M27 45H58M54 31H86M68 29V19', ink, 3) +
    repeat(5, i => rect(34 + i * 10, 50, 7, 7, '#fff196', '#5b233a', 2)) +
    repeat(3, i => oval(30 + i * 25, 65, 4, 5, ink) + oval(30 + i * 25, 65, 2, 2.6, '#ba6151')) +
    path('M25 69H96L90 74H27Z', '#441b36') +
    line('M32 42V30H39V42M42 42V35H54V42M91 60V53H103V60', gilt, 2) +
    line('M31 30H40M55 29H85M31 47H86M63 42L67 38M76 42L80 38', light, 1.6) +
    oval(89, 55, 6, 6, light) + oval(89, 55, 4.5, 4.5, '#da4235') + oval(89, 55, 2.6, 2.6, ink) +
    line('M2 71H9M12 74H23M17 76H36M90 75H102M98 71H109', '#ffd990', 1.8) +
    glow(68, 18, 12) + oval(68, 18, 2, 2, light)],
  burst: [120, 120, () => at(60, 60, firework('#ff8297'))],
  spark: [120, 120, () => at(60, 60, firework('#7ff5ff'))],
  bat: [48, 48, () => at(24, 24, bat)],
  wings: [48, 48, () => at(24, 40, butterfly)],
  chicks: [48, 48, () => at(11, 33, chick, 'scale(.82)') + at(32, 35, chick, 'scale(.6)')],
  petals: [48, 48, () => at(21, 22, flower, 'scale(.58)') + at(37, 34, flower, 'scale(.29)')],
  maple: [48, 48, () => at(24, 34, leaf, 'scale(.61)')],
  dannebrog: [48, 48, () => at(24, 43, flag)],
  fairy: [80, 110, () => {
    const bulb = glow(0, 0, 9) + oval(0, 0, 2.4, 2.4, '#fffbd0');
    return at(40, 13, glow(0, 0, 19) + star) + repeat(4, i =>
      at(40, 97 - i * 19, repeat(3, j => at((j - 1) * 11, -9 - Math.abs(j - 1) * 3, bulb)),
        'scale(' + (1 - i * .16) + ')'));
  }],
};

export function streets(theme) {
  switch (theme) {
    case 'autumn':
    case 'blossom': {
      const rand = random(615);
      return sites
        .map(([x, y]) =>
          at(
            x,
            y,
            repeat(11, () =>
              at(
                Math.round(rand() * 75 - 38),
                Math.round(rand() * 10 - 4),
                use('motif', 0, 0, theme === 'autumn' ? 0.31 : 0.23),
                'scale(1 .52) rotate(' + Math.round(rand() * 360) + ')',
              ),
            ),
          ),
        )
        .join('');
    }
    case 'christmas':
      return (
        scatter('pine', pines) +
        scatter(
          'motif',
          sites.map(([x, y]) => [x, y, 0.54]),
        )
      );
    case 'halloween':
      return (
        sites
          .map(([x, y]) =>
            at(
              x,
              y,
              shade(0, 0, 29, 6) +
                use('candle', -14, -4, 0.71) +
                use('candle', 14, -4, 0.97) +
                glow(0, -12, 28) +
                use('motif', 0, 0, 0.79),
            ),
          )
          .join('')
      );
    case 'new-year':
      return scatter(
        'motif',
        sites.map(([x, y]) => [x, y, 0.68]),
      );
    default:
      return '';
  }
}

// Hang the garlands on the front plane of the architecture.
export function festoons(theme) {
  if (!['new-year', 'christmas', 'constitution'].includes(theme)) return '';
  return [
    [337, 469, 119],
    [496, 469, 107],
    [128, 1286, 154],
    [434, 1310, 166],
    [410, 1671, 127],
  ]
    .map(([x, y, w]) => at(x, y, bunting(w, theme === 'constitution')))
    .join('');
}

export function windowScene(theme) {
  switch (theme) {
    case 'new-year':
      return (
        scatter('burst', [
          [368, 211, 1.8],
          [465, 152, 1.1],
          [656, 247, 0.9],
          [739, 169, 2.4],
          [908, 234, 0.95],
        ]) +
        scatter('spark', [
          [572, 165, 1.35],
          [876, 141, 1.18],
          [824, 232, 1.12],
          [221, 200, 1.26],
        ])
      );
    case 'constitution':
      return (
        at(78, 180, bunting(410, true), 'skewY(-7) scale(1.05)') +
        at(513, 130, bunting(323, true), 'skewY(-6) scale(1.39)')
      );
    case 'halloween':
      return scatter('bat', [
        [368, 212, 1.3],
        [606, 212, 1.1],
        [654, 168, 0.77],
        [806, 145, 1.8],
        [895, 178, 1.2],
        [752, 214, 0.74],
      ]);
    case 'summer':
      return (
        scatter('sailboat', [
          [463, 520, 0.88],
          [707, 536, 1.6],
          [856, 506, 0.96],
        ]) +
        scatter('motif', [
          [374, 241, 0.78],
          [730, 209, 1.12],
          [807, 136, 0.75],
          [854, 307, 1.2],
        ])
      );
    case 'easter':
      return (
        at(78, 180, bunting(410), 'skewY(-7) scale(1.05)') +
        at(513, 130, bunting(323), 'skewY(-6) scale(1.39)')
      );
    default:
      return '';
  }
}
