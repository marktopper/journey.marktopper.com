// The scene is drawn once at build time. Keep the SVGs self-contained:
// no external fonts or dependent image requests.
export const ink = '#10091f',
  gilt = '#ffb357',
  light = '#ffe4a0';
export const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const outline = (stroke, width) => (stroke === 'none' ? '' : ` stroke="${stroke}" stroke-width="${width}"`);
export const path = (d, fill, stroke = 'none', w = 1) =>
  `<path d="${d}" fill="${fill}"${outline(stroke, w)}/>`;
export const line = (d, stroke = ink, w = 1) => path(d, 'none', stroke, w);
export const rect = (x, y, w, h, fill, stroke = 'none', weight = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${outline(stroke, weight)}/>`;
export const oval = (x, y, w, h, fill) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${fill}"/>`;
export const at = (x, y, body, transform = '') =>
  `<g transform="translate(${x} ${y}) ${transform}">${body}</g>`;
export const use = (id, x, y, scale = 1) =>
  `<use href="#${id}" transform="translate(${x} ${y}) scale(${scale})"/>`;
export const paint = (id) => `url(#${id})`;
export const glow = (x, y, r, h = r) => oval(x, y, r, h, paint('glow'));
export const shade = (x, y, r, h) => oval(x, y, r, h, paint('shade'));

// A seeded stream keeps the leaf clusters, masonry and ripples repeatable.
export function random(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
function gradient(id, colors, horizontal = false) {
  return `<linearGradient id="${id}" x2="${+horizontal}" y2="${+!horizontal}">${colors
    .map((c, i) => `<stop stop-color="${c}" offset="${i / (colors.length - 1)}"/>`)
    .join('')}</linearGradient>`;
}
function tiles(id, w, h, colors, angle) {
  const rand = random(896);
  return `<pattern id="${id}" width="${w * 6}" height="${h * 6}" patternUnits="userSpaceOnUse" patternTransform="${angle}">
    ${rect(0, 0, w * 6, h * 6, colors[0])}
    ${repeat(6, (j) =>
      repeat(7, (i) => {
        const x = w * (i - (j % 2) / 2),
          y = h * j;
        return (
          rect(x, y, w - 0.65, h - 0.6, colors[1 + Math.floor(rand() * (colors.length - 1))]) +
          line(`M${x} ${y + 0.4}h${w - 1}`, colors.at(-1), 0.65) +
          rect(x + 1, y + 1, 1 + Math.floor(rand() * (w - 2)), 0.77, colors[(i + j) % colors.length]) +
          line(`M${x + 1} ${y + h - 1}h${w - 2}`, colors[0], 0.46)
        );
      }),
    )}</pattern>`;
}

export const lights =
  [
    gradient('fuselage', ['#fffce2', '#ffd190', '#b97c87', '#412443']),
    gradient('slate', ['#a76664', '#573258', '#292043', '#180f2b']),
    gradient('red', ['#501736', '#9a393b', '#d2673a', '#7f2836']),
    gradient('glass', ['#552039', '#dc4d18', '#ff9721', '#ffdb43', '#ff8b16']),
    gradient('cool', ['#101128', '#293a67', '#11b4b1', '#152342']),
    gradient('copper', ['#102340', '#245461', '#b1b574', '#3c7976', '#142943', '#11132e'], true),
    gradient('metal', ['#713432', '#ffd576', '#b95d26', '#59213c']),
    gradient('water', ['#361334', '#150c30', '#100922']),
    gradient('land', ['#261923', '#524015', '#a48a1e', '#574817', '#201324']),
    gradient('brass', ['#46222c', '#cf6939', '#ffca54', '#904229', '#36172f'], true),
    gradient('awning', ['#721c38', '#ef5042', '#bf1c32', '#6e102a']),
    gradient('trim', ['#fba865', '#8b3740', '#3a182e']),
    gradient('shadow', ['#0c0821', '#160d30', '#311437']),
  ].join('') +
  `<radialGradient id="shade"><stop stop-color="#0d061c"/><stop offset=".61" stop-color="#10071e" stop-opacity=".72"/><stop offset="1" stop-color="#15081f" stop-opacity="0"/></radialGradient>` +
  '<radialGradient id="glow"><stop stop-color="#ffce49" stop-opacity=".85"/><stop offset=".34" stop-color="#ff8019" stop-opacity=".45"/><stop offset="1" stop-color="#ff4c11" stop-opacity="0"/></radialGradient>';
// Tile a few small, irregular highlights over the lawn instead of a filter.
function turf() {
  const rand = random(55);
  // Clumps follow the slope of the rampart. Leave pockets of deep shade.
  const grass = ['#261923', '#565617', '#bf931f', '#ffc74d'];
  return `<pattern id="turf" width="103" height="71" patternUnits="userSpaceOnUse">${grass
    .map((colour, i) =>
      path(
        repeat([48, 67, 48, 29][i], () => {
          const x = Math.floor(rand() * 100),
            y = Math.floor(rand() * 68),
            n = 2 + Math.floor(rand() * 4);
          return `M${x} ${y}h2v-1h${n - 1}l-1 1h-2v1h-3Z`;
        }),
        colour,
      ),
    )
    .join('')}</pattern>`;
}
export const palette = (theme) => [
  turf(),
  '<radialGradient id="sungrass"><stop stop-color="#f2bc26" stop-opacity=".48"/><stop offset="1" stop-color="#d28219" stop-opacity="0"/></radialGradient>',
  gradient('meadow', ['#d5a82f', '#736218', '#5c5116', '#39351a', '#201425']),
  gradient('parapet', ['#ffad66', '#9b4e49', '#421a37', '#26142e']),
  gradient('boards', ['#592338', '#a65146', '#6b2a38', '#ac5143', '#653041']),
  `<g id="lattice">
    ${line('M0 -1H20M0 -14L20 0M0 0L20 -14', ink, 3.8)}
    ${line('M0 -1H20M0 -14L20 0M0 0L20 -14', '#548068', 1.7)}
    ${oval(10, -7, 3.2, 3.2, ink)}${oval(10, -7, 1.9, 1.9, '#ffb84a')}
   </g>`,
  '<linearGradient id="corner" x2="1" y2="0"><stop stop-color="#150729" stop-opacity=".85"/><stop offset=".36" stop-color="#320e29" stop-opacity=".06"/><stop offset=".84" stop-color="#ff6112" stop-opacity=".22"/><stop offset="1" stop-color="#fc9639" stop-opacity=".62"/></linearGradient>',
  '<radialGradient id="spill"><stop stop-color="#ffdf53" stop-opacity=".7"/><stop offset=".37" stop-color="#ff6914" stop-opacity=".47"/><stop offset="1" stop-color="#f42e18" stop-opacity="0"/></radialGradient>',
  '<linearGradient id="eaves" x2="0" y2="1"><stop stop-color="#110521" stop-opacity=".85"/><stop offset="1" stop-color="#290d2d" stop-opacity="0"/></linearGradient>',
  lights,
  tiles('brick', 9, 4, ['#49102c', '#7d1f39', '#b84444', '#922438', '#af3445', '#ed7049'], ''),
  tiles('stone', 16, 7, ['#150b23', '#301736', '#522343', '#43213b', '#633046', '#dc6c61'], ''),
  tiles('roof', 6, 5, theme === 'christmas'
    ? ['#514971', '#abc0ec', '#a6b0d2', '#8d95bb', '#c4cae5', '#fdf9ff']
    : ['#0f0b21', '#24143e', '#381d44', '#452044', '#572443', '#783050'], 'skewX(-26)'),
  tiles(
    'paving',
    9,
    5,
    theme === 'christmas'
      ? ['#634863', '#887598', '#a891aa', '#9986a9', '#836587', '#dfcce4']
      : ['#401334', '#6b2846', '#8c394a', '#93384a', '#732948', '#b95054'],
    'scale(1 .65) rotate(-23)',
  ),
].join('');
