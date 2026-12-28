export interface PointOfInterest {
 id:string; name:string; type:"army_camp"|"fire_station"|"volcano_landmark";
 zone:"north"|"south"|"east"|"west"|"interior"|"horizon";
 facilities:readonly string[]; gameplay:readonly string[]; security:"high"|"medium"|"none";
}
export const WORLD_POINTS_OF_INTEREST:readonly PointOfInterest[]=[
 {id:"army_camp",name:"Coastal Army Camp",type:"army_camp",zone:"north",facilities:["outer_patrol_zone","perimeter_fence","multiple_guard_towers","barracks","command_tent","reinforced_armory","food_depot","medical_store","vehicle_yard","tank_bay","fuel_depot","supply_warehouse","training_yard","radio_mast","helipad","extraction_gate"],gameplay:["very_high_risk_raid","large_food_and_water_cache","rare_heavy_weapon_loot","locked_armory_objective","limited_tank_spawn","alarm_and_patrol_response","supply_extraction","contested_vehicle_yard"],security:"high"},
 {id:"fire_station",name:"Island Fire & Rescue Station",type:"fire_station",zone:"south",facilities:["fire_engine_bay","rescue_boat_dock","watch_room","medical_corner","equipment_store","alarm_siren","training_area"],gameplay:["rescue_supplies","fire_extinguisher_loot","flare_objective","emergency_vehicle"],security:"medium"},
 {id:"volcano_horizon",name:"Distant Volcano",type:"volcano_landmark",zone:"horizon",facilities:["crater_silhouette","lava_glow_at_night","smoke_plume"],gameplay:["distant_visual_landmark","weather_event_backdrop"],security:"none"}
] as const;
export const POI_PLACEMENT_RULES={armyCampMustBeOnHighGround:true,fireStationNearRoadAndCoast:true,keepSpawnOutsideArmyCamp:true,volcanoIsDistantHorizonOnly:true,doNotPlacePlayableVolcanoOnMainIsland:true} as const;
