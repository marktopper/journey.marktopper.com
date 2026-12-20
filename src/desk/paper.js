import * as T from 'three';
import { group, mesh, paint, text, rad } from './kit.js';

import { chapters, number } from './chapters.js';

// A concertina with real hinges. Its inside passes close enough to the lens
// for the adjoining room to change behind the sheet, in either direction.
export function fold(parent, index) {
  const root = group(parent);
  const next = chapters[index + 1];
  const flight = next.id === 'airport',
    receipt = next.id === 'vigo';
  const navy = '#152333',
    st = flight || receipt;
  const pale = st;
  const ink = pale ? navy : '#f5d590';
  const { map } = paint(1440, 810, (g) => {
    g.fillStyle = pale ? '#bda988' : '#14313b';
    g.fillRect(0, 0, 1440, 810);
    g.fillStyle = ink;
    if (st) g.fillRect(0, 0, 1440, 100);
    text(
      g,
      flight ? 'BOARDING PASS' : receipt ? 'VIGO     /     RECEIPT' : 'COPENHAGEN      ✦      DK',
      66,
      61,
      36,
      st ? '#fff5cd' : ink,
      'monospace',
      'left',
    );
    text(
      g,
      flight ? 'CPH' : receipt ? '#42' : number(index + 1),
      65,
      357,
      260,
      ink,
      'sans-serif',
      'left',
    );
    text(g, next.label.toUpperCase(), 68, 575, 44, ink, 'monospace', 'left');
    g.fillRect(67, 660, 1306, 3);
    text(g, 'MARK TOPPER      /      THE IMPOSSIBLE DESK', 68, 730, 31, ink, 'monospace', 'left');
    for (let x = 970; x < 1320; x += 10) g.fillRect(x, 204, 3 + ((x * 17) % 7), 272);
    g.setLineDash([12, 10]);
    g.strokeStyle = ink;
    g.beginPath();
    g.moveTo(890, 0);
    g.lineTo(890, 658);
    g.stroke();
    // Seeded grain is stable when the visitor scrubs over a cut.
    for (let i = 0; i < 47000; i++) {
      g.fillStyle = i % 2 ? '#ffffff19' : '#230f0011';
      g.fillRect((i * 1223) % 1440, (i * 31.21) % 810, 2, 2);
    }
  });
  const columns = 12;
  const panels = [];
  for (let i = 0; i < columns; i++) {
    const geo = new T.PlaneGeometry(1 / columns, 0.5625);
    const uv = geo.attributes.uv;
    for (let v = 0; v < uv.count; v++) uv.setX(v, (i + uv.getX(v)) / columns);
    const m = mesh(root, geo, new T.MeshLambertMaterial({ map, side: T.DoubleSide }));
    panels.push(m);
  }
  return (t, lens) => {
    const arch = Math.sin(rad * t);
    const width = Math.max(lens.w, lens.h * 1.78);
    const w = width * (0.23 + 0.085 * arch);
    const distance = 1 - 0.78 * arch;
    const cx = lens.x + lens.w / 2 - 836,
      cy = 470.5 - lens.y - lens.h / 2;
    root.scale.setScalar(w);
    const dir = index % 2 ? 1 : -1;
    root.position.set(
      distance * (cx + dir * (t - 0.5) * width * 2.35),
      distance * (cy + width * 0.28 * Math.cos(t * rad)),
      1600 * (1 - distance),
    );
    root.rotation.set(
      0.46 * Math.cos(rad * t),
      dir * 0.7 * Math.cos(rad * t),
      dir * (0.11 + 0.42 * Math.cos(t * rad)),
    );
    if (receipt) {
      root.position.x = cx * distance;
      root.position.y = distance * (cy + width * (0.5 - t) * 1.95);
      root.rotation.z = 0.08 * Math.cos(t * rad);
    }
    const angle = (1 - arch) * 1.32 + 0.045;
    let x = -Math.cos(angle) / 2,
      z = 0;
    for (const [i, p] of panels.entries()) {
      const turn = receipt ? (i - 5.5) * angle * 0.25 : (i % 2 === 1 ? 1 : -1) * angle;
      const dx = Math.cos(turn) / columns,
        dz = -Math.sin(turn) / columns;
      p.rotation.y = turn;
      p.position.set(x + dx / 2, 0, z + dz / 2);
      x += dx;
      z += dz;
    }
  };
}
