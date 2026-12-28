import * as THREE from 'three';

function hash(x: number, y: number, seed: number): number {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function smoothNoise(x: number, y: number, cellSize: number, seed: number): number {
  const gx = Math.floor(x / cellSize);
  const gy = Math.floor(y / cellSize);
  const tx = (x / cellSize) - gx;
  const ty = (y / cellSize) - gy;
  const sx = tx * tx * (3 - 2 * tx);
  const sy = ty * ty * (3 - 2 * ty);
  const a = THREE.MathUtils.lerp(hash(gx, gy, seed), hash(gx + 1, gy, seed), sx);
  const b = THREE.MathUtils.lerp(hash(gx, gy + 1, seed), hash(gx + 1, gy + 1, seed), sx);
  return THREE.MathUtils.lerp(a, b, sy);
}

function createNoiseTexture(seed: number, mode: 'albedo' | 'roughness' | 'height'): THREE.DataTexture {
  const size = 512;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const broad = smoothNoise(x, y, 96, seed);
      const medium = smoothNoise(x, y, 24, seed + 11);
      const fine = smoothNoise(x, y, 5, seed + 29);
      const grain = smoothNoise(x, y, 1, seed + 47);
      const value = THREE.MathUtils.clamp(
        broad * 0.36 + medium * 0.29 + fine * 0.24 + grain * 0.11,
        0, 1,
      );
      const index = (y * size + x) * 4;
      if (mode === 'albedo') {
        const shade = Math.round(178 + value * 66);
        data[index] = shade;
        data[index + 1] = shade;
        data[index + 2] = shade;
      } else {
        const shade = mode === 'roughness'
          ? Math.round(148 + value * 92)
          : Math.round(70 + value * 150);
        data[index] = shade;
        data[index + 1] = shade;
        data[index + 2] = shade;
      }
      data[index + 3] = 255;
    }
  }
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  if (mode === 'albedo') texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Procedural, tileable micro-surface maps. They add real per-pixel
 * albedo/roughness/height variation without relying on painted flat colors. */
export function createDetailedTerrainMaterial(): THREE.MeshStandardMaterial {
  const albedo = createNoiseTexture(20261228, 'albedo');
  const roughness = createNoiseTexture(20261229, 'roughness');
  const height = createNoiseTexture(20261230, 'height');
  albedo.repeat.set(18, 18);
  roughness.repeat.set(18, 18);
  height.repeat.set(18, 18);
  return new THREE.MeshStandardMaterial({
    color: 0xffffff,
    vertexColors: true,
    map: albedo,
    roughnessMap: roughness,
    bumpMap: height,
    bumpScale: 0.055,
    roughness: 0.96,
    metalness: 0,
    flatShading: false,
  });
}

export function createDetailedSkinMaterial(): THREE.MeshStandardMaterial {
  const poreAlbedo = createNoiseTexture(90121, 'albedo');
  const poreRoughness = createNoiseTexture(90122, 'roughness');
  const poreHeight = createNoiseTexture(90123, 'height');
  poreAlbedo.repeat.set(2.2, 2.2);
  poreRoughness.repeat.set(2.2, 2.2);
  poreHeight.repeat.set(2.2, 2.2);
  return new THREE.MeshStandardMaterial({
    color: 0xb97858,
    map: poreAlbedo,
    roughnessMap: poreRoughness,
    bumpMap: poreHeight,
    bumpScale: 0.012,
    roughness: 0.78,
    metalness: 0,
  });
}

export function createDetailedBarkMaterial(): THREE.MeshStandardMaterial {
  const barkAlbedo = createNoiseTexture(71031, 'albedo');
  const barkRoughness = createNoiseTexture(71032, 'roughness');
  const barkHeight = createNoiseTexture(71033, 'height');
  barkAlbedo.repeat.set(1.4, 7.5);
  barkRoughness.repeat.set(1.4, 7.5);
  barkHeight.repeat.set(1.4, 7.5);
  return new THREE.MeshStandardMaterial({
    color: 0x765039,
    map: barkAlbedo,
    roughnessMap: barkRoughness,
    bumpMap: barkHeight,
    bumpScale: 0.095,
    roughness: 0.94,
    metalness: 0,
  });
}

export function disposeDetailedMaterial(material: THREE.Material): void {
  const candidate = material as THREE.MeshStandardMaterial;
  candidate.map?.dispose();
  candidate.roughnessMap?.dispose();
  candidate.bumpMap?.dispose();
  material.dispose();
}
