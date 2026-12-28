import * as THREE from 'three';

export type CoxBazarLootAnchor = {
  id: string;
  poi: 'hotel' | 'restaurant' | 'market' | 'police-box' | 'bus-stop' | 'garage' | 'beach-kiosk' | 'army-camp';
  position: THREE.Vector3;
  category: 'general' | 'food-water' | 'medical' | 'tools' | 'weapons' | 'ammo' | 'fuel-repair';
  tierWeights: readonly [number, number, number, number];
  risk: 'low' | 'medium' | 'high';
};

/**
 * Authored loot sockets for the Cox's Bazar tourist district and mountain camp.
 * These are spawn anchors, not loot items; the inventory/interaction system binds
 * to them later. Coordinates are a first playable blockout and must be aligned
 * with the final building interiors and road layout before release.
 */
export function createCoxBazarLootAnchors(terrainHeight: (x: number, z: number) => number): CoxBazarLootAnchor[] {
  const definitions: Array<Omit<CoxBazarLootAnchor, 'position'> & { x: number; z: number }> = [
    { id: 'hotel-lobby-01', poi: 'hotel', x: -17, z: 22, category: 'general', tierWeights: [58, 29, 11, 2], risk: 'medium' },
    { id: 'hotel-room-wing-01', poi: 'hotel', x: -13, z: 25, category: 'general', tierWeights: [62, 26, 10, 2], risk: 'medium' },
    { id: 'hotel-storage-01', poi: 'hotel', x: -10, z: 28, category: 'tools', tierWeights: [48, 32, 16, 4], risk: 'medium' },
    { id: 'hotel-medical-room-01', poi: 'hotel', x: -8, z: 24, category: 'medical', tierWeights: [45, 35, 16, 4], risk: 'medium' },
    { id: 'restaurant-kitchen-01', poi: 'restaurant', x: -3, z: 30, category: 'food-water', tierWeights: [66, 24, 8, 2], risk: 'low' },
    { id: 'restaurant-store-01', poi: 'restaurant', x: 1, z: 32, category: 'food-water', tierWeights: [58, 28, 11, 3], risk: 'low' },
    { id: 'restaurant-office-01', poi: 'restaurant', x: 4, z: 28, category: 'general', tierWeights: [52, 30, 15, 3], risk: 'medium' },
    { id: 'market-stall-row-01', poi: 'market', x: 9, z: 33, category: 'general', tierWeights: [56, 29, 12, 3], risk: 'low' },
    { id: 'market-storage-01', poi: 'market', x: 13, z: 35, category: 'tools', tierWeights: [45, 33, 17, 5], risk: 'medium' },
    { id: 'market-clinic-shop-01', poi: 'market', x: 16, z: 30, category: 'medical', tierWeights: [43, 34, 18, 5], risk: 'medium' },
    { id: 'police-box-locker-01', poi: 'police-box', x: 18, z: 24, category: 'tools', tierWeights: [38, 34, 21, 7], risk: 'high' },
    { id: 'police-box-evidence-01', poi: 'police-box', x: 19, z: 22, category: 'weapons', tierWeights: [35, 33, 24, 8], risk: 'high' },
    { id: 'bus-stop-luggage-01', poi: 'bus-stop', x: 6, z: 37, category: 'general', tierWeights: [58, 28, 11, 3], risk: 'low' },
    { id: 'bus-luggage-bay-01', poi: 'bus-stop', x: 2, z: 38, category: 'food-water', tierWeights: [55, 29, 13, 3], risk: 'low' },
    { id: 'garage-tool-rack-01', poi: 'garage', x: -20, z: 31, category: 'tools', tierWeights: [42, 34, 19, 5], risk: 'medium' },
    { id: 'garage-fuel-store-01', poi: 'garage', x: -22, z: 34, category: 'fuel-repair', tierWeights: [44, 33, 18, 5], risk: 'medium' },
    { id: 'beach-kiosk-01', poi: 'beach-kiosk', x: -7, z: 41, category: 'food-water', tierWeights: [70, 22, 7, 1], risk: 'low' },
    { id: 'beach-first-aid-01', poi: 'beach-kiosk', x: 11, z: 40, category: 'medical', tierWeights: [50, 31, 15, 4], risk: 'low' },
    { id: 'hotel-rooftop-cache-01', poi: 'hotel', x: -15, z: 19, category: 'general', tierWeights: [42, 32, 20, 6], risk: 'high' },
    { id: 'market-backroom-01', poi: 'market', x: 14, z: 27, category: 'ammo', tierWeights: [38, 32, 22, 8], risk: 'high' },
    { id: 'restaurant-freezer-01', poi: 'restaurant', x: -1, z: 27, category: 'food-water', tierWeights: [68, 23, 7, 2], risk: 'low' },
    { id: 'hotel-maintenance-01', poi: 'hotel', x: -11, z: 20, category: 'fuel-repair', tierWeights: [43, 34, 18, 5], risk: 'medium' },
    { id: 'camp-armory-anchor-01', poi: 'army-camp', x: 9, z: -36, category: 'weapons', tierWeights: [8, 25, 42, 25], risk: 'high' },
    { id: 'camp-ammo-anchor-01', poi: 'army-camp', x: 10, z: -35, category: 'ammo', tierWeights: [10, 28, 42, 20], risk: 'high' },
    { id: 'camp-medical-anchor-01', poi: 'army-camp', x: 7, z: -35, category: 'medical', tierWeights: [18, 38, 32, 12], risk: 'high' },
    { id: 'camp-fuel-anchor-01', poi: 'army-camp', x: -3, z: -32, category: 'fuel-repair', tierWeights: [15, 36, 35, 14], risk: 'high' },
  ];
  return definitions.map(({ x, z, ...anchor }) => ({
    ...anchor,
    position: new THREE.Vector3(x, terrainHeight(x, z) + 0.35, z),
  }));
}
