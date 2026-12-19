import { brushes } from './paint.js';
import { bicycle, lights } from './bike.js';
import { arm, leg, outfit } from './rider.js';
import { pose } from './motion.js';

export function createPainter(canvas, sprites) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  return ({ angle, travel, night }) => {
    ctx.setTransform(2, 0, 0, 2, 160, 200);
    ctx.clearRect(-80, -100, 160, 140);
    ctx.lineCap = ctx.lineJoin = 'round';
    const brush = brushes(ctx, angle);
    const phase = travel / 32 + 0.45;
    const body = pose(phase);
    const [far, near] = Math.cos(angle) >= 0 ? body.limbs : body.limbs.reverse();
    lights(brush, night, 1);
    leg(brush, far, 1);
    arm(brush, far, 1);
    bicycle(brush, travel / 14, phase, night, 1);
    leg(brush, near, 1);
    outfit(brush, body, near, sprites);
  };
}
