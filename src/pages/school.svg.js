import { accents } from '../city/art/details.js';
import { house, chimneyStack } from '../city/art/houses.js';
import { palette, repeat, at, rect, line, glow, oval, use } from '../city/art/palette.js';
import { streetKit } from '../city/art/street.js';
import { lane, top } from '../city/north.js';
const road = 'M' + Array.from({ length: 131 }, (_, i) => lane(top + i * 10).join(',')).join(' L');
const block = (x, y, n) =>
  house(x, y, 128, 112 + n * 15, '', -0.09) + house(x + 130, y - 9, 92, 155 - n * 12, '', -0.09);
const garden = [
  [55, 193],
  [105, 108],
  [268, 75],
  [653, 166],
  [598, 322],
  [317, 455],
  [46, 586],
  [122, 571],
  [701, 638],
  [375, 755],
  [82, 785],
  [675, 917],
  [540, 969],
  [217, 1122],
  [156, 1193],
  [650, 1170],
]
  .map(([x, y], i) => use('tree', x, y, 0.78 + (i % 3) * 0.14) + use('pot', x + 26, y + 7, 0.9))
  .join('');
const canal =
  rect(0, 494, 724, 127, '#1c1c39') +
  repeat(180, (i) =>
    rect(
      (i * 39) % 724,
      495 + ((i * 17) % 125),
      5 + (i % 37),
      1 + (i % 3),
      i % 4 ? '#33335b' : '#905348',
    ),
  ) +
  repeat(2, (i) =>
    at(
      0,
      491 + 132 * i,
      line('M0 0h724', '#944357', 6) + repeat(37, (j) => use('post', 20 * j, 0, 0.62)),
    ),
  );
const lamps = repeat(17, (i) => {
  const [x, y] = lane(top + i * 75);
  return at(
    x + (i % 2 ? 70 : -70),
    y,
    line('M0 0v-48', '#27172c', 5) + rect(-5, -52, 10, 12, '#ffc669', '#702437', 2) + glow(0, -46, 35),
  );
});

export function GET() {
  const signs = [
    [370, 163, 'TEKNISK SKOLE'],
    [84, 406, 'ROSKILDE'],
    [477, 751, 'LARAPACK'],
    [3, 1058, 'STUDIO'],
  ]
    .map(([x, y, name]) =>
      at(
        x,
        y,
        rect(0, 0, 115, 21, '#21132e', '#fe9c51') +
          `<text x="57" y="15" font-size="12" font-family="monospace" text-anchor="middle" fill="#ffdc8c">${name}</text>`,
      ),
    )
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="724" height="1540" viewBox="0 0 724 1540">
<defs>${palette('') + streetKit('') + chimneyStack + accents}</defs>
${repeat(280, (i) => rect((i * 71) % 724, (i * 133) % 1259, 2 + (i % 8), 1, '#56324e'))}
${canal + garden + oval(217, 180, 167, 50, '#503048') + oval(217, 180, 157, 43, '#7c4753') + use('bench', 307, 182, 0.8) + use('lamp', 95, 170)}
${line(road, '#28182c', 111) + line(road, '#db744a', 99) + line(road, '#55324a', 94)}
<path d="${road}" stroke="#86515c" stroke-width="76" stroke-dasharray="2 7" opacity=".66" fill="none"/>
<path d="${road}" stroke="#ffaa68" stroke-dasharray="9 12" opacity=".75" fill="none"/>
${block(367, 197, 1) + block(66, 441, 2) + block(463, 789, 0) + house(-22, 1096, 126, 180, '', 0.1, 1) + lamps + signs}
</svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
