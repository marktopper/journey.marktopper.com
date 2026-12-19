import { at, repeat, line, path, rect, glow, shade, oval, ink, light, gilt, paint, use } from './palette.js';
import { sign } from './signs.js';

export function pane(x, y, w, h, cool = false) {
  return at(
    x,
    y,
    glow(w / 2, h * 0.75, w * 1.6, h * 0.88) +
      rect(-3, -4, w + 6, h + 9, '#612037', ink, 1.5) +
      rect(-4, -5, w + 8, 4, paint('trim'), ink) +
      line(`M-2 0v${h}M${w + 2} 0v${h}`, '#ed8758', 0.9) +
      rect(0, 0, w, h, paint(cool ? 'cool' : 'glass'), ink, 2.4) +
      rect(1, 1, w - 2, h - 2, paint('corner')) +
      rect(2, 2, w - 4, h * 0.28, paint('eaves')) +
      at(2, h - 4, path('M0 0v-7h2v-3h1v3h1v5h2v-3h3v5Z', '#632438')) +
      (w > 24 && x % 3 < 1
        ? at(
            w * 0.62,
            h - 6,
            line('M0 0v-13l-4 -4m4 8 4 -5', '#592336', 1.5) +
              path('M-3 -1h6l-1 6h-4Z', '#622333') +
              oval(-3, -13, 4, 3, '#9b4c23') +
              oval(2, -16, 3, 3, '#a65229'),
          )
        : '') +
      line(`M2 3v${h - 6}M${w - 2} 3v${h - 6}`, '#ff952e', 1) +
      rect(1, h * 0.46, w - 2, 1, light) +
      repeat(Math.ceil(w / 6), (i) => rect(1 + i * 5, h - 3 - (i % 3) * 1.5, 3, 2 + (i % 3), '#733229')) +
      line(`M${w / 2} 0v${h}M0 ${h * 0.36}h${w}M0 ${h * 0.83}h${w}`, ink, 1.8) +
      rect(-4, h + 1, w + 8, 3, '#f59657', ink, 1.2),
  );
}

const roof = paint('roof'),
  brick = paint('brick');

function display(name, bay) {
  if (name === 'ABOUT YOU' || name === 'SCAYLE') {
    return repeat(2, (i) =>
      at(
        (i + 0.5) * bay,
        -11,
        line('M0 0v-32M-7 0H7', ink, 2) +
          oval(0, -29, 3, 4, '#c87c59') +
          path('M-3 -26h6l6 9 -4 1 -2 -5v7L9 -4H-9l6 -10v-7l-2 5 -4 -1Z', i ? '#dd3747' : light, ink, 1),
      ),
    );
  }
  return '';
}
function dormer(x, y) {
  return at(
    x,
    y,
    path('M0 -37L9 -39 24 -23 16 -19Z', roof, ink, 1.6) +
      path('M16 -21L24 -23 24 -5 16 0Z', brick, ink) +
      path('M16 -21L24 -23 24 -5 16 0Z', paint('eaves')) +
      path('M-16 0v-21L0 -36 16 -21V0Z', brick, ink, 2) +
      rect(-18, -2, 36, 4, paint('trim'), ink) +
      line('M-19 -19L0 -37 19 -19', gilt, 2) +
      pane(-7, -22, 14, 18) +
      line('M-16 -23v18M16 -23v18', '#aa5551', 2),
  );
}
// The return face follows the visible side of each roof. Keep the two
// terracotta pots open at the top so the stack reads from above.
export const chimneyStack = `<g id="chimney">${
  path('M-10 22L5 19 16 24V31H-2L-10 25Z', paint('slate'), ink) +
  line('M-10 22L-2 28H16', '#b9664b', 1.25) +
  path('M-7 -4L0 0V28L-7 23Z', '#522038', ink, 1.5) +
  repeat(5, (i) => line(`M-6 ${i * 4.5}l6 4`, '#9b3d41', 1)) +
  rect(0, 0, 13, 28, brick, ink, 1.5) +
  line('M12 3V26', '#ff9156', 1.25) +
  path('M-9 -5L-2 -1H15V4H-2L-9 0Z', paint('trim'), ink, 1.25) +
  path('M-9 -5H8L15 -1H-2Z', '#da8050', ink, 1.25) +
  line('M-8 -5L-2 -1H15', light, 1.1) +
  repeat(2, (i) =>
    at(
      i * 8 - 2,
      -4,
      rect(-2.8, -8, 5.6, 8, paint('brass'), ink) +
        rect(-3.6, -8, 7.2, 2.7, paint('trim'), ink) +
        oval(0, -8, 3.8, 2.1, '#f8a457') +
        oval(0, -8, 2.4, 1.15, ink),
    ),
  )
}</g>`;

function chimney(x, y, side = -1) {
  return side === -1 ? use('chimney', x, y) : at(x + 13, y, use('chimney', 0, 0), 'scale(-1 1)');
}

// Lit aisles behind the two street elevations. Leave a strip of glass
// above the shelves to catch the reflections from the awning lamps.
function displayBay() {
  const stock = ['#d23a3f', '#ffc64c', '#9dbe4a', '#f69434', '#e35129', '#ffedab'];
  return repeat(3, (r) =>
    at(
      0,
      -4 - r * 8,
      rect(1, -6, 15, 7, '#6e292c') +
        repeat(5, (j) => {
          const k = (j + r * 2) % stock.length;
          const h = 4 + (k % 3);
          return rect(1 + j * 3, -h, 2.4, h, stock[k]) + rect(1 + j * 3, 1 - h, 2, 1, light);
        }) +
        line('M0 0H17', ink, 2) +
        line('M1 1H16', gilt, 0.7),
    ),
  );
}

function shopWindow(x, y, bays) {
  const width = 17 * bays;
  return at(
    x,
    y,
    rect(-2, -39, width + 4, 41, paint('trim'), ink) +
      rect(0, -38, width, 38, paint('glass'), ink, 1.5) +
      repeat(bays, (b) =>
        at(
          b * 17,
          0,
          (b % 2 ? at(17, 0, use('market-shelves', 0, 0), 'scale(-1 1)') : use('market-shelves', 0, 0)) +
            line('M0 -37V0', ink, 2) +
            line('M1 -28H16', light, 1.2) +
            `<g opacity=".23">${path('M12 -36H17L3 -4H1V-11Z', '#fffbc2')}</g>`,
        ),
      ) +
      rect(-2, -2, width + 4, 4, paint('metal'), ink),
  );
}

function entrance() {
  return at(
    42,
    0,
    path('M-3 -44H30V1H-3Z', paint('slate'), ink, 2) +
      rect(1, -40, 25, 39, paint('glass'), ink, 2) +
      path('M2 -25H25V-9H2Z', '#da6522') +
      path('M2 -4L10 -16H17L25 -4Z', light) +
      repeat(2, (i) =>
        at(
          i * 12,
          0,
          path('M3 -13L9 -28H12L5 -13Z', '#ffba58') +
            rect(2, -13, 11, 3, '#811732') +
            line('M3 -11H12', gilt, 1),
        ),
      ) +
      line('M13.5 -32V-2M0 -31H27M0 -4H27', ink, 2) +
      line('M11 -19V-10M16 -19V-10', ink, 1.6) +
      line('M10 -19V-10M15 -19V-10', light, 0.75) +
      rect(6, -37, 15, 3, light) +
      line('M1 -26H26M1 -7H26', '#ffcc7b', 0.9) +
      path('M-2 -2H29L35 2H4Z', paint('metal'), ink) +
      path('M4 3H35V5H4Z', paint('stone'), ink) +
      line('M-2 -2L4 2H35', light, 1),
  );
}

function marketAwning() {
  return (
    path('M-1 -59V-39L8 -40Z', '#241737', ink) +
    repeat(10, (i) =>
      at(
        i * 9,
        -59,
        path('M0 0H9L17 13H8Z', i % 2 ? '#243b75' : '#ffe3a2', '#461d39', 0.6) +
          line('M2 1L9 12', i % 2 ? '#456099' : '#fff3c7', 0.9) +
          path('M8 13H17V17Q12.5 22 8 17Z', i % 2 ? '#141d4c' : '#df955e', ink, 0.8) +
          line('M8 13H17', i % 2 ? '#576eaa' : light, 1),
      ),
    )
  );
}

// On the café corner the awning projects toward the water, while the
// side elevation and its flower boxes follow the narrower cross street.
export function market() {
  const sideProjection = 'matrix(-1 -.48 0 1 0 0)';
  const windowBox = use('roses', 29, -58, 0.92) + rect(2, -61, 56, 5, paint('trim'), ink);
  const side = at(
    0,
    0,
    rect(0, -123, 64, 123, brick, ink, 2) +
      rect(0, -123, 64, 123, paint('corner')) +
      rect(0, -123, 64, 2, paint('trim'), ink) +
      rect(0, -11, 64, 10, paint('stone'), ink) +
      repeat(2, (i) => pane(8 + i * 30, -105, 17, 32)) +
      shopWindow(6, -10, 3) +
      rect(3, -52, 58, 5, paint('metal'), ink) +
      repeat(3, (i) => at(14 + i * 17, -46, glow(0, 0, 10) + oval(0, 0, 2, 1, light))) +
      windowBox +
      use('ivy', 44, -121, 0.51) +
      use('ivy', -9, -114, 1.08) +
      use('ivy', -5, -70, 0.83),
    sideProjection,
  );
  // Match the side wall's projection so the two eaves meet at the shop corner.
  const hip = 'M0 0H66L22 -64.44Z';
  const hood = 'M-38 0L-47 -9V-27A38 38 0 0 1 -9 -65Q19 -65 33 -39Z';
  const roofline =
    at(
      0,
      -126,
      path(hip, roof, ink, 2) + path(hip, paint('eaves')) + rect(0, -1, 66, 5, paint('trim'), ink),
      sideProjection,
    ) +
    at(0, -126, path('M0 0L22 -75H-62L-94 0Z', roof, ink, 2), 'scale(-1 1)') +
    line('M-66 -158L-22 -201H62L94 -126M-22 -201L0 -126', ink, 4) +
    line('M-66 -158L-22 -201H62M-22 -201L0 -126', '#e58a5d', 1.8) +
    line('M-20 -198L1 -130M62 -200L93 -127', '#9f4d45', 1.2) +
    chimney(-7, -218) +
    chimney(34, -218) +
    at(-33, -145, dormer(0, 0), 'matrix(1 .48 0 1 0 0) scale(.73)') +
    at(
      44,
      -128,
      path(hood, roof, ink, 2) +
        path(hood, paint('eaves')) +
        path('M-38 0V-18A38 38 0 0 1 38 -18V0Z', brick, ink, 2) +
        path('M-34 0V-18A34 34 0 0 1 34 -18V0Z', paint('eaves')) +
        line('M-38 -17A38 38 0 0 1 38 -17', ink, 5) +
        line('M-38 -17A38 38 0 0 1 38 -17', '#b96e5a', 2.4) +
        line('M-38 -17A38 38 0 0 1 -5 -55', gilt, 1.3) +
        path('M-4 -58H4L3 -50H-3Z', paint('metal'), ink) +
        path('M-29 0V-18A29 29 0 0 1 29 -18V0Z', paint('glass'), ink, 3) +
        line('M0 -47V0M-29 -18H29M-20 -38L0 -18 20 -38', ink, 2.4) +
        rect(-11, -13, 22, 12, paint('cool'), ink, 2) +
        line('M-8 -10H-1M-6 -8H6M-6 -6H1M-8 -4H-3', '#52ddeb', 1) +
        rect(13, -8, 6, 6, paint('red'), ink) +
        path('M16 -8Q7 -19 16 -14Q20 -25 19 -13L24 -16 18 -8Z', '#395129', ink, 0.8) +
        rect(-20, -2, 41, 4, paint('trim'), ink),
      'scale(.86)',
    );
  const facade =
    rect(0, -126, 91, 126, brick, ink, 3) +
    rect(0, -126, 91, 126, paint('corner')) +
    rect(0, -126, 91, 40, paint('eaves')) +
    rect(-3, -128, 98, 6, paint('trim'), ink) +
    repeat(3, (i) => pane(8 + i * 28, -114, 17, 27)) +
    rect(-2, -83, 96, 7, paint('metal'), ink) +
    rect(0, -9, 91, 9, paint('stone'), ink) +
    shopWindow(4, -6, 2) +
    shopWindow(71, -6, 1) +
    entrance() +
    repeat(2, (i) =>
      at(9 + i * 56, -85, use('roses', 7, 0, 0.34) + rect(-4, -2, 22, 3, paint('trim'), ink)),
    ) +
    at(46, -90, line('M-10 3V-6H10V3M-5 -6V3M0 -6V3M5 -6V3', ink, 1.3) + line('M-11 -7H11', gilt, 0.95)) +
    rect(-2, -81, 96, 23, paint('slate'), ink, 1.5) +
    sign('rema.png', 1, -80, 90, 21, '#081d4b') +
    repeat(4, (i) => glow(14 + i * 21, -38, 12) + oval(14 + i * 21, -39, 2, 1.4, light)) +
    marketAwning() +
    use('ivy', -11, -135, 0.61) +
    use('ivy', -15, -97, 0.41) +
    use('ivy', 89, -133, 0.55);
  return at(
    178,
    252,
    `<defs><g id="market-shelves">${displayBay()}</g></defs>` +
      shade(22, -6, 121, 29) +
      side +
      roofline +
      facade +
      oval(58, 4, 43, 13, paint('spill')),
    'skewY(-6)',
  );
}

// Draw a front elevation and a receding wall with a shared cornice.
// The exchange faces the water. Its stepped parapets hide the ends of the steep roofs.
function merchantRoof(w, side) {
  const edge = side === 1 ? w : 0;
  const peak = w / 2;
  const steps = 'M-60 2v-8h10v-12h11v-13h11v-13h10v-13h10v-17H8v17h10v13h10v13h11v13h11v12h10v8';
  return (
    path(`M${edge} 0l${49 * side} -25L${peak + 49 * side} -94 ${peak} -69Z`, roof, ink, 3) +
    line(`M${peak} -69l${49 * side} -25L${edge + 49 * side} -25`, '#cb745b', 2) +
    chimney(peak + side * 35 - 6, -92, side) +
    at(
      peak,
      0,
      line(steps, ink, 6) +
        path(steps, brick, '#fdac64', 3) +
        repeat(5, (j) =>
          line(`M${-57 + j * 10} ${-3 - j * 12}h8M${49 - j * 10} ${-3 - j * 12}h8`, paint('trim'), 4),
        ) +
        path('M-8 -3V-18a8 8 0 0 1 16 0V-3Z', paint('glass'), ink, 2.4) +
        line('M-8 -15H8M0 -25V-3M-12 -1H12', ink, 2) +
        path('M-4 -39V-47a4 4 0 0 1 8 0v8Z', ink, gilt, 1.8) +
        repeat(2, (i) => oval(i ? 25 : -25, -13, 3, 4, ink, gilt)),
      `scale(${w / 120} 1)`,
    )
  );
}
export function house(x, y, w, h, name = '', lean = -0.11, side = -1) {
  const edge = side === 1 ? w : 0;
  const gable = name === 'ABOUT YOU' || name === 'SCAYLE';
  const columns = w < 110 ? 2 : 3;
  const bay = w / columns,
    rise = 44;
  // Keep the side peak on the ridge after the return wall is projected.
  const sidePeak = side === 1 ? 22 : 25;
  const peakRise = side === 1 ? rise - sidePeak * 0.51 : rise;
  const wing = at(
    edge,
    0,
    rect(0, -h, 49, h, brick, ink, 2) +
      rect(0, -h, 49, h, paint('corner')) +
      rect(0, -h + 55, 49, 6, paint('trim'), ink) +
      rect(0, -h, 49, 8, paint('trim'), ink) +
      pane(11, -h + 18, 18, 32) +
      pane(11, -52, 19, 38) +
      (gable ? '' : path(`M0 -${h}L${sidePeak} -${h + peakRise} 49 -${h}Z`, roof, ink, 2)),
    `matrix(${side} -.51 0 1 0 0)`,
  );
  const attic = gable
    ? at(0, -h, merchantRoof(w, side))
    : (side === 1 ? '' : path(`M0 -${h}L-25 -${h + rise + 13} 19 -${h + rise}Z`, roof, ink, 2)) +
      path(`M-6 -${h}l25 -${rise}h${w + 3}l-16 ${rise}z`, roof, ink, 3) +
      line(`M19 -${h + rise}h${w + 3}`, '#ed8758', 2) +
      (side === 1 ? line(`M${w + 22} -${h + rise}l27 19`, '#9b5241', 1.6) : '') +
      chimney(w - 17, -h - 59, side) +
      dormer(w / 2, -h + 1);
  const arch = (x) =>
    at(
      x,
      -h + 23,
      glow(0, 8, 24, 33) +
        path('M-13 22V0a13 13 0 0 1 26 0v22Z', paint('glass'), ink, 2.4) +
        path('M-11 20V-9L-4 -4 5 18Z', '#d66916') +
        line('M-12 8h24M-10 13l4 -6M3 9l8 -8', light) +
        line('M-16 0a16 16 0 0 1 32 0', '#e7844a', 3) +
        line('M-13 0h26M-4 -11v33M5 -11v33M-13 16h26', ink, 2) +
        rect(-3, -19, 6, 8, paint('metal'), ink) +
        rect(-15, 22, 30, 4, paint('trim'), ink),
    );
  const front =
    rect(0, -h, w, h, brick, ink, 2) +
    rect(0, -h, w, h, paint('corner')) +
    rect(0, -h, w, h * 0.44, paint('eaves')) +
    rect(-4, -h, w + 8, 6, paint('trim'), ink, 1.6) +
    repeat(2, (i) =>
      at(
        i ? w - 4 : 0,
        -h,
        rect(0, 0, 4, h, paint('brass'), ink) +
          repeat(5, (k) => rect(-2, 12 + k * 22, 8, 2, paint('metal'), ink)),
      ),
    ) +
    (gable
      ? arch(w * 0.25) + arch(w * 0.75)
      : repeat(columns, (i) => pane((i + 0.5) * bay - 10, -h + 14, 20, 34))) +
    rect(-4, -h + 55, w + 8, 5, paint('metal'), ink) +
    repeat(columns, (i) => pane(i * bay + 6, -59, bay - 12, 49)) +
    repeat(columns + 1, (i) => rect(i * bay - 2, -63, 4, 63, '#9b453f', ink)) +
    rect(0, -6, w, 7, paint('stone'), ink) +
    oval(w * 0.54, -5, w * 0.61, 32, paint('spill')) +
    attic +
    display(name, bay) +
    (name === 'ABOUT YOU'
      ? sign('about-you.svg', 12, -86, w - 24, 23, '#fff')
      : name === 'SCAYLE'
        ? sign('scayle.svg', 10, -87, w - 20, 25)
        : '') +
    (gable
      ? use('ivy', edge - 10, -110, 0.54)
      : use('ivy', -9, -h, 0.72) + use('ivy', w - 19, -h + 1, 0.65)) +
    use('ivy', -11, -h + 32, 0.42) +
    use('pot', w - 5, 0, 0.84) +
    use('pot', 7, -3, 0.74);
  return at(x, y, shade(w * 0.5, -6, w, 29) + wing + front, `skewY(${lean * 57})`);
}

export function harbourOffice() {
  const panes = repeat(3, (j) =>
    repeat(6, (i) =>
      at(
        12 + i * 32,
        -158 + j * 53,
        pane(0, 0, 22, 39, (i + j) % 7 === 0) +
          ((i + j) % 3 === 1
            ? path('M4 35V25h12v10h-2v-8H6v8Z', ink) + rect(8, 19, 10, 7, paint('cool'), ink)
            : line('M3 32h15M3 34h15M6 32v-8m3 8v-6m3 6v-8m4 8v-9', '#782636', 1.8)),
      ),
    ),
  );
  const roofTop =
    path('M0 -173l79 -45h212l-81 45z', paint('stone'), ink, 3) +
    path('M12 -177L82 -215H277L208 -177Z', paint('boards'), ink) +
    glow(167, -196, 74, 27) +
    line('M0 -173l79 -45h212l-81 45z', '#d47255', 2) +
    repeat(11, (i) => at(82 + i * 20, -218, rect(-1, -14, 2, 14, ink) + line('M0 -14V0', '#9e5441', 0.91))) +
    line('M79 -232H282M79 -225H283', ink, 2) +
    line('M79 -233H282M79 -225H283', '#df8d56', 1) +
    chimney(53, -216, 1) +
    chimney(109, -242, 1) +
    rect(76, -236, 30, 28, paint('slate'), ink, 2) +
    oval(91, -222, 11, 11, ink) +
    use('pot', 246, -209, 0.62) +
    at(
      151,
      -188,
      shade(0, 0, 45, 7) +
        repeat(2, (i) =>
          at(
            i ? 25 : -25,
            -2,
            line('M-6 0v-20M5 0v-10M-5 -4H5', ink, 2) +
              repeat(2, (j) => rect(-8, -20 + j * 4, 13, 3.8, paint('trim'), ink)) +
              path('M-7 -11H4L9 -7H-4Z', paint('metal'), ink) +
              line('M-5 -7H9V0M-3 -7V0', ink, 1.6),
            `scale(${i ? -1 : 1} 1) skewY(-12)`,
          ),
        ) +
        oval(0, 0, 7, 2, ink) +
        rect(-2, -12, 4, 12, paint('brass'), ink) +
        oval(0, -11, 15, 5, paint('trim'), ink) +
        oval(0, -13, 15, 4.6, paint('metal'), ink) +
        line('M-11 -14h22M-9 -12h18', '#ae5330', 0.85) +
        oval(-3, -13, 4, 1.4, ink) +
        rect(-5, -19, 4, 6, paint('glass'), ink) +
        path('M-7 -19L-3 -22 1 -19Z', paint('metal'), ink) +
        glow(-3, -16, 10),
    ) +
    rect(190, -206, 38, 12, paint('red'), ink) +
    path('M186 -206L202 -225H238L226 -206Z', paint('glass'), ink, 2) +
    line('M191 -205v12M202 -205v12M216 -205v12M212 -225l-13 18M226 -225l-13 18', ink, 2) +
    use('roses', 243, -194, 0.56) +
    use('pot', 94, -193, 0.57) +
    use('leaves', 44, -186, 0.76) +
    use('roses', 199, -181, 0.48) +
    repeat(11, (i) => rect(6 + i * 20, -187, 2, 14, ink)) +
    repeat(4, (i) => rect(225 + i * 16, -196 - i * 9, 2, 14, ink)) +
    line('M4 -187H208L282 -230M4 -179H208L282 -222', ink, 2) +
    line('M4 -188H208L282 -231', '#f29958', 1.2);
  return at(
    387,
    2525,
    shade(128, -3, 184, 39) +
      at(
        210,
        0,
        rect(0, -172, 80, 172, brick, ink, 3) + repeat(3, (i) => pane(12, -155 + i * 51, 52, 36)),
        'skewY(-29)',
      ) +
      rect(0, -173, 210, 173, brick, ink, 3) +
      rect(0, -172, 209, 171, paint('corner')) +
      rect(0, -170, 210, 110, paint('eaves')) +
      panes +
      repeat(3, (i) => rect(-4, -173 + i * 53, 218, 6, paint('metal'), ink, 2)) +
      repeat(4, (i) =>
        at(
          26 + 44 * i,
          -73,
          rect(-8, -9, 16, 10, ink) + rect(-6, -7, 11, 5, '#465881') + line('M0 0v4h8', ink, 2),
        ),
      ) +
      roofTop +
      rect(92, -68, 88, 68, '#42182b', ink, 3) +
      pane(101, -47, 30, 44) +
      pane(139, -47, 30, 44) +
      use('ivy', 195, -173, 1.16) +
      use('ivy', 204, -125, 1.03) +
      at(
        211,
        -50,
        rect(5, 0, 63, 5, paint('trim'), ink) + repeat(3, (i) => use('pot', 15 + i * 22, 0, 0.47)),
        'skewY(-29)',
      ) +
      use('ivy', -10, -172, 0.72) +
      sign('eupry.svg', 90, -74, 92, 24, '#070a26') +
      repeat(2, (i) =>
        at(
          85 + 98 * i,
          -40,
          path('M-6 0L0 -7 6 0 3 12H-3Z', ink) + glow(0, 5, 17) + rect(-2, 1, 4, 8, light),
        ),
      ) +
      repeat(3, (i) =>
        at(
          180 + i * 13,
          8,
          line('M0 0v-12a5 5 0 0 1 10 0V0', ink, 4) + line('M0 0v-12a5 5 0 0 1 10 0V0', '#b97c68', 1.4),
        ),
      ) +
      line('M108 -5v-37h17v37M146 -5v-37h17v37M118 -26v6M151 -26v6', ink, 2) +
      oval(135, 0, 64, 28, paint('spill')) +
      use('pot', 55, -2, 1.13) +
      oval(315, -27, 16, 5, paint('trim')) +
      oval(315, -28, 14, 4, ink) +
      use('tree', 315, -29, 0.7) +
      use('pot', 345, -22, 0.76) +
      at(271, -11, use('bench', 0, 0, 0.74), 'skewY(-16)') +
      use('pot', 231, 2, 0.5),
    'skewY(5) scale(.93 .85)',
  );
}

export function bookshop() {
  return at(
    152,
    132,
    shade(0, 10, 150, 22) +
      path('M-120 -14Q-117 32 -58 31H65Q108 30 125 -13Z', paint('red'), ink, 4) +
      path('M-120 -14L-94 -36H136L125 -13Z', paint('boards'), ink, 3) +
      line('M-119 -16L-94 -36H136L125 -14', gilt, 2) +
      repeat(5, (i) => line(`M${-108 + i * 5} ${i * 6}h${214 - i * 10}`, '#662030', 2)) +
      path('M-114 -10Q-85 28 -52 28H60Q91 22 107 -3L115 -10 103 11 77 28H-73L-100 14Z', paint('eaves')) +
      line('M-119 -13H119M-106 5H108', gilt, 3) +
      path('M82 -56L105 -70V-30L81 -14Z', paint('stone'), ink, 2) +
      line('M85 -53L102 -64V-31L85 -19Z', '#b05c46', 1.6) +
      rect(-80, -64, 158, 50, paint('glass'), ink, 3) +
      rect(-77, -59, 154, 44, paint('corner')) +
      repeat(3, (j) =>
        repeat(26, (i) =>
          rect(
            -76 + i * 5.8,
            -59 + j * 14 + ((i * 3 + j) % 4),
            5,
            11 - ((i * 3 + j) % 4),
            [ink, '#aa2930', '#fbbe51', '#2a8589'][(i + j) % 4],
            ink,
          ),
        ),
      ) +
      repeat(3, (i) => rect(-78, -47 + i * 14, 154, 3, paint('metal'), ink)) +
      repeat(5, (i) => rect(i * 39 - 81, -67, 4, 53, ink)) +
      rect(-38, -56, 74, 42, paint('shadow'), ink, 2) +
      rect(-37, -56, 72, 33, paint('corner')) +
      at(
        -38,
        0,
        rect(0, -54, 16, 40, paint('red'), ink) +
          repeat(4, (i) => rect(0, -53 + 10 * i, 16, 2, paint('metal'), ink)),
        'skewY(-26)',
      ) +
      at(
        36,
        0,
        rect(-16, -54, 16, 40, paint('red'), ink) +
          repeat(4, (i) => rect(-16, -53 + 10 * i, 16, 2, paint('metal'), ink)),
        'skewY(26)',
      ) +
      line('M-36 -27l13 -6M34 -23l-11 -5M-31 -28v-8M-26 -31v-9M30 -26v-8M26 -30v-8', gilt, 1.6) +
      oval(0, -29, 42, 32, paint('spill')) +
      line('M-17 -13v-10h-10v9M-29 -22v-13h11v10M-2 -32v19M-16 -28h36', ink, 3) +
      oval(0, -27, 18, 4, paint('metal')) +
      rect(-11, -31, 10, 3, light, ink) +
      rect(0, -40, 4, 11, ink) +
      path('M-7 -38l5 -7h8l5 7Z', gilt, ink) +
      glow(3, -36, 15) +
      oval(1, -37, 6, 2, light) +
      repeat(14, (i) =>
        at(
          -78 + i * 12,
          -76,
          path('M0 0h12l-9 19h-12Z', i % 2 ? paint('awning') : '#ffd489', ink) +
            path('M-9 19h12v3q-6 7 -12 0Z', i % 2 ? '#a21d34' : '#efa963', ink),
        ),
      ) +
      line('M-88 -12v-46H81v46M-80 -77H92', ink, 3) +
      line('M-87 -13V-57M82 -13V-57M-78 -76H90', '#ffba64', 1.5) +
      repeat(9, (i) => oval(-79 + i * 19, -51, 1.65, 1.7, '#fff5a2')) +
      repeat(2, (i) => at(i ? 58 : -58, -11, line('M0 0v22', ink, 3) + oval(0, 0, 2, 2, gilt))) +
      use('lamp', -97, -14, 0.88) +
      use('roses', 79, -12, 0.81) +
      use('pot', -74, -14, 0.68) +
      repeat(2, (i) =>
        at(
          i ? 83 : -78,
          5,
          line('M0 -21v15', gilt, 2) +
            oval(0, 0, 9, 10, ink) +
            oval(0, 0, 7, 8, paint('metal')) +
            oval(0, 0, 4, 6, ink),
        ),
      ) +
      line('M-102 -14Q-118 6 -139 7M101 -15Q125 -6 131 -26', gilt, 1.6),
    'skewY(7)',
  );
}
