import type { Vec2 } from "../types";

export type RoadSurface = "asphalt" | "packed-dirt" | "sand" | "wooden-bridge";

export interface RoadPoint extends Vec2 { width: number; }
export interface RoadSample extends Vec2 {
  tangent: Vec2;
  width: number;
  surface: RoadSurface;
  distanceAlong: number;
}

export interface RoadDefinition {
  id: string;
  surface: RoadSurface;
  points: readonly RoadPoint[];
}

/** Catmull-Rom sampling gives smooth centerlines; mesh generation is left to the renderer adapter. */
export function sampleRoad(road: RoadDefinition, samplesPerSegment = 12): RoadSample[] {
  const pts = road.points;
  if (pts.length < 2) return [];
  const steps = Math.max(2, Math.floor(samplesPerSegment));
  const result: RoadSample[] = [];
  let distanceAlong = 0;

  const at = (i: number): RoadPoint => pts[Math.max(0, Math.min(pts.length - 1, i))];
  const interpolate = (p0: number, p1: number, p2: number, p3: number, t: number) =>
    0.5 * ((2 * p1) + (-p0 + p2) * t +
      (2*p0 - 5*p1 + 4*p2 - p3) * t*t +
      (-p0 + 3*p1 - 3*p2 + p3) * t*t*t);

  for (let segment = 0; segment < pts.length - 1; segment++) {
    const p0 = at(segment - 1), p1 = at(segment), p2 = at(segment + 1), p3 = at(segment + 2);
    for (let i = 0; i <= steps; i++) {
      if (segment > 0 && i === 0) continue;
      const t = i / steps;
      const x = interpolate(p0.x, p1.x, p2.x, p3.x, t);
      const z = interpolate(p0.z, p1.z, p2.z, p3.z, t);
      const width = Math.max(1, p1.width + (p2.width - p1.width) * t);
      const nextT = Math.min(1, t + 0.01);
      const tx = interpolate(p0.x, p1.x, p2.x, p3.x, nextT) - x;
      const tz = interpolate(p0.z, p1.z, p2.z, p3.z, nextT) - z;
      const length = Math.hypot(tx, tz) || 1;
      if (result.length) {
        const prev = result[result.length - 1];
        distanceAlong += Math.hypot(x - prev.x, z - prev.z);
      }
      result.push({ x, z, width, surface: road.surface, tangent: { x: tx / length, z: tz / length }, distanceAlong });
    }
  }
  return result;
}

export function roadSurfaceGrip(surface: RoadSurface): number {
  switch (surface) {
    case "asphalt": return 1;
    case "packed-dirt": return 0.82;
    case "wooden-bridge": return 0.76;
    case "sand": return 0.48;
  }
}
