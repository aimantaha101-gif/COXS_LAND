import * as THREE from 'three';

export function addSaintMartinStyleIslet(scene: THREE.Scene) {
  const root = new THREE.Group();
  root.name = 'saint-martin-inspired-offshore-islet';
  root.position.set(72, 0, 9);

  const sand = new THREE.MeshStandardMaterial({ color: 0xd8c394, roughness: 1 });
  const wetSand = new THREE.MeshStandardMaterial({ color: 0x9d9b78, roughness: 0.9 });
  const soil = new THREE.MeshStandardMaterial({ color: 0x66543a, roughness: 1 });
  const rock = new THREE.MeshStandardMaterial({ color: 0x777d78, roughness: 1, flatShading: true });
  const coconutBark = new THREE.MeshStandardMaterial({ color: 0x775033, roughness: 1 });
  const leafA = new THREE.MeshStandardMaterial({ color: 0x286b3c, roughness: 1, side: THREE.DoubleSide });
  const leafB = new THREE.MeshStandardMaterial({ color: 0x4c8b48, roughness: 1, side: THREE.DoubleSide });
  const keyaMat = new THREE.MeshStandardMaterial({ color: 0x376f3e, roughness: 1 });
  const timber = new THREE.MeshStandardMaterial({ color: 0x876440, roughness: 1 });
  const thatch = new THREE.MeshStandardMaterial({ color: 0x9b7949, roughness: 1 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x3b3024, roughness: 1 });

  // Radial beach shelf with a slightly raised vegetated centre.
  const vertices: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const rings = 12;
  const segments = 64;
  for (let ring = 0; ring <= rings; ring++) {
    const t = ring / rings;
    const radius = 1.8 + t * 10.5;
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      const irregular = 1 + Math.sin(angle * 5) * 0.045 + Math.cos(angle * 9) * 0.025;
      const x = Math.cos(angle) * radius * irregular;
      const z = Math.sin(angle) * radius * irregular;
      const centreHeight = 1.25 * Math.max(0, 1 - t * 1.2);
      const ripple = Math.sin(angle * 3 + ring * 0.8) * 0.08 * t;
      vertices.push(x, centreHeight + ripple, z);
      const c = t < 0.28 ? new THREE.Color(0xb3aa82) : t < 0.72 ? new THREE.Color(0xd8c394) : new THREE.Color(0x9d9b78);
      colors.push(c.r, c.g, c.b);
      if (ring < rings && i < segments) {
        const a = ring * (segments + 1) + i;
        const b = a + segments + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  }
  const islandGeometry = new THREE.BufferGeometry();
  islandGeometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  islandGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  islandGeometry.setIndex(indices);
  islandGeometry.computeVertexNormals();
  const island = new THREE.Mesh(islandGeometry, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }));
  island.name = 'saint-martin-island-sandy-shore-and-raised-interior';
  island.receiveShadow = true;
  root.add(island);

  // Natural beach rock / coral-stone scatter around selected headlands.
  let seed = 28091;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 34; i++) {
    const angle = random() * Math.PI * 2;
    const radius = 8.5 + random() * 3.2;
    const size = 0.22 + random() * 0.8;
    const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(size, 0), rock);
    boulder.position.set(Math.cos(angle) * radius, 0.05 + size * 0.25, Math.sin(angle) * radius);
    boulder.rotation.set(random(), random(), random());
    boulder.castShadow = true;
    root.add(boulder);
  }

  // Segmented, slightly leaning coconut palms with individual fronds and coconuts.
  const addCoconutPalm = (x: number, z: number, scale: number, lean = 0) => {
    const palm = new THREE.Group();
    palm.position.set(x, 0.8, z);
    palm.scale.setScalar(scale);
    palm.rotation.z = lean;
    const trunk = new THREE.Group();
    for (let i = 0; i < 8; i++) {
      const segment = new THREE.Mesh(new THREE.CylinderGeometry(0.17 - i * 0.009, 0.22 - i * 0.008, 0.68, 7), coconutBark);
      segment.position.set(i * lean * 0.11, 0.36 + i * 0.68, 0);
      segment.castShadow = true;
      trunk.add(segment);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.185 - i * 0.009, 0.018, 4, 8), thatch);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(i * lean * 0.11, 0.66 + i * 0.68, 0);
      trunk.add(ring);
    }
    palm.add(trunk);
    const crown = new THREE.Group();
    crown.position.set(lean * 0.95, 5.5, 0);
    for (let i = 0; i < 9; i++) {
      const angle = (i / 9) * Math.PI * 2;
      const frond = new THREE.Group();
      frond.rotation.y = angle;
      const rachis = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 4.6, 5), leafA);
      rachis.rotation.z = -0.72;
      rachis.position.set(0, -0.65, 1.75);
      frond.add(rachis);
      for (let j = 0; j < 13; j++) {
        const t = j / 13;
        for (const side of [-1, 1]) {
          const leaflet = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.95 - t * 0.35), j % 2 ? leafA : leafB);
          leaflet.position.set(side * (0.18 + t * 0.3), -0.35 - t * 0.6, 0.2 + t * 3.1);
          leaflet.rotation.x = side * -0.28;
          leaflet.rotation.y = side * 0.08;
          frond.add(leaflet);
        }
      }
      crown.add(frond);
    }
    for (let i = 0; i < 4; i++) {
      const coconut = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 7), new THREE.MeshStandardMaterial({ color: i % 2 ? 0x6c7b35 : 0x82633a, roughness: 1 }));
      coconut.position.set(Math.cos(i * Math.PI / 2) * 0.32, -0.15, Math.sin(i * Math.PI / 2) * 0.32);
      crown.add(coconut);
    }
    palm.add(crown);
    root.add(palm);
  };
  [
    [-5.8, -3.8, 0.92, -0.12], [-2.8, 2.6, 1.08, 0.1], [2.8, -4.8, 0.96, -0.08],
    [6.2, 1.2, 0.86, 0.14], [0.4, 6.0, 0.9, -0.04], [-7.2, 4.6, 0.76, 0.08],
    [8.2, -3.1, 0.78, -0.1], [-1.0, -7.0, 0.84, 0.1],
  ].forEach(([x, z, s, lean]) => addCoconutPalm(x, z, s, lean));

  // Keya / screw-pine coastal belt, using spiky radial leaves rather than generic round trees.
  const addKeya = (x: number, z: number, scale: number) => {
    const bush = new THREE.Group();
    bush.position.set(x, 0.15, z);
    bush.scale.setScalar(scale);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 1.2, 6), soil);
    stem.position.y = 0.55;
    bush.add(stem);
    for (let i = 0; i < 18; i++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.11, 1.55, 4), i % 3 ? keyaMat : leafB);
      const angle = (i / 18) * Math.PI * 2;
      leaf.position.set(Math.cos(angle) * 0.45, 0.8 + (i % 3) * 0.08, Math.sin(angle) * 0.45);
      leaf.rotation.z = Math.cos(angle) * 0.72;
      leaf.rotation.x = Math.sin(angle) * 0.72;
      bush.add(leaf);
    }
    root.add(bush);
  };
  for (let i = 0; i < 30; i++) {
    const angle = (i / 30) * Math.PI * 2;
    const radius = 8.2 + (i % 4) * 0.52;
    addKeya(Math.cos(angle) * radius, Math.sin(angle) * radius, 0.62 + (i % 3) * 0.13);
  }

  // A few low coastal shrubs and homestead fruit-tree silhouettes.
  for (let i = 0; i < 10; i++) {
    const shrub = new THREE.Mesh(new THREE.IcosahedronGeometry(0.65 + random() * 0.45, 1), i % 2 ? leafA : keyaMat);
    shrub.position.set(-7 + random() * 14, 0.8, -6 + random() * 12);
    shrub.scale.set(1.1, 0.75, 1.0);
    shrub.castShadow = true;
    root.add(shrub);
  }

  // Three modest island homestead huts with timber posts, raised floor and thatched roof.
  const addHut = (x: number, z: number, scale: number, rotation: number) => {
    const hut = new THREE.Group();
    hut.position.set(x, 0.4, z);
    hut.scale.setScalar(scale);
    hut.rotation.y = rotation;
    const floor = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.22, 3.2), timber);
    floor.position.y = 0.65;
    hut.add(floor);
    for (const px of [-1.8, 1.8]) for (const pz of [-1.25, 1.25]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.25, 5), timber);
      post.position.set(px, 1.7, pz);
      hut.add(post);
    }
    const back = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.55, 0.12), timber);
    back.position.set(0, 1.5, -1.25);
    hut.add(back);
    const sideA = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.55, 2.5), timber);
    sideA.position.set(-1.8, 1.5, 0);
    hut.add(sideA);
    const sideB = sideA.clone();
    sideB.position.x = 1.8;
    hut.add(sideB);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.9, 1.8, 4), thatch);
    roof.position.y = 3.15;
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1, 0.8, 0.82);
    roof.castShadow = true;
    hut.add(roof);
    const doorway = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.35), dark);
    doorway.position.set(0, 1.38, 1.32);
    hut.add(doorway);
    root.add(hut);
  };
  addHut(-3.5, 0.2, 0.88, 0.35);
  addHut(3.5, 3.8, 0.72, -0.55);
  addHut(1.5, -2.5, 0.62, 1.2);

  // Sand footpath, a simple wooden jetty and a pulled-up fishing boat.
  const path = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 10), wetSand);
  path.rotation.x = -Math.PI / 2;
  path.position.set(0.5, 0.36, -7.1);
  root.add(path);
  const jetty = new THREE.Group();
  jetty.position.set(0.2, 0.2, -11.2);
  for (let i = 0; i < 7; i++) {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.12, 0.75), timber);
    plank.position.z = -i * 0.75;
    jetty.add(plank);
  }
  for (const x of [-0.52, 0.52]) for (let i = 0; i < 4; i++) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.75, 5), timber);
    post.position.set(x, -0.12, -i * 1.45);
    jetty.add(post);
  }
  root.add(jetty);

  const boat = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 2.1, 3, 8), new THREE.MeshStandardMaterial({ color: 0x9a5e36, roughness: 1 }));
  hull.rotation.z = Math.PI / 2;
  hull.scale.set(0.8, 0.5, 1);
  hull.position.y = 0.45;
  boat.add(hull);
  boat.position.set(5.4, 0.12, -9.2);
  boat.rotation.y = 0.55;
  root.add(boat);

  scene.add(root);
  return root;
}
