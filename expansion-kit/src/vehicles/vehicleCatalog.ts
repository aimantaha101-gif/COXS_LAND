export type VehicleKind = "jeep" | "motorbike" | "car" | "boat" | "skateboard";

export interface VehicleSpec {
  kind: VehicleKind;
  displayName: string;
  maxForwardSpeed: number; // metres/second
  maxReverseSpeed: number;
  acceleration: number; // metres/second squared
  braking: number;
  coastDrag: number;
  steeringRate: number; // radians/second at low speed
  highSpeedSteeringFactor: number;
  turnGrip: number;
  mass: number; // gameplay mass units, not kilograms
  fuelCapacity: number; // 0 means no fuel system
  fuelPerSecondAtFullThrottle: number;
  seats: number;
  cargoCapacity: number;
  allowedSurface: readonly ("road" | "dirt" | "sand" | "shallow-water" | "water")[];
}

export const VEHICLE_SPECS: Readonly<Record<VehicleKind, VehicleSpec>> = {
  jeep: {
    kind: "jeep", displayName: "Island Jeep",
    maxForwardSpeed: 22, maxReverseSpeed: 6, acceleration: 7.2,
    braking: 13, coastDrag: 1.4, steeringRate: 1.65,
    highSpeedSteeringFactor: 0.42, turnGrip: 5.5, mass: 2.4,
    fuelCapacity: 80, fuelPerSecondAtFullThrottle: 0.045,
    seats: 4, cargoCapacity: 90, allowedSurface: ["road", "dirt", "sand"]
  },
  motorbike: {
    kind: "motorbike", displayName: "Trail Motorbike",
    maxForwardSpeed: 27, maxReverseSpeed: 2, acceleration: 9,
    braking: 15, coastDrag: 1.1, steeringRate: 2.25,
    highSpeedSteeringFactor: 0.5, turnGrip: 6.8, mass: 1.1,
    fuelCapacity: 18, fuelPerSecondAtFullThrottle: 0.035,
    seats: 2, cargoCapacity: 12, allowedSurface: ["road", "dirt", "sand"]
  },
  car: {
    kind: "car", displayName: "Island Utility Car",
    maxForwardSpeed: 31, maxReverseSpeed: 7, acceleration: 6.4,
    braking: 15, coastDrag: 1.2, steeringRate: 1.45,
    highSpeedSteeringFactor: 0.35, turnGrip: 5.2, mass: 2.8,
    fuelCapacity: 65, fuelPerSecondAtFullThrottle: 0.05,
    seats: 4, cargoCapacity: 55, allowedSurface: ["road", "dirt"]
  },
  boat: {
    kind: "boat", displayName: "Coastal Motor Boat",
    maxForwardSpeed: 18, maxReverseSpeed: 4, acceleration: 4.8,
    braking: 3.5, coastDrag: 0.35, steeringRate: 1.15,
    highSpeedSteeringFactor: 0.72, turnGrip: 2.2, mass: 2.1,
    fuelCapacity: 45, fuelPerSecondAtFullThrottle: 0.04,
    seats: 4, cargoCapacity: 100, allowedSurface: ["water", "shallow-water"]
  },
  skateboard: {
    kind: "skateboard", displayName: "Beach Skateboard",
    maxForwardSpeed: 12, maxReverseSpeed: 0, acceleration: 3.5,
    braking: 7, coastDrag: 0.65, steeringRate: 2.8,
    highSpeedSteeringFactor: 0.65, turnGrip: 3.8, mass: 0.25,
    fuelCapacity: 0, fuelPerSecondAtFullThrottle: 0,
    seats: 1, cargoCapacity: 0, allowedSurface: ["road", "sand"]
  }
};
