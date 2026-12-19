import { at, repeat, rect, path, oval, line, glow, paint, gilt, light, ink } from './palette.js';

// Draw in track space. Each roof recedes 21 units to the right and 13 up,
// the same projection as the leading face of the cab.
function roof(cab) {
  const end = cab ? 64 : 85;
  return (
    path(`M0 2L21 -11H${end + 21}L${end} 2Z`, paint('slate'), ink, 1.3) +
    line(`M2 1L21 -11H${end + 20}M8 -2H${end + 4}`, '#ed9163', 0.95) +
    line(`M16 -7H${end + 11}`, '#24132c', 1.8) +
    repeat(cab ? 1 : 2, (i) =>
      at(
        13 + 36 * i,
        0,
        path('M0 -3L10 -10H33L23 -3Z', ink) +
          path('M0 -4V-7L10 -13H32V-10L22 -4Z', paint('slate'), ink) +
          path('M0 -7L10 -13H32L22 -7Z', '#986076', ink, 0.8) +
          repeat(6, (k) => line(`M${5 + k * 3} -8l6 -4`, '#351e39', 1.4)) +
          line('M1 -7H22L31 -13', '#f6ad75', 0.9),
      ),
    )
  );
}

function windowBay(x, passenger) {
  return at(
    x,
    8,
    rect(0, 0, 12, 13, paint('glass'), ink, 1.4) +
      line('M1 2H11', light, 1.4) +
      line('M1 5H11M8 5V1', '#63303a', 0.9) +
      (passenger
        ? oval(7, 9, 1.7, 1.9, '#441d30') + path('M3 13Q5 8 9 11L11 13Z', '#30152a')
        : line('M2 12V9M9 12V10', '#6f2932', 2)) +
      line('M0 14H12', '#e27348', 0.9),
  );
}

function carriage(i) {
  const cab = i === 2;
  const end = cab ? 63 : 85;
  return (
    roof(cab) +
    path(`M0 38V3Q0 0 4 0H${end}V38Z`, paint('awning'), ink, 1.4) +
    rect(1, 6, end - 1, 17, '#2b1428') +
    line(`M2 2H${end}M1 26H${end}`, '#ffb36b', 1.25) +
    line(`M1 29H${end}M2 35H${end}`, '#651337', 2) +
    [4, 19, 53, 68]
      .slice(0, cab ? 2 : 4)
      .map((x, j) => windowBay(x, (i + j) % 3 === 0))
      .join('') +
    rect(33, 4, 18, 31, paint('red'), ink, 1.35) +
    line('M34 5H50M34 6V31', '#55142d', 1.4) +
    line('M49 6V29', '#ee814b', 1) +
    repeat(2, (k) =>
      at(
        34 + 8 * k,
        0,
        rect(1, 8, 6, 13, paint('glass'), ink, 1.3) +
          line('M2 10H6M1 25H7', light, 1) +
          line('M2 18L5 13', '#fff1ad', 1.2),
      ),
    ) +
    line('M42 5V34M33 33H51', ink, 1.2) +
    rect(2, 36, end - 2, 4, ink) +
    repeat(2, (j) =>
      at(j ? end - 11 : 11, 37, oval(0, 0, 5, 5, ink) + oval(0, 0, 2.4, 2.4, paint('slate'))),
    ) +
    (cab ? nose() : rect(85, 4, 4, 31, ink) + line('M87 7V32', '#673550', 1))
  );
}

function nose() {
  return (
    path('M54 1H64Q72 1 77 13L84 26V37H54Z', paint('awning')) +
    path('M54 6H65Q71 7 76 21H54Z', paint('cool'), ink, 1.8) +
    line('M56 8H64L72 19M60 10L66 19', '#9e9cbd', 1.2) +
    line('M52 2H64M54 26H84', gilt, 1.4) +
    line('M55 29H80M56 31H80', '#651337', 1) +
    path('M64 0L85 -11Q93 -10 97 -4L105 12V24L84 37V26L76 11Q70 1 64 0Z', paint('red'), ink, 1.4) +
    path('M64 0L85 -11Q91 -11 94 -7L73 6Z', paint('trim'), ink) +
    line('M70 1L88 -9', ink, 3.8) +
    line('M72 0L75 -1.7M76 -2.2L82 -5.5M83 -6L86 -7.7', gilt, 1.3) +
    path('M74 6L95 -7 102 7 81 20Z', '#11132e', ink, 1.6) +
    path('M76 7L94 -4 99 6 81 17Z', paint('cool')) +
    line('M77 8L94 -3M80 9L86 13M91 0L97 5', '#9ebbe3', 1.3) +
    line('M84 1L91 14', ink, 1.6) +
    line('M82 21L103 8M84 27L105 14', '#ff9e4e', 1.5) +
    path('M83 31L105 18V25L83 38H57V35H81Z', paint('slate'), ink) +
    line('M87 31L103 21M87 33L103 23', ink, 1.35) +
    repeat(2, (j) =>
      at(
        86 + j * 15,
        23 - j * 9,
        oval(0, 0, 3.8, 3.3, ink) +
          glow(0, 0, 10) +
          oval(0, 0, 2.6, 2.1, light) +
          oval(0, 0, 1.4, 1.4, '#ffffe4'),
      ),
    )
  );
}

export function train() {
  return at(
    2,
    18,
    repeat(3, (i) => at(i * 88, 0, carriage(i))),
    'skewY(12)',
  );
}
