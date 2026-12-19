import { position } from '../route.js';
import { at, repeat, line, path, rect, glow, shade, oval, ink, gilt, light, paint, use } from './palette.js';
import { courtyard } from './details.js';
import { row, reflections } from './street.js';

// The shore wall, its coping and the embankment share the same outline.
function bank(d, grass = false) {
  return (
    at(0, 23, path(d, paint('stone'), ink, 5)) +
    at(0, 13, path(d, paint('eaves'), ink, 1.5)) +
    at(0, 6, path(d, '#311832', ink, 3)) +
    at(0, 4, line(d, '#b15152', 1.5)) +
    path(d, paint(grass ? 'land' : 'paving'), '#ca6952', 4) +
    (grass ? `<g fill-opacity=".54">${path(d, paint('turf'))}</g>` : '') +
    `<path d="${d}" fill="none" stroke="#fd9963" stroke-width="2" stroke-dasharray="11 1"/>`
  );
}

const shores = [
  ['M-65 60L220 119Q367 143 363 242Q354 292 160 296Q50 299 -70 319Z'],
  [
    'M-65 306L16 330Q64 406 183 422Q331 439 386 427L546 458Q631 444 799 520V741Q561 675 457 640L307 608 194 587 194 573 66 553Q27 547 -8 540L-65 530Z',
    true,
  ],
  ['M-30 857Q79 863 279 870Q445 876 395 971Q360 997 -40 1049Z'],
  ['M766 835Q639 867 618 922L606 972Q688 969 756 1015Z', true],
  ['M-65 1212L802 1370V1506Q594 1517 430 1503Q-28 1493 -40 1418Z'],
  ['M748 1670L390 1660Q292 1708 250 1812Q223 1877 411 1882L769 1911Z'],
  ['M-49 1953Q297 1939 345 2135V2169Q216 2220 -43 2238Z', true],
  ['M785 2079Q602 2100 572 2154L571 2192Q704 2246 739 2290V2360H785Z', true],
  ['M788 2375L479 2419C315 2419 210 2414 174 2476C149 2524 204 2560 301 2570Q478 2595 779 2610Z'],
];

const bridges = [
  [274, 486],
  [796, 845],
  [944, 969],
  [980, 1177],
  [1472, 1666],
  [1868, 2002],
];
const point = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;
// The crossing decks follow the same projected distance as the rider.
function paving(from, to, deck = false) {
  const d =
    'M' +
    repeat(Math.ceil((to - from) / 2), (i) => {
      const [x, y] = position(from + i * 2);
      return point(x, 2 * y) + ' ';
    }) +
    point(position(to)[0], 2 * position(to)[1]);
  const id = `lane-${from}`;
  const stroke = (color, width) => `<use href="#${id}" stroke="${color}" stroke-width="${width}"/>`;
  if (deck)
    return `<g transform="scale(1 .5)" fill="none">
    <defs><path id="${id}" d="${d}"/></defs>
    ${stroke('#35142b', 51)}
    <use href="#${id}" stroke="url(#boards)" stroke-width="50" stroke-dasharray="7 1.4"/>
    <use href="#${id}" stroke="#c87955" stroke-width="47" stroke-dasharray="1 7.4"/>
    </g>`;
  return `<g transform="scale(1 .5)" fill="none">
    <defs><path id="${id}" d="${d}"/></defs>
    ${at(0, 22, stroke(ink, 63))}${at(0, 13, stroke('#55253b', 62))}
    ${stroke(ink, 62)}${stroke('#e4794b', 58)}${stroke('#793340', 55)}
    ${stroke(paint('paving'), 51)}</g>`;
}

// Cast iron panels between the two quays. The airport crossing runs
// right to left, so both rails are drawn from the western end.
function ironBridge(west, east, near) {
  const count = 12;
  const [left, start] = position(west),
    [right, end] = position(east);
  const rise = (start + end) / 2 - position((west + east) / 2)[1];
  const rail = Array.from({ length: count + 1 }, (_, i) => {
    const t = i / count;
    return [
      Math.round(left + (right - left) * t),
      Math.round(start + (end - start) * t - 4 * rise * t * (1 - t)) + (near ? 18 : -14),
    ];
  });
  const d = 'M' + rail.join(' ');
  // The far handrail sits against the dark water. Reserve the scrollwork
  // for the side we see silhouetted in front of the wheels.
  if (!near)
    return (
      at(0, -12, line(d, ink, 3) + line(d, '#df9851', 1.6)) +
      at(0, -4, line(d, ink, 4) + line(d, '#65563f', 1.4)) +
      rail
        .map(([x, y], i) =>
          at(
            x,
            y,
            rect(-1.5, -15, 3, 15, ink) +
              rect(-1, -14, 1.3, 12, '#946341') +
              oval(0, -15, 1.6, 1.6, gilt) +
              (i === 0 || i === count ? use('lamp', 0, 0, 0.83) : ''),
          ),
        )
        .join('')
    );
  const cap = at(0, -16, line(d, ink, 4) + line(d, '#f8c460', 1.8)) + at(0, -13, line(d, '#9b6829', 1.5));
  const [x0, y0] = rail[0],
    [xn, yn] = rail[count],
    [xm, ym] = rail[count / 2];
  const underside = `Q${xm} ${2 * ym - (y0 + yn) / 2 + 4} ${x0} ${y0 + 33}`;
  const arch = `M${xn} ${yn + 33}${underside}`;
  const soffit =
    path(d + `V${yn + 33}${underside}Z`, paint('stone'), ink) +
    line(arch, ink, 5) +
    line(arch, '#974052', 3) +
    at(0, -2, line(arch, '#ffb061', 1.4));
  const beam = at(
    0,
    6,
    line(d, ink, 12) +
      line(d, '#16413c', 8) +
      at(0, -3, line(d, '#90ac59', 1.5)) +
      at(0, 3, line(d, '#356553', 2)),
  );
  const panels = repeat(count, (i) => {
    const [x, y] = rail[i],
      [u, v] = rail[i + 1];
    return at(x, y, use('lattice', 0, 0), `matrix(${(u - x) / 20} ${(v - y) / 20} 0 1 0 0)`);
  });
  const posts = rail
    .map(([x, y], i) =>
      at(
        x,
        y,
        rect(-1.6, -18, 3.2, 19, '#245146', ink) +
          line('M-1 -17V-2', '#e1b044', 1) +
          oval(0, -18, 2, 2, gilt) +
          (i === 0 || i === count
            ? rect(-13, -12, 26, 47, paint('stone'), ink, 2) +
              rect(-15, -15, 30, 6, paint('trim'), ink) +
              rect(-10, -19, 20, 4, paint('metal'), ink) +
              use('roses', 0, -13, 0.63)
            : ''),
      ),
    )
    .join('');
  return soffit + beam + panels + cap + posts;
}

function railingsFor(near) {
  return (
    (near ? fence(614, 745, true) : '') +
    bridges.map(([a, b]) => fence(a, b, near)).join('') +
    ironBridge(944, 845, near) +
    ironBridge(2165, 2270, near)
  );
}

// Split at changes in tangent so the front fence crosses the tyres,
// and the far fence always runs behind the cyclist.
function fence(from, to, near) {
  const market = from === 274;
  let art = '';
  for (const side of [-1, 1]) {
    let run = [],
      distance = 0,
      last;
    function flush() {
      if (run.length > 1) {
        const d = 'M' + run.join(' ');
        const handrail = line(d, ink, 3.8) + at(0, -1, line(d, '#f3a55a', 1.25));
        art += market ? at(0, 6, handrail) : handrail + at(0, 8, line(d, '#361731', 2));
      }
      run = [];
    }
    for (let s = from; s <= to; s++) {
      const [x, y] = position(s),
        [u, v] = position(s + 0.1);
      const angle = Math.atan2(2 * (v - y), u - x);
      const dx = side * 28 * Math.sin(angle),
        dy = -side * 14 * Math.cos(angle);
      // The market bend briefly turns back on itself. Its right-hand
      // posts stay behind the rider coming down from the quay.
      const inFront = market ? side < 0 : dy >= 0;
      if (inFront !== near) {
        flush();
        last = null;
        distance = 0;
        continue;
      }
      const a = x + dx,
        b = y + dy;
      if (last) distance += Math.hypot(a - last[0], (b - last[1]) * 2);
      if (!last || distance > 30 || s === to) {
        art += at(
          a.toFixed(1),
          b.toFixed(1),
          market
            ? use('post', 0, 0, 1.08)
            : rect(-1.6, -21, 3.2, 21, '#29132d', ink) +
                rect(-2, -22, 4, 2, gilt) +
                rect(-2, -4, 4, 4, paint('metal'), ink) +
                ((near ? s % 4 === 0 : s % 3 === 0)
                  ? glow(0, -21, 15) +
                    oval(0, -21, 2.1, 2.1, light) +
                    (near ? '' : oval((x - a) * 0.68, (y - b) * 0.68, 42, 19, paint('spill')))
                  : ''),
        );
        distance = 0;
      }
      last = [a, b];
      if (s % 3 === 0 || s === to) run.push(point(a, b - 17));
    }
    flush();
  }
  return art;
}

function rampart() {
  // The bank below the bridge shares the harbour wall's curved outline.
  const slope = 'M-12 418Q166 432 348 489L300 564 194 573 66 553Q27 547 -8 540Z';
  const shoulder = 'M280 532Q347 480 397 480L424 542Z';
  const lookout = 'M105 559Q85 523 144 519Q192 515 223 537Q244 542 281 542L281 571 217 571 193 576Z';
  return (
    path(slope, paint('meadow')) +
    oval(155, 487, 75, 43, paint('sungrass')) +
    `<g fill-opacity=".7">${path(slope, paint('turf'))}</g>` +
    path(lookout, paint('paving'), ink, 4) +
    line(lookout, '#e48b60', 1.8) +
    use('roses', 268, 540, 0.49) +
    line('M-8 540Q27 547 66 553L194 573', paint('parapet'), 5) +
    line('M-8 539Q27 546 66 552L194 572', '#ffac72', 1.5) +
    path('M281 532L411 539V579L281 569Z', paint('stone'), ink, 2) +
    path(shoulder, paint('meadow')) +
    path(shoulder, paint('turf')) +
    line('M281 532L411 539', paint('parapet'), 6) +
    path('M566 555L724 597V639L566 586Z', paint('brick'), ink, 2) +
    line('M566 555L724 597', paint('parapet'), 7)
  );
}

// The approach bends out over the harbour. Carry the masonry, coping and
// handrail around the same bend, with posts on the lip of the stonework.
const approach = [
  [575, 2197],
  [603, 2211],
  [631, 2224],
  [659, 2235],
  [683, 2245],
  [704, 2261],
  [722, 2287],
  [742, 2327],
];
const rim = 'M' + approach.join(' ');
function eastLanding() {
  const bottom = approach
    .slice()
    .reverse()
    .map(([x, y]) => [x, y + 33]);
  return (
    path(rim + 'L716 2263 680 2230 630 2211 575 2187Z', paint('paving')) +
    path(rim + 'L' + bottom.join(' ') + 'Z', paint('stone'), ink, 2) +
    at(0, 29, line(rim, ink, 4) + line(rim, '#54243d', 1.8)) +
    at(0, 6, line(rim, ink, 9) + line(rim, '#a95047', 5)) +
    line(rim, ink, 6) +
    line(rim, '#de875c', 3) +
    use('ivy', 636, 2226, 0.48)
  );
}

function eastRailing() {
  return (
    at(0, -14, line(rim, ink, 3) + at(0, -1, line(rim, '#eda456', 1.3))) +
    at(0, -6, line(rim, ink, 2)) +
    approach
      .map(([x, y]) =>
        at(
          x,
          y,
          rect(-1.6, -16, 3.2, 17, ink) + rect(-1, -14, 1, 13, '#af5a3f') + oval(0, -16, 2.1, 1.3, gilt),
        ),
      )
      .join('')
  );
}

export function harbour() {
  return (
    reflections() +
    shores.map((args) => bank(...args)).join('') +
    rampart() +
    `<g fill-opacity=".54">${shade(34, 2140, 166, 77)}${shade(231, 2185, 124, 39)}</g>` +
    oval(157, 2127, 170, 72, paint('sungrass')) +
    courtyard() +
    use('linden', 663, 535, 1.38) +
    row('tree', [
      [343, 448, 0.96],

      [741, 562, 1.55],

      [708, 927, 1.34],
      [644, 917, 0.7],
      [28, 892, 0.75],
      [15, 2047, 0.81],
      [299, 2089, 0.72],
      [701, 2151, 0.94],
      [731, 2477, 1.36],
    ]) +
    // Short stone landing between the observatory steps and the boardwalk.
    path('M215 2106H265L273 2135H207Z', paint('paving'), '#bb6b49', 2) +
    paving(218, 586) +
    paving(765, 2362) +
    paving(981, 1227, true) +
    paving(1472, 1684, true) +
    paving(1868, 2162, true) +
    // The last metres of the approach sit behind the passing train and glass walkway.
    fence(1177, 1227, false) +
    fence(1177, 1227, true) +
    at(0, 1172, rect(0,-6,724,12,'#27172b') + line('M0 0H724','#cd7250',1.8), 'skewY(12)') +
    fence(1666, 1684, false) +
    fence(1666, 1684, true) +
    path(shores[0][0], paint('paving')) +
    path(
      'M194 587L223 562 378 562 431 551 524 560Q505 596 562 623L779 695V741Q561 675 457 640L307 608Z',
      paint('paving'),
    ) +
    line('M194 587L307 608 457 640Q561 675 779 741', paint('parapet'), 5) +
    line('M199 586L228 566 415 562M528 598Q544 620 619 643L744 687', '#c97359', 2) +
    // Flush paving at the square and terminal, with the bridge curbs resuming at the water.
    path('M-16 923L228 886 348 923 374 975 316 967 276 986 140 990 -16 1023Z', paint('paving')) +
    path('M327 987L404 973V1000L337 1011Z', paint('stone'), ink, 2) +
    eastLanding() +
    path('M606 970L729 990V1016L608 992Z', paint('stone'), ink) +
    line('M605 969L729 990', '#e2926e', 3) +
    line('M327 987L404 973', '#e2926e', 3) +
    path('M289 1797L477 1757 581 1769 609 1887Q405 1880 351 1876Q299 1866 284 1851Z', paint('paving')) +
    // Blend the timber deck into the rounded merchant quay.
    path('M285 1851Q334 1878 411 1882V1905Q322 1902 272 1871Z', paint('stone')) +
    line('M281 1856Q334 1884 411 1888', ink, 6) +
    line('M281 1855Q334 1883 411 1887', '#ad504a', 1.7) +
    line('M285 1851Q334 1878 411 1882', '#fd9963', 3) +
    use('ivy', 333, 1871, 0.52) +
    oval(442, 1822, 120, 31, paint('spill')) +
    oval(144, 936, 139, 26, paint('spill')) +
    path('M-29 1028L190 979 257 964 235 995 -29 1046Z', paint('land'), '#822e34', 1.8) +
    line('M-5 1012Q197 978 273 952M-5 1002Q197 968 273 942', ink, 2) +
    repeat(10, (i) =>
      at(12 + i * 27, 1008 - i * 4 - i * i * 0.23, rect(-1, -16, 2, 17, ink) + oval(0, -16, 2, 1.6, gilt)),
    ) +
    row('leaves', [
      [82, 1008, 0.63],
      [119, 994, 0.72],
      [203, 978, 0.88],
    ]) +
    row('pot', [
      [96, 1011, 0.67],
      [153, 996, 0.52],
      [214, 978, 0.57],
    ]) +
    path('M282 1473L287 1430 322 1393H375L347 1467Z', paint('paving')) +
    line('M283 1472Q319 1459 321 1411M340 1473Q382 1430 378 1390', '#933e39', 2.2) +
    path('M282 1442V1300H418V1356L380 1372 380 1336Q326 1335 326 1406Z', paint('stone'), ink, 2) +
    path('M284 1437V1360L325 1335V1406Z', paint('corner')) +
    shade(350, 1332, 88, 102) +
    oval(338, 1436, 89, 47, paint('spill')) +
    glow(322, 1472, 42, 19) +
    glow(352, 1352, 29, 53) +
    row('roses', [
      [635, 627, 0.68],
      [664, 2179, 0.72],
    ]) +
    // The bridge curves in front of this stretch of the airport quay.
    bollards([
      [68, 1025],
      [120, 1019],
      [178, 1004],
      [224, 997],
    ]) +
    railingsFor(false) +
    row('pot', [
      [292, 278],
      [392, 580],
      [438, 1467],
    ]) +
    line('M53 970L156 951Q177 932 205 932H300', '#ffc376', 1.5) +
    repeat(6, (i) => rect(143 + i * 12, 940 - i * 2.5, 6, 2, gilt)) +
    row('lamp', [
      [342, 252],
      [54, 377, 0.79],
      [297, 1416, 0.65],
      [392, 1411, 0.6],
      [29, 2096],
      [624, 2158, 0.69],

      [195, 2507, 0.86],
      [596, 2548],
    ]) +
    row('bench', [
      [116, 2172, 0.87],
      [299, 2107, 0.52],
    ]) +
    // The tunnel lining recedes behind the gate, clear of the lane.
    path('M422 583V501H538V526L505 535L431 590Z', paint('stone'), ink, 2) +
    path('M433 581L505 535H524L517 589Q504 609 535 630L471 612Z', paint('paving')) +
    shade(490, 535, 115, 69) +
    line('M429 573L513 522M430 579L516 527', '#b95031', 1.8) +
    repeat(3, (i) =>
      at(
        441 + i * 20,
        554 - i * 11,
        path('M-4 29V-19H11V22Z', paint('brick'), ink, 2) +
          line('M-2 -18V28M-4 23L13 14', '#f68444', 1.7) +
          glow(6, -2, 21, 30) +
          path('M2 -1L4 7H9L11 -1 7 -6Z', ink, gilt) +
          rect(5, -1, 3, 6, light) +
          line('M6 -6V-12H0M5 8h3', ink, 1.6) +
          glow(11, 28, 22, 8),
        `scale(${1 - i * 0.11})`,
      ),
    ) +
    oval(470, 583, 51, 26, paint('spill')) +
    path('M424 573Q421 596 450 617L471 624Q440 598 449 570Z', paint('paving')) +
    line('M436 576Q424 612 473 625M523 574Q510 602 543 624', '#6c3241', 6) +
    line('M436 575Q424 611 473 624M523 573Q510 601 543 623', '#ec8854', 2.2)
  );
}
function bollards(places) {
  return places
    .map(([x, y], i) => {
      const [a, b] = places[i - 1] ?? [x, y];
      const chain = `M${a} ${b - 10}Q${(a + x) / 2} ${(b + y) / 2 + 1} ${x} ${y - 10}`;
      const linked = x > a && x - a < 90 && Math.abs(y - b) < 20;
      return (linked ? line(chain, ink, 3) + at(0, -1, line(chain, '#ae643f')) : '') + use('post', x, y);
    })
    .join('');
}
export function railings() {
  return eastRailing() + railingsFor(true);
}

export function kerbs() {
  return (
    bollards([
      [127, 289],
      [183, 288],
      [238, 283],
      [285, 286],
      [213, 585],
      [247, 591],
      [287, 598],
      [334, 609],
      [368, 615],
      [404, 623],
      [448, 633],
      [85, 1455],
      [134, 1469],
      [208, 1478],
      [412, 1495],
      [478, 1496],
      [540, 1498],
      [651, 1499],
      [704, 1501],
      [285, 1853],
      [328, 1866],
      [375, 1875],
      [432, 1878],
      [510, 1881],
      [567, 1883],
      [657, 1890],
      [36, 2222],
      [94, 2217],
      [167, 2206],
      [288, 2173],
      [510, 2585],
      [566, 2592],
      [640, 2597],
      [716, 2604],
    ]) +
    row('tree', [
      [2, 478, 0.94],
      [49, 508, 0.74],
      [717, 625, 0.96],
      [23, 1006, 0.91],
      [704, 1442, 0.96],
      [35, 1411, 1.02],
      [684, 1861, 0.85],
      [13, 2225, 1.11],
      [727, 2185, 0.63],
    ]) +
    // A waterside seat below the lane, clear of the festival tree.
    use('bench', 161, 541, 0.88) +
    use('lamp', 101, 535, 0.79) +
    use('roses', 79, 538, 0.72) +
    use('roses', 201, 539, 0.56) +
    bollards([[12, 540], [54, 548], [96, 555], [141, 562], [184, 569]]) +
    row('roses', [
      [308, 576, 0.74],
      [595, 578, 0.71],
      [118, 995, 0.78],
      [140, 2206, 0.78],
      [248, 2188, 0.62],
      [53, 2123, 0.61],
    ]) +
    row('pot', [
      [296, 1007],
      [68, 2199, 0.69],
      [187, 2193, 0.64],
      [281, 2563],
      [352, 2571],
    ]) +
    row('lamp', [
      [581, 673, 0.85],

      [51, 1451],
      [629, 1494],
      [578, 1877],

      [276, 2562],
    ])
  );
}
