import * as T from 'three';

// Batch the small painted pieces by primitive and material within a city block.
// The geometry and materials belong to the renderer, shared across blocks.
export function kit() {
  const shapes = {
    box: new T.BoxGeometry(),
    round: new T.CylinderGeometry(0.5, 0.5, 1, 10),
    cone: new T.ConeGeometry(0.5, 1, 8),
    crown: new T.DodecahedronGeometry(0.5),
  };
  const matte = new T.MeshLambertMaterial({ flatShading: true });
  const lit = new T.MeshBasicMaterial();
  const dummy = new T.Object3D();
  const trees = [];
  const color = new T.Color();
  function batch(parent) {
    const pieces = new Map();
    function add(shape, c, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
      const key = shape + (typeof c === 'string' ? '*' : '');
      if (!pieces.has(key)) pieces.set(key, []);
      dummy.position.set(x, y, z);
      dummy.scale.set(w, h, d);
      dummy.rotation.set(rx, ry, rz, 'YXZ');
      dummy.updateMatrix();
      pieces.get(key).push([dummy.matrix.clone(), c]);
    }
    function finish() {
      for (const [key, items] of pieces) {
        const glow = key.endsWith('*');
        const mesh = new T.InstancedMesh(
          shapes[key.replace('*', '')],
          glow ? lit : matte,
          items.length,
        );
        items.forEach(([matrix, c], i) => {
          mesh.setMatrixAt(i, matrix);
          mesh.setColorAt(i, color.set(c));
        });
        // Crown colors are palette indices. Keep only the indices so a
        // change at midnight never requires rebuilding the street.
        if (key === 'crown') trees.push({ mesh, indices: items.map(([, index]) => index) });
        parent.add(mesh);
      }
    }
    return {
      box: add.bind(null, 'box'),
      round: add.bind(null, 'round'),
      cone: add.bind(null, 'cone'),
      crown: add.bind(null, 'crown'),
      finish,
    };
  }
  return {
    batch,
    setFoliage(palette) {
      for (const { mesh, indices } of trees) {
        indices.forEach((index, i) => mesh.setColorAt(i, color.set(palette[index])));
        mesh.instanceColor.needsUpdate = true;
      }
    },
    dispose() {
      for (const shape of Object.values(shapes)) shape.dispose();
      matte.dispose();
      lit.dispose();
    },
  };
}
