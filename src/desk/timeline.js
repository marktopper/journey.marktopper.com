import { chapters } from './chapters.js';
export const last = chapters.length - 1;
export const clamp = (x) => Math.max(0, Math.min(1, x));
export function ease(x, a = 0, b = 1) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
export function frame(position) {
  // Normalize the last pixel either side of a chapter boundary. A scrollTo
  // request for a fractional CSS pixel can land on the previous chapter.
  const clamped = Math.max(0, Math.min(last, position));
  const nearest = Math.round(clamped);
  const x = Math.abs(nearest - clamped) <= 0.001 ? nearest : clamped;
  const from = Math.floor(x);
  const phase = x - from;
  const cut = ease(phase, 0.72, 1);
  const index = cut < 0.5 ? from : from + 1;
  const travel = index === from ? ease(phase, 0.005, 0.58) : 0;
  return { index, from, phase, cut, travel, done: travel >= 0.98 };
}

// Frame the same point on the negative and on the 3D object in front of it.
// Leave the lower portion of a portrait viewport for the caption.
export function lens(width, height, index, t, cut) {
  const [fx, fy] = chapters[index].focus;
  const stacked = width <= height || (width <= 760 && height > 590);
  const base = Math.max(width / 1672, (height * (stacked ? 0.6 : 1)) / 941);
  const zoom = [0.18, 0.09, 0.22, 0.14, 0.11, 0.08, 0.17, 0.09, 0.11, 0.09, 0.05, 0.21, 0][index];
  const scale = base * (1 + zoom * t + 0.075 * Math.sin(cut * Math.PI));
  const anchorX = stacked ? 0.5 : 0.67;
  const anchorY = stacked ? 0.295 : 0.475;
  const pad = (v, length, max) => Math.max(0, Math.min(v, max - length));
  const w = width / scale,
    h = height / scale;
  const x = pad(1672 * fx - w * anchorX, w, 1672);
  const y = stacked
    ? Math.max(0, Math.min(941 - h * 0.56, 941 * fy - h * anchorY))
    : pad(941 * fy - h * anchorY, h, 941);
  return { w, h, x, y, stacked };
}
