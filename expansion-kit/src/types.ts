/** Engine-independent shared types for COX'S LAND expansion systems. */
export type Vec2 = Readonly<{ x: number; z: number }>;
export type Vec3 = Readonly<{ x: number; y: number; z: number }>;

export interface CircleObstacle {
  id: string;
  x: number;
  z: number;
  radius: number;
}

export interface GroundQuery {
  heightAt(x: number, z: number): number;
  slopeAt?(x: number, z: number): number;
  isWaterAt?(x: number, z: number): boolean;
}

export interface Bounds2 {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value));

export const distance2D = (a: Vec2, b: Vec2): number =>
  Math.hypot(a.x - b.x, a.z - b.z);

export const normalize2D = (v: Vec2): Vec2 => {
  const length = Math.hypot(v.x, v.z);
  return length > 1e-8 ? { x: v.x / length, z: v.z / length } : { x: 0, z: 0 };
};

export const rotate2D = (v: Vec2, radians: number): Vec2 => {
  const c = Math.cos(radians);
  const s = Math.sin(radians);
  return { x: v.x * c - v.z * s, z: v.x * s + v.z * c };
};
