import { VEHICLE_SPECS, type VehicleKind } from "./vehicleCatalog";
import type { RoadSurface } from "../roads/roadPath";

export type DrivingSurface = RoadSurface | "shallow-water" | "water" | "grass" | "rock";
export interface VehicleCondition { health: number; fuel: number; locked: boolean; }
export interface VehicleOccupancy { driverId: string | null; passengerIds: readonly string[]; }

export function canDriveOn(kind: VehicleKind, surface: DrivingSurface): boolean {
  const spec = VEHICLE_SPECS[kind];
  if (surface === "grass" || surface === "rock") return kind === "jeep" || kind === "motorbike";
  return (spec.allowedSurface as readonly string[]).includes(surface);
}

export function surfaceSpeedMultiplier(kind: VehicleKind, surface: DrivingSurface): number {
  if (!canDriveOn(kind, surface)) return 0;
  switch (surface) {
    case "asphalt": return 1;
    case "packed-dirt": return kind === "jeep" || kind === "motorbike" ? 0.88 : 0.78;
    case "sand": return kind === "jeep" ? 0.68 : kind === "motorbike" ? 0.55 : 0.4;
    case "wooden-bridge": return 0.82;
    case "shallow-water": return kind === "boat" ? 0.72 : 0;
    case "water": return kind === "boat" ? 1 : 0;
    case "grass": return kind === "jeep" ? 0.62 : kind === "motorbike" ? 0.5 : 0;
    case "rock": return kind === "jeep" ? 0.48 : kind === "motorbike" ? 0.35 : 0;
  }
}

export function canEnterVehicle(args: {
  kind: VehicleKind;
  condition: VehicleCondition;
  occupancy: VehicleOccupancy;
  actorId: string;
  wantsDriverSeat: boolean;
}): { allowed: boolean; reason?: "locked" | "destroyed" | "seat-full" | "already-seated" } {
  if (args.condition.locked) return { allowed:false, reason:"locked" };
  if (args.condition.health <= 0) return { allowed:false, reason:"destroyed" };
  if (args.occupancy.driverId === args.actorId || args.occupancy.passengerIds.includes(args.actorId))
    return { allowed:false, reason:"already-seated" };
  const spec = VEHICLE_SPECS[args.kind];
  if (args.wantsDriverSeat) {
    return args.occupancy.driverId ? {allowed:false,reason:"seat-full"} : {allowed:true};
  }
  const used = args.occupancy.passengerIds.length + (args.occupancy.driverId ? 1 : 0);
  return used < spec.seats ? {allowed:true} : {allowed:false,reason:"seat-full"};
}

export function applyVehicleDamage(condition: VehicleCondition, damage: number): VehicleCondition {
  return { ...condition, health: Math.max(0, condition.health - Math.max(0, damage)) };
}
