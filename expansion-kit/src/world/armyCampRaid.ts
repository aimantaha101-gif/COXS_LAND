export interface CampLootTable { category:"food"|"medical"|"standard_weapon"|"heavy_weapon"|"vehicle"|"rare_supply"; weight:number; }
export const ARMY_CAMP_RAID_PROFILE = {
  scale:"major_landmark",
  footprint:{width:340,depth:280},
  difficulty:"very_hard",
  recommendedTeamSize:{min:2,max:5},
  securityLayers:["outer_patrol_zone","perimeter_fence","guard_towers","inner_compound","reinforced_armory","vehicle_yard"],
  alertStages:["unaware","suspicious","alerted","reinforcement_call"],
  patrols:{smallGroups:4,largeGroups:2,searchAfterAlert:true,reinforcementDelaySeconds:75},
  objectives:["disable_alarm","secure_supply_store","unlock_armory","secure_vehicle_yard","extract_supplies"],
  extractionRequired:true,
  respawnLootAfterMatch:false,
  lootCaps:{foodCrates:18,medicalCrates:8,weaponCrates:10,heavyWeaponCrates:4,vehicleSlots:3}
} as const;
export const ARMY_CAMP_LOOT:readonly CampLootTable[]=[
 {category:"food",weight:34},{category:"medical",weight:18},{category:"standard_weapon",weight:20},
 {category:"heavy_weapon",weight:12},{category:"vehicle",weight:6},{category:"rare_supply",weight:10}
] as const;
export const ARMY_CAMP_REWARD_RULES={
  heavyWeaponsOnlyAtCamp:true, tankOnlyAtVehicleYard:true,
  highTierWeaponsRequireArmoryAccess:true, lootMustBeCarriedOrLoadedToVehicle:true,
  extractionCanBeInterrupted:true, campLootIsFinite:true,
  rewardScalesWithRisk:true, noGuaranteedFullTeamLoadout:true
} as const;
