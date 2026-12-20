import { chapters } from './chapters.js';
import { last } from './timeline.js';

// The same map in both directions lets a visitor hand off to autoplay at
// any scroll coordinate, including halfway through a camera move.
const readingTime = (copy) => Math.max(4600, copy.split(/\s+/).length * 285);
const beats = [[0, 0]];
for (const [i, c] of chapters.slice(0, last).entries()) {
  const start = beats.at(-1)[1];
  const reveal = start + readingTime(c.line);
  const leave = reveal + readingTime(c.result);
  beats.push(
    [i + 0.005, start + 1350],
    [i + 0.55, reveal],
    [i + 0.58, reveal + 310],
    [i + 0.72, leave],
    [i + 1, leave + 3550],
  );
}
function sample(value, axis) {
  const other = 1 - axis;
  for (let i = 1; i < beats.length; i++) {
    const a = beats[i - 1],
      b = beats[i];
    if (value <= b[axis])
      return (
        a[other] + (b[other] - a[other]) * Math.max(0, (value - a[axis]) / (b[axis] - a[axis]))
      );
  }
  return beats.at(-1)[other];
}
export const positionAt = (ms) => sample(ms, 1);
export const timeAt = (position) => sample(position, 0);
export const duration = beats.at(-1)[1];
