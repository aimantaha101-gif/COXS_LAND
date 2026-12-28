import * as THREE from 'three';
import type { MutableRefObject } from 'react';
import { addCoxBazarMountainSector } from './coxBazarMountainSector';
import { createCoxBazarLootAnchors } from './coxBazarLootZones';
import { addBangladeshGroundVegetation } from './bangladeshGroundVegetation';
import { addSaintMartinStyleIslet } from './saintMartinIslet';
import { addCoxBazarCoastalDistrict } from './coxBazarCoastalDistrict';
import { applyGraphicsQuality, AdaptiveResolutionController, GRAPHICS_PROFILES } from './graphics/graphicsQuality';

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

function makePalm(scene: THREE.Scene, x: number, z: number, scale: number) {
  const group = new THREE.Group();
  group.position.set(x, terrainHeight(x, z), z);
  group.scale.setScalar(scale);
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.38, 5.5, 7),
    new THREE.MeshStandardMaterial({ color: 0x79502e, roughness: 1 }),
  );
  trunk.position.y = 2.7;
  trunk.rotation.z = -0.08;
  trunk.castShadow = true;
  group.add(trunk);

  const crown = new THREE.Group();
  crown.position.y = 5.35;
  for (let i = 0; i < 7; i++) {
    const leaf = new THREE.Mesh(
      new THREE.ConeGeometry(0.48, 4.6, 5),
      new THREE.MeshStandardMaterial({ color: i % 2 ? 0x287d45 : 0x399653, roughness: 0.95 }),
    );
    leaf.position.y = -0.55;
    leaf.rotation.z = Math.PI / 2.25;
    leaf.rotation.y = (i / 7) * Math.PI * 2;
    leaf.scale.set(0.55, 1, 0.28);
    leaf.rotateZ(-0.38);
    leaf.castShadow = true;
    crown.add(leaf);
  }
  group.add(crown);
  scene.add(group);
}

function makeRock(scene: THREE.Scene, x: number, z: number, scale: number) {
  const rock = new THREE.Mesh(
    new THREE.DodecahedronGeometry(scale, 0),
    new THREE.MeshStandardMaterial({ color: 0x777d76, roughness: 1, flatShading: true }),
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
  const graphicsProfile = applyGraphicsQuality(renderer, scene, sun, 'HIGH');
  const adaptiveResolution = new AdaptiveResolutionController(renderer, graphicsProfile, host);

  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(260, 260),
    new THREE.MeshStandardMaterial({ color: 0x258fa8, roughness: 0.28, metalness: 0.08 }),
  );
  water.rotation.x = -Math.PI / 2;
  water.position.y = -2.55;
  scene.add(water);

  const terrainGeometry = new THREE.PlaneGeometry(120, 120, 90, 90);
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
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true }),
  );
  terrain.receiveShadow = true;
  scene.add(terrain);

  for (let i = 0; i < 22; i++) {
    const angle = (i / 22) * Math.PI * 2 + 0.2;
    const radius = 28 + (i % 4) * 4;
    makePalm(scene, Math.cos(angle) * radius, Math.sin(angle) * radius, 0.72 + (i % 3) * 0.13);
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

  const player = new THREE.Group();
  const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0x315d79, roughness: 0.82 });
  const skinMaterial = new THREE.MeshStandardMaterial({ color: 0xc98e69, roughness: 0.9 });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 0.9, 4, 8), bodyMaterial);
  body.position.y = 1.05;
  body.castShadow = true;
  player.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 8), skinMaterial);
  head.position.y = 2.12;
  head.castShadow = true;
  player.add(head);
  const pack = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.72, 0.28),
    new THREE.MeshStandardMaterial({ color: 0x8b633a, roughness: 1 }),
  );
  pack.position.set(0, 1.12, 0.52);
  player.add(pack);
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
      body.position.y = 1.05 + Math.sin(now * 0.014) * 0.07 * magnitude;
    } else {
      body.position.y = THREE.MathUtils.damp(body.position.y, 1.05, 8, delta);
    }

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