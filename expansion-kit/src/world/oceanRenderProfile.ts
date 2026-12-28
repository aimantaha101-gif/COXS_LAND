/** Mobile-friendly ocean presentation and offshore exploration profile. */
export const OCEAN_RENDER_PROFILE = {
  water: { shallowColor: "#38b9b0", midColor: "#168fa7", deepColor: "#073b68", horizonColor: "#0b5277", transparency: 0.9 },
  waves: { primaryAmplitude: 0.22, secondaryAmplitude: 0.07, swellScale: 1.8, rippleScale: 0.42, foamStrength: 0.62, animationHz: 30 },
  highlights: { enabled: true, sunGlitter: true, movingSpecularBands: true, shorelineFoam: true, crestFoam: true },
  underwater: { visibilityNearShore: 0.9, visibilityOffshore: 0.38, seabedFadeStart: 0.18, seabedFadeEnd: 0.72 },
  mobile: { reflectionPass: false, screenSpaceRefraction: false, useLayeredNormalMaps: true, useLodWaves: true }
} as const;

export const OFFSHORE_ISLANDS = [
  { id: "outer_islet", name: "Outer Islet", x: 0.82, z: 0.24, radius: 0.075, height: 0.035, biome: "rocky_tropical" },
  { id: "fishing_rock", name: "Fishing Rock", x: 0.18, z: 0.76, radius: 0.035, height: 0.018, biome: "reef_rock" }
] as const;

export const OFFSHORE_GAMEPLAY = {
  swimBoundary: "outer_ocean_limit",
  boatRequiredBeyondSafeCoast: true,
  staminaDrainFarOffshore: true,
  fishingZones: ["shore", "reef", "deep_sea", "islet"],
  islandLootRespawnMinutes: 6,
  requireReturnRoute: true
} as const;
