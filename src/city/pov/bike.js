import * as T from 'three';

export function handlebars(camera) {
  const bars = new T.Group();
  camera.add(bars);
  const metal = new T.MeshPhongMaterial({ color: 0xc2b7bb, specular: 0xfff8e9, shininess: 30 });
  const brass = new T.MeshPhongMaterial({ color: 0xffb438, specular: 0xffedb5, shininess: 18 });
  const rubber = new T.MeshPhongMaterial({ color: 0x211932 });
  const leather = new T.MeshPhongMaterial({ color: 0x924337 });
  const paint = new T.MeshPhongMaterial({ color: 0x188888 });
  function put(geometry, material, x = 0, y = 0, z = 0) {
    const mesh = new T.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    bars.add(mesh);
    return mesh;
  }
  function pipe(points, r, m) {
    const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
    put(new T.TubeGeometry(path, 24, r, 10, false), m);
  }
  function cylinder(x, y, z, r, h, m, angle = 0) {
    put(new T.CylinderGeometry(r, r, h, 16), m, x, y, z).rotation.z = angle;
  }
  for (const sign of [-1, 1]) {
    const x = (t) => t * sign;
    pipe(
      [
        [0, 0, 0],
        [x(0.19), 0, 0],
        [x(0.29), 0.032, 0.003],
        [x(0.39), 0.114, 0.035],
        [x(0.5), 0.132, 0.06],
        [x(0.76), 0.132, 0.06],
      ],
      0.027,
      metal,
    );
    cylinder(x(0.637), 0.132, 0.06, 0.049, 0.245, leather, Math.PI / 2);
    for (let i = 0; i < 10; i++)
      cylinder(x(0.539 + 0.022 * i), 0.132, 0.06, 0.05, 0.004, rubber, Math.PI / 2);
    for (const j of [0.515, 0.76]) cylinder(x(j), 0.132, 0.06, 0.052, 0.019, brass, Math.PI / 2);
    cylinder(x(0.467), 0.132, 0.06, 0.042, 0.065, rubber, Math.PI / 2);
    // Brake lever and its cable follow separate arcs to the fork.
    pipe(
      [
        [x(0.47), 0.13, 0.06],
        [x(0.45), 0.164, -0.073],
        [x(0.66), 0.189, -0.085],
        [x(0.71), 0.2, -0.08],
      ],
      0.014,
      metal,
    );
    pipe(
      [
        [x(0.46), 0.16, -0.05],
        [x(0.26), 0.132, -0.16],
        [x(-0.053), -0.036, -0.1],
        [x(-0.032), -0.32, -0.02],
      ],
      0.006,
      rubber,
    );
    cylinder(x(0.056), 0, 0, 0.048, 0.018, rubber, Math.PI / 2);
  }
  cylinder(0, -0.96, 0, 0.062, 1.86, paint);
  cylinder(0, -0.064, 0, 0.068, 0.035, brass);
  cylinder(0, 0, 0, 0.071, 0.089, metal);
  cylinder(0, 0.046, 0, 0.032, 0.01, rubber);
  cylinder(0, 0.054, 0, 0.019, 0.015, brass);
  cylinder(-0.375, 0.15, 0.016, 0.027, 0.077, rubber);
  cylinder(-0.375, 0.181, 0.016, 0.082, 0.014, brass);
  put(
    new T.SphereGeometry(0.078, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    brass,
    -0.375,
    0.19,
    0.016,
  );
  cylinder(-0.375, 0.266, 0.016, 0.016, 0.014, rubber);
  pipe(
    [
      [-0.38, 0.165, 0.05],
      [-0.445, 0.171, 0.09],
      [-0.47, 0.157, 0.116],
    ],
    0.012,
    rubber,
  );
  return bars;
}
