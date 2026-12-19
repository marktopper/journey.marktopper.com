import {
  at,
  repeat,
  random,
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
  use,
} from './palette.js';

function wheel(x) {
  return at(
    x,
    0,
    oval(0, 0, 13, 13, ink) +
      oval(0, 0, 10, 10, '#73354b') +
      repeat(6, (i) => at(0, 0, line('M-10 0H10', '#e2a789', 0.65), `rotate(${i * 30})`)) +
      oval(0, 0, 2.5, 2.5, ink) +
      oval(0, 0, 1.3, 1.3, gilt),
  );
}
function produceCrate(x, y, fruit, highlight) {
  return at(
    x,
    y,
    shade(0, 0, 15, 4) +
      path('M-11 -17H5L11 -11V0H-6L-11 -4Z', paint('red'), ink, 1.3) +
      path('M-11 -17H5L11 -11H-6Z', '#40152a', ink) +
      repeat(2, (r) =>
        repeat(4, (i) =>
          at(
            -9 + i * 4.4 + r * 2.7,
            -17 + r * 3 - ((i + r) % 2),
            oval(0, 0, 2.8, 2.9, '#69242b') +
              oval(0.2, -0.4, 2.4, 2.45, fruit) +
              (i % 2 === r ? path('M0 -2L-2 -5 1 -4 3 -5 2 -3Z', '#548720') : '') +
              oval(-0.55, -1.45, 0.75, 0.6, highlight),
          ),
        ),
      ) +
      rect(-6, -11, 17, 11, paint('trim'), ink) +
      line('M-6 -7H11M-6 -3H11M-11 -13L-6 -8M-11 -9L-6 -4', '#682634', 1.25) +
      line('M-11 -15L-6 -11H11M-4 -10V0M9 -10V0', gilt, 1.1) +
      rect(0, -10, 5, 3, light, '#552635', 0.7),
    'skewY(21)',
  );
}

export function groceries() {
  const chair =
    line('M0 0v-23h10v13l4 10M0 -9h12M1 -20h9M1 -16h9', ink, 2.7) + line('M1 -21h8M1 -10h10', gilt, 1.2);
  const bike =
    shade(0, 12, 56, 8) +
    wheel(-29) +
    wheel(29) +
    line('M-29 0L-18 -21 0 0H29L21 -14H-13L-29 0M-18 -21v-6M0 0l-4 -28', ink, 4) +
    line('M-29 0L-18 -21 0 0H29L21 -14H-13L-29 0M0 0l-4 -28', '#ff4936', 2) +
    line('M-25 -26h12M-11 -29h12', ink, 3) +
    line('M-24 -27h9M-9 -30h6', gilt, 1.1) +
    oval(0, 0, 4.5, 4.5, ink) +
    line('M0 0L4 5H8', light, 1.2) +
    path('M0 -23H31L25 -6H4Z', paint('red'), ink, 1.5) +
    line('M2 -21H29M5 -9H25', gilt, 1.3) +
    path('M9 -17H22L20 -12H11Z', light) +
    line('M13 -16L16 -20 19 -16', light, 1.3) +
    path('M4 -24L1 -40Q3 -45 6 -40L10 -24Z', gilt, ink, 1.3) +
    line('M3 -38l3 2M4 -33l3 2', light, 1.4) +
    path('M17 -24L11 -35 19 -31Q24 -44 24 -32L31 -35 25 -24Z', '#92aa2b', ink, 1) +
    oval(14, -26, 4, 4, '#ed3520') +
    oval(13, -28, 1.6, 1, light);
  return (
    produceCrate(122, 232, '#a4b530', '#f4e067') +
    produceCrate(140, 239, '#f68c13', '#ffe892') +
    produceCrate(158, 246, '#d41a3b', '#ff9773') +
    at(192, 257, bike, 'skewY(-7) scale(.61)') +
    at(
      310,
      250,
      shade(-13, 2, 36, 6) +
        line('M-14 -2v-51', ink, 3) +
        path('M-48 -35L-16 -57 19 -35Z', paint('red'), ink, 2) +
        path('M-35 -35L-16 -57 -23 -35H-8L-16 -57 5 -35Z', '#ffde8a') +
        repeat(7, (i) =>
          at(-48 + i * 9.5, -35, path('M0 0H9.5V3Q5 7 0 3Z', i % 2 ? '#ffbf6e' : '#ac2841', ink, 0.8)),
        ) +
        line('M-15 -15V1', ink, 3) +
        glow(-16, -32, 23, 10) +
        at(
          -24,
          -15,
          path('M-6 0v-8q6 -7 12 0l3 8Z', paint('cool'), ink) +
            oval(1, -12, 4, 4.7, '#ffb457') +
            path('M-5 -9v-6q4 -6 10 -1l1 2 -5 -1 -2 6Z', '#361633', ink) +
            line('M-4 -6L1 -3H9', '#ee9954', 1.8),
        ) +
        oval(-15, -15, 17, 5, paint('metal')) +
        rect(-11, -22, 5, 7, light) +
        line('M-6 -20h2q2 3 -2 3', light, 1) +
        oval(-9, -22, 3, 1, ink) +
        oval(-17, -15, 4, 1.5, light) +
        at(-38, 3, chair, 'skewY(13)') +
        at(9, 1, chair, 'scale(-1 1) skewY(13)'),
      'scale(.9)',
    )
  );
}

function ivy() {
  const rand = random(475);
  // Paint each leaf colour in one pass across all the cascading stems.
  const greens = ['#223224', '#445021', '#807119', '#c79529'];
  const foliage = greens.map(() => '');
  const stems = repeat(6, (i) => {
    const len = 4 + Math.floor(rand() * 10);
    let x = i * 6;
    let d = `M${x} 0`;
    for (let j = 0; j < len; j++) {
      x += Math.round(rand() * 4 - 2);
      const y = j * 4;
      d += `L${x} ${y}`;
      const side = j % 2 ? 1 : -1;
      const leaf = `M${x} ${y}l${side * 4} -1 ${side * 2} 3 -1 3 -2 1 -2 -1Z`;
      foliage[0] += leaf;
      const colour = 1 + Math.floor(rand() * 3);
      foliage[colour] += `M${x} ${y}l${side * 4} -1 ${side} 2 -1 2 -2 1Z`;
    }
    return d;
  });
  return line(stems, greens[0], 2) + foliage.map((d, i) => path(d, greens[i])).join('');
}

// Small patches of clover and flowers keep shadows off the carriageway.
function lawn() {
  const rand = random(97);
  return ['#443022', '#827122', '#ffebac']
    .map((colour, i) =>
      line(
        repeat(i === 2 ? 13 : 32, () => {
          const x = Math.round(rand() * (i === 2 ? 31 : 87)),
            y = Math.round(rand() * 12 + (38 - x) * 0.24);
          return `M${x} ${y}l2 -1m0 1 1 -2`;
        }),
        colour,
        i === 2 ? 1.5 : 1.1,
      ),
    )
    .join('');
}
export const accents = `<g id="ivy">${ivy()}</g><g id="lawn">${lawn()}</g>`;

export function courtyard() {
  return (
    [
      [74, 507],
      [143, 486],
      [184, 509],
      [301, 505],
      [579, 509],
      [610, 555],
      [112, 2173],
      [53, 2122],
      [225, 2147],
      [151, 2130],
      [611, 2126],
    ]
      .map(([x, y]) => use('lawn', x, y))
      .join('') +
    [
      [85, 556],
      [189, 572],
      [276, 587],
      [598, 649],
      [55, 2231],
      [206, 2203],
      [301, 2185],
      [622, 1497],
    ]
      .map(([x, y]) => use('ivy', x, y, 0.58))
      .join('') +
    [
      [43, 473],
      [71, 457],
      [213, 557],
      [292, 556],
      [346, 573],
      [658, 578],
      [631, 549],
      [50, 2182],
      [246, 2170],
      [173, 2180],
    ]
      .map(([x, y]) => use('leaves', x, y, 0.68))
      .join('')
  );
}

export function pier() {
  return at(
    485,
    2582,
    shade(-8, 7, 48, 13) +
      path('M-18 3H18L-29 36H-65Z', ink) +
      repeat(8, (i) => path(`M${-17 - i * 6} ${4 * i}l36 3 -6 5 -36 -3Z`, paint('metal'), ink, 0.85)) +
      repeat(2, (i) =>
        at(
          -17 + 36 * i,
          3 * i,
          line('M0 0v-22L-47 10v22', ink, 4) +
            line('M0 -21L-47 11', gilt, 1.6) +
            repeat(6, (k) => glow(-9 * k, -21 + 6 * k, 7) + oval(-9 * k, -21 + 6 * k, 1.7, 1.7, light)),
        ),
      ),
  );
}
