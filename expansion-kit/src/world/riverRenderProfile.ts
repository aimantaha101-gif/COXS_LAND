/** Visual and traversal contract for the jungle freshwater river/canal. */
export const RIVER_RENDER_PROFILE = {
  water: {
    type: "clear-freshwater",
    tint: "#78C9C4",
    shallowTint: "#A7E4D9",
    deepTint: "#397F86",
    opacity: 0.82,
    roughness: 0.16,
    transmissionHint: 0.72,
    useLayeredDepthColor: true,
    useSubtleRefraction: true,
    useSmallRipples: true,
    currentDirectionFollowsPath: true,
    currentSpeed: 0.22,
    avoidOceanReflectionPass: true
  },
  riverbed: {
    visibleThroughWater: true,
    stonesVisible: true,
    stoneSizeRange: [0.12, 0.85] as const,
    stoneColorPalette: ["#77766D", "#9A9382", "#5D625F", "#B3A68E"] as const,
    sandPatches: true,
    submergedPlantsSparse: true,
    visibilityBestAtShallows: true,
    depthFade: true,
    doNotRenderBedThroughDeepOpaqueWater: true
  },
  banks: {
    layeredSandMudGrass: true,
    exposedRoots: true,
    smallPebbles: true,
    dampDarkenedEdge: true,
    irregularNaturalEdge: true,
    reedsAndFerns: true
  },
  bridge: {
    minimumCount: 1,
    useEveryPlannedCrossing: true,
    deckAboveWater: 0.35,
    connectBothBanks: true,
    walkable: true,
    vehiclePassable: true,
    guardRails: true,
    visibleSupportPiers: true,
    woodPlankVariation: true,
    collisionRequired: true,
    alignWithRoadOrTrailWherePossible: true
  },
  performance: {
    useInstancedRiverbedStones: true,
    capTransparentLayers: 2,
    noRealtimeReflections: true,
    noExpensiveScreenSpaceRefraction: true,
    updateRipplesAtHz: 12
  }
} as const;
