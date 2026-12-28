/** Fictional arcade armored vehicle data for the game; not a real-world tank specification. */
export interface ArmoredVehicleProfile {
 id:"island_tank"; name:string; seats:number; maxSpeed:number; health:number;
 fuel:number; cargo:number; traverseSpeed:number; requiresRareKey:boolean;
 surfaces:readonly string[]; gameplayRole:string;
}
export const ARMORED_VEHICLES:readonly ArmoredVehicleProfile[]=[
 {id:"island_tank",name:"Island Armored Tank",seats:3,maxSpeed:10,health:1600,fuel:100,cargo:180,traverseSpeed:0.65,requiresRareKey:true,surfaces:["road","dirt","firm-ground"],gameplayRole:"very rare team transport and heavy objective vehicle"}
] as const;
export const ARMORED_VEHICLE_RULES={
  spawnOnlyAtArmyCamp:true, requiresVehicleYardAccess:true, requiresRareKey:true,
  veryLimitedFuel:true, slowOnSandAndSoftMud:true, cannotEnterDenseForest:true,
  loudEngineAlertsNearbyTeams:true, heavyVehicleConsumesFuelWhileMoving:true,
  teamSeatsOnly:true, repairRequiresRareParts:true
} as const;
