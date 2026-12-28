import { WEAPON_CATALOG, type WeaponProfile } from "./weaponCatalog";
export interface WeaponRuntime { weaponId: string; magazine: number; reserve: number; cooldown: number; reloading: boolean; reloadRemaining: number; }
export interface ShotResult { accepted: boolean; reason?: "reloading" | "cooldown" | "empty"; damage: number; remainingMagazine: number; }

/** Game simulation only: abstract range falloff and handling, not real-world ballistics. */
export function calculateGameDamage(weapon: WeaponProfile, distance: number, targetArmor = 0): number {
  if (distance > weapon.maxRange) return 0;
  const falloff = distance <= weapon.effectiveRange ? 1 : Math.max(0.18, 1 - ((distance - weapon.effectiveRange) / Math.max(1, weapon.maxRange - weapon.effectiveRange)) * 0.82);
  return Math.max(1, Math.round(weapon.damage * falloff * (1 - Math.min(0.7, Math.max(0, targetArmor)))));
}
export function tryFire(runtime: WeaponRuntime, distance: number, targetArmor = 0): ShotResult {
  const weapon = WEAPON_CATALOG.find(w => w.id === runtime.weaponId);
  if (!weapon) return { accepted:false,reason:"empty",damage:0,remainingMagazine:runtime.magazine };
  if (runtime.reloading) return { accepted:false,reason:"reloading",damage:0,remainingMagazine:runtime.magazine };
  if (runtime.cooldown > 0) return { accepted:false,reason:"cooldown",damage:0,remainingMagazine:runtime.magazine };
  if (runtime.magazine <= 0) return { accepted:false,reason:"empty",damage:0,remainingMagazine:0 };
  return { accepted:true,damage:calculateGameDamage(weapon,distance,targetArmor),remainingMagazine:runtime.magazine-1 };
}
export function startReload(runtime: WeaponRuntime): WeaponRuntime {
  const weapon=WEAPON_CATALOG.find(w=>w.id===runtime.weaponId);
  if (!weapon || runtime.reloading || runtime.magazine>=weapon.magazine || runtime.reserve<=0) return runtime;
  return { ...runtime,reloading:true,reloadRemaining:weapon.reloadSeconds };
}
export function finishReload(runtime: WeaponRuntime): WeaponRuntime {
  const weapon=WEAPON_CATALOG.find(w=>w.id===runtime.weaponId);
  if (!weapon || !runtime.reloading || runtime.reloadRemaining>0) return runtime;
  const moved=Math.min(weapon.magazine-runtime.magazine,runtime.reserve);
  return { ...runtime,magazine:runtime.magazine+moved,reserve:runtime.reserve-moved,reloading:false,reloadRemaining:0 };
}
export function getWeaponById(id:string): WeaponProfile | undefined { return WEAPON_CATALOG.find(w=>w.id===id); }
