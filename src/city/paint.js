import { project } from './motion.js';

export const ink = '#190f25';
export const cream = '#fff2bb';

// Draw in bike coordinates, keeping the outlines and sunlight a constant
// weight as the frame passes through an end-on view.
export function brushes(ctx, heading) {
  const view = project(heading);
  function trace(points) {
    ctx.beginPath();
    for (const point of points) ctx.lineTo(...view(point));
  }
  function line(color, width, ...points) {
    trace(points);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  function fill(color, ...points) {
    trace(points);
    ctx.fillStyle = color;
    ctx.fill();
  }
  function dot(color, point, x, y = x) {
    ctx.fillStyle = color;
    ctx.beginPath();
    const [u, v] = view(point);
    ctx.ellipse(u, v, x, y, 0, 0, 2 * Math.PI);
    ctx.fill();
  }
  function glow(point, radius, color) {
    const [x, y] = view(point);
    const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
    light.addColorStop(0, color);
    light.addColorStop(1, color.slice(0, 7) + '00');
    dot(light, point, radius);
  }
  return { ctx, heading, view, line, fill, dot, glow };
}
