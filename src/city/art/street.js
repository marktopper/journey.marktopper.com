import {
  at,
  repeat,
  random,
  use,
  line,
  path,
  rect,
  glow,
  shade,
  oval,
  ink,
  light,
  gilt,
  paint,
} from './palette.js';

// Four planes of colour, from the shadow at the centre to sunlit tips.
// Compound paths keep the leaves in a single reusable drawing per crown.
function canopy() {
  const rand = random(72);
  const flecks = (n, colour) =>
    path(
      repeat(n, () => {
        const x = Math.floor(rand() * 45 - 23),
          y = Math.round(rand() * 18 + Math.abs(x) * 0.27 - 14);
        return `M${x} ${y}l-3 -2h4l3 2 -1 3 -2 -1Z`;
      }),
      colour,
    );
  return (
    path(
      'M-28 1L-22 -8 -18 -7 -12 -14 -5 -20 11 -16 19 -8 29 -6 22 0 25 7 11 4 9 10 0 6 -9 14 -14 5 -24 7Z',
      '#16101c',
    ) +
    flecks(37, '#211821') +
    flecks(36, '#41351b') +
    line('M-1 16Q-2 2 -19 -7M-2 10L0 -16M-2 8Q3 -1 19 -6', '#5b2b21', 1.8) +
    path(
      'M-19 -3l3 -4 5 1 -3 3 -3 2ZM-4 3l2 -6 4 3 -2 6ZM14 2l6 -6 -2 7 -3 2ZM4 5l4 -2 3 6 -5 -2Z',
      '#978018',
    ) +
    line('M-20 -1l1 2M0 1v2M8 5h2M-12 4h2M18 1l2 2', '#e1b424', 2) +
    [
      [-20, -6, 0.62],
      [-9, -13, 0.7],
      [2, -17, 0.56],
      [16, -11, 0.77],
      [-4, -3, 0.62],
    ]
      .map(([x, y, size], i) => at(x, y, use('spray', 0, 0, size), `rotate(${((i * 31) % 49) - 23})`))
      .join('')
  );
}

const foliage = {
  autumn: ['#732231','#d3411b','#ff9318','#ffed68'],
  halloween: ['#5a1837','#af2a19','#ff7a0d','#ffcd48'],
  christmas: ['#293659','#526592','#b0d0ff','#fffaff'],
  blossom: ['#7a244c','#d74473','#ff8eb2','#ffe8d9'],
  easter: ['#61245c','#b25188','#ffa3ce','#fff4ba'],
  summer: ['#1a442f','#42853d','#aace2b','#fff181'],
  constitution: ['#243f35','#437635','#91b63b','#ffeb86'],
};

function spray([base, middle, tip, shine] = ['#593719','#b0760b','#ffdc1b','#fff082']) {
  return (
    path(
      'M-12 2l4 -5 5 1 -4 -6 6 1 2 4 3 -5 5 2 -3 4 4 -1 4 5 -3 2 -5 -1 1 6 -6 -5 -4 6 -3 -2 1 -5 -5 2Z',
      base,
      ink,
      1.3,
    ) +
    path(
      'M-11 2l3 -5h4l3 2 -6 1 -2 3ZM-8 -7h5l3 6 -5 -3ZM1 -1l2 -5 5 -1 -2 4ZM3 0l6 -2 4 4 -4 1ZM-2 1l-1 6 -3 1 -1 -4ZM2 1l4 2v5l-3 -3Z',
      middle,
    ) +
    path(
      'M-10 0h2v-2h5v2h-4v1h-3ZM-6 -7h3v2h2v2h-3v-2h-2ZM2 -3l2 -4h4l-3 4ZM6 -1h4v2h2v2H9V1H6ZM-6 4l4 -2 -2 4h-2ZM3 3h2v3H3Z',
      tip,
    ) +
    line('M-8 -1h3M-5 -6h2M4 -5h2M8 0h2M-5 4v1', shine, 1.22)
  );
}

function tree() {
  const boughs =
    'M0 0Q-6 -40 2 -55L-5 -88M-3 -23Q-18 -51 -41 -58M-4 -28Q14 -32 36 -64M-4 -46L-20 -77M12 -38L16 -85';
  return (
    shade(1, 0, 45, 11) +
    path('M-14 1L-6 -7 -3 -45 3 -13 5 -4 12 1 4 0 0 3Z', '#893320', ink, 2) +
    line(boughs, ink, 7) +
    line(boughs, '#5d2222', 4) +
    at(1, 0, line(boughs, '#ce5825', 1.1)) +
    line('M-27 -46L-29 -68M-15 -57L-32 -86M8 -38L28 -49L46 -53M-4 -25L-25 -44L-49 -48', '#894229', 1.6) +
    [
      [-37, -62, 0.96, -27],
      [31, -51, 0.95, 23],
      [30, -81, 1.13, 29],
      [-17, -78, 1, -17],
      [11, -76, 1, 16],
      [-26, -90, 0.76, -24],
      [1, -101, 1, 4],
      [42, -72, 0.83, 26],
      [-16, -47, 0.73, -11],
    ]
      .map(([x, y, size, angle]) => at(x, y, use('leaves', 0, 0, size), `rotate(${angle})`))
      .join('') +
    use('spray', -48, -46, 0.68) +
    use('spray', 27, -43, 0.61)
  );
}

function flowers() {
  const rand = random(9);
  return (
    shade(0, 1, 29, 6) +
    path('M-16 -12h32l-3 13h-26z', paint('red'), ink, 1.6) +
    line('M-17 -9h34m-29 8h23', '#ff9553', 1.5) +
    oval(0, -12, 19, 10, '#253422') +
    repeat(32, (i) => {
      const x = Math.round(rand() * 35 - 17),
        y = Math.round(-12 - rand() * 12);
      return (
        oval(x, y, 2.7, 2.5, ['#715518', '#e22667', '#f57b9e', '#b22f6a'][i % 4]) +
        rect(x - 1, y - 2, 2, 1.5, i % 3 ? '#ffb990' : '#ffcf49')
      );
    })
  );
}

// Layered rose heads share a tuft of leaves so the border meets the ground even on a slope.
function roses() {
  const bloom =
    path('M-6 0L-4 -5 1 -6 5 -4 6 1 3 5 -2 5 -5 3Z', '#801941', '#34182a') +
    path('M-6 0L-5 -3 -2 -5 0 -3 2 -6 5 -4 5 0 2 3 -2 3 -2 1Z', '#e13268') +
    path('M-5 -2L-2 -5 0 -3 -2 -1ZM1 -4L4 -5 5 -2 2 -1ZM-2 0L1 -2 2 1 -1 2Z', '#ff8192') +
    line('M-2 -4h2M2 -4h2M0 0h1', '#ffda9d', 1.4);
  return (
    `<defs><g id="rose">${bloom}</g></defs>` +
    shade(0, 0, 39, 6) +
    path(
      'M-33 -1L-30 -10 -21 -12 -16 -18 -9 -18 -4 -24 9 -21 19 -15 29 -12 34 -2Q4 5 -33 -1Z',
      '#16201c',
      ink,
    ) +
    repeat(10, (i) =>
      at(
        -28 + i * 6,
        -2 - (i % 3) * 1.5,
        path('M0 2L-6 -4 -7 -12 0 -6 6 -13 5 -5Z', i % 2 ? '#445320' : '#2c401b') +
          line('M0 0L3 -8M-5 -8L-2 -5', '#838327', 1.4),
      ),
    ) +
    row('rose', [
      [-25, -9, 0.8],
      [-17, -14, 0.95],
      [-10, -18, 0.9],
      [-3, -21, 1],
      [7, -18, 1.08],
      [17, -14, 0.96],
      [25, -9, 0.76],
      [-13, -9, 0.86],
      [-4, -13, 1.06],
      [6, -10, 0.83],
      [14, -7, 0.62],
    ])
  );
}
const lamp =
  oval(0, -1, 57, 21, paint('spill')) +
  shade(0, 1, 11, 4) +
  path('M-6 0v-4h2v-5l2 -4 1 -34 -3 -4 -4 -14 8 -7 8 7 -4 14 -3 4 1 34 2 4v5h2v4z', '#23132b', ink, 2) +
  line('M2 -9v-35m-6 39h8m-7 -7h6m-6 -30h6M-5 -50H5M-9 -65H9M0 -72v-4', '#b46538', 1.5) +
  glow(0, -59, 32) +
  path('M-3 -48H3L2 -40H-2Z', paint('brass'), ink, 1) +
  rect(-4, -49, 8, 2, paint('metal'), ink) +
  path('M-6 -64H6L3 -51h-6z', '#fff290', '#f99022') +
  line('M-2 -64l1 13M3 -64L2 -51M-8 -65H8L0 -71 -8 -65', '#542228', 1.3) +
  line('M-7 -66L0 -71M-4 -48H4', gilt, 1.2) +
  oval(0, -75, 1.6, 2, gilt);
const post =
  shade(0, 1, 9, 3) +
  rect(-3, -13, 6, 13, '#28172c', ink) +
  rect(1, -12, 1, 11, '#aa4a2d') +
  oval(0, -13, 3.8, 1.6, gilt);
const bench = at(
  0,
  0,
  shade(0, 1, 39, 9) +
    line('M-20 4v-28M20 4v-28M-26 4l4 -8H22l4 8', ink, 3) +
    repeat(3, (i) => rect(-24, -24 + i * 5, 48, 4, paint('trim'), ink)) +
    path('M-25 -9H25L28 -4H-28Z', paint('metal'), ink, 1.5) +
    line('M-24 -4v-9l5 4M24 -4v-9l-5 4', ink, 2) +
    line('M-22 -8H22M-23 -24H23M-20 -19h2M19 -19h2', gilt, 1.2),
  'skewY(-7)',
);
const flag =
  line('M0 0v-44', ink, 2) +
  line('M1 -6v-36', gilt, 0.7) +
  oval(0, -45, 2, 2, light);

export function streetKit(theme) {
  const bouquet = ['autumn', 'blossom'].includes(theme)
    ? use('motif', -9, -10, .45) + use('motif', 7, -9, .55) : '';
  const trim = theme === 'constitution' ? use('motif', 13, -17, .81)
    : theme === 'christmas' ? line('M-8 -65L-1 -72 8 -65', '#e3edff', 3)
    : theme === 'new-year' ? use('motif', 0, -74, .52) : '';
  return `<g id="spray">${spray(foliage[theme])}</g><g id="leaves">${canopy()}</g><g id="tree">${tree()}</g>
  <g id="roses">${roses()+bouquet}</g><g id="pot">${flowers()+bouquet}</g><g id="lamp">${lamp+trim}</g><g id="post">${post}</g>
  <g id="bench">${bench}</g><g id="flag">${flag}</g>`;
}

export function row(id, places) {
  return places.map((p) => use(id, ...p)).join('');
}

// Each strip is a reflection in the harbour below a pool of lamplight.
export function reflections() {
  const rand = random(127);
  // Batch nine ripples per colour into each band of fading light.
  const strip =
    oval(0, 20, 6, 42, paint('spill')) +
    repeat(5, (band) => {
      let red = '',
        gold = '',
        white = '';
      for (let i = 0; i < 9; i++) {
        const y = band * 27 + i * 3;
        const w = 2 + Math.floor(rand() * 10);
        const x = Math.floor(rand() * 8 - w / 2 - 4);
        red += `M${x - 7} ${y + 1}h${w + 11}`;
        gold += `M${x} ${y}h${w}M${x + 5} ${y + 2}h${w * 0.5}`;
        if (i % 3 !== 1) white += `M${-1 + Math.round(rand() * 3)} ${y}h3`;
      }
      return `<g stroke-opacity="${1 - band * 0.2}">${line(red, '#9b1546', 1.15)}${line(gold, '#ff7218', 1.31)}${line(white, '#ffdf40', 1.7)}</g>`;
    });
  const banks = [
    [62, 303],
    [91, 301],
    [119, 300],
    [149, 302],
    [181, 300],
    [213, 300],
    [242, 292],
    [274, 287],
    [301, 283],
    [345, 275],
    [24, 537],
    [81, 544],
    [191, 578],
    [266, 599],
    [382, 631],
    [475, 665],
    [533, 683],
    [606, 704],
    [682, 727],
    [20, 1066],
    [89, 1055],
    [158, 1043],
    [272, 1027],
    [357, 1012],
    [443, 990, 0.45],
    [464, 984, 0.76],
    [567, 988, 0.49],
    [393, 1000, 0.56],
    [402, 1000, 0.72],
    [416, 994, 0.36],
    [593, 991, 0.42],
    [601, 996],
    [621, 1023],
    [694, 1030],
    [44, 1477],
    [88, 1487],
    [106, 1490],
    [131, 1496],
    [171, 1505],
    [223, 1510],
    [295, 1513],
    [438, 1527],
    [483, 1527],
    [505, 1529],
    [527, 1532],
    [598, 1530],
    [657, 1531],
    [713, 1530],
    [295, 1893],
    [322, 1900],
    [368, 1904],
    [413, 1909],
    [503, 1917],
    [568, 1923],
    [628, 1928],
    [705, 1931],
    [45, 2263],
    [102, 2257],
    [187, 2240],
    [271, 2220],
    [337, 2186],
    [384, 2189, 0.69],
    [407, 2178, 0.44],
    [523, 2200, 0.82],
    [353, 2192, 0.52],
    [365, 2198, 0.32],
    [546, 2212, 0.71],
    [558, 2211, 0.45],
    [580, 2219, 0.36],
    [612, 2232],
    [650, 2272],
    [260, 2596],
    [320, 2610],
    [494, 2614],
    [539, 2610],
    [591, 2618],
    [657, 2626],
  ];
  return (
    `<defs><g id="wake">${strip}</g></defs>` +
    banks
      .map(([x, y, height]) =>
        at(
          x,
          y,
          use('wake', 0, 0) +
            line('M-21 6h7M12 17h10M-16 29h10M7 39h9M-14 44h5M17 56h5M-8 73h12', '#6c2044', 1),
          `scale(${(0.51 + rand() * 0.62).toFixed(2)} ${(height ?? 0.35 + rand() * 0.65).toFixed(2)})`,
        ),
      )
      .join('')
  );
}
