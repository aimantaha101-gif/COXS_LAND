import * as THREE from 'three';
import { createDetailedBarkMaterial } from './materialLibrary';

export interface VegetationWind {
  update(timeSeconds: number): void;
  dispose(): void;
}

const barkMaterial = createDetailedBarkMaterial();
const barkDarkMaterial = new THREE.MeshStandardMaterial({
  color: 0x4b3527, roughness: 1,
});
const leafMaterials = [
  new THREE.MeshStandardMaterial({ color: 0x286b3b, roughness: 0.88, side: THREE.DoubleSide }),
  new THREE.MeshStandardMaterial({ color: 0x367d43, roughness: 0.9, side: THREE.DoubleSide }),
  new THREE.MeshStandardMaterial({ color: 0x4b8c4a, roughness: 0.9, side: THREE.DoubleSide }),
  new THREE.MeshStandardMaterial({ color: 0x1e5934, roughness: 0.92, side: THREE.DoubleSide }),
];

function seeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function makeLeafletGeometry(length: number, width: number): THREE.BufferGeometry {
  // A curved, tapered leaflet with a raised central rib and subtle folded cross-section.
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const rows = 7;
  for (let row = 0; row <= rows; row++) {
    const t = row / rows;
    const halfWidth = Math.sin(Math.PI * Math.pow(t, 0.78)) * width * (1 - 0.28 * t) * 0.5;
    for (let side = 0; side <= 2; side++) {
      const across = side - 1;
      const x = across * halfWidth;
      const y = length * t;
      const z = Math.sin(t * Math.PI) * width * 0.13 * (1 - across * across);
      positions.push(x, y, z);
      uvs.push((across + 1) * 0.5, t);
    }
  }
  for (let row = 0; row < rows; row++) {
    for (let side = 0; side < 2; side++) {
      const a = row * 3 + side;
      indices.push(a, a + 3, a + 1, a + 1, a + 3, a + 4);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function makeBarkRings(): THREE.InstancedMesh {
  const geometry = new THREE.TorusGeometry(0.35, 0.035, 5, 12);
  const rings = new THREE.InstancedMesh(geometry, barkMaterial, 13);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 13; i++) {
    const y = 0.35 + i * 0.39;
    const radius = THREE.MathUtils.lerp(0.39, 0.235, i / 13);
    dummy.position.set(0, y, 0);
    dummy.rotation.x = Math.PI / 2;
    dummy.scale.setScalar(radius / 0.35);
    dummy.updateMatrix();
    rings.setMatrixAt(i, dummy.matrix);
  }
  rings.instanceMatrix.needsUpdate = true;
  rings.name = 'instanced-palm-bark-rings';
  rings.castShadow = true;
  return rings;
}

/** Detailed Cox's Bazar coconut palm: tapered curved trunk, bark rings,
 * exposed root flare, rachis and individually modelled leaflets. */
export function createDetailedCoconutPalm(
  scene: THREE.Scene,
  x: number,
  z: number,
  groundY = 0,
  scale = 1,
  seed = 1,
): THREE.Group {
  const random = seeded(seed);
  const tree = new THREE.Group();
  tree.name = 'photoreal-coconut-palm';
  tree.position.set(x, groundY, z);
  tree.scale.setScalar(scale);

  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(-0.05, 1.4, 0),
    new THREE.Vector3(-0.13, 3.1, 0.025),
    new THREE.Vector3(-0.2, 4.9, 0.06),
    new THREE.Vector3(-0.27, 6.5, 0.1),
  ]);
  const trunk = new THREE.Mesh(
    new THREE.TubeGeometry(trunkCurve, 36, 0.29, 12, false),
    barkMaterial,
  );
  trunk.name = 'palm-tapered-fibrous-trunk';
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  tree.add(trunk);

  const rings = makeBarkRings();
  rings.position.x = -0.08;
  rings.position.z = 0.025;
  tree.add(rings);

  // Root flare: eight irregular buttress roots emerge from the sand.
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const rootCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0, 0.58, 0),
      new THREE.Vector3(Math.cos(angle) * 0.43, 0.24, Math.sin(angle) * 0.43),
      new THREE.Vector3(Math.cos(angle) * (0.9 + random() * 0.28), 0.035, Math.sin(angle) * (0.9 + random() * 0.28)),
    );
    const rootMesh = new THREE.Mesh(
      new THREE.TubeGeometry(rootCurve, 10, 0.095 + random() * 0.035, 7, false),
      barkMaterial,
    );
    rootMesh.castShadow = true;
    tree.add(rootMesh);
  }

  const crown = new THREE.Group();
  crown.name = 'palm-frond-crown';
  crown.position.set(-0.27, 6.45, 0.1);
  const leafletGeometry = makeLeafletGeometry(1.12, 0.27);
  const leafCount = 22;
  const totalLeafletCapacity = 11 * 2 * leafCount;
  const leafletBatches = leafMaterials.map((material, index) => {
    const batch = new THREE.InstancedMesh(leafletGeometry, material, totalLeafletCapacity);
    batch.name = `palm-individual-leaflet-batch-${index}`;
    batch.castShadow = true;
    return batch;
  });
  const leafletCounts = [0, 0, 0, 0];
  const dummy = new THREE.Object3D();
  for (let frond = 0; frond < 11; frond++) {
    const angle = (frond / 11) * Math.PI * 2 + random() * 0.12;
    const length = 3.5 + random() * 1.25;
    const droop = 1.25 + random() * 0.55;
    const direction = new THREE.Vector3(Math.sin(angle), 0, Math.cos(angle));
    const rachisCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      direction.clone().multiplyScalar(length * 0.32).add(new THREE.Vector3(0, 0.42, 0)),
      direction.clone().multiplyScalar(length * 0.72).add(new THREE.Vector3(0, -droop * 0.28, 0)),
      direction.clone().multiplyScalar(length).add(new THREE.Vector3(0, -droop, 0)),
    ]);
    const rachis = new THREE.Mesh(
      new THREE.TubeGeometry(rachisCurve, 24, 0.035, 6, false),
      barkDarkMaterial,
    );
    rachis.castShadow = true;
    crown.add(rachis);

    for (let side = -1; side <= 1; side += 2) {
      for (let j = 0; j < leafCount; j++) {
        const t = (j + 1) / (leafCount + 1);
        const center = rachisCurve.getPoint(t);
        const materialIndex = Math.floor(random() * leafMaterials.length);
        const leafletLength = (0.72 + Math.sin(t * Math.PI) * 0.5) * (1 - t * 0.34);
        dummy.position.copy(center);
        dummy.rotation.set(
          side * (0.22 + t * 0.36),
          angle + side * (0.34 + t * 0.42),
          (random() - 0.5) * 0.12,
        );
        dummy.scale.set(
          leafletLength * (0.9 + random() * 0.22),
          leafletLength,
          leafletLength,
        );
        dummy.updateMatrix();
        const batch = leafletBatches[materialIndex];
        batch.setMatrixAt(leafletCounts[materialIndex]++, dummy.matrix);
      }
    }
  }
  leafletBatches.forEach((batch, index) => {
    batch.count = leafletCounts[index];
    batch.instanceMatrix.needsUpdate = true;
    crown.add(batch);
  });
  tree.add(crown);

  // Coconut clusters below the crown.
  const coconutMaterial = new THREE.MeshStandardMaterial({ color: 0x47713c, roughness: 0.96 });
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const coconut = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 12, 10),
      coconutMaterial,
    );
    coconut.position.set(Math.cos(angle) * 0.28, 6.0 + (i % 2) * 0.12, Math.sin(angle) * 0.28);
    coconut.scale.set(0.85, 1.15, 0.85);
    coconut.castShadow = true;
    tree.add(coconut);
  }

  scene.add(tree);
  return tree;
}

/** A layered broadleaf tree for the inland forest. Individual leaf clusters
 * replace the old single low-poly icosahedron canopy. */
export function createDetailedBroadleafTree(
  scene: THREE.Scene,
  x: number,
  z: number,
  groundY: number,
  scale = 1,
  seed = 2,
): THREE.Group {
  const random = seeded(seed);
  const tree = new THREE.Group();
  tree.name = 'detailed-broadleaf-jungle-tree';
  tree.position.set(x, groundY, z);
  tree.scale.setScalar(scale);

  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.08, 1.5, 0),
    new THREE.Vector3(-0.06, 3.1, 0.02),
    new THREE.Vector3(0.12, 4.8, 0),
    new THREE.Vector3(0.05, 6.2, 0.04),
  ]);
  const trunk = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 28, 0.3, 10), barkMaterial);
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  tree.add(trunk);

  for (let i = 0; i < 7; i++) {
    const angle = (i / 7) * Math.PI * 2;
    const branchStart = trunkCurve.getPoint(0.38 + (i % 3) * 0.08);
    const branchEnd = branchStart.clone().add(new THREE.Vector3(Math.cos(angle) * (1.4 + random()), 1.0 + random() * 0.5, Math.sin(angle) * (1.4 + random())));
    const branchCurve = new THREE.QuadraticBezierCurve3(branchStart, branchStart.clone().add(new THREE.Vector3(Math.cos(angle) * 0.8, 0.9, Math.sin(angle) * 0.8)), branchEnd);
    const branch = new THREE.Mesh(new THREE.TubeGeometry(branchCurve, 12, 0.095, 6), barkMaterial);
    branch.castShadow = true;
    tree.add(branch);
  }

  // Three canopy tiers, each composed of many irregular, overlapping leaf clusters.
  for (let tier = 0; tier < 3; tier++) {
    const tierY = 4.0 + tier * 1.05;
    const tierRadius = (2.35 - tier * 0.34) * (0.82 + random() * 0.3);
    for (let i = 0; i < 15; i++) {
      const angle = (i / 15) * Math.PI * 2 + random() * 0.18;
      const radius = tierRadius * (0.45 + random() * 0.55);
      const leafCluster = new THREE.Group();
      leafCluster.position.set(Math.cos(angle) * radius, tierY + (random() - 0.5) * 0.9, Math.sin(angle) * radius);
      leafCluster.rotation.set(random() * 0.5, random() * Math.PI * 2, random() * 0.5);
      const clusterScale = 0.55 + random() * 0.52;
      const geometry = new THREE.IcosahedronGeometry(0.8, 2);
      const leafMesh = new THREE.Mesh(geometry, leafMaterials[Math.floor(random() * leafMaterials.length)]);
      leafMesh.scale.set(1.25 * clusterScale, 0.72 * clusterScale, 1.0 * clusterScale);
      leafMesh.castShadow = true;
      leafCluster.add(leafMesh);

      // Fine leaf sprays around the cluster silhouette.
      const sprayGeometry = makeLeafletGeometry(0.62, 0.18);
      for (let j = 0; j < 7; j++) {
        const spray = new THREE.Mesh(sprayGeometry, leafMaterials[Math.floor(random() * leafMaterials.length)]);
        const a = (j / 7) * Math.PI * 2;
        spray.position.set(Math.cos(a) * 0.48 * clusterScale, (random() - 0.5) * 0.42, Math.sin(a) * 0.48 * clusterScale);
        spray.rotation.set(0.2 + random() * 0.7, a, (random() - 0.5) * 0.7);
        spray.scale.setScalar(0.55 + random() * 0.45);
        leafCluster.add(spray);
      }
      tree.add(leafCluster);
    }
  }

  scene.add(tree);
  return tree;
}

export function disposeVegetation(root: THREE.Object3D, scene: THREE.Scene): void {
  root.traverse(object => {
    if (object instanceof THREE.Mesh) {
      object.geometry.dispose();
    }
  });
  scene.remove(root);
}
