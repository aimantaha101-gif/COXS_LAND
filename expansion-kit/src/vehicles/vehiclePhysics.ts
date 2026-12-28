import { clamp, normalize2D, type Vec2 } from "../types";
import { VEHICLE_SPECS, type VehicleKind } from "./vehicleCatalog";

export interface VehicleInput {
  throttle: number; // -1 reverse, 0 coast, 1 forward
  steering: number; // -1 left, 0 straight, 1 right
  brake: number; // 0..1
  handbrake?: boolean;
}

export interface VehiclePhysicsState {
  x: number;
  z: number;
  heading: number; // radians; forward is +Z
  speed: number; // signed metres/second
  fuel: number;
  health: number; // 0..100
  grounded: boolean;
}

export interface VehicleStepResult {
  state: VehiclePhysicsState;
  velocity: Vec2;
  fuelUsed: number;
}

/** Fixed-step, renderer-independent arcade handling. Call from the game simulation loop. */
export function stepVehicle(
  kind: VehicleKind,
  previous: VehiclePhysicsState,
  input: VehicleInput,
  deltaSeconds: number
): VehicleStepResult {
  const spec = VEHICLE_SPECS[kind];
  const dt = clamp(deltaSeconds, 0, 1 / 20);
  const throttle = clamp(input.throttle, -1, 1);
  const steering = clamp(input.steering, -1, 1);
  const brake = clamp(input.brake, 0, 1);
  let speed = previous.speed;

  if (throttle !== 0 && previous.fuel > 0 && spec.fuelCapacity > 0) {
    speed += throttle * spec.acceleration * dt;
  } else if (throttle !== 0 && spec.fuelCapacity === 0) {
    speed += throttle * spec.acceleration * dt;
  }

  if (brake > 0 || input.handbrake) {
    const amount = spec.braking * Math.max(brake, input.handbrake ? 1 : 0) * dt;
    speed = Math.abs(speed) <= amount ? 0 : speed - Math.sign(speed) * amount;
  } else if (throttle === 0) {
    const drag = spec.coastDrag * dt;
    speed = Math.abs(speed) <= drag ? 0 : speed - Math.sign(speed) * drag;
  }

  speed = clamp(speed, -spec.maxReverseSpeed, spec.maxForwardSpeed);
  if (previous.fuel <= 0 && spec.fuelCapacity > 0) {
    speed = clamp(speed, -2, 4);
  }

  const speedRatio = clamp(Math.abs(speed) / Math.max(spec.maxForwardSpeed, 0.01), 0, 1);
  const steeringAuthority = 1 - speedRatio * (1 - spec.highSpeedSteeringFactor);
  const reverseSign = speed < -0.1 ? -1 : 1;
  const heading = previous.heading + steering * spec.steeringRate * steeringAuthority * reverseSign * dt;

  const forward = { x: Math.sin(heading), z: Math.cos(heading) };
  const x = previous.x + forward.x * speed * dt;
  const z = previous.z + forward.z * speed * dt;
  const fuelUsed = spec.fuelCapacity > 0 && previous.fuel > 0
    ? Math.min(previous.fuel, Math.abs(throttle) * spec.fuelPerSecondAtFullThrottle * dt)
    : 0;

  return {
    state: {
      ...previous,
      x, z, heading, speed,
      fuel: Math.max(0, previous.fuel - fuelUsed),
      health: clamp(previous.health, 0, 100)
    },
    velocity: normalize2D({ x: forward.x * speed, z: forward.z * speed }),
    fuelUsed
  };
}

export function createVehicleState(x: number, z: number, heading = 0, fuel = 100): VehiclePhysicsState {
  return { x, z, heading, speed: 0, fuel: Math.max(0, fuel), health: 100, grounded: true };
}
