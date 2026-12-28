/** Art-direction and rendering contract for detailed tropical vegetation. */
export const VEGETATION_DETAIL_PROFILE = {
  coconutPalm: {
    curvedTrunk: true,
    visibleTrunkRingSegments: true,
    crownFronds: 9,
    individuallyShapedFronds: true,
    layeredLeaflets: true,
    coconutsPerTreeRange: [2, 6] as const,
    visibleCoconutClusters: true,
    variedLeanAndHeight: true,
    exposedRootsNearWater: true
  },
  broadleafTrees: {
    nonSphericalCanopies: true,
    layeredCanopyClusters: true,
    branchSilhouetteVisible: true,
    leafColorVariants: ["#285B3D", "#34734A", "#4D8650", "#6A9655"] as const,
    variedHeightAndWidth: true
  },
  groundCover: {
    individualGrassBladesOrSmallClumps: true,
    visibleThreeDimensionalSilhouette: true,
    bladeColorVariants: ["#477A3C", "#65934B", "#86A957", "#A5A45A"] as const,
    variedBladeHeight: true,
    soilPatchesBetweenGrass: true,
    bareSandAndDirtPatches: true,
    noFlatUniformGreenCarpet: true
  },
  understory: {
    ferns: true,
    tropicalShrubs: true,
    vinesOccasional: true,
    fallenBranches: true,
    leafLitter: true,
    rootsAndMossNearWater: true
  },
  naturalVariation: {
    deterministicPlacement: true,
    avoidRepeatedIdenticalModels: true,
    preserveClearingsAndPaths: true,
    densityByBiome: true,
    colorVariationByLighting: true
  },
  mobileBudget: {
    instancedMeshes: true,
    lodByDistance: true,
    windAnimationLowFrequency: true,
    limitShadowCastingToNearFoliage: true,
    avoidPerLeafDrawCalls: true
  }
} as const;
