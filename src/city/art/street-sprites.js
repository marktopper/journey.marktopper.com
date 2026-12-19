import { at, repeat, line, path, rect, glow, oval, ink, light, gilt } from './palette.js';

// Tiny moving parts, drawn once at build time in native street units.
export const streetSprites = {
  // A low wooden launch with a lit wheelhouse and a broken wake.
  launch: [120, 120, () =>
    line('M1 82H35M7 86H48M22 90H62M56 87H94M83 83H110', '#8e4457', 2) +
    line('M8 80H30M31 86H42M50 85H76M61 91H68M78 83H96', '#ffb064', 2) +
    path('M17 66L105 61L89 79H29Z', '#205473', ink, 2) +
    line('M19 68L102 63M27 75L92 72', gilt, 2) +
    path('M33 64V51L40 42H67L80 62Z', '#9d4c30', ink, 2) +
    path('M38 59V51L43 46H65L72 58Z', '#ffdb71', ink, 1.5) +
    line('M49 45V60M60 45V60M31 42H73M51 40V24', ink, 3) +
    path('M50 25L31 29L50 34Z', '#f34c45', ink) +
    repeat(3, i => oval(35+i*20, 69, 4, 5, ink) + oval(35+i*20, 69, 2, 2, '#c46d56')) +
    line('M32 40H72M35 61L78 59M51 26L56 39M81 61V54L100 53V60M91 54V60', gilt, 1.6) +
    line('M39 54L45 48M52 56L57 50M38 29V32M34 30H49', light, 1.7) +
    path('M28 76L92 73L88 78H30Z', '#112039') +
    oval(28, 57, 6, 6, light) + oval(28, 57, 4.5, 4.5, '#d9442b') + oval(28, 57, 2.6, 2.6, ink) +
    line('M1 76H9M12 78H24M18 81H31M92 78H101M99 74H105', '#ffe1a3', 1.6) +
    glow(84, 58, 12) + oval(84, 58, 2, 2, light)],
  glints: [208, 84, () => repeat(5, i =>
    at(16 + i * 43, (i * 13) % 18, repeat(9, j =>
      rect((i * 9 + j * 7) % 19 - 12, 6 * j, 4 + (j * 13 + i) % 11, 1.5,
        ['#ffbd50', '#e56138', '#8d365b'][(i + j) % 3]))))],
  pennant: [35, 25, () =>
    path('M1 4q14 -6 33 0v20q-19 -6 -33 0z', '#d52c32', ink) +
    line('M12 2v19M2 14q14 -6 31 0', '#fff3b7', 3)],
  gull: [42, 16, () =>
    path('M1 2Q14 2 21 9Q29 1 41 2L30 6L23 13H18L12 7Z', '#ffdbac', ink, 1.4) +
    line('M13 5L21 11L28 5', '#fffde3', 1.6)],
  sweep: [30, 30, () =>
    line('M15 2V19', '#a52831', 1.4) + oval(15, 15, 1.6, 1.6, light)],
  rotor: [22, 22, () =>
    repeat(5, i => at(11, 11,
      path('M0 0L-5 -6Q-4 -10 1 -9L2 -6Z', '#ae6870', ink, .6) + line('M-3 -7L0 -8', '#ffc077'),
      'rotate(' + i * 72 + ')')) + oval(11, 11, 2, 2, gilt)],
  smoke: [42, 48, () =>
    path('M5 46V39H10V35H16V28H13V24H10V19H14V14H25V9H21V5H31V10H35V17H29V20H21V27H24V33H21V38H13V42H9V46Z', '#d2abca') +
    path('M7 43V40H12V36H19V27H21V36H16V39H11V43ZM14 21V17H26V14H31V17H28V20H18V24H16V21Z', '#ffe8c8')],
  signal: [34, 34, () =>
    glow(17, 17, 17) + oval(17, 17, 3.2, 3.2, '#ff583e') + oval(17, 16, 1.6, 1.6, '#fffdd3')],
  ripples: [80, 36, () =>
    line('M2 9h12m4 0h9M19 18h29M54 19h12M28 29h15m4 0h6M50 4h23', '#bc4761', 1.3) +
    line('M7 9h11M26 18h15M57 4h11M31 29h9M63 24h7', '#ff9846', 1.6) +
    line('M12 9h3M29 18h6M46 23h3M60 4h4M36 29h3', light, 1.4)],
  cursor: [8, 5, () => rect(1, 1, 5, 3, '#90ffd9')],
  spool: [14, 14, () =>
    oval(7, 7, 5, 5, ink) + oval(7, 7, 3.6, 3.6, gilt) + line('M7 7V2', '#7a382d', 1.8)],
  gleam: [22, 22, () =>
    glow(11, 11, 11) + path('M11 1L13 9L21 11L13 13L11 21L9 13L1 11L9 9Z', '#ffefbe')],
  reflection: [28, 23, () =>
    path('M1 22L10 1H19L10 22ZM13 22L22 1H25L16 22Z', '#fff0bd')],
};
