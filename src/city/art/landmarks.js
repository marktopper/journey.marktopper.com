import { at, repeat, line, path, rect, glow, shade, oval, ink, light, gilt, paint, use } from './palette.js';
import { house, pane } from './houses.js';
import { logo, sign } from './signs.js';

const brick = paint('brick'),
  metal = paint('metal'),
  copper = paint('copper');
function spire(x, y) {
  return at(
    x,
    y,
    path(
      'M-30 0L-28 -7Q-16 -9 -17 -19Q-20 -32 -6 -37L0 -47 6 -37Q20 -32 17 -19Q16 -9 28 -7L30 0Z',
      copper,
      ink,
      2,
    ) +
      repeat(3, (i) =>
        line(`M${(i - 1) * 17} -6Q${(i - 1) * 5} -18 ${(i - 1) * 9} -25L0 -37`, '#182443', 1.3),
      ) +
      repeat(5, (i) => at(-16 + i * 8, -7, line('M0 0L0 -4', '#ead581', 0.85))) +
      line('M-26 -7H27M-17 -19H17M-9 -34H9', ink, 3.8) +
      line('M-27 -8H20M-16 -20H13M-10 -35H9', '#beb95e', 1.4) +
      line('M-22 -8Q-12 -12 -13 -19M-12 -22L-5 -35', '#c2d289', 1.2) +
      line('M-16 -23Q0 -20 16 -23M-14 -28Q0 -25 14 -28', '#1e3944', 1.1) +
      line('M-16 -24Q-7 -22 3 -23M-14 -29Q-10 -28 -6 -28', '#c2d289', 0.9) +
      rect(-29, -3, 58, 4, metal, ink) +
      rect(-6, -46, 12, 6, copper, ink) +
      line('M0 -43v-12', gilt, 1.8) +
      oval(0, -54, 3.1, 3.1, metal, ink) +
      oval(-1, -55, 1.3, 1.3, light),
  );
}

// The gatehouse sits between two brick wings, set back from the cycle lane.
function gallery(entrance) {
  const doors = entrance
    ? rect(15, -38, 37, 38, paint('slate'), ink, 1.8) +
      rect(18, -35, 31, 34, paint('glass'), ink, 2) +
      line('M33.5 -35V0M18 -27H49M18 -6H49', ink, 2) +
      line('M21 -11L28 -24M37 -11L44 -24M24 -13L28 -20', light, 1.2) +
      line('M31 -19V-10M36 -19V-10', ink, 1.6) +
      path('M7 -42H53L62 -33H14Z', paint('awning'), ink, 1.5) +
      line('M10 -41H51M20 -41L26 -34M42 -41L48 -34', '#fe8061', 1.2) +
      rect(14, -34, 48, 5, paint('red'), ink) +
      oval(31, -3, 31, 26, paint('spill')) +
      repeat(6, (i) => at(18 + i * 7.7, -30, glow(0, 0, 6) + oval(0, 0, 1.1, 1.2, light))) +
      repeat(3, (i) =>
        at(
          12 - i * 2,
          i * 3,
          rect(0, 0, 43 + i * 5, 3.5, paint('stone'), ink) + line(`M0 0h${43 + i * 5}`, gilt, 1.3),
        ),
      )
    : rect(0, -17, 64, 17, paint('stone'), ink) +
      rect(-1, -18, 67, 4, metal, ink) +
      repeat(3, (i) => use('roses', 12 + i * 20, -16, 0.43));
  return at(
    entrance ? -165 : 165,
    -20,
    path('M0 -6H65V5L0 14Z', paint('stone'), ink, 2) +
      rect(0, -71, 70, 71, brick, ink, 2) +
      rect(0, -71, 70, 71, paint('corner')) +
      path('M-3 -71L12 -86H71V-71Z', paint('roof'), ink, 2) +
      line('M-2 -71L12 -86H70', '#df8251', 1.5) +
      rect(-2, -72, 73, 5, metal, ink) +
      rect(-1, -6, 72, 7, paint('stone'), ink) +
      repeat(5, (i) =>
        at(
          9 + i * 12,
          -48,
          path('M-4 0V-10A4 5 0 0 1 4 -10V0Z', paint('glass'), ink, 1.6) +
            line('M0 -15V0M-4 -9H4', ink, 1.2) +
            rect(-5, 0, 10, 2, metal, ink),
        ),
      ) +
      rect(-1, -44, 72, 3, paint('trim'), ink) +
      doors +
      use('ivy', -2, -70, 0.38),
    entrance ? 'skewY(10)' : 'scale(-1 1) skewY(10)',
  );
}

// A brass ship in the pediment nods to Laravel Voyager.
function timepiece() {
  return (
    oval(0, -135, 12, 14, ink) +
    oval(0, -135, 10, 12, metal) +
    oval(0, -135, 8.5, 10, '#31142b') +
    path('M-7 -132H7L4 -129H-4ZM-1 -143V-133H-7ZM1 -141L6 -133H1Z', light) +
    line('M-5 -127H4', gilt, 1) +
    oval(0, -95, 20, 20, ink) +
    oval(0, -96, 18.5, 18.5, metal) +
    oval(0, -96, 16.5, 16.5, '#48203a') +
    oval(0, -96, 15, 15, paint('glass')) +
    glow(0, -96, 20) +
    repeat(12, (i) => at(0, -96, rect(-0.85, -14, 1.7, i % 3 ? 2 : 3.5, ink), `rotate(${i * 30})`)) +
    line('M-8 -103L0 -96 7 -100', ink, 2.1) +
    oval(0, -96, 2.5, 2.5, ink) +
    oval(0, -96, 1.25, 1.25, light) +
    repeat(2, (i) =>
      at(
        i ? 40 : -40,
        -85,
        path('M-7 0H7V22L0 17 -7 22Z', paint('awning'), ink) +
          line('M-5 1V18L0 14 5 18V1', gilt, 0.8) +
          path('M0 5L3 9 0 13 -3 9Z', light) +
          glow(0, -10, 21, 21) +
          path('M-10 0V-13A10 11 0 0 1 10 -13V0Z', paint('trim'), ink, 1.6) +
          path('M-7 0V-13A7 8 0 0 1 7 -13V0Z', paint('glass'), ink, 1.6) +
          line('M0 -21V0M-7 -13H7M-7 -5H7', ink, 1.5) +
          rect(-11, -1, 22, 4, metal, ink),
      ),
    )
  );
}

function archway() {
  return (
    line('M-50 0V-12A50 50 0 0 1 50 -12V0', '#48203a', 8) +
    line('M-60 0V-12A60 60 0 0 1 60 -12V0', ink, 4) +
    line('M-60 0V-12A60 60 0 0 1 60 -12V0', gilt, 1.6) +
    repeat(15, (i) =>
      at(
        0,
        -12,
        path('M-6 -59H6L5 -48H-5Z', paint('trim'), '#53182e', 0.9) +
          line('M-5 -58H5M-4 -49H4', i % 2 ? '#f89049' : '#ffc874', 1.6),
        `rotate(${(i - 7) * 12})`,
      ),
    ) +
    path('M-9 -78H9L5 -60H-5Z', metal, ink, 1.5) +
    path('M0 -75L4 -70 0 -64 -4 -70Z', '#8d2431', gilt) +
    repeat(2, (i) =>
      at(i ? 55 : -55, -12, rect(-6, 0, 12, 12, paint('stone'), ink) + rect(-7, -3, 14, 4, metal, ink)),
    )
  );
}

export function gatehouse() {
  // The actual arch is empty. The road and rider underneath show through.
  const gate =
    gallery(true) +
    gallery(false) +
    path('M-100 0V-118H100V0H48V-12A48 48 0 0 0 -48 -12V0Z', brick, ink, 3) +
    path('M-90 -116V-145L-38 -166H44L97 -144V-116Z', paint('roof'), ink, 3) +
    line('M-84 -146L-37 -166H44L91 -145', '#c97859', 2) +
    rect(-99, -114, 198, 45, paint('eaves')) +
    archway() +
    rect(-111, -121, 222, 7, metal, ink) +
    path('M-63 -118q22 -2 23 -19h9v-14h14v-8h34v8h14v14h9q1 17 23 19', brick, gilt, 3) +
    path('M-35 -118L-19 -125 -20 -139 -11 -150H11L20 -139 19 -125 35 -118', paint('red'), light, 1.6) +
    repeat(2, (i) =>
      at(
        i ? 28 : -28,
        -117,
        rect(-4, -29, 8, 28, paint('brass'), ink) +
          rect(-7, -3, 14, 5, metal, ink) +
          path('M-5 -29V-34L0 -43 5 -34V-29Z', copper, ink),
      ),
    ) +
    timepiece() +
    spire(0, -157) +
    repeat(2, (i) =>
      at(
        i ? 83 : -83,
        0,
        at(
          0,
          0,
          path('M-19 0L-30 -9V-126L-19 -132Z', brick, ink, 2) +
            path('M-19 0L-30 -9V-126L-19 -132Z', paint('eaves')),
          i ? 'scale(-1 1)' : '',
        ) +
          rect(-20, -134, 40, 134, brick, ink, 3) +
          rect(-19, -132, 38, 132, paint('corner')) +
          path('M-30 -133H30L21 -120H-22Z', paint('trim'), ink) +
          repeat(5, (j) => rect(-19 + j * 8, -129, 4, 8, metal, ink)) +
          rect(-19, -130, 38, 53, paint('eaves')) +
          repeat(2, (k) => rect(k ? 15 : -19, -128, 4, 120, paint('brass'), ink)) +
          spire(0, -135) +
          repeat(3, (j) => rect(-23, -132 + 61 * j, 46, 5, metal, ink)) +
          pane(-7, -109, 14, 30) +
          line('M-11 -114Q0 -127 11 -114', ink, 4) +
          line('M-11 -115Q0 -128 11 -115', gilt, 1.7) +
          rect(-12, -79, 24, 3, paint('trim'), ink) +
          line('M-11 -87H11M-10 -87V-79M-5 -87V-79M0 -87V-79M5 -87V-79M10 -87V-79', ink, 1.3) +
          line('M-12 -88H12', gilt, 1) +
          path('M-13 0v-42q12 -23 26 0V0Z', brick, '#5f2331', 2) +
          rect(-20, -8, 40, 9, paint('stone'), ink) +
          oval(0, -37, 32, 49, paint('spill')) +
          glow(0, -34, 22, 32) +
          path('M-9 -39L0 -47 9 -39 5 -25H-5Z', ink, gilt) +
          rect(-5, -39, 10, 12, '#ffc325') +
          rect(-3, -38, 5, 9, '#fffaad') +
          oval(0, -21, 2.4, 2.4, metal, ink) +
          line('M0 -47v-8M0 -38v12M-6 -23H6', ink, 1.5),
      ),
    ) +
    use('flag', 0, -211, 0.82) +
    oval(0, -211, 3.1, 3.1, metal) +
    at(
      50,
      -19,
      line('M54 -128V-93M54 -101L72 -126M49 -126H144', ink, 4) +
        line('M54 -102L72 -127M49 -127H144', gilt, 1.5) +
        oval(49, -126, 3.8, 3.8, metal) +
        oval(144, -126, 3.8, 3.8, metal) +
        path('M61 -122H141V-31Q101 -26 61 -31Z', paint('awning'), ink, 3) +
        path('M63 -33L71 -113 78 -32ZM139 -33L131 -113 124 -32Z', '#81152f') +
        path('M63 -120H84L75 -32H63ZM139 -120H118L127 -32H139Z', paint('eaves')) +
        line('M67 -116H135V-37Q101 -32 67 -37Z', '#ff9358') +
        line('M72 -126V-113M130 -126V-113', '#d88845', 4) +
        line('M72 -126V-114M130 -126V-114', light, 1.3) +
        logo('laravel.svg', 86, -106, 30, 30) +
        logo('laravel-type.svg', 74, -72, 54, 14) +
        // Small local chapter caption below the official Laravel lockup.
        at(
          78,
          -53,
          line(
            'M0 0v7h2l2 -2V2L2 0ZM11 0H7v7h4M7 3h3M14 7V0l4 7V0M21 7V0l2 4 2 -4v7M28 7l2 -7 2 7M29 5h2M35 7V0h3l1 1v2l-1 1h-3M37 4l2 3M42 0v7M46 0l-4 4 4 3',
            light,
            1.3,
          ),
        ),
      'scale(.84)',
    ) +
    use('ivy', -106, -129, 0.46) +
    use('ivy', -65, -116, 0.35) +
    path('M-143 -16L-123 -12 -130 7 -155 2Z', paint('awning'), ink) +
    line('M-141 -15L-151 2M-125 -11L-133 6', gilt, 1) +
    line('M-146 -12L-125 -8M-149 -8L-126 -4M-151 -4L-128 0', '#8c1b33', 1.1) +
    repeat(2, (i) =>
      at(
        i ? -118 : -148,
        i ? -3 : -9,
        line('M0 -9L-8 -4', ink, 2.4) +
          repeat(2, (j) =>
            at(
              j * -8,
              j * 6,
              oval(0, 0, 3.4, 1.2, ink) +
                rect(-1, -10, 2, 10, paint('brass'), ink, 0.6) +
                oval(0, -10, 1.8, 1.8, gilt),
            ),
          ),
      ),
    ) +
    use('pot', -110, 2, 0.55) +
    use('roses', -76, 2, 0.61);
  return at(479, 583, gate);
}

// The glass vault recedes along the same axis as the side of the hall.
function terminalVault() {
  const arch = 'M-6 -62Q104 -186 214 -62';
  const rib = (depth) => at(-36 * depth, -36 * depth, line(arch, ink, 4) + line(arch, '#cf8070', 1.6));
  const paneTop = (x) => -124 + 62 * ((x - 104) / 110) ** 2;
  return (
    at(-36, -36, path(arch + 'V-26H-6Z', paint('slate'), ink, 3)) +
    path('M-42 -98Q61 -214 166 -111L202 -75 214 -62H-6Z', paint('slate'), ink, 2) +
    path('M60 -158L83 -157 119 -121 96 -122ZM97 -154L105 -151 141 -115 133 -118Z', '#d08a77') +
    repeat(4, (i) => rib(1 - i / 4)) +
    repeat(16, (i) => {
      const x = -4 + i * 13.25;
      return at(
        x,
        paneTop(x),
        line('M0 0L-36 -36', ink, 2.4) + line('M0 -1L-35 -36', i % 3 ? '#ac645f' : gilt, 1),
      );
    }) +
    path(arch + 'Z', paint('glass'), ink, 3) +
    path('M7 -65Q104 -163 201 -65Q104 -140 7 -65Z', paint('slate'), ink, 1.3) +
    path(
      'M61 -66L98 -103 110 -101 76 -66ZM89 -66L120 -100 127 -99 97 -66ZM140 -66L161 -87 169 -84 150 -66Z',
      '#ffce67',
    ) +
    line('M19 -65Q104 -139 189 -65M25 -80H183M54 -99H154', '#7a3538', 1.8) +
    line('M46 -87Q104 -117 162 -87', gilt, 1.3) +
    repeat(17, (i) => {
      const x = 8 + i * 12;
      return line(`M${x} -62V${paneTop(x)}`, ink, 1.7);
    }) +
    repeat(8, (i) => at(24 + i * 20, -63, line('M0 0L10 -15 20 0', ink, 1.4))) +
    line(arch, ink, 8) +
    line(arch, paint('fuselage'), 4.5) +
    at(0, 4, line(arch, ink, 1.7)) +
    rect(-8, -66, 224, 6, paint('trim'), ink, 1.6) +
    line('M-6 -66H214', gilt, 1.4)
  );
}

function concourse() {
  const glazing = repeat(10, (i) =>
    at(
      4 + 20 * i,
      -60,
      rect(0, 0, 19, 57, paint('glass'), ink, 1.8) +
        rect(0, 0, 19, 57, paint('corner')) +
        line('M1 0V57M9 0V22M0 10H19M0 42H19', ink, 1.3) +
        line('M2 0V57M3 8L9 2M9 15L15 9', '#ffb55d', 1) +
        (i % 3
          ? oval(7, 15, 2, 2, ink) + path('M4 23v-5h6v5Z', ink)
          : rect(4, 17, 11, 6, paint('slate'), ink)) +
        (i === 4 || i === 5
          ? ''
          : at(
              9,
              53,
              oval(0, -12, 2.1, 2.1, ink) +
                path('M-2 -9Q0 -11 2 -9L3 -4 5 -2 4 -1 2 -2 2 3H0V-1L-2 3H-4L-2 -3Z', ink) +
                line('M4 -2H6V0', ink, 1) +
                rect(4, -1, 5, 5, '#672342', ink),
              `scale(${i % 2 ? 1 : -1} ${0.75 + (i % 4) * 0.1})`,
            )),
    ),
  );
  const doors =
    glow(102, 1, 73, 18) +
    rect(74, -31, 58, 32, paint('slate'), ink, 1.5) +
    repeat(4, (i) =>
      at(
        78 + i * 13,
        -26,
        rect(0, 0, 12, 26, paint('glass'), ink, 1.5) +
          line('M1 14L10 5M6 13L10 9M1 18H11', light, 1.2) +
          rect(0, 23, 12, 3, paint('metal'), ink),
      ),
    ) +
    path('M72 0H133L144 6H80Z', paint('slate'), ink) +
    line('M78 1H131', gilt, 1.2) +
    path('M57 -39H143L156 -30H70Z', paint('slate'), ink, 2) +
    repeat(6, (i) => at(59 + 16 * i, -39, line('M0 0L13 9', '#da8150', 1))) +
    rect(69, -31, 88, 5, metal, ink) +
    repeat(2, (i) =>
      at(i ? 151 : 72, -26, rect(0, 0, 3.8, 31, paint('brass'), ink) + line('M2 1V9', light)),
    ) +
    repeat(7, (i) => at(81 + 10 * i, -25, glow(0, 0, 8) + oval(0, 0, 1.8, 1, light))) +
    sign('cph.svg', 89, -64, 32, 32, '#001a40');
  return at(
    21,
    936,
    path('M0 0L-36 -22V-98L0 -62Z', paint('slate'), ink, 2) +
      repeat(3, (i) =>
        at(
          -34 + i * 11,
          -57 + i * 9,
          path('M0 0L8 7V39L0 34Z', paint('glass'), ink, 1.7) + line('M0 13L9 20M0 24L9 30', ink, 1.4),
        ),
      ) +
      rect(0, -64, 208, 64, ink) +
      glazing +
      repeat(2, (i) =>
        at(
          i ? 154 : 24,
          -55,
          rect(0, 0, 29, 13, '#141429', ink, 1.5) +
            line('M2 3H23M2 6H14M16 6H21M2 9H8M10 9H19', gilt, 1.2) +
            line('M23 6H27M23 9H27', '#63e1dd', 1.3),
        ),
      ) +
      rect(0, -38, 208, 5, metal, ink) +
      rect(0, -4, 208, 4, paint('trim'), ink) +
      terminalVault() +
      doors,
    'skewY(-7)',
  );
}

export function luggageTrain() {
  const wheels = repeat(2, (i) => at(i * 11, 0, oval(0, 0, 2.4, 2.4, ink) + oval(0, 0, 1, 1, '#c99072')));
  const carts = repeat(2, (i) =>
    at(
      i * 20 + 20,
      0,
      rect(-3, -8, 17, 7, paint('slate'), ink) +
        repeat(4, (j) =>
          rect(
            -2 + j * 4,
            -9 + ((i + j) % 3),
            3,
            6,
            [metal, paint('red'), paint('cool')][(j + i) % 3],
            ink,
            0.6,
          ),
        ) +
        rect(-3, -4, 17, 3, metal, ink) +
        wheels,
    ),
  );
  return at(
    14,
    24,
    shade(25, 1, 38, 5) +
      line('M10 -2H40', ink, 2) +
      carts +
      path('M-5 -2V-7L-1 -8 2 -15H12V-8H15V-2Z', paint('fuselage'), ink, 1.3) +
      path('M1 -8L3 -13H10V-8Z', paint('cool'), ink) +
      line('M6 -13V-8', ink, 1) +
      line('M-4 -5H14', '#cc5226', 1.6) +
      wheels +
      glow(8, -16, 6) +
      rect(7, -17, 2, 2, light) +
      glow(-5, -6, 5) +
      oval(-5, -6, 1, 1, light),
    'skewY(-3)',
  );
}

function aircraft(parked) {
  return at(
    parked ? 289 : 52,
    parked ? 916 : 36,
    (parked ? shade(-4, 1, 100, 14) : '') +
      path(
        'M-24 -20L-45 -34H-34L10 -22ZM38 -27Q49 -29 59 -51Q64 -61 77 -60L68 -23Z',
        paint('awning'),
        ink,
        1.8,
      ) +
      line('M52 -39H73M67 -58L63 -24', light, 2.5) +
      line('M46 -30L62 -56 76 -59', gilt, 1.4) +
      (parked ? repeat(3, (i) =>
        at(
          [-57, -3, 9][i],
          -1,
          line('M0 -12V-1M-5 -2H5', ink, 2.4) + oval(0, 0, 4.7, 4.2, ink) + oval(-1, -1, 1.5, 1.5, '#88505e'),
        ),
      ) : '') +
      path(
        'M-85 -16Q-77 -29 -56 -28H38Q62 -27 76 -24L51 -17Q30 -9 14 -9H-70Q-89 -10 -85 -16Z',
        paint('fuselage'),
        ink,
        1.6,
      ) +
      line('M-76 -14H19Q49 -16 65 -22M-75 -25H32', '#ab4961', 1.2) +
      line('M-69 -27H42', light, 1.8) +
      path('M-80 -19L-74 -23H-65L-67 -19Z', ink) +
      line('M-74 -18l2 -6', gilt) +
      path('M-62 -14v-10h6v10ZM39 -15v-8h4v8Z', 'none', '#703048') +
      repeat(16, (i) => rect(-52 + i * 5.7, -22, 3.4, 3.6, ink)) +
      path('M-19 -17L29 -9 45 -10 12 -18ZM54 -20L80 -17H91L70 -21Z', paint('fuselage'), ink, 1.5) +
      path('M-23 -16Q-7 -18 -3 -12V-6L-23 -4Z', paint('fuselage'), ink, 1.6) +
      oval(-23, -10, 5.7, 7.3, paint('brass'), ink) +
      oval(-23, -10, 3.6, 5, ink) +
      oval(-23, -10, 1.2, 1.3, '#937484') +
      glow(-82, -13, 7) +
      oval(-82, -13, 1.8, 1.5, light),
    parked ? 'skewY(-3) scale(.83)' : 'rotate(15) scale(.54)',
  );
}

export function departure() {
  return aircraft(false);
}

export function terminal() {
  const tower = at(
    214,
    838,
    rect(-12, -44, 24, 90, paint('slate'), ink, 2) +
      rect(-11, -37, 22, 82, paint('corner')) +
      rect(6, -35, 3, 69, paint('brass')) +
      repeat(4, (i) => at(-9 + 3.5 * i, -34, line('M0 0V70', '#231328', 1.6))) +
      repeat(4, (i) =>
        at(0, i * 17 - 30, line('M-12 0Q0 -2 12 0', ink, 2) + line('M-5 1H10', '#bb6853', 1)),
      ) +
      path('M-12 -32L-25 -46V-50H25V-46L12 -32Z', paint('slate'), ink, 2) +
      repeat(7, (i) => line(`M${(i - 3) * 6} -46l${(3 - i) * 3} 13`, ink, 1.4)) +
      line('M-12 -33H12', metal, 3) +
      // Faceted glass cab, observation deck and rooftop aerials.
      path('M-21 -48L-28 -73Q0 -80 28 -73L21 -48Z', paint('glass'), ink, 2) +
      path('M-27 -72Q0 -78 27 -72L25 -63Q0 -67 -25 -63Z', paint('cool'), ink) +
      line('M-21 -57L-13 -65M-10 -58L-2 -66M12 -57L21 -65', light, 1.6) +
      repeat(7, (i) => line(`M${(i - 3) * 8.6} -73l${(3 - i) * 2} 22`, ink, 1.7)) +
      line('M-22 -53Q0 -57 22 -53', ink, 2.4) +
      path('M-27 -49Q0 -53 27 -49V-45Q0 -49 -27 -45Z', metal, ink, 1.4) +
      repeat(9, (i) =>
        at(
          -26 + i * 6.5,
          -49 - 2 * Math.sin((i * Math.PI) / 8),
          line('M0 0V-7', ink, 1.4) + oval(0, 0, 0.9, 1, light),
        ),
      ) +
      line('M-27 -56Q0 -60 27 -56', ink, 1.3) +
      line('M-28 -49Q0 -53 28 -49', gilt, 1.2) +
      path('M-31 -72Q-30 -82 0 -82T31 -72Q0 -77 -31 -72Z', paint('fuselage'), ink, 1.7) +
      rect(-18, -87, 36, 7, paint('slate'), ink, 1.4) +
      line('M-18 -87H18', gilt, 1.3) +
      line('M-12 -87V-99M0 -87V-108M12 -87V-99', ink, 3) +
      line('M-12 -87V-99M0 -87V-108M12 -87V-99', gilt, 1) +
      rect(-6, -98, 12, 3, paint('fuselage'), ink) +
      repeat(2, (i) => at(i ? 12 : -12, -99, glow(0, 0, 6) + oval(0, 0, 1.5, 1.5, '#ff4328'))) +
      glow(0, -108, 10) +
      oval(0, -108, 2, 2, light),
    'scale(.9)',
  );
  const lights = repeat(9, (i) =>
    at(
      241 + i * 15,
      872 + i * 3,
      rect(-1, -6, 2, 6, ink) + glow(0, -6, 7) + rect(-1.3, -7, 2.6, 2.2, i % 2 ? light : '#7affff'),
    ),
  );
  return (
    tower +
    line('M206 923L375 914M210 917V929M250 929H284L310 939H360', '#f7a453', 1.4) +
    repeat(8, (i) => at(243 + i * 16, 878 + i * 3, line('M0 0L9 1.7', '#ffdb95', 1.8))) +
    concourse() +
    lights +
    aircraft(true) +
    at(
      309,
      875,
      line('M0 0v-50M-9 -47H9', ink, 3) +
        line('M1 -47V0', gilt) +
        glow(0, -47, 13) +
        repeat(3, (i) =>
          at(-6 + i * 6, -48, rect(-2.7, -2, 5.4, 5, paint('slate'), ink) + rect(-2, -1, 4, 3, light)),
        ),
    ) +
    use('flag', 88, 769, 0.6) +
    use('tree', 35, 991, 0.95) +
    use('leaves', 183, 972, 0.76) +
    use('pot', 208, 961, 0.61)
  );
}

function workshop(x, y, mark, cool) {
  const shelves = repeat(3, (j) =>
    at(
      0,
      j * 15,
      repeat(5, (i) =>
        rect(
          i * 6,
          2 + ((i + j) % 4),
          5,
          10 - ((i + j) % 4),
          [gilt, '#79273a', '#426062', '#ee6e33'][(i + j) % 4],
          ink,
        ),
      ) + rect(-1, 11, 32, 3, paint('metal'), ink),
    ),
  );
  const machine =
    path('M48 -17v-5h24q6 -4 0 -11H61v6h-6v-10q0 -4 7 -3l22 1v17h6v5Z', ink) +
    line('M50 -21H83M82 -25V-35M56 -37L79 -38', '#bb7445', 1.8) +
    oval(86, -34, 6, 7, ink) +
    oval(86, -34, 3, 4, gilt) +
    line('M58 -28v6M65 -38v-4M61 -37h15', gilt, 1.2);
  const screen =
    rect(46, -43, 49, 26, paint('slate'), ink, 3) +
    rect(49, -40, 42, 20, '#113242', ink) +
    path('M52 -39H75L57 -22H50Z', '#134954') +
    repeat(4, (i) => rect(50, -39 + i * 5, 12 + (i % 3) * 10, 1.6, '#45e5ce')) +
    line('M69 -17v4M51 -13h38', '#836d8e', 2);
  return at(
    x,
    y,
    rect(0, -99, 148, 99, brick, ink, 3) +
      at(148, 0, rect(0, -99, 21, 99, paint('stone'), ink, 2), 'skewY(-26)') +
      path('M148 -99L158 -128 169 -108 148 -98Z', paint('stone'), ink, 2) +
      path('M-7 -98l19 -30h146l-5 30z', paint('roof'), ink, 3) +
      path('M10 -103l12 -21h126l-4 21Z', paint('eaves')) +
      repeat(6, (i) => line(`M${20 + i * 24} -127l-12 26`, ink, 1.7)) +
      at(
        86,
        -124,
        rect(0, 0, 20, 16, paint('glass'), ink, 3) + line('M10 0v16M0 8h20', ink, 2),
        'skewX(-24)',
      ) +
      rect(-6, -101, 160, 6, metal, ink) +
      rect(0, -95, 148, 94, paint('corner')) +
      rect(6, -95, 136, 35, paint('eaves')) +
      sign(mark, 22, -91, 104, 22) +
      repeat(2, (i) =>
        at(
          i ? 132 : 15,
          -84,
          rect(-3, -8, 6, 9, paint('brass'), ink) + oval(0, 0, 3, 3, light) + glow(0, 0, 14),
        ),
      ) +
      rect(8, -64, 132, 62, paint(cool ? 'cool' : 'glass'), ink, 4) +
      rect(11, -64, 126, 31, paint('eaves')) +
      at(14, -60, shelves) +
      at(104, -61, shelves) +
      rect(10, -64, 128, 16, paint('eaves')) +
      line('M19 -58V-18M117 -58V-18M36 -58V-19', '#ff9c46', 1.4) +
      glow(74, -33, 34) +
      line('M70 -65v10', ink, 2) +
      path('M59 -49l8 -7h7l8 7z', ink) +
      oval(70, -48, 5, 2, light) +
      rect(37, -16, 66, 14, paint('stone'), ink) +
      rect(35, -17, 70, 4, paint('metal'), ink) +
      (cool
        ? screen + rect(48, -45, 47, 2, '#416c83') + line('M88 -40v18M52 -22h14', '#277262', 1.8)
        : machine +
          line('M56 -27h4M61 -35h14M75 -35v12M52 -17h26', '#ffc247', 1.3) +
          rect(63, -44, 5, 6, '#a92630', ink)) +
      line('M12 -49h39M89 -49H138M44 -62v60M101 -62v60', ink, 2.8) +
      line('M46 -59V-6M99 -59V-6M13 -61V-5M134 -61V-4', '#e08049', 1.5) +
      rect(6, -65, 136, 5, paint('trim'), ink) +
      rect(15, -3, 120, 5, paint('trim'), ink) +
      glow(72, 2, 63, 14) +
      repeat(2, (i) =>
        at(
          i ? 136 : 11,
          0,
          rect(-8, -10, 15, 12, paint('stone'), ink) + rect(-5, -61, 9, 52, paint('corner'), ink),
        ),
      ) +
      use('pot', 7, 0) +
      use('pot', 143, -2, 0.72),
  );
}

export function railway() {
  const span = at(
    0,
    1203,
    path('M-30 -25H770V14H-30Z', paint('stone'), ink, 3) +
      repeat(8, (i) => rect(-20 + i * 100, -26, 100, 14, brick, ink)) +
      line('M-15 -32H765', ink, 8) +
      line('M-15 -32H765', '#e89661', 1.8) +
      line('M-15 -42H765M-15 -36H765', ink, 2) +
      line('M-15 -44H765M-15 -20H765M-15 -9H765', '#aa624a', 1.3) +
      repeat(39, (i) => rect(20 * i - 3, -26, 5, 17, paint('trim'), ink)) +
      repeat(76, (i) => line(`M${i * 10} -44v11`, ink, 2)) +
      line('M-50 -100H770', '#754253', 1.4) +
      repeat(5, (i) =>
        at(
          90 + i * 155,
          -30,
          rect(-2, -81, 4, 83, paint('metal'), ink, 1.5) +
            line('M-29 -70H19L1 -58M-29 -70L1 -57M19 -70L0 -79', '#915654', 2) +
            line('M-29 -71h48M-3 -74V-5', '#ed9662', 1.2) +
            rect(-6, -82, 12, 5, metal, ink) +
            rect(-5, -7, 10, 9, paint('stone'), ink),
        ),
      ),
    'skewY(12)',
  );
  // The arch is centred on the workshop street, with open space below.
  const arcade = (x, y, r) =>
    at(
      x,
      y,
      path(`M${-r} 0v-62a${r} ${r} 0 0 1 ${r * 2} 0V0Z`, paint('stone'), ink, 4) +
        path(`M${-r + 8} 0v-62a${r - 8} ${r - 8} 0 0 1 ${r * 2 - 16} 0V0Z`, paint('eaves')) +
        repeat(17, (i) =>
          at(0, -62, rect(-5, -r - 11, 10, 12, brick, '#541632'), `rotate(${(i - 8) * 11.25})`),
        ) +
        pane(-9, -54, 18, 47),
    );
  const portal =
    // The pendant hangs from the front arch. Its ambient glow stays on the tunnel wall.
    line('M350 1320v26', ink, 3) +
    path('M337 1346l12 -8 13 8 -6 15h-13Z', ink, gilt) +
    path('M341 1347H358L354 1359H345Z', paint('glass')) +
    line('M349 1347V1360M342 1350H356', ink, 1.5) +
    glow(349, 1357, 14) +
    oval(349, 1363, 2, 2, gilt) +
    path('M0 1210L724 1364V1461H409V1388A63 63 0 0 0 283 1388V1443H0Z', brick, ink, 3) +
    path('M0 1211L279 1271V1417H0ZM414 1300L724 1364V1458H414Z', paint('eaves')) +
    arcade(58, 1413, 58) +
    arcade(196, 1417, 68) +
    arcade(491, 1449, 63) +
    arcade(623, 1461, 51) +
    line('M280 1443V1388A66 66 0 0 1 412 1388V1461', '#512139', 13) +
    line('M280 1443V1388A66 66 0 0 1 412 1388V1461', '#d5784c', 3) +
    repeat(19, (i) =>
      at(
        346,
        1388,
        rect(-6, -79, 12, 16, paint('trim'), ink) + rect(-4, -76, 8, 11, brick, '#ea7956'),
        `rotate(${(i - 9) * 10})`,
      ),
    ) +
    path('M337 1305H355L351 1327H341Z', paint('trim'), ink, 1.8) +
    path('M0 1210L724 1364V1396L0 1242Z', paint('eaves')) +
    line('M-8 1213L736 1371', ink, 6) +
    line('M-8 1213L736 1371', gilt, 1.5);
  return (
    span +
    portal +
    // Planter brackets follow the viaduct's cornice. The vines hang vertically.
    [42, 155, 268, 432, 532, 637]
      .map((x, i) =>
        at(
          x,
          1215 + x * 0.213,
          at(
            0,
            0,
            line('M-13 9V-7M13 9V-7', ink, 3) +
              path('M-19 -5H19L16 5H-16Z', paint('red'), ink, 1.4) +
              rect(-21, -7, 42, 4, paint('trim'), ink) +
              line('M-17 1H17', '#dc7943', 1) +
              use('roses', 0, -5, 0.56),
            'skewY(12)',
          ) +
            use('ivy', -13, -1, [0.72, 0.92, 0.69, 0.88, 0.78, 1][i]) +
            use('ivy', 6, 1, 0.41),
        ),
      )
      .join('') +
    repeat(2, (i) =>
      at(
        i ? 420 : 273,
        i ? 1459 : 1441,
        rect(-13, -61, 26, 61, brick, ink, 2) +
          rect(-13, -61, 26, 61, paint('corner')) +
          repeat(3, (k) => rect(-15, -k * 10 - 8, 30, 9, paint('stone'), '#ad5244', 1.3)) +
          rect(-16, -65, 32, 8, paint('trim'), ink),
      ),
    ) +
    use('tree', 81, 1415, 0.89) +
    use('tree', 250, 1364, 0.73) +
    workshop(97, 1438, 'getpatched.png', false) +
    workshop(431, 1464, 'hackeros.png', true) +
    use('lamp', 258, 1445, 0.81) +
    use('lamp', 434, 1466, 0.85) +
    use('pot', 457, 1476) +
    use('ivy', 226, 1337, 0.5) +
    use('ivy', 575, 1363, 0.74) +
    use('pot', 563, 1468, 0.76) +
    use('pot', 120, 1441, 0.73) +
    use('roses', 102, 1437, 0.94) +
    use('roses', 565, 1461, 0.86) +
    use('ivy', 590, 1385, 0.91) +
    use('pot', 649, 1467, 0.93) +
    use('ivy', 96, 1310, 0.54)
  );
}

export function exchange() {
  return (
    // The two wings recede to form a lane behind the glass walkway.
    at(
      461,
      1810,
      rect(0, -93, 58, 93, brick, ink, 2) +
        rect(0, -93, 58, 80, paint('eaves')) +
        repeat(2, (i) => pane(8 + i * 26, -62, 15, 51)) +
        rect(0, -70, 58, 6, paint('trim'), ink),
      'skewY(-37)',
    ) +
    path('M591 1824L577 1779V1680L591 1694Z', brick, ink, 2) +
    line('M462 1812L522 1768M590 1824L578 1789', ink, 4) +
    line('M462 1813L522 1769M590 1825L578 1790', '#ef995a', 1.6) +
    shade(535, 1763, 73, 47) +
    glow(493, 1791, 27, 42) +
    oval(482, 1813, 79, 44, paint('spill')) +
    use('lamp', 481, 1817, 0.79) +
    glow(565, 1794, 31, 16) +
    house(338, 1814, 124, 145, 'ABOUT YOU', -0.04, -1) +
    house(588, 1823, 116, 145, 'SCAYLE', 0.04, 1) +
    use('roses', 606, 1831, 0.91) +
    oval(284, 1789, 19, 6, ink) +
    oval(284, 1788, 17, 5, paint('trim')) +
    oval(284, 1788, 14, 4, '#411d25') +
    use('tree', 284, 1787, 0.66)
  );
}

export function skywalk() {
  return at(
    457,
    1696,
    rect(0, 0, 135, 52, paint('glass'), ink, 4) +
      rect(0, 0, 135, 49, paint('corner')) +
      glow(44, 23, 39, 34) +
      glow(108, 20, 36, 33) +
      repeat(5, (i) =>
        at(12 + i * 27, 19 + (i % 3) * 2, oval(0, 0, 3, 3, ink) + path('M-5 9v-5l4 -2h3l4 4v3Z', '#532639')),
      ) +
      repeat(4, (i) =>
        at(19 + 32 * i, 32, rect(-6, -11, 11, 8, '#492646', ink) + line('M0 -3v4M-10 1h20v7', ink, 2)),
      ) +
      repeat(9, (i) =>
        at(
          i * 15,
          0,
          line('M0 0v51', ink, 2) +
            line('M2 32V10M2 14l4 -4', light) +
            rect(2, 36, 11, 6, paint('slate'), ink),
        ),
      ) +
      path('M-3 0Q-1 -13 7 -16H134L137 0Z', paint('slate'), ink, 2) +
      line('M-1 -5H136M5 -12H134', '#b86658', 1.4) +
      repeat(8, (i) => line(`M${i * 18 + 6} -16l-6 16`, ink, 1.7)) +
      line('M-3 0H137M6 -16H133', '#c6764e', 1.7) +
      rect(0, 44, 135, 9, paint('stone'), ink) +
      line('M0 10H135M0 34H135', ink, 2) +
      line('M1 3H134M1 45H134M2 50H133', '#ec9454', 1.5),
    'skewY(3)',
  );
}

// The finder and focuser turn with the tube around the brass pivot.
export function refractor() {
  return at(
    28,
    62,
    rect(-16, -4, 14, 8, paint('slate'), ink, 1.5) +
      rect(-18, -5, 4, 10, metal, ink) +
      rect(-16, -6, 9, 12, metal, ink) +
      rect(-10, -8, 59, 16, metal, ink, 1.8) +
      line('M-8 -5H49', light, 1.5) +
      line('M-7 5H48', '#9c4929', 1.3) +
      repeat(2, (i) =>
        at(
          12 + i * 23,
          -10,
          rect(0, 0, 5, 20, metal, ink, 1.3) + line('M1 3V16', light, 0.9) + oval(2.5, 10, 1, 1, ink),
        ),
      ) +
      // Small parallel finder, held off the main tube by two saddles.
      line('M-6 -8V-14M9 -8V-14', ink, 3) +
      line('M-6 -8V-14M9 -8V-14', gilt, 1.2) +
      rect(-8, -17, 23, 5, metal, ink) +
      rect(-11, -16, 3, 3, paint('slate'), ink) +
      rect(12, -18, 4, 7, metal, ink) +
      path('M45 -9L55 -13H68V13H55L45 9Z', metal, ink, 2) +
      line('M48 -6L55 -9H65', light, 1.6) +
      rect(53, -13, 4, 26, metal, ink, 1.3) +
      oval(68, 0, 8.5, 14.4, ink) +
      oval(68, 0, 7.3, 13, paint('brass')) +
      oval(69, 0, 6.1, 11, ink) +
      oval(69, 0, 4.7, 9.3, paint('cool')) +
      path('M65 0Q67 -10 70 -8L72 -6 66 3Z', '#568cc1') +
      line('M66 2L71 -6M68 5L72 -2', '#b1ffff', 1.2) +
      oval(68, -5, 1.3, 1.7, '#fff8cd'),
    'rotate(-32)',
  ) + focusWheel();
}

function telescopeMount() {
  return (
    rect(28, -114, 32, 7, paint('trim'), ink) +
    path('M31 -114L38 -135H46L54 -114Z', paint('brass'), ink, 2) +
    rect(31, -119, 23, 5, metal, ink)
  );
}

function focusWheel() {
  return at(
    28,
    62,
    repeat(12, (i) => at(0, 0, rect(-1.3, -9, 2.6, 4, gilt, ink, 0.7), `rotate(${i * 30})`)) +
      oval(0, 0, 7.8, 7.8, ink) +
      oval(0, 0, 6.5, 6.5, metal) +
      oval(0, 0, 4.5, 4.5, ink) +
      oval(0, 0, 3.2, 3.2, paint('brass')) +
      line('M-1.6 1.5L1.6 -1.5', ink, 1.1),
  );
}

function observatoryDome() {
  const dome = 'M-77 -106A77 77 0 0 1 77 -106Z';
  return at(
    0,
    -12,
    path(dome, copper, ink, 3) +
      path('M-74 -106A75 75 0 0 1 2 -181Q-44 -148 -43 -106Z', paint('eaves')) +
      line('M-76 -110A75 75 0 0 1 -2 -182', '#bbbe73', 2) +
      path('M-5 -181Q-33 -155 -34 -114H-20Q-21 -156 -5 -181Z', '#a0b57b') +
      repeat(7, (i) => {
        const rib = `M0 -183Q${(i - 4) * 16} -173 ${(i - 4) * 18} -106`;
        return at(1, 0, line(rib, '#adc48b', 1.4)) + line(rib, '#152637', 1.8);
      }) +
      ['M-49 -164q35 -3 69 0', 'M-64 -147q35 -3 91 0', 'M-73 -128q35 -3 99 0']
        .map((seam) => {
          return at(0, -1, line(seam, '#b1c17b', 1.6)) + line(seam, '#183244', 1.5);
        })
        .join('') +
      repeat(7, (i) => at(-61 + i * 13, -125, oval(0, 0, 1.4, 1.4, ink) + oval(0, -0.5, 0.9, 0.9, gilt))) +
      // The inside of the open shutter is opaque where the bridge passes behind it.
      path('M12 -182Q65 -176 76 -106H23Q33 -144 12 -182Z', paint('shadow'), ink, 2) +
      path('M21 -169L53 -113H46L25 -154Z', paint('trim'), ink) +
      line('M27 -122L67 -128M26 -140L57 -146M24 -161L46 -167M30 -163L47 -119', '#884431', 2) +
      path('M16 -181Q76 -171 77 -107L70 -108Q64 -162 16 -181Z', copper, ink, 1.6) +
      line('M19 -180Q67 -169 74 -109', '#a8bb76', 1.8) +
      glow(53, -114, 22, 18) +
      rect(53, -117, 16, 6, paint('slate'), ink) +
      line('M55 -115H67', gilt, 1.3) +
      telescopeMount() +
      path('M8 -183Q31 -148 18 -110H27Q37 -152 14 -183Z', copper, ink, 1.8) +
      line('M12 -182Q33 -149 23 -111', '#ead678', 1.5) +
      path('M-10 -182Q3 -189 17 -182L14 -179H-8Z', paint('brass'), ink, 1.4) +
      path('M-77 -111Q0 -107 77 -111V-100Q0 -96 -77 -100Z', metal, ink, 2) +
      path('M-76 -101Q0 -97 76 -101V-94Q0 -90 -76 -94Z', copper, ink) +
      repeat(12, (i) => oval(-65 + i * 12, -104, 1.4, 1.4, light)),
  );
}

function readingRoom() {
  const window =
    path('M-12 0V-30A12 12 0 0 1 12 -30V0Z', paint('trim'), ink, 1.8) +
    line('M-13 -30A13 13 0 0 1 13 -30', gilt, 1.4) +
    path('M-9 0V-30A9 9 0 0 1 9 -30V0Z', paint('glass'), ink, 2) +
    path('M-8 -15L6 -28H9L-8 -10ZM1 -13L9 -21V-17L1 -10Z', light) +
    line('M0 -39V0M-9 -29H9M-9 -12H9M-7 -36L0 -29 7 -36', ink, 1.7) +
    path('M-3 -45H3L2 -39H-2Z', metal, ink) +
    rect(-14, -1, 28, 5, metal, ink, 1.5) +
    rect(-10, 4, 20, 3, paint('slate'), ink);
  const lamp = at(
    -31,
    -41,
    line('M0 -15V9', ink, 3) +
      oval(0, -14, 1.6, 1.6, metal) +
      glow(0, 0, 22, 25) +
      path('M-5 -5L0 -10 5 -5 3 5H-3Z', metal, ink, 1.4) +
      path('M-4 -5H4L2 4H-2Z', light, ink, 1.1) +
      line('M0 -5V4', ink, 1.1) +
      oval(0, 7, 1.4, 1.4, gilt),
  );
  return (
    repeat(2, (i) =>
      at(
        -49 + i * 36,
        -34,
        glow(0, -15, 23, 37) +
          window +
          repeat(5, (j) => {
            const h = 4 + ((j * 3 + i * 2) % 6);
            return rect(
              j * 3 - 7,
              -h - 1,
              2.7,
              h,
              [paint('red'), paint('cool'), metal][(j + i) % 3],
              ink,
              0.6,
            );
          }),
      ),
    ) + lamp
  );
}

function starDial() {
  return at(
    39,
    -69,
    oval(0, 0, 8.5, 8.5, ink) +
      oval(0, 0, 7.3, 7.3, metal) +
      oval(0, 0, 6, 6, '#17243e') +
      repeat(4, (i) => at(0, 0, path('M-1 0L-3 -3 0 -1Z', gilt), `rotate(${i * 90})`)) +
      path('M0 -6L1 -1 5 0 1 1 0 6 -1 1 -5 0 -1 -1Z', light),
  );
}

export function observatory() {
  return at(
    196,
    2097,
    shade(0, -2, 103, 23) +
      path('M-72 -103H72V-5Q0 6 -72 -5Z', brick, ink, 3) +
      path('M-72 -103H72V-5Q0 6 -72 -5Z', paint('corner')) +
      path('M-71 -102H-20V-2L-72 -5Z', paint('corner')) +
      glow(6, -54, 61, 72) +
      rect(-72, -102, 144, 66, paint('eaves')) +
      repeat(3, (i) =>
        at(
          -70 + i * 36.5,
          -93,
          rect(0, 0, 5, 90, brick, ink) +
            line('M1 0V74', '#d46547', 1.2) +
            rect(-3, 78, 11, 15, paint('stone'), ink) +
            rect(-3, 74, 11, 5, metal, ink),
        ),
      ) +
      path('M-73 -14Q0 -4 73 -14V-2Q0 7 -73 -2Z', paint('stone'), ink) +
      line('M-73 -13Q0 -3 73 -13', '#e3764c', 1.8) +
      // Raise the dome on a copper drum so the bridge runs behind the roof.
      path('M-74 -119H74V-94Q0 -90 -74 -94Z', copper, ink, 2) +
      path('M-74 -110Q0 -106 74 -110V-96Q0 -92 -74 -96Z', '#151931', ink) +
      repeat(13, (i) =>
        at(
          (i - 6) * 11,
          -100 - 2 * ((i - 6) / 6) ** 2,
          i % 2
            ? path('M0 -4L1 -1 4 0 1 1 0 4 -1 1 -4 0 -1 -1Z', gilt)
            : oval(0, 0, 3.3, 3.3, light) + oval(1.6, -1, 3, 3, '#151931'),
        ),
      ) +
      observatoryDome() +
      path('M-76 -97Q0 -93 76 -97V-90Q0 -86 -76 -90Z', paint('stone'), ink) +
      line('M-76 -96Q0 -92 76 -96M-73 -88Q0 -84 73 -88', '#ed8051', 1.7) +
      readingRoom() +
      repeat(4, (i) =>
        at(
          13 + i * 1.6,
          10 - 4 * i,
          rect(0, 0, 62 - 4 * i, 5, paint('trim'), ink) + line(`M0 0h${62 - 4 * i}`, gilt, 1.3),
        ),
      ) +
      path('M14 -3v-53a25 24 0 0 1 50 0V-3Z', brick, ink, 2) +
      path('M24 -5v-42a15 15 0 0 1 30 0V-5Z', paint('glass'), ink, 4) +
      line('M39 -62V-46M24 -46H54M27 -55L39 -46 51 -55', ink, 2) +
      line('M26 -46A13 13 0 0 1 52 -46', gilt, 1.3) +
      repeat(2, (i) =>
        at(
          25 + i * 14,
          -44,
          rect(0, 0, 14, 39, paint('red'), ink, 1.7) +
            rect(2, 2, 10, 19, paint('glass'), ink, 1.3) +
            line('M7 2V21M2 12H12', ink, 1.3) +
            rect(3, 25, 8, 11, paint('trim'), ink, 1.2) +
            oval(i ? 3 : 11, 23, 1.25, 1.45, light),
        ),
      ) +
      rect(22, -6, 34, 4, metal, ink) +
      path('M12 -60Q39 -101 66 -60Z', paint('slate'), ink, 2) +
      line('M9 -60H69M12 -62Q39 -99 66 -62', ink, 7) +
      line('M9 -61H69M12 -63Q39 -100 66 -63', metal, 5) +
      path('M35 -85H43L42 -76H36Z', paint('brass'), ink) +
      line('M16 -64Q39 -93 62 -64M16 -57H61', '#ffc57c', 1.4) +
      starDial() +
      repeat(2, (i) =>
        at(
          13 + 47 * i,
          -58,
          rect(-1, 0, 7, 54, paint('brass'), ink) +
            rect(-3, 0, 11, 6, metal, ink) +
            rect(-2, 42, 10, 12, paint('stone'), ink) +
            rect(-3, 39, 12, 4, metal, ink),
        ),
      ) +
      use('ivy', -74, -95, 0.75) +
      use('ivy', 1, -92, 0.43) +
      use('roses', -54, -1, 0.65) +
      use('roses', -25, 4, 0.56) +
      glow(40, 0, 40, 16) +
      use('pot', -1, 7, 0.69),
  );
}
