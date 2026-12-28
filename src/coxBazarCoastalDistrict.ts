import * as THREE from 'three';

type TerrainHeight = (x: number, z: number) => number;

function makeSignTexture(lines: string[], bg: string, fg = '#fff8dc') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#d7c79b';
  ctx.lineWidth = 8;
  ctx.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = fg;
  ctx.font = 'bold 36px sans-serif';
  ctx.fillText(lines[0] ?? '', 256, 58, 470);
  ctx.font = 'bold 25px sans-serif';
  ctx.fillText(lines[1] ?? '', 256, 111, 470);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function addCoxBazarCoastalDistrict(scene: THREE.Scene, terrainHeight: TerrainHeight, sun: THREE.DirectionalLight) {
  const root = new THREE.Group();
  root.name = 'cox-bazar-coastal-town-street-and-beachfront';
  const asphalt = new THREE.MeshStandardMaterial({ color: 0x444744, roughness: 0.98 });
  const sidewalk = new THREE.MeshStandardMaterial({ color: 0xa9a18c, roughness: 1 });
  const curb = new THREE.MeshStandardMaterial({ color: 0xd0c9b4, roughness: 1 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x233b45, roughness: 0.32, metalness: 0.12 });
  const balcony = new THREE.MeshStandardMaterial({ color: 0xc8c4b6, roughness: 0.9 });
  const metal = new THREE.MeshStandardMaterial({ color: 0x333b3c, roughness: 0.85, metalness: 0.25 });
  const signFrame = new THREE.MeshStandardMaterial({ color: 0x3a3b37, roughness: 0.9 });
  const white = new THREE.MeshStandardMaterial({ color: 0xe6e0ce, roughness: 0.95 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x876440, roughness: 1 });
  const sand = new THREE.MeshStandardMaterial({ color: 0xcdb787, roughness: 1 });
  const umbrellaMat = new THREE.MeshStandardMaterial({ color: 0xd9d0b2, roughness: 0.95, side: THREE.DoubleSide });
  const buildingColors = [0xd4c6a9, 0xd2d4ca, 0xb9c4c0, 0xd7b9a8, 0xc7c1a8, 0xc5d0c9, 0xd8d0b9, 0xb9b7ac].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95 }));

  const addBox = (name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: THREE.Material, cast = true) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.name = name;
    mesh.position.set(x, y, z);
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    root.add(mesh);
    return mesh;
  };

  // Paved main Kolatoli-style connector road with continuous asphalt ribbon.
  const roadVertices: number[] = [];
  const roadIndices: number[] = [];
  const roadUvs: number[] = [];
  const roadSamples = 96;
  for (let i = 0; i <= roadSamples; i++) {
    const t = i / roadSamples;
    const x = -34 + t * 68;
    const z = 27.5 + Math.sin(t * Math.PI * 2) * 0.65;
    const y = terrainHeight(x, z) + 0.14;
    roadVertices.push(x, y, z - 3.35, x, y, z + 3.35);
    roadUvs.push(0, t * 16, 1, t * 16);
    if (i < roadSamples) {
      const a = i * 2;
      roadIndices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const roadGeo = new THREE.BufferGeometry();
  roadGeo.setAttribute('position', new THREE.Float32BufferAttribute(roadVertices, 3));
  roadGeo.setAttribute('uv', new THREE.Float32BufferAttribute(roadUvs, 2));
  roadGeo.setIndex(roadIndices);
  roadGeo.computeVertexNormals();
  const road = new THREE.Mesh(roadGeo, asphalt);
  road.name = 'paved-kolatoli-main-road';
  road.receiveShadow = true;
  root.add(road);

  // Sidewalks, curbs, drainage channels, broken lane markings and zebra crossing.
  for (const side of [-1, 1]) {
    const sidewalkGeo = new THREE.BoxGeometry(68, 0.22, 1.55);
    const walk = new THREE.Mesh(sidewalkGeo, sidewalk);
    walk.position.set(0, terrainHeight(0, 27.5 + side * 4.1) + 0.1, 27.5 + side * 4.35);
    walk.receiveShadow = true;
    root.add(walk);
    for (let x = -33; x <= 33; x += 3.2) {
      addBox('road-curb-stone', x, terrainHeight(x, 27.5 + side * 3.55) + 0.18, 27.5 + side * 3.55, 2.7, 0.18, 0.22, curb, false);
    }
    addBox('roadside-drain-channel', 0, terrainHeight(0, 27.5 + side * 5.25) + 0.04, 27.5 + side * 5.25, 68, 0.08, 0.35, metal, false);
  }
  for (let x = -31; x <= 31; x += 7) {
    const dash = addBox('faded-road-centre-dash', x, terrainHeight(x, 27.5) + 0.17, 27.5, 3.2, 0.025, 0.12, white, false);
  }
  for (let i = 0; i < 8; i++) {
    const stripe = addBox('zebra-crossing-stripe', -2.8 + i * 0.8, terrainHeight(0, 27.5) + 0.18, 27.5, 0.42, 0.025, 4.8, white, false);
  }

  // Streetlight poles with simple LED heads.
  for (let x = -30; x <= 30; x += 12) {
    for (const side of [-1, 1]) {
      const z = 27.5 + side * 5.4;
      const y = terrainHeight(x, z);
      addBox('coastal-streetlight-pole', x, y + 3.0, z, 0.13, 6, 0.13, metal);
      const arm = addBox('coastal-streetlight-arm', x + (side === 1 ? -0.65 : 0.65), y + 5.85, z, 1.4, 0.1, 0.12, metal);
      addBox('coastal-streetlight-head', x + (side === 1 ? -1.25 : 1.25), y + 5.7, z, 0.48, 0.12, 0.28, white, false);
    }
  }

  // Mid-rise hotel / restaurant frontage archetypes with distinct local facade rhythms.
  const buildings = [
    { x: -25, z: 17.2, w: 6.5, d: 6.2, floors: 4, color: 0, sign: ['পুষী হোটেল', 'POUSHEE HOTEL & RESTAURANT'], signBg: '#31566a' },
    { x: -17.3, z: 16.6, w: 6.8, d: 6.5, floors: 5, color: 1, sign: ['পালংকি', 'PALONGKI RESTAURANT'], signBg: '#6a3c2e' },
    { x: -8.9, z: 17.6, w: 7.2, d: 6.2, floors: 4, color: 2, sign: ['সি পয়েন্ট রিসোর্ট', 'SEA POINT RESORT'], signBg: '#28656b' },
    { x: 0.1, z: 16.8, w: 7.5, d: 6.6, floors: 5, color: 3, sign: ['শালিক রেস্টুরেন্ট', 'SHALIK RESTAURANT'], signBg: '#7b4a25' },
    { x: 9.2, z: 17.2, w: 7.0, d: 6.1, floors: 4, color: 4, sign: ['হোটেল সি ভিউ', 'HOTEL SEA VIEW'], signBg: '#375e70' },
    { x: 17.7, z: 16.7, w: 6.5, d: 6.4, floors: 5, color: 5, sign: ['কক্স বিচ রিসোর্ট', 'COX BEACH RESORT'], signBg: '#4d5941' },
    { x: 26, z: 17.5, w: 6.1, d: 6.1, floors: 4, color: 6, sign: ['সমুদ্র বাজার', 'SEA BEACH MARKET'], signBg: '#6d493b' },
  ];

  buildings.forEach((b, index) => {
    const ground = terrainHeight(b.x, b.z);
    const floorHeight = 2.75;
    const totalHeight = b.floors * floorHeight;
    addBox(`cox-hotel-${index + 1}-main-structure`, b.x, ground + totalHeight / 2, b.z, b.w, totalHeight, b.d, buildingColors[b.color]);
    addBox(`cox-hotel-${index + 1}-roof-slab`, b.x, ground + totalHeight + 0.18, b.z, b.w + 0.35, 0.36, b.d + 0.35, white);
    // Facade floor bands and balcony rhythm.
    for (let floor = 0; floor < b.floors; floor++) {
      const y = ground + 1.35 + floor * floorHeight;
      addBox('hotel-balcony-slab', b.x, y, b.z + b.d / 2 + 0.28, b.w * 0.82, 0.16, 0.62, balcony, false);
      addBox('hotel-balcony-front-rail', b.x, y + 0.5, b.z + b.d / 2 + 0.56, b.w * 0.82, 0.08, 0.08, metal, false);
      for (let wx = -1; wx <= 1; wx++) {
        const window = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.05, 0.08), glass);
        window.position.set(b.x + wx * b.w * 0.27, y + 0.72, b.z + b.d / 2 + 0.08);
        root.add(window);
      }
      // AC outdoor units and balcony columns add the crowded coastal facade feel.
      if (floor % 2 === 0) {
        addBox('hotel-air-conditioner-outdoor-unit', b.x + b.w * 0.38, y + 0.7, b.z + b.d / 2 + 0.22, 0.52, 0.38, 0.32, white, false);
      }
    }
    // Ground-floor shutter/shopfront and entrance.
    addBox('hotel-shopfront-shadow', b.x, ground + 1.2, b.z + b.d / 2 + 0.09, b.w * 0.72, 2.1, 0.1, glass, false);
    addBox('hotel-shopfront-awning', b.x, ground + 2.55, b.z + b.d / 2 + 0.42, b.w * 0.9, 0.18, 0.75, b.color % 2 ? balcony : white);
    // Signboard with Bengali and English lines, mounted to street-facing facade.
    const signMaterial = new THREE.MeshStandardMaterial({ map: makeSignTexture(b.sign, b.signBg), roughness: 0.85, side: THREE.DoubleSide });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(b.w * 0.9, 1.15), signMaterial);
    sign.name = `bilingual-signboard-${index + 1}`;
    sign.position.set(b.x, ground + 2.95, b.z + b.d / 2 + 0.16);
    root.add(sign);
    const signBack = addBox('signboard-metal-frame', b.x, ground + 2.95, b.z + b.d / 2 + 0.1, b.w * 0.94, 1.24, 0.12, signFrame, false);
    signBack.position.z -= 0.06;
    sign.position.z += 0.08;
    // Rooftop water tank and utility clutter.
    addBox('hotel-rooftop-water-tank-base', b.x + b.w * 0.28, ground + totalHeight + 0.75, b.z - b.d * 0.18, 1.4, 0.65, 1.2, metal);
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 1.15, 10), new THREE.MeshStandardMaterial({ color: 0x52636a, roughness: 0.9 }));
    tank.position.set(b.x + b.w * 0.28, ground + totalHeight + 1.6, b.z - b.d * 0.18);
    root.add(tank);
    for (let i = 0; i < 3; i++) addBox('rooftop-utility-pipe', b.x - b.w * 0.3 + i * 0.35, ground + totalHeight + 0.5, b.z + b.d * 0.25, 0.08, 0.9, 0.08, metal, false);
  });


  // Dolphin Mor / Kolatoli Square signature roundabout and marine-animal fountain.
  const squareX = -31.2;
  const squareZ = 27.5;
  const squareY = terrainHeight(squareX, squareZ) + 0.16;
  const roundaboutBase = new THREE.Mesh(new THREE.CylinderGeometry(4.0, 4.2, 0.42, 32), curb);
  roundaboutBase.name = 'dolphin-mor-circular-traffic-island';
  roundaboutBase.position.set(squareX, squareY, squareZ);
  roundaboutBase.receiveShadow = true;
  root.add(roundaboutBase);
  const fountainRock = new THREE.Mesh(new THREE.DodecahedronGeometry(2.35, 1), new THREE.MeshStandardMaterial({ color: 0x8c887a, roughness: 1, flatShading: true }));
  fountainRock.position.set(squareX, squareY + 1.15, squareZ);
  fountainRock.scale.set(1.25, 0.72, 1.1);
  fountainRock.castShadow = true;
  root.add(fountainRock);
  const marineStone = new THREE.MeshStandardMaterial({ color: 0x477e91, roughness: 0.75, metalness: 0.08 });
  const marineLight = new THREE.MeshStandardMaterial({ color: 0xb2c2c0, roughness: 0.82 });
  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2 - 0.4;
    const fish = new THREE.Group();
    fish.position.set(squareX + Math.cos(angle) * 0.55, squareY + 2.35 + (i % 2) * 0.18, squareZ + Math.sin(angle) * 0.55);
    fish.rotation.y = angle;
    fish.rotation.z = -0.22 - (i % 2) * 0.12;
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), marineStone);
    body.scale.set(1.75, 0.72, 0.68);
    fish.add(body);
    const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.85, 5), marineLight);
    dorsal.position.set(-0.05, 0.52, 0);
    dorsal.rotation.z = -0.18;
    fish.add(dorsal);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.9, 5), marineStone);
    tail.position.set(-1.0, 0.05, 0);
    tail.rotation.z = Math.PI / 2;
    fish.add(tail);
    const sideFin = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.58, 5), marineLight);
    sideFin.position.set(0.05, -0.18, 0.4);
    sideFin.rotation.x = Math.PI / 2;
    fish.add(sideFin);
    fish.traverse(object => { if (object instanceof THREE.Mesh) object.castShadow = true; });
    root.add(fish);
  }
  const fountainRing = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.055, 6, 36), marineLight);
  fountainRing.position.set(squareX, squareY + 0.65, squareZ);
  fountainRing.rotation.x = Math.PI / 2;
  root.add(fountainRing);
  const squareSign = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.85), new THREE.MeshStandardMaterial({ map: makeSignTexture(['ডলফিন মোড়', 'DOLPHIN MOR • KOLATOLI'], '#245a78'), side: THREE.DoubleSide }));
  squareSign.position.set(squareX, squareY + 4.0, squareZ + 3.7);
  root.add(squareSign);

  // Police box and clearly readable bilingual road sign.
  const policeX = 31.5;
  const policeZ = 23.5;
  const policeY = terrainHeight(policeX, policeZ);
  addBox('police-box-small-building', policeX, policeY + 1.25, policeZ, 3.6, 2.5, 3.0, new THREE.MeshStandardMaterial({ color: 0xd7d6c8, roughness: 0.95 }));
  addBox('police-box-blue-trim', policeX, policeY + 2.3, policeZ + 1.55, 3.6, 0.25, 0.16, new THREE.MeshStandardMaterial({ color: 0x245a7a }));
  const policeSign = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 0.65), new THREE.MeshStandardMaterial({ map: makeSignTexture(['পুলিশ বক্স', 'POLICE BOX'], '#214d6b'), side: THREE.DoubleSide }));
  policeSign.position.set(policeX, policeY + 2.55, policeZ + 1.62);
  root.add(policeSign);

  // Direction sign at the junction approach.
  const signPole = addBox('coastal-direction-sign-pole', 29.5, terrainHeight(29.5, 29) + 2.1, 29, 0.12, 4.2, 0.12, metal);
  const directionSign = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.1), new THREE.MeshStandardMaterial({ map: makeSignTexture(['ডলফিন মোড় • কলাতলী', 'DOLPHIN MOR • KOLATOLI'], '#27604a'), side: THREE.DoubleSide }));
  directionSign.position.set(29.5, terrainHeight(29.5, 29) + 4.0, 29.05);
  root.add(directionSign);

  // Static abandoned vehicles: dusty, intact shells; no moving traffic or active occupants.
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x1d201e, roughness: 1 });
  const vehicleGlass = new THREE.MeshStandardMaterial({ color: 0x293d43, roughness: 0.4, metalness: 0.08 });
  const vehicleBody = [0x77715f, 0x6b746f, 0x8a7658, 0x59666a].map(color => new THREE.MeshStandardMaterial({ color, roughness: 0.95 }));
  const addVehicle = (type: 'car' | 'jeep' | 'bus' | 'cng', x: number, z: number, rotation = 0, index = 0) => {
    const vehicle = new THREE.Group();
    vehicle.name = `abandoned-static-${type}-${index}`;
    const length = type === 'bus' ? 8.4 : type === 'cng' ? 2.4 : 3.8;
    const width = type === 'bus' ? 2.3 : type === 'cng' ? 1.45 : 1.9;
    const height = type === 'bus' ? 2.7 : type === 'cng' ? 1.7 : 1.5;
    const body = new THREE.Mesh(new THREE.BoxGeometry(length, height * 0.56, width), vehicleBody[index % vehicleBody.length]);
    body.position.y = height * 0.42;
    body.castShadow = true;
    vehicle.add(body);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(length * (type === 'bus' ? 0.72 : 0.58), height * 0.55, width * 0.9), vehicleGlass);
    cabin.position.set(-length * 0.03, height * 0.88, 0);
    vehicle.add(cabin);
    const wheelCount = type === 'bus' ? 6 : 4;
    for (let i = 0; i < wheelCount; i++) {
      const wx = wheelCount === 6 ? -length * 0.36 + i * length * 0.145 : (i < 2 ? -1 : 1) * length * 0.29;
      const wz = (i % 2 === 0 ? -1 : 1) * width * 0.48;
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(type === 'bus' ? 0.48 : 0.38, type === 'bus' ? 0.48 : 0.38, 0.22, 10), wheelMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, 0.32, wz);
      vehicle.add(wheel);
    }
    if (type === 'cng') {
      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 1.3), new THREE.MeshStandardMaterial({ color: 0x366d4c, roughness: 1 }));
      roof.position.y = 1.45;
      vehicle.add(roof);
    }
    vehicle.position.set(x, terrainHeight(x, z) + 0.08, z);
    vehicle.rotation.y = rotation;
    root.add(vehicle);
  };
  addVehicle('bus', -23, 31.2, 0.04, 1);
  addVehicle('jeep', -12.5, 32.1, -0.08, 2);
  addVehicle('car', 11.5, 32.0, 0.1, 3);
  addVehicle('cng', 22.5, 31.6, -0.12, 4);
  addVehicle('car', 27.2, 20.8, Math.PI / 2, 5);

  // Sea-facing public benches and reclining beach loungers.
  const addBench = (x: number, z: number) => {
    const bench = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.13, 0.55), wood);
    seat.position.y = 0.55;
    bench.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.12, 0.65), wood);
    back.position.set(0, 1.05, -0.22);
    back.rotation.x = -0.18;
    bench.add(back);
    for (const px of [-0.78, 0.78]) {
      for (const pz of [-0.16, 0.16]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.58, 0.12), metal);
        leg.position.set(px, 0.28, pz);
        bench.add(leg);
      }
    }
    bench.position.set(x, terrainHeight(x, z) + 0.06, z);
    bench.rotation.y = Math.PI;
    root.add(bench);
  };
  const addLounger = (x: number, z: number, rotation = 0) => {
    const chair = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.1, 1.85), white);
    frame.position.y = 0.38;
    chair.add(frame);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.1, 1.0), new THREE.MeshStandardMaterial({ color: 0xe7e0cc, roughness: 1 }));
    back.position.set(0, 0.68, -0.48);
    back.rotation.x = -0.42;
    chair.add(back);
    for (const px of [-0.3, 0.3]) {
      for (const pz of [-0.68, 0.68]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.48, 5), metal);
        leg.position.set(px, 0.2, pz);
        chair.add(leg);
      }
    }
    chair.position.set(x, terrainHeight(x, z) + 0.05, z);
    chair.rotation.y = rotation;
    root.add(chair);
  };
  [-17, -10, -3, 4, 11, 18].forEach((x, i) => addLounger(x, 39 + (i % 2) * 1.6, (i % 2 ? 0.1 : -0.1)));
  addBench(-21, 40.5);
  addBench(-7, 42);
  addBench(8, 41.5);
  addBench(22, 40.2);

  // Simple shaded beach umbrellas.
  for (const [x, z] of [[-14, 37], [2, 37.8], [15, 38.2]]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 2.6, 6), wood);
    pole.position.set(x, terrainHeight(x, z) + 1.3, z);
    root.add(pole);
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.65, 0.62, 8), umbrellaMat);
    canopy.position.set(x, terrainHeight(x, z) + 2.75, z);
    canopy.rotation.y = Math.PI / 8;
    root.add(canopy);
  }


  // Jhau Bon / Casuarina coastal grove: narrow dark trunks and fine drooping needle-like sprays.
  const jhauBark = new THREE.MeshStandardMaterial({ color: 0x554235, roughness: 1 });
  const jhauNeedles = new THREE.MeshStandardMaterial({ color: 0x315b3b, roughness: 1 });
  const jhauNeedlesLight = new THREE.MeshStandardMaterial({ color: 0x477348, roughness: 1 });
  const jhauPositions = [-18, -13.5, -9, -4.5, 0, 4.5, 9, 13.5, 18].map((x, i) => ({
    x,
    z: 43.2 + Math.sin(i * 1.7) * 1.15,
    scale: 0.82 + (i % 4) * 0.12,
  }));
  const jhauTrunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.22, 0.38, 7.4, 7), jhauBark, jhauPositions.length);
  jhauTrunks.name = 'casuarina-jhau-grove-trunks';
  const jhauSprays = new THREE.InstancedMesh(new THREE.ConeGeometry(0.2, 2.55, 5), jhauNeedles, jhauPositions.length * 14);
  jhauSprays.name = 'casuarina-jhau-fine-needle-canopy';
  const jhauSpraysLight = new THREE.InstancedMesh(new THREE.ConeGeometry(0.11, 1.55, 4), jhauNeedlesLight, jhauPositions.length * 14);
  jhauSpraysLight.name = 'casuarina-jhau-fine-secondary-foliage';
  const jhauDummy = new THREE.Object3D();
  const upAxis = new THREE.Vector3(0, 1, 0);
  const branchDirection = new THREE.Vector3();
  let sprayIndex = 0;
  jhauPositions.forEach((tree, treeIndex) => {
    const baseY = terrainHeight(tree.x, tree.z);
    jhauDummy.position.set(tree.x, baseY + 3.7 * tree.scale, tree.z);
    jhauDummy.rotation.set(0, treeIndex * 0.3, (treeIndex % 2 ? 0.035 : -0.025));
    jhauDummy.scale.set(tree.scale, tree.scale, tree.scale);
    jhauDummy.updateMatrix();
    jhauTrunks.setMatrixAt(treeIndex, jhauDummy.matrix);
    for (let branch = 0; branch < 14; branch++) {
      const angle = (branch / 14) * Math.PI * 2 + treeIndex * 0.4;
      const layer = branch % 4;
      const radius = 0.55 + (layer / 4) * 0.95;
      const height = 6.25 - (layer / 4) * 2.7;
      branchDirection.set(Math.cos(angle) * 0.7, -0.72, Math.sin(angle) * 0.7).normalize();
      jhauDummy.position.set(tree.x + Math.cos(angle) * radius * tree.scale, baseY + height * tree.scale, tree.z + Math.sin(angle) * radius * tree.scale);
      jhauDummy.quaternion.setFromUnitVectors(upAxis, branchDirection);
      jhauDummy.scale.set(tree.scale, tree.scale * (0.92 + (branch % 3) * 0.12), tree.scale);
      jhauDummy.updateMatrix();
      jhauSprays.setMatrixAt(sprayIndex, jhauDummy.matrix);
      jhauDummy.position.addScaledVector(branchDirection, -0.18 * tree.scale);
      jhauDummy.scale.set(tree.scale * 0.8, tree.scale * 0.9, tree.scale * 0.8);
      jhauDummy.updateMatrix();
      jhauSpraysLight.setMatrixAt(sprayIndex, jhauDummy.matrix);
      sprayIndex++;
    }
  });
  jhauTrunks.castShadow = true;
  jhauSprays.castShadow = false;
  jhauSpraysLight.castShadow = false;
  root.add(jhauTrunks, jhauSprays, jhauSpraysLight);

  // Procedural soft tropical cloud banks; cheap layered puffs, not volumetric ray marching.
  const cloudRoot = new THREE.Group();
  cloudRoot.name = 'procedural-coastal-cloud-layers';
  const cloudWhite = new THREE.MeshStandardMaterial({ color: 0xf2f4f1, roughness: 1, transparent: true, opacity: 0.84, depthWrite: false });
  const cloudShadow = new THREE.MeshStandardMaterial({ color: 0xbac7c9, roughness: 1, transparent: true, opacity: 0.34, depthWrite: false });
  for (let c = 0; c < 16; c++) {
    const cloud = new THREE.Group();
    const baseX = -95 + (c % 8) * 27;
    const baseZ = -85 + Math.floor(c / 8) * 115;
    const baseY = 27 + (c % 4) * 3;
    for (let puff = 0; puff < 5; puff++) {
      const radius = 3.2 + ((c + puff) % 3) * 1.1;
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(radius, 8, 6), puff % 3 === 0 ? cloudShadow : cloudWhite);
      sphere.position.set((puff - 2) * 2.6, Math.sin(puff * 1.2) * 1.3, Math.cos(puff * 1.7) * 1.4);
      sphere.scale.set(1.35, 0.68 + (puff % 2) * 0.15, 0.9);
      cloud.add(sphere);
    }
    cloud.position.set(baseX, baseY, baseZ);
    cloud.userData.baseX = baseX;
    cloud.userData.baseZ = baseZ;
    cloudRoot.add(cloud);
  }
  scene.add(cloudRoot);
  const sunDisc = new THREE.Mesh(new THREE.SphereGeometry(2.6, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffe2a5 }));
  sunDisc.name = 'visible-moving-sun-disc';
  const sunHalo = new THREE.Mesh(new THREE.SphereGeometry(4.2, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffdca0, transparent: true, opacity: 0.18, depthWrite: false }));
  sunHalo.name = 'visible-sun-soft-halo';
  const moonDisc = new THREE.Mesh(new THREE.SphereGeometry(1.55, 14, 10), new THREE.MeshBasicMaterial({ color: 0xcbd9ec }));
  moonDisc.name = 'night-moon-disc';
  scene.add(sunHalo, sunDisc, moonDisc);
  const nightColor = new THREE.Color(0x101d35);
  const dayColor = new THREE.Color(0x8dc9e3);
  const sunsetColor = new THREE.Color(0xe99a68);
  const skyColor = new THREE.Color(0x8dc9e3);
  const warmSun = new THREE.Color(0xffd3a0);
  const brightSun = new THREE.Color(0xfff1d2);

  scene.add(root);
  return {
    root,
    update(elapsedSeconds: number) {
      const cycle = (elapsedSeconds % 900) / 900;
      const angle = cycle * Math.PI * 2 - Math.PI / 2;
      const daylight = Math.max(0, Math.sin(angle));
      const twilight = Math.max(0, 1 - Math.abs(Math.sin(angle)) * 5);
      skyColor.copy(nightColor).lerp(dayColor, Math.pow(daylight, 0.55));
      if (twilight > 0.12) skyColor.lerp(sunsetColor, twilight * 0.48);
      scene.background = skyColor;
      if (scene.fog instanceof THREE.Fog) scene.fog.color.copy(skyColor);
      sun.position.set(Math.cos(angle) * 48, Math.max(-8, Math.sin(angle) * 58), 25);
      sunDisc.position.copy(sun.position).multiplyScalar(1.62);
      sunHalo.position.copy(sunDisc.position);
      moonDisc.position.copy(sun.position).multiplyScalar(-1.55);
      sunDisc.visible = daylight > 0.01;
      sunHalo.visible = daylight > 0.01;
      moonDisc.visible = daylight < 0.05;
      sun.intensity = 0.08 + daylight * 2.0 + twilight * 0.22;
      sun.color.copy(warmSun).lerp(brightSun, daylight);
      cloudRoot.children.forEach((cloud, index) => {
        const baseX = Number(cloud.userData.baseX ?? cloud.position.x);
        cloud.position.x = ((baseX + elapsedSeconds * (0.32 + (index % 3) * 0.06) + 112) % 224) - 112;
        cloud.position.z = Number(cloud.userData.baseZ ?? cloud.position.z) + Math.sin(elapsedSeconds * 0.025 + index) * 0.35;
      });
    },
  };
}
