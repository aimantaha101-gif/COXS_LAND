import * as THREE from 'three';
import type { MutableRefObject } from 'react';
import { addCoxBazarMountainSector } from './coxBazarMountainSector';
import { createCoxBazarLootAnchors } from './coxBazarLootZones';
import { addBangladeshGroundVegetation } from './bangladeshGroundVegetation';
import { addSaintMartinStyleIslet } from './saintMartinIslet';
import { addCoxBazarCoastalDistrict } from './coxBazarCoastalDistrict';
import { applyGraphicsQuality, AdaptiveResolutionController } from './graphics/graphicsQuality';
import { createDetailedCoconutPalm } from './graphics/realisticVegetation';
import { createDetailedTerrainMaterial } from './graphics/materialLibrary';
import { createDetailedPlayerCharacter } from './graphics/characterRenderer';
import { createCoastalWaterMaterial } from './graphics/waterSurface';

export type GameInput = { x: number; y: number; run: boolean };

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

function terrainHeight(x: number, z: number) {
  const distance = Math.sqrt(x * x + z * z);
  const hills = Math.sin(x * 0.13) * 1.5 + Math.cos(z * 0.11) * 1.25 + Math.sin((x + z) * 0.08) * 0.8;
  const centerRise = Math.max(0, 1 - distance / 52) * 3.2;
  const ridgeA = 12 * Math.exp(-(((x + 13) / 15) ** 2 + ((z + 38) / 14) ** 2));
  const ridgeB = 16 * Math.exp(-(((x - 2) / 18) ** 2 + ((z + 43) / 16) ** 2));
  const ridgeC = 10 * Math.exp(-(((x - 17) / 14) ** 2 + ((z + 37) / 13) ** 2));
  if (z < -18 && x > -38 && x < 38 && z > -60) return Math.max(-0.4, -1.5 + hills + Math.max(ridgeA, ridgeB, ridgeC));
  return distance > 52 ? -4 : -1.5 + hills + centerRise;
}


function makeRock(scene: THREE.Scene, x: number, z: number, scale: number) {
  const rock = new THREE.Mesh(
    new THREE.IcosahedronGeometry(scale, 1),
    new THREE.MeshStandardMaterial({ color: 0x777d76, roughness: 0.94, metalness: 0.02 }),
  );
  rock.position.set(x, terrainHeight(x, z) + scale * 0.45, z);
  rock.rotation.set(Math.random(), Math.random(), Math.random());
  rock.castShadow = true;
  rock.receiveShadow = true;
  scene.add(rock);
}

export function createGame(host: HTMLDivElement, input: MutableRefObject<GameInput>) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x9bd5df);
  scene.fog = new THREE.Fog(0x9bd5df, 85, 190);

  const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 260);
  camera.position.set(0, 8, 12);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
    stencil: false,
    depth: true,
    preserveDrawingBuffer: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  host.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xd8f3ff, 0x58633e, 2.0));
  const sun = new THREE.DirectionalLight(0xffe2b4, 2.1);
  sun.position.set(-35, 55, 25);
  sun.castShadow = true;
  scene.add(sun);
  const graphicsProfile = applyGraphicsQuality(renderer, scene, sun, 'ULTRA');
  const adaptiveResolution = new AdaptiveResolutionController(renderer, graphicsProfile, host);

  const coastalWater = createCoastalWaterMaterial();
  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(260, 260, 180, 180),
    coastalWater.material,
  );
  water.rotation.x = -Math.PI / 2;
  water.position.y = -2.55;
  scene.add(water);

  const terrainGeometry = new THREE.PlaneGeometry(120, 120, 160, 160);
  terrainGeometry.rotateX(-Math.PI / 2);
  const positions = terrainGeometry.attributes.position as THREE.BufferAttribute;
  const colors: number[] = [];
  const sand = new THREE.Color(0xd9c18a);
  const grass = new THREE.Color(0x579451);
  const high = new THREE.Color(0x687b55);
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const z = positions.getZ(i);
    const d = Math.sqrt(x * x + z * z);
    const y = terrainHeight(x, z);
    positions.setY(i, y);
    const inMountainBelt = z < -18 && Math.abs(x) < 40;
    const color = inMountainBelt ? (y > 6 ? high : grass) : (d > 39 ? sand : (y > 2.1 ? high : grass));
    colors.push(color.r, color.g, color.b);
  }
  terrainGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  terrainGeometry.computeVertexNormals();
  const terrain = new THREE.Mesh(
    terrainGeometry,
    createDetailedTerrainMaterial(),
  );
  terrain.receiveShadow = true;
  scene.add(terrain);

  const coastalPalms: THREE.Group[] = [];
  for (let i = 0; i < 22; i++) {
    const angle = (i / 22) * Math.PI * 2 + 0.2;
    const radius = 28 + (i % 4) * 4;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    coastalPalms.push(createDetailedCoconutPalm(
      scene, x, z, terrainHeight(x, z), 0.72 + (i % 3) * 0.13, 900 + i,
    ));
  }
  for (let i = 0; i < 16; i++) {
    const angle = i * 2.399;
    const radius = 13 + (i % 5) * 5;
    makeRock(scene, Math.cos(angle) * radius, Math.sin(angle) * radius, 0.6 + (i % 3) * 0.28);
  }

  // Inland side: dense Cox's Bazar hill jungle, winding paved access road and elevated army camp.
  addCoxBazarMountainSector(scene, { terrainHeight });
  // Dense tourist-district scavenging and separate high-risk mountain-camp loot anchors.
  scene.userData.lootAnchors = createCoxBazarLootAnchors(terrainHeight);
  const groundVegetation = addBangladeshGroundVegetation(scene, terrainHeight);
  addSaintMartinStyleIslet(scene);
  const coastalDistrict = addCoxBazarCoastalDistrict(scene, terrainHeight, sun);

  const playerCharacter = createDetailedPlayerCharacter();
  const player = playerCharacter.root;
  const body = playerCharacter.torso;
  scene.add(player);

  const target = new THREE.Vector3(0, 1.5, 0);
  const cameraPosition = new THREE.Vector3();
  let yaw = 0;
  let previous = performance.now();
  let frame = 0;
  let alive = true;

  const resize = () => {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();

  const animate = (now: number) => {
    if (!alive) return;
    frame = requestAnimationFrame(animate);
    const delta = Math.min((now - previous) / 1000, 0.04);
    groundVegetation.update(now / 1000);
    coastalWater.update(now / 1000);
    coastalPalms.forEach((palm, index) => {
      const crown = palm.getObjectByName('palm-frond-crown');
      if (crown) crown.rotation.z = Math.sin(now * 0.00048 + index * 1.7) * 0.028;
    });
    coastalDistrict.update(now / 1000);
    previous = now;

    const moveX = input.current.x;
    const moveZ = input.current.y;
    const magnitude = Math.min(1, Math.hypot(moveX, moveZ));
    if (magnitude > 0.08) {
      const speed = input.current.run ? 10 : 5.2;
      const dx = moveX / Math.max(1, Math.hypot(moveX, moveZ));
      const dz = moveZ / Math.max(1, Math.hypot(moveX, moveZ));
      player.position.x += dx * speed * delta;
      player.position.z += dz * speed * delta;
      yaw = Math.atan2(dx, dz);
      player.rotation.y = yaw;
      body.position.y = 1.39 + Math.sin(now * 0.014) * 0.035 * magnitude;
    } else {
      body.position.y = THREE.MathUtils.damp(body.position.y, 1.39, 8, delta);
    }

    playerCharacter.update(now / 1000, magnitude > 0.08);

    const distance = Math.hypot(player.position.x, player.position.z);
    if (distance > 47) {
      player.position.x *= 47 / distance;
      player.position.z *= 47 / distance;
    }
    player.position.y = terrainHeight(player.position.x, player.position.z);

    target.set(player.position.x, player.position.y + 1.35, player.position.z);
    cameraPosition.set(player.position.x, player.position.y + 7, player.position.z + 10);
    camera.position.lerp(cameraPosition, 1 - Math.exp(-5 * delta));
    camera.lookAt(target);

    adaptiveResolution.update(delta * 1000, now);
    renderer.render(scene, camera);
  };
  frame = requestAnimationFrame(animate);

  return () => {
    alive = false;
    cancelAnimationFrame(frame);
    observer.disconnect();
    scene.traverse(object => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach(material => material.dispose());
      }
    });
    renderer.dispose();
    renderer.domElement.remove();
  };
}