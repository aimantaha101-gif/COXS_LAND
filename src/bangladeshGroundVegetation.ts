import * as THREE from 'three';

type PlantKind = {
  id: string;
  color: number;
  leaf: 'blade' | 'broad' | 'reed' | 'fern' | 'creeper';
  height: number;
  width: number;
  blades: number;
  biome: 'coast' | 'open' | 'jungle' | 'wet';
  density: number;
};

const PLANTS: PlantKind[] = [
  { id: 'spinifex-dune-grass', color: 0x9a9b57, leaf: 'blade', height: 0.8, width: 0.35, blades: 10, biome: 'coast', density: 90 },
  { id: 'salt-tolerant-turf', color: 0x6e9149, leaf: 'blade', height: 0.22, width: 0.42, blades: 15, biome: 'coast', density: 100 },
  { id: 'coastal-sedge', color: 0x81904b, leaf: 'reed', height: 0.62, width: 0.24, blades: 8, biome: 'coast', density: 62 },
  { id: 'wild-rice-marsh-grass', color: 0x6c8650, leaf: 'reed', height: 1.05, width: 0.3, blades: 8, biome: 'wet', density: 70 },
  { id: 'roadside-finger-grass', color: 0x78934c, leaf: 'blade', height: 0.55, width: 0.3, blades: 9, biome: 'open', density: 130 },
  { id: 'kans-plume-grass', color: 0x82975b, leaf: 'reed', height: 1.75, width: 0.32, blades: 7, biome: 'open', density: 62 },
  { id: 'yard-carpet-grass', color: 0x4f8743, leaf: 'blade', height: 0.18, width: 0.5, blades: 18, biome: 'open', density: 110 },
  { id: 'field-seed-grass', color: 0x71884a, leaf: 'reed', height: 0.72, width: 0.25, blades: 8, biome: 'open', density: 75 },
  { id: 'forest-understory-grass', color: 0x426f3b, leaf: 'blade', height: 0.42, width: 0.3, blades: 11, biome: 'jungle', density: 170 },
  { id: 'broadleaf-forest-grass', color: 0x4f7840, leaf: 'broad', height: 0.58, width: 0.24, blades: 7, biome: 'jungle', density: 90 },
  { id: 'tall-jungle-reed', color: 0x647b3e, leaf: 'reed', height: 1.25, width: 0.25, blades: 8, biome: 'jungle', density: 78 },
  { id: 'tiger-fern', color: 0x3d7547, leaf: 'fern', height: 0.95, width: 0.8, blades: 7, biome: 'wet', density: 70 },
  { id: 'sword-fern', color: 0x2f693f, leaf: 'fern', height: 0.62, width: 0.72, blades: 9, biome: 'jungle', density: 110 },
  { id: 'beach-morning-glory', color: 0x477c45, leaf: 'creeper', height: 0.16, width: 0.9, blades: 9, biome: 'coast', density: 58 },
  { id: 'canavalia-beach-vine', color: 0x638c43, leaf: 'creeper', height: 0.2, width: 0.82, blades: 8, biome: 'coast', density: 44 },
  { id: 'marsh-sedge-mix', color: 0x5d7940, leaf: 'reed', height: 0.82, width: 0.26, blades: 10, biome: 'wet', density: 88 },
  { id: 'cyperus-bulbosus', color: 0x8a9652, leaf: 'reed', height: 0.48, width: 0.2, blades: 7, biome: 'coast', density: 42 },
  { id: 'cyperus-maritimus', color: 0x71874b, leaf: 'reed', height: 0.82, width: 0.24, blades: 9, biome: 'coast', density: 42 },
  { id: 'ischaemum-muticum', color: 0x72864b, leaf: 'blade', height: 0.9, width: 0.28, blades: 9, biome: 'coast', density: 42 },
  { id: 'porteresia-coarctata-wild-rice', color: 0x789052, leaf: 'reed', height: 1.12, width: 0.26, blades: 8, biome: 'wet', density: 44 },
  { id: 'eleusine-indica', color: 0x6f8b4a, leaf: 'reed', height: 0.55, width: 0.24, blades: 7, biome: 'open', density: 38 },
  { id: 'dactyloctenium-aegyptium', color: 0x80964e, leaf: 'reed', height: 0.52, width: 0.28, blades: 7, biome: 'open', density: 38 },
  { id: 'digitaria-ciliaris', color: 0x76924a, leaf: 'blade', height: 0.48, width: 0.3, blades: 10, biome: 'open', density: 38 },
  { id: 'imperata-cylindrica', color: 0x82934e, leaf: 'blade', height: 1.15, width: 0.27, blades: 8, biome: 'open', density: 38 },
  { id: 'saccharum-spontaneum-kans', color: 0x9b9a6a, leaf: 'reed', height: 2.0, width: 0.34, blades: 7, biome: 'open', density: 36 },
  { id: 'chrysopogon-aciculatus', color: 0x658848, leaf: 'blade', height: 0.2, width: 0.4, blades: 16, biome: 'open', density: 40 },
  { id: 'eragrostis-unioloides', color: 0x8c985a, leaf: 'reed', height: 0.64, width: 0.3, blades: 9, biome: 'open', density: 36 },
  { id: 'sporobolus-diander', color: 0x82945b, leaf: 'reed', height: 0.74, width: 0.32, blades: 8, biome: 'open', density: 36 },
  { id: 'setaria-pumila', color: 0x7d904c, leaf: 'reed', height: 0.72, width: 0.3, blades: 8, biome: 'open', density: 36 },
  { id: 'panicum-repens', color: 0x5c8145, leaf: 'blade', height: 0.7, width: 0.38, blades: 12, biome: 'open', density: 36 },
  { id: 'paspalum-conjugatum', color: 0x6d8a48, leaf: 'broad', height: 0.5, width: 0.32, blades: 8, biome: 'open', density: 36 },
  { id: 'axonopus-compressus', color: 0x4f8343, leaf: 'blade', height: 0.17, width: 0.5, blades: 18, biome: 'open', density: 40 },
  { id: 'echinochloa-colona', color: 0x78904a, leaf: 'reed', height: 0.72, width: 0.28, blades: 8, biome: 'open', density: 36 },
  { id: 'urochloa-mutica', color: 0x678547, leaf: 'blade', height: 0.95, width: 0.35, blades: 10, biome: 'wet', density: 36 },
  { id: 'oplismenus-compositus-shade', color: 0x426f3b, leaf: 'broad', height: 0.38, width: 0.35, blades: 10, biome: 'jungle', density: 42 },
  { id: 'cyperus-rotundus', color: 0x74884a, leaf: 'reed', height: 0.4, width: 0.22, blades: 7, biome: 'open', density: 36 },
  { id: 'kyllinga-brevifolia', color: 0x87934f, leaf: 'reed', height: 0.28, width: 0.18, blades: 7, biome: 'wet', density: 36 },
  { id: 'leersia-hexandra', color: 0x4c7542, leaf: 'blade', height: 0.78, width: 0.27, blades: 10, biome: 'wet', density: 42 },
  { id: 'centotheca-lappacea', color: 0x4a7440, leaf: 'broad', height: 0.52, width: 0.28, blades: 8, biome: 'jungle', density: 42 },
  { id: 'ottochloa-nodosa', color: 0x3e6d3b, leaf: 'blade', height: 0.44, width: 0.32, blades: 11, biome: 'jungle', density: 42 },
  { id: 'lophatherum-gracile', color: 0x557d43, leaf: 'broad', height: 0.82, width: 0.3, blades: 7, biome: 'jungle', density: 42 },
  { id: 'cyrtococcum-oxyphyllum', color: 0x476e3a, leaf: 'broad', height: 0.45, width: 0.34, blades: 9, biome: 'jungle', density: 42 },
  { id: 'ischaemum-rugosum', color: 0x6b8146, leaf: 'blade', height: 0.86, width: 0.28, blades: 8, biome: 'wet', density: 38 },
  { id: 'fimbristylis-sedge', color: 0x7b8a4b, leaf: 'reed', height: 0.48, width: 0.18, blades: 9, biome: 'wet', density: 38 },
  { id: 'schoenoplectus-sedge', color: 0x71834b, leaf: 'reed', height: 1.35, width: 0.2, blades: 7, biome: 'wet', density: 34 },
  { id: 'eleocharis-rush', color: 0x78904d, leaf: 'reed', height: 0.62, width: 0.12, blades: 8, biome: 'wet', density: 38 },
  { id: 'carex-sedge', color: 0x657c42, leaf: 'blade', height: 0.46, width: 0.24, blades: 11, biome: 'wet', density: 38 },
  { id: 'dicranopteris-linearis-fern', color: 0x3c7043, leaf: 'fern', height: 0.74, width: 0.85, blades: 7, biome: 'jungle', density: 38 },
  { id: 'nephrolepis-sword-fern', color: 0x2f693f, leaf: 'fern', height: 0.68, width: 0.8, blades: 9, biome: 'jungle', density: 38 },
  { id: 'pteris-vittata-fern', color: 0x4b7b45, leaf: 'fern', height: 0.82, width: 0.76, blades: 8, biome: 'jungle', density: 38 },
  { id: 'diplazium-forest-fern', color: 0x356b42, leaf: 'fern', height: 1.08, width: 0.95, blades: 8, biome: 'jungle', density: 34 },
  { id: 'canavalia-rosea-beach-vine', color: 0x5c8a46, leaf: 'creeper', height: 0.14, width: 0.88, blades: 10, biome: 'coast', density: 36 },
  { id: 'paspalum-scrobiculatum', color: 0x718b4b, leaf: 'blade', height: 0.56, width: 0.32, blades: 9, biome: 'coast', density: 36 },
  { id: 'acrostichum-aureum-tiger-fern', color: 0x477548, leaf: 'fern', height: 1.22, width: 1.0, blades: 8, biome: 'wet', density: 34 },
];

function seededRandom(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function makeCluster(kind: PlantKind): THREE.BufferGeometry {
  const positions: number[] = [];
  const indices: number[] = [];
  const colors: number[] = [];
  const random = seededRandom(kind.id.split('').reduce((a, c) => a + c.charCodeAt(0), 17));
  const base = new THREE.Color(kind.color);

  const addBlade = (angle: number, length: number, width: number, offset: THREE.Vector3, broad = false) => {
    const direction = new THREE.Vector3(Math.sin(angle), 0, Math.cos(angle));
    const side = new THREE.Vector3(direction.z, 0, -direction.x);
    const bend = (random() - 0.5) * 0.28;
    const start = offset.clone();
    const middle = start.clone().addScaledVector(direction, length * 0.35);
    middle.y += length * 0.48;
    middle.x += bend * 0.4;
    const tip = start.clone().addScaledVector(direction, length * 0.58);
    tip.y += length;
    tip.x += bend;
    const half = broad ? width * 0.62 : width * 0.22;
    const startL = start.clone().addScaledVector(side, half * 0.45);
    const startR = start.clone().addScaledVector(side, -half * 0.45);
    const midL = middle.clone().addScaledVector(side, half);
    const midR = middle.clone().addScaledVector(side, -half);
    const tipPoint = tip;
    const baseIndex = positions.length / 3;
    [startL, startR, midL, midR, tipPoint].forEach((v, i) => {
      positions.push(v.x, v.y, v.z);
      const shade = 0.84 + random() * 0.3 + (i / 5) * 0.12;
      const c = base.clone().multiplyScalar(shade);
      colors.push(c.r, c.g, c.b);
    });
    indices.push(baseIndex, baseIndex + 1, baseIndex + 2, baseIndex + 1, baseIndex + 3, baseIndex + 2, baseIndex + 2, baseIndex + 3, baseIndex + 4);
  };

  for (let i = 0; i < kind.blades; i++) {
    const angle = random() * Math.PI * 2;
    const radius = random() * kind.width * 0.45;
    const offset = new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
    const length = kind.height * (0.62 + random() * 0.58);
    if (kind.leaf === 'fern') {
      const frondAngle = angle;
      for (let leaflet = 0; leaflet < 5; leaflet++) {
        const t = leaflet / 5;
        const frondLength = length * (0.3 + t * 0.75);
        const side = leaflet % 2 ? -1 : 1;
        const leafOffset = offset.clone().add(new THREE.Vector3(Math.sin(frondAngle) * t * kind.width * 0.2, length * t * 0.36, Math.cos(frondAngle) * t * kind.width * 0.2));
        addBlade(frondAngle + side * 0.75, frondLength * 0.48, kind.width * 0.18, leafOffset, true);
      }
    } else if (kind.leaf === 'creeper') {
      addBlade(angle, length, kind.width * 0.46, offset, true);
    } else {
      addBlade(angle, length, kind.width * (kind.leaf === 'broad' ? 0.52 : 0.22), offset, kind.leaf === 'broad');
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

export function addBangladeshGroundVegetation(scene: THREE.Scene, terrainHeight: (x: number, z: number) => number) {
  const random = seededRandom(930271);
  const root = new THREE.Group();
  root.name = 'bangladesh-coastal-grass-sedge-fern-library';
  const windMaterials: THREE.MeshStandardMaterial[] = [];
  const meshes: THREE.InstancedMesh[] = [];

  const isCampClearance = (x: number, z: number) => Math.hypot(x - 4, z + 39) < 14;
  const isMountainRoad = (x: number, z: number) => z < -5 && z > -42 && Math.abs(x - (17 - (z + 18) * 0.55)) < 4.4;
  const isWater = (x: number, z: number) => Math.hypot(x, z) > 50;

  PLANTS.forEach((kind, kindIndex) => {
    const geometry = makeCluster(kind);
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 1,
      side: THREE.DoubleSide,
    });
    material.onBeforeCompile = shader => {
      shader.uniforms.uVegetationWindTime = { value: 0 };
      shader.vertexShader = shader.vertexShader.replace(
        '#include <common>',
        '#include <common>\nuniform float uVegetationWindTime;',
      );
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat windPhase = uVegetationWindTime * 1.35 + instanceMatrix[3].x * 0.17 + instanceMatrix[3].z * 0.13;\ntransformed.x += sin(windPhase + position.y * 1.7) * 0.075 * position.y;\ntransformed.z += cos(windPhase * 0.73 + position.y) * 0.035 * position.y;\n#endif',
      );
      material.userData.windShader = shader;
    };
    material.customProgramCacheKey = () => 'cox-ground-vegetation-wind-v1';
    windMaterials.push(material);

    const candidate: Array<{ x: number; z: number; scale: number; yaw: number }> = [];
    const targetCount = kind.density;
    let attempts = 0;
    while (candidate.length < targetCount && attempts < targetCount * 14) {
      attempts++;
      const x = -47 + random() * 94;
      const z = -47 + random() * 94;
      const d = Math.hypot(x, z);
      if (isWater(x, z) || isCampClearance(x, z) || isMountainRoad(x, z)) continue;
      if (d < 5.5) continue;
      const y = terrainHeight(x, z);
      let fits = false;
      if (kind.biome === 'coast') fits = d > 35 && d < 49;
      if (kind.biome === 'open') fits = d >= 7 && d <= 39 && z > -23;
      if (kind.biome === 'jungle') fits = z < -17 && d < 49;
      if (kind.biome === 'wet') fits = (z < -20 && x > -28 && x < 28) || (d > 35 && z > 0 && x < 10);
      if (!fits) continue;
      if (kind.biome === 'coast' && y > 2.8) continue;
      candidate.push({ x, z, scale: 0.72 + random() * 0.7, yaw: random() * Math.PI * 2 });
    }

    const instances = new THREE.InstancedMesh(geometry, material, candidate.length);
    instances.name = `vegetation-${kind.id}`;
    const dummy = new THREE.Object3D();
    candidate.forEach((p, index) => {
      dummy.position.set(p.x, terrainHeight(p.x, p.z) + 0.015, p.z);
      dummy.rotation.set(0, p.yaw, (random() - 0.5) * 0.08);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      instances.setMatrixAt(index, dummy.matrix);
    });
    instances.instanceMatrix.needsUpdate = true;
    instances.castShadow = false;
    instances.receiveShadow = false;
    root.add(instances);
    meshes.push(instances);
  });

  scene.add(root);
  return {
    root,
    update(elapsedSeconds: number) {
      windMaterials.forEach(material => {
        const shader = material.userData.windShader as { uniforms: { uVegetationWindTime: { value: number } } } | undefined;
        if (shader) shader.uniforms.uVegetationWindTime.value = elapsedSeconds;
      });
    },
    dispose() {
      root.traverse(object => {
        if (object instanceof THREE.InstancedMesh) object.geometry.dispose();
      });
      windMaterials.forEach(material => material.dispose());
      scene.remove(root);
    },
  };
}
