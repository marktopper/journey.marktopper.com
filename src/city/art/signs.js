import { rect, ink } from './palette.js';
// Letterpress signs replace the supplied corporate graphics.
export function logo(file, x, y, w, h) {
  const name =
    file === 'laravel.svg'
      ? '✦'
      : file.split('.')[0].replace('-type', '').replace('-', ' ').toUpperCase();
  return `<text x="${x + w / 2}" y="${y + h * 0.78}" fill="${name === 'ABOUT YOU' ? ink : '#ffedbb'}" font-family="monospace" font-size="${Math.min(h * 0.89, (w * 1.52) / name.length)}" font-weight="bold" text-anchor="middle">${name}</text>`;
}
export const sign = (file, x, y, w, h, color = '#171126') =>
  rect(x - 1, y + 3, w + 2, h, ink) +
  rect(x, y, w, h, color, '#dd8851', 1.25) +
  logo(file, x + 3, y + 2, w - 6, h - 4);
