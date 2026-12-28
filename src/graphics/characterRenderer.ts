import * as THREE from 'three';
import { createDetailedSkinMaterial } from './materialLibrary';

export interface DetailedPlayerCharacter {
  root: THREE.Group;
  torso: THREE.Mesh;
  update(timeSeconds: number, moving: boolean): void;
}

const skin = createDetailedSkinMaterial();
const skinShadow = new THREE.MeshStandardMaterial({ color: 0x8c563f, roughness: 0.9 });
const shirt = new THREE.MeshStandardMaterial({ color: 0x315d79, roughness: 0.88 });
const shirtDark = new THREE.MeshStandardMaterial({ color: 0x203f53, roughness: 0.92 });
const trousers = new THREE.MeshStandardMaterial({ color: 0x454c3d, roughness: 0.96 });
const boots = new THREE.MeshStandardMaterial({ color: 0x292a26, roughness: 0.98 });
const hair = new THREE.MeshStandardMaterial({ color: 0x211c19, roughness: 0.96 });
const nail = new THREE.MeshStandardMaterial({ color: 0xc9957e, roughness: 0.55 });
const packMaterial = new THREE.MeshStandardMaterial({ color: 0x80603d, roughness: 0.98 });

function addCapsuleBetween(parent: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3, radius: number, material: THREE.Material, radial = 10): THREE.Mesh {
  const delta = new THREE.Vector3().subVectors(b, a);
  const mesh = new THREE.Mesh(
    new THREE.CapsuleGeometry(radius, Math.max(0.05, delta.length() - radius * 2), 5, radial),
    material,
  );
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addArmHair(forearm: THREE.Group, seed: number): void {
  let state = seed >>> 0;
  const random = () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const positions: number[] = [];
  const count = 180;
  for (let i = 0; i < count; i++) {
    const angle = random() * Math.PI * 2;
    const y = -0.17 + random() * 0.32;
    const radius = 0.074;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const length = 0.018 + random() * 0.035;
    positions.push(x, y, z, x + Math.cos(angle) * length * 0.28, y + length, z + Math.sin(angle) * length * 0.28);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const strands = new THREE.LineSegments(
    geometry,
    new THREE.LineBasicMaterial({ color: 0x493126, transparent: true, opacity: 0.62 }),
  );
  strands.name = 'fine-forearm-hair-strands';
  forearm.add(strands);
}

function addHand(parent: THREE.Object3D, side: number): void {
  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.105, 14, 12), skin);
  palm.scale.set(0.82, 0.7, 1.2);
  palm.position.set(side * 0.01, -0.07, 0);
  palm.castShadow = true;
  parent.add(palm);

  const fingerLengths = [0.105, 0.13, 0.12, 0.095];
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.043;
    const length = fingerLengths[i];
    const finger = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, length, 3, 8), skin);
    finger.position.set(x, -0.16 - length * 0.38, 0.005);
    finger.rotation.z = (i - 1.5) * 0.045;
    finger.castShadow = true;
    parent.add(finger);
    const nailPlate = new THREE.Mesh(new THREE.BoxGeometry(0.021, 0.008, 0.026), nail);
    nailPlate.position.set(x, -0.16 - length * 0.82, 0.021);
    parent.add(nailPlate);
  }
  const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.09, 3, 8), skin);
  thumb.position.set(side * 0.105, -0.09, 0.015);
  thumb.rotation.z = -side * 0.72;
  thumb.castShadow = true;
  parent.add(thumb);
  const thumbNail = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.008, 0.026), nail);
  thumbNail.position.set(side * 0.145, -0.145, 0.027);
  parent.add(thumbNail);
}

export function createDetailedPlayerCharacter(): DetailedPlayerCharacter {
  const root = new THREE.Group();
  root.name = 'coxs-land-detailed-player-character';

  const hips = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.34, 0.3), trousers);
  hips.position.y = 0.91;
  hips.castShadow = true;
  root.add(hips);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.31, 0.48, 7, 14), shirt);
  torso.position.y = 1.39;
  torso.scale.set(1, 1.0, 0.78);
  torso.castShadow = true;
  torso.receiveShadow = true;
  root.add(torso);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 8, 18), shirtDark);
  collar.position.set(0, 1.69, 0.015);
  collar.rotation.x = Math.PI / 2;
  root.add(collar);

  // Two articulated legs, knee joints and rugged boots.
  for (const side of [-1, 1]) {
    const hip = new THREE.Vector3(side * 0.14, 0.83, 0);
    const knee = new THREE.Vector3(side * 0.16, 0.48, 0.015);
    const ankle = new THREE.Vector3(side * 0.17, 0.17, 0);
    addCapsuleBetween(root, hip, knee, 0.115, trousers, 10);
    addCapsuleBetween(root, knee, ankle, 0.09, trousers, 10);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.15, 0.34), boots);
    boot.position.set(side * 0.17, 0.085, 0.075);
    boot.castShadow = true;
    root.add(boot);
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.205, 0.035, 0.35), shirtDark);
    sole.position.set(side * 0.17, 0.025, 0.08);
    root.add(sole);
  }

  // Neck, ears and anatomically separated head features.
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.12, 0.22, 12), skin);
  neck.position.y = 1.83;
  root.add(neck);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.285, 24, 20), skin);
  head.position.set(0, 2.12, 0.015);
  head.scale.set(0.92, 1.12, 0.92);
  head.castShadow = true;
  root.add(head);
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), skin);
    ear.position.set(side * 0.27, 2.13, 0.005);
    ear.scale.set(0.5, 0.9, 0.65);
    root.add(ear);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.027, 10, 8), hair);
    eye.position.set(side * 0.105, 2.16, 0.263);
    root.add(eye);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.018, 0.025), hair);
    brow.position.set(side * 0.105, 2.205, 0.255);
    root.add(brow);
  }
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), skinShadow);
  nose.position.set(0, 2.105, 0.285);
  nose.scale.set(0.72, 1.0, 0.72);
  root.add(nose);
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.29, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.52), hair);
  hairCap.position.set(0, 2.19, -0.015);
  hairCap.scale.set(1.0, 0.8, 1.0);
  root.add(hairCap);

  // Arms are separate upper-arm/forearm segments with palms and individual fingers.
  const armGroups: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Vector3(side * 0.32, 1.57, 0);
    const elbow = new THREE.Vector3(side * 0.48, 1.19, 0.025);
    const wrist = new THREE.Vector3(side * 0.51, 0.91, 0.07);
    addCapsuleBetween(root, shoulder, elbow, 0.105, shirt, 10);
    const forearm = new THREE.Group();
    forearm.position.copy(elbow);
    const forearmMesh = addCapsuleBetween(forearm, new THREE.Vector3(0, 0, 0), wrist.clone().sub(elbow), 0.078, skin, 10);
    forearmMesh.position.y = forearmMesh.position.y;
    addArmHair(forearm, side > 0 ? 481 : 982);
    const hand = new THREE.Group();
    hand.position.copy(wrist.clone().sub(elbow));
    addHand(hand, side);
    forearm.add(hand);
    root.add(forearm);
    armGroups.push(forearm);
  }

  // Backpack with padded body, flap, side pockets and shoulder straps.
  const backpack = new THREE.Group();
  backpack.position.set(0, 1.35, -0.28);
  const packBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.62, 0.24), packMaterial);
  packBody.castShadow = true;
  backpack.add(packBody);
  const flap = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.16, 0.26), shirtDark);
  flap.position.set(0, 0.22, 0.015);
  backpack.add(flap);
  for (const side of [-1, 1]) {
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.24, 0.13), packMaterial);
    pocket.position.set(side * 0.25, -0.05, 0.015);
    backpack.add(pocket);
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.55, 0.055), packMaterial);
    strap.position.set(side * 0.19, 0.01, 0.15);
    strap.rotation.z = -side * 0.13;
    backpack.add(strap);
  }
  root.add(backpack);

  root.traverse(object => {
    if (object instanceof THREE.Mesh) object.receiveShadow = true;
  });

  return {
    root,
    torso,
    update(timeSeconds: number, moving: boolean) {
      const gait = moving ? Math.sin(timeSeconds * 11) : 0;
      torso.position.y = 1.39 + (moving ? Math.abs(gait) * 0.025 : 0);
      armGroups.forEach((arm, index) => {
        const sign = index === 0 ? -1 : 1;
        arm.rotation.x = moving ? gait * 0.12 * sign : 0;
      });
    },
  };
}
