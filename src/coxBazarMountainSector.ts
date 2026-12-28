import * as THREE from 'three';

export type MountainSectorOptions = {
  terrainHeight: (x: number, z: number) => number;
};

/**
 * Procedural inland Cox's Bazar mountain sector.
 * The module is intentionally self-contained so the district can be iterated
 * without replacing the existing player controller or island terrain.
 */
export function addCoxBazarMountainSector(scene: THREE.Scene, options: MountainSectorOptions) {
  const { terrainHeight } = options;
  const root = new THREE.Group();
  root.name = 'cox-bazar-mountain-sector';

  const mat = {
    rock: new THREE.MeshStandardMaterial({ color: 0x58634b, roughness: 0.96, flatShading: false }),
    rockLight: new THREE.MeshStandardMaterial({ color: 0x74745d, roughness: 0.96, flatShading: false }),
    soil: new THREE.MeshStandardMaterial({ color: 0x57432e, roughness: 1 }),
    road: new THREE.MeshStandardMaterial({ color: 0x4b4d4a, roughness: 1 }),
    roadEdge: new THREE.MeshStandardMaterial({ color: 0x9b8a68, roughness: 1 }),
    bark: new THREE.MeshStandardMaterial({ color: 0x4b3828, roughness: 1 }),
    canopyA: new THREE.MeshStandardMaterial({ color: 0x174d32, roughness: 1 }),
    canopyB: new THREE.MeshStandardMaterial({ color: 0x28623b, roughness: 1 }),
    canopyC: new THREE.MeshStandardMaterial({ color: 0x397447, roughness: 1 }),
    concrete: new THREE.MeshStandardMaterial({ color: 0x77786e, roughness: 1 }),
    wall: new THREE.MeshStandardMaterial({ color: 0xc1b79a, roughness: 0.95 }),
    roof: new THREE.MeshStandardMaterial({ color: 0x55564f, roughness: 1 }),
    metal: new THREE.MeshStandardMaterial({ color: 0x353b3b, metalness: 0.35, roughness: 0.8 }),
    olive: new THREE.MeshStandardMaterial({ color: 0x555b3a, roughness: 1 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x292d2a, roughness: 1 }),
    crate: new THREE.MeshStandardMaterial({ color: 0x8a6840, roughness: 1 }),
    crateDark: new THREE.MeshStandardMaterial({ color: 0x57452f, roughness: 1 }),
  };

  const addBox = (name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: THREE.Material, cast = true) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.name = name;
    mesh.position.set(x, y, z);
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    root.add(mesh);
    return mesh;
  };

  // Three layered ridges form a visible inland mountain silhouette.
  const ridgeSpecs = [
    { x: -13, z: -38, sx: 17, sy: 13, sz: 10, rot: -0.12 },
    { x: 2, z: -43, sx: 20, sy: 17, sz: 12, rot: 0.08 },
    { x: 17, z: -37, sx: 15, sy: 11, sz: 10, rot: 0.2 },
  ];
  ridgeSpecs.forEach((r, i) => {
    const hill = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), i === 1 ? mat.rockLight : mat.rock);
    hill.name = `cox-bazar-mountain-ridge-${i + 1}`;
    hill.position.set(r.x, terrainHeight(r.x, r.z) + r.sy * 0.38, r.z);
    hill.scale.set(r.sx, r.sy, r.sz);
    hill.rotation.y = r.rot;
    hill.castShadow = true;
    hill.receiveShadow = true;
    root.add(hill);
    const lowerSlope = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), mat.soil);
    lowerSlope.position.set(r.x + 1.5, terrainHeight(r.x + 1.5, r.z + 2) + r.sy * 0.12, r.z + 2);
    lowerSlope.scale.set(r.sx * 0.94, r.sy * 0.32, r.sz * 1.12);
    lowerSlope.rotation.y = r.rot;
    lowerSlope.receiveShadow = true;
    root.add(lowerSlope);
  });

  // Dense forest: instanced trunks and layered crowns keep draw calls bounded.
  let seed = 72419;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const treePositions: Array<{ x: number; z: number; scale: number; lean: number }> = [];
  for (let i = 0; i < 270; i++) {
    const x = -31 + random() * 62;
    const z = -49 + random() * 31;
    const nearCamp = Math.hypot(x - 4, z + 35) < 9;
    const nearRoad = z > -34 && z < -7 && Math.abs(x - (17 - (z + 18) * 0.55)) < 3.6;
    if (!nearCamp && !nearRoad) treePositions.push({ x, z, scale: 0.72 + random() * 0.75, lean: (random() - 0.5) * 0.18 });
  }

  const trunkGeometry = new THREE.CylinderGeometry(0.12, 0.3, 5.2, 9, 4);
  const trunks = new THREE.InstancedMesh(trunkGeometry, mat.bark, treePositions.length);
  const dummy = new THREE.Object3D();
  treePositions.forEach((p, i) => {
    const ground = terrainHeight(p.x, p.z);
    dummy.position.set(p.x, ground + 2.45 * p.scale, p.z);
    dummy.rotation.set(0, random() * Math.PI * 2, p.lean);
    dummy.scale.setScalar(p.scale);
    dummy.updateMatrix();
    trunks.setMatrixAt(i, dummy.matrix);
  });
  trunks.name = 'detailed-jungle-tree-trunks';
  trunks.castShadow = true;
  trunks.receiveShadow = true;
  root.add(trunks);

  // Individual tapered leaves replace the old two faceted icosahedron crowns.
  const leafPositions = [0, 0.24, 0.48, 0.72, 0.9, 1];
  const leafWidths = [0.015, 0.12, 0.19, 0.15, 0.075, 0.002];
  const leafVertices: number[] = [];
  const leafIndices: number[] = [];
  for (let row = 0; row < leafPositions.length; row++) {
    const y = leafPositions[row];
    const half = leafWidths[row] * 0.5;
    leafVertices.push(-half, y, 0, 0, y, 0.035, half, y, 0);
    if (row < leafPositions.length - 1) {
      const a = row * 3;
      leafIndices.push(a, a + 3, a + 1, a + 1, a + 3, a + 4, a + 1, a + 4, a + 2, a + 2, a + 4, a + 5);
    }
  }
  const leafGeometry = new THREE.BufferGeometry();
  leafGeometry.setAttribute('position', new THREE.Float32BufferAttribute(leafVertices, 3));
  leafGeometry.setIndex(leafIndices);
  leafGeometry.computeVertexNormals();
  const leafMaterials = [
    new THREE.MeshStandardMaterial({ color: 0x1c5835, roughness: 0.9, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: 0x286b3c, roughness: 0.88, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: 0x3c8044, roughness: 0.9, side: THREE.DoubleSide }),
  ];
  const leavesPerTree = 58;
  const leafBatches = leafMaterials.map((material, index) => {
    const batch = new THREE.InstancedMesh(leafGeometry, material, treePositions.length * leavesPerTree);
    batch.name = `individual-jungle-leaf-batch-${index}`;
    batch.castShadow = true;
    batch.receiveShadow = true;
    return batch;
  });
  const batchCounts = [0, 0, 0];
  treePositions.forEach((p) => {
    const ground = terrainHeight(p.x, p.z);
    for (let leafIndex = 0; leafIndex < leavesPerTree; leafIndex++) {
      const angle = random() * Math.PI * 2;
      const radial = 0.55 + random() * 2.0;
      const height = 4.0 + random() * 3.15;
      const materialIndex = Math.floor(random() * leafMaterials.length);
      dummy.position.set(
        p.x + Math.cos(angle) * radial * p.scale,
        ground + height * p.scale,
        p.z + Math.sin(angle) * radial * p.scale,
      );
      dummy.rotation.set(
        0.25 + random() * 0.8,
        angle + (random() - 0.5) * 0.55,
        (random() - 0.5) * 0.8,
      );
      const length = (0.75 + random() * 0.85) * p.scale;
      dummy.scale.set(0.85 + random() * 0.55, length, 0.8 + random() * 0.5);
      dummy.updateMatrix();
      const batch = leafBatches[materialIndex];
      batch.setMatrixAt(batchCounts[materialIndex]++, dummy.matrix);
    }
  });
  leafBatches.forEach((batch, index) => {
    batch.count = batchCounts[index];
    batch.instanceMatrix.needsUpdate = true;
    root.add(batch);
  });

  // Winding paved mountain access road, built as a ribbon with raised gravel shoulders.
  const roadPoints = [
    new THREE.Vector3(24, terrainHeight(24, -4) + 0.22, -4),
    new THREE.Vector3(18, terrainHeight(18, -13) + 0.28, -13),
    new THREE.Vector3(20, terrainHeight(20, -21) + 0.35, -21),
    new THREE.Vector3(12, terrainHeight(12, -28) + 0.45, -28),
    new THREE.Vector3(9, terrainHeight(9, -34) + 0.7, -34),
    new THREE.Vector3(4, terrainHeight(4, -39) + 1.2, -39),
  ];
  const roadCurve = new THREE.CatmullRomCurve3(roadPoints);
  const roadVertices: number[] = [];
  const roadIndices: number[] = [];
  const roadUvs: number[] = [];
  const samples = 100;
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const point = roadCurve.getPoint(t);
    const tangent = roadCurve.getTangent(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    roadVertices.push(point.x + side.x * 2.25, point.y, point.z + side.z * 2.25);
    roadVertices.push(point.x - side.x * 2.25, point.y, point.z - side.z * 2.25);
    roadUvs.push(0, t * 12, 1, t * 12);
    if (i < samples) {
      const a = i * 2;
      roadIndices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const roadGeometry = new THREE.BufferGeometry();
  roadGeometry.setAttribute('position', new THREE.Float32BufferAttribute(roadVertices, 3));
  roadGeometry.setAttribute('uv', new THREE.Float32BufferAttribute(roadUvs, 2));
  roadGeometry.setIndex(roadIndices);
  roadGeometry.computeVertexNormals();
  const mountainRoad = new THREE.Mesh(roadGeometry, mat.road);
  mountainRoad.name = 'winding-paved-mountain-road';
  mountainRoad.receiveShadow = true;
  root.add(mountainRoad);

  // Roadside edge stones and a few drainage culverts.
  for (let i = 8; i < 94; i += 8) {
    const t = i / samples;
    const p = roadCurve.getPoint(t);
    const tangent = roadCurve.getTangent(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    [-1, 1].forEach(sign => {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.8), mat.roadEdge);
      curb.position.set(p.x + side.x * 2.38 * sign, p.y + 0.04, p.z + side.z * 2.38 * sign);
      curb.rotation.y = Math.atan2(tangent.x, tangent.z);
      root.add(curb);
    });
  }

  // Army camp platform and perimeter.
  const campX = 4;
  const campZ = -39;
  const campY = terrainHeight(campX, campZ) + 3.2;
  const platform = new THREE.Mesh(new THREE.BoxGeometry(22, 0.9, 18), mat.concrete);
  platform.name = 'army-camp-raised-concrete-compound';
  platform.position.set(campX, campY, campZ);
  platform.receiveShadow = true;
  root.add(platform);

  const fenceY = campY + 1.5;
  const fenceSegments = [
    { x: campX - 11, z: campZ, w: 0.22, d: 18 },
    { x: campX + 11, z: campZ, w: 0.22, d: 18 },
    { x: campX, z: campZ - 9, w: 22, d: 0.22 },
    { x: campX, z: campZ + 9, w: 22, d: 0.22 },
  ];
  fenceSegments.forEach((f, i) => {
    addBox(`army-camp-perimeter-fence-${i}`, f.x, fenceY, f.z, f.w, 2.6, f.d, mat.metal, false);
  });
  for (let x = campX - 10; x <= campX + 10; x += 2) {
    for (const z of [campZ - 9, campZ + 9]) addBox('army-camp-fence-post', x, fenceY, z, 0.18, 3.1, 0.18, mat.olive);
  }
  for (let z = campZ - 8; z <= campZ + 8; z += 2) {
    for (const x of [campX - 11, campX + 11]) addBox('army-camp-fence-post', x, fenceY, z, 0.18, 3.1, 0.18, mat.olive);
  }

  // Entrance gate and warning boards.
  addBox('army-camp-gate-left', campX - 2.3, fenceY, campZ + 9, 0.25, 2.7, 0.25, mat.olive);
  addBox('army-camp-gate-right', campX + 2.3, fenceY, campZ + 9, 0.25, 2.7, 0.25, mat.olive);
  addBox('army-camp-gate-beam', campX, fenceY + 1.25, campZ + 9, 4.8, 0.22, 0.25, mat.olive);
  addBox('army-camp-signboard', campX, fenceY + 2.25, campZ + 9.1, 5.8, 0.9, 0.18, mat.dark);
  addBox('army-camp-sign-inner-panel', campX, fenceY + 2.25, campZ + 8.98, 5.45, 0.65, 0.04, mat.olive, false);

  // Barracks, command room, store and armory: simple modular low-poly structures.
  const building = (name: string, x: number, z: number, w: number, d: number, h: number, wall: THREE.Material, roof: THREE.Material) => {
    const base = campY + 0.48 + h / 2;
    addBox(`${name}-walls`, x, base, z, w, h, d, wall);
    addBox(`${name}-flat-roof`, x, base + h / 2 + 0.16, z, w + 0.45, 0.32, d + 0.45, roof);
    addBox(`${name}-door`, x, campY + 1.15, z + d / 2 + 0.015, 1.1, 1.9, 0.08, mat.dark, false);
    for (let wx = -1; wx <= 1; wx += 2) {
      addBox(`${name}-window`, x + wx * w * 0.28, base + 0.25, z + d / 2 + 0.025, 0.85, 0.6, 0.06, mat.metal, false);
    }
  };
  building('army-barracks', campX - 5.5, campZ - 3.8, 7.2, 4.8, 3.2, mat.wall, mat.roof);
  building('army-command-building', campX + 4.6, campZ - 4.2, 6.5, 5.2, 3.5, mat.olive, mat.roof);
  building('army-armory', campX + 5.4, campZ + 3.4, 5.2, 4.2, 2.8, mat.wall, mat.dark);
  building('army-supply-warehouse', campX - 5.2, campZ + 3.2, 6.2, 4.2, 2.8, mat.olive, mat.roof);

  // Two watch towers with platforms, legs, railings and roof canopies.
  for (const [tx, tz] of [[campX - 9.2, campZ - 7.2], [campX + 9.2, campZ + 7.2]]) {
    for (const dx of [-0.85, 0.85]) for (const dz of [-0.85, 0.85]) {
      addBox('army-watchtower-leg', tx + dx, campY + 2.2, tz + dz, 0.18, 4.4, 0.18, mat.olive);
    }
    addBox('army-watchtower-platform', tx, campY + 4.25, tz, 2.2, 0.25, 2.2, mat.concrete);
    addBox('army-watchtower-roof', tx, campY + 6.4, tz, 2.5, 0.22, 2.5, mat.roof);
    for (const dx of [-1, 1]) addBox('army-watchtower-rail', tx + dx, campY + 4.9, tz, 0.12, 1.1, 2.1, mat.metal, false);
    addBox('army-watchtower-ladder', tx, campY + 2.2, tz + 1.15, 0.12, 4.1, 0.12, mat.metal, false);
  }

  // Searchable supply crates and fuel drums; gameplay systems can bind these named anchors.
  const lootAnchors = [
    [-7.5, -1.3, 1], [-6.2, 0.2, 2], [-4.5, 1.2, 1],
    [7.2, 2.2, 3], [6.2, 3.4, 2], [8.2, 4.4, 1],
    [1.2, -5.2, 2], [2.8, -5.2, 1], [0.1, 5.7, 1],
  ];
  lootAnchors.forEach(([dx, dz, tier], i) => {
    const x = campX + dx;
    const z = campZ + dz;
    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.72, 0.78), tier === 3 ? mat.olive : mat.crate);
    crate.name = `army-loot-container-tier-${tier}-${i + 1}`;
    crate.position.set(x, campY + 1.27, z);
    crate.castShadow = true;
    crate.userData = { interactable: true, lootTier: tier, lootZone: 'army-camp' };
    root.add(crate);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.12, 0.82), mat.crateDark);
    lid.position.set(x, campY + 1.69, z);
    root.add(lid);
  });
  for (let i = 0; i < 5; i++) {
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.9, 10), mat.olive);
    drum.position.set(campX - 7 + i * 0.8, campY + 1.35, campZ + 6.5);
    drum.castShadow = true;
    drum.userData = { interactable: true, lootZone: 'army-camp-fuel-store' };
    root.add(drum);
  }

  // A few boulders and exposed soil patches break up the forest floor.
  for (let i = 0; i < 34; i++) {
    const x = -29 + random() * 58;
    const z = -48 + random() * 29;
    if (Math.hypot(x - campX, z - campZ) < 12) continue;
    const size = 0.35 + random() * 1.15;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(size, 0), i % 3 ? mat.rock : mat.rockLight);
    rock.position.set(x, terrainHeight(x, z) + size * 0.35, z);
    rock.rotation.set(random(), random(), random());
    rock.castShadow = true;
    rock.receiveShadow = true;
    root.add(rock);
  }

  scene.add(root);
  return {
    root,
    lootZone: {
      id: 'army-camp',
      center: new THREE.Vector3(campX, campY, campZ),
      radius: 13,
      highValue: true,
      containers: lootAnchors.length,
    },
    dispose() {
      root.traverse(object => {
        if (object instanceof THREE.Mesh || object instanceof THREE.InstancedMesh) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) object.material.forEach(m => m.dispose());
          else object.material.dispose();
        }
      });
      scene.remove(root);
    },
  };
}
