import type { RoadDefinition } from "./roadPath";

/** Suggested centerline layout for a Cox's Bazar-inspired island. Adjust coordinates to the actual IslandWorld bounds. */
export const ISLAND_ROAD_PRESETS: readonly RoadDefinition[] = [
  {
    id: "coastal-loop-west",
    surface: "packed-dirt",
    points: [
      {x:-115,z:145,width:5},{x:-92,z:105,width:5},{x:-78,z:58,width:4.5},
      {x:-95,z:12,width:4.5},{x:-112,z:-35,width:4},{x:-88,z:-82,width:4}
    ]
  },
  {
    id: "village-main-road",
    surface: "asphalt",
    points: [
      {x:-78,z:58,width:6},{x:-35,z:42,width:6},{x:8,z:20,width:6},
      {x:48,z:-4,width:5.5},{x:82,z:-42,width:5}
    ]
  },
  {
    id: "inland-dirt-trail",
    surface: "packed-dirt",
    points: [
      {x:8,z:20,width:3.5},{x:18,z:55,width:3.5},{x:36,z:88,width:3},
      {x:55,z:118,width:3}
    ]
  },
  {
    id: "beach-access",
    surface: "sand",
    points: [
      {x:-35,z:42,width:3},{x:-20,z:70,width:3},{x:-5,z:96,width:3}
    ]
  }
];
