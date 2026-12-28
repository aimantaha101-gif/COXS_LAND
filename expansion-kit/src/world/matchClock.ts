/** Match clock and day/night cycle configuration for COX'S LAND.
 * A selected 10–20 minute match runs one complete 24-hour lighting cycle.
 * The sun is below the horizon for exactly half the match and above it for half.
 * The round starts at midnight: night -> sunrise -> day -> sunset -> night.
 */
export type MatchDurationMinutes = 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20;
export interface MatchClockConfig {
  durationMinutes: MatchDurationMinutes;
  minimumMinutes: 10;
  maximumMinutes: 20;
  defaultMinutes: 15;
  dayRatio: 0.5;
  nightRatio: 0.5;
}
export interface MatchClockState {
  elapsedSeconds: number;
  remainingSeconds: number;
  progress: number;
  phase: "night" | "sunrise" | "day" | "sunset";
  normalizedSolarCycle: number;
  sunElevation: number;
  sunAzimuth: number;
  skyTint: string;
  ambientIntensity: number;
  directionalIntensity: number;
  shouldAllowEarlyFinish: boolean;
  isHardTimeLimitReached: boolean;
}
export const MATCH_CLOCK_DEFAULTS: MatchClockConfig = {
  durationMinutes: 15,
  minimumMinutes: 10,
  maximumMinutes: 20,
  defaultMinutes: 15,
  dayRatio: 0.5,
  nightRatio: 0.5
};
export function clampMatchDuration(minutes: number): MatchDurationMinutes {
  const rounded = Math.round(minutes);
  return Math.max(10, Math.min(20, rounded)) as MatchDurationMinutes;
}
export function getMatchClockConfig(minutes = 15): MatchClockConfig {
  return { ...MATCH_CLOCK_DEFAULTS, durationMinutes: clampMatchDuration(minutes) };
}
const smoothstep = (a: number, b: number, x: number): number => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
/** elapsedSeconds is simulation time, not wall-clock time; pause the clock with the match. */
export function getMatchClockState(elapsedSeconds: number, durationMinutes = 15): MatchClockState {
  const config = getMatchClockConfig(durationMinutes);
  const durationSeconds = config.durationMinutes * 60;
  const elapsed = Math.max(0, Math.min(durationSeconds, elapsedSeconds));
  const progress = elapsed / durationSeconds;
  // One full solar revolution: midnight at 0%, sunrise 25%, noon 50%, sunset 75%.
  const angle = progress * Math.PI * 2 - Math.PI / 2;
  const sunElevation = Math.sin(angle);
  const sunAzimuth = ((progress * 360) + 360) % 360;
  const sunriseBlend = smoothstep(0.22, 0.29, progress);
  const sunsetBlend = smoothstep(0.71, 0.79, progress);
  const isDay = sunElevation > 0;
  const phase: MatchClockState["phase"] =
    progress >= 0.21 && progress < 0.29 ? "sunrise" :
    progress >= 0.71 && progress < 0.79 ? "sunset" :
    isDay ? "day" : "night";
  const dawn = 1 - sunriseBlend;
  const dusk = sunsetBlend;
  const warm = Math.max(dawn, dusk);
  const night = Math.max(0, -sunElevation);
  const skyTint = night > 0.78 ? "#101B35" :
    warm > 0.35 ? (dusk > dawn ? "#D66B55" : "#F3A36B") :
    isDay ? "#79BDEB" : "#263653";
  const ambientIntensity = 0.16 + Math.max(0, sunElevation) * 0.72 + warm * 0.12;
  const directionalIntensity = 0.05 + Math.max(0, sunElevation) * 2.0;
  return {
    elapsedSeconds: elapsed,
    remainingSeconds: Math.max(0, durationSeconds - elapsed),
    progress,
    phase,
    normalizedSolarCycle: progress,
    sunElevation,
    sunAzimuth,
    skyTint,
    ambientIntensity,
    directionalIntensity,
    shouldAllowEarlyFinish: elapsed >= config.minimumMinutes * 60,
    isHardTimeLimitReached: elapsed >= durationSeconds
  };
}
export const MATCH_FLOW_RULES = {
  defaultDurationMinutes: 15,
  minimumDurationMinutes: 10,
  maximumDurationMinutes: 20,
  allowDurationSelection: true,
  earlyFinishOnlyAfterMinimum: true,
  earlyFinishConditions: ["only-one-team-remains", "decisive-objective-completed"] as const,
  hardTimeLimitWinner: "rank-by-survival-then-objective-then-team-supplies" as const,
  pauseStopsMatchClock: true,
  useSimulationDelta: true,
  dayNightSplit: "exactly-50-percent-day-and-50-percent-night",
  startPhase: "night",
  sunriseAtProgress: 0.25,
  sunsetAtProgress: 0.75
} as const;
