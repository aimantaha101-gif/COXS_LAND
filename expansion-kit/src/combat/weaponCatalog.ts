/** Fictional game-only weapon archetypes. No real-world make/model or ammunition specifications. */
export type WeaponClass = "pistol" | "rifle" | "sniper" | "shotgun" | "close_range" | "long_range";
export interface WeaponProfile {
  id: string; name: string; weaponClass: WeaponClass; damage: number;
  effectiveRange: number; maxRange: number; fireRate: number; magazine: number;
  reloadSeconds: number; spread: number; mobility: number; rarity: "common" | "uncommon" | "rare" | "military";
  handling: "easy" | "balanced" | "heavy" | "precision";
  description: string;
}
export const WEAPON_CATALOG: readonly WeaponProfile[] = [
  { id:"pistol_compact", name:"Compact Pistol", weaponClass:"pistol", damage:22,effectiveRange:18,maxRange:32,fireRate:3.2,magazine:12,reloadSeconds:1.5,spread:0.16,mobility:1,rarity:"common",handling:"easy",description:"সহজে বহনযোগ্য, শুরুর দিকের সাইডআর্ম।" },
  { id:"pistol_service", name:"Service Pistol", weaponClass:"pistol", damage:25,effectiveRange:22,maxRange:38,fireRate:2.8,magazine:15,reloadSeconds:1.7,spread:0.13,mobility:0.98,rarity:"uncommon",handling:"balanced",description:"ভারসাম্যপূর্ণ ক্ষতি ও নিয়ন্ত্রণ।" },
  { id:"pistol_heavy", name:"Heavy Pistol", weaponClass:"pistol", damage:34,effectiveRange:24,maxRange:42,fireRate:1.8,magazine:9,reloadSeconds:2,spread:0.19,mobility:0.93,rarity:"rare",handling:"heavy",description:"ধীর গতির, বেশি ক্ষতির সাইডআর্ম।" },
  { id:"pistol_scout", name:"Scout Pistol", weaponClass:"pistol", damage:20,effectiveRange:27,maxRange:45,fireRate:3.5,magazine:14,reloadSeconds:1.6,spread:0.1,mobility:1,rarity:"rare",handling:"precision",description:"দূরত্বে তুলনামূলক স্থিতিশীল।" },

  { id:"rifle_balanced", name:"Field Rifle", weaponClass:"rifle",damage: thirty(),effectiveRange:58,maxRange:92,fireRate:6,magazine:30,reloadSeconds:2.2,spread:0.1,mobility:0.82,rarity:"uncommon",handling:"balanced",description:"বেশিরভাগ পরিস্থিতিতে নির্ভরযোগ্য।" },
  { id:"rifle_burst", name:"Burst Rifle", weaponClass:"rifle",damage:27,effectiveRange:64,maxRange:100,fireRate:5,magazine:24,reloadSeconds:2.3,spread:0.08,mobility:0.78,rarity:"rare",handling:"precision",description:"নিয়ন্ত্রিত বার্স্ট ফায়ার, মাঝারি-দীর্ঘ দূরত্ব।" },
  { id:"rifle_scout", name:"Scout Rifle", weaponClass:"rifle",damage:31,effectiveRange:72,maxRange:112,fireRate:3.8,magazine:20,reloadSeconds:2.1,spread:0.06,mobility:0.84,rarity:"rare",handling:"precision",description:"নির্ভুল সেমি-অটোমেটিক বিকল্প।" },
  { id:"rifle_support", name:"Support Rifle", weaponClass:"rifle",damage:24,effectiveRange:62,maxRange:96,fireRate:7,magazine:36,reloadSeconds:2.8,spread:0.14,mobility:0.7,rarity:"military",handling:"heavy",description:"বড় ম্যাগাজিন, তবে চলাচলে ভারী।" },

  { id:"sniper_scout", name:"Scout Sniper", weaponClass:"sniper",damage:72,effectiveRange:130,maxRange:190,fireRate:0.8,magazine:5,reloadSeconds:2.8,spread:0.015,mobility:0.62,rarity:"rare",handling:"precision",description:"দীর্ঘ দূরত্বে ধীর ও নির্ভুল।" },
  { id:"sniper_precision", name:"Precision Sniper", weaponClass:"sniper",damage:88,effectiveRange:155,maxRange:220,fireRate:0.55,magazine:4,reloadSeconds:3.1,spread:0.008,mobility:0.55,rarity:"military",handling:"precision",description:"উচ্চ নির্ভুলতা, ধীর রিলোড।" },
  { id:"sniper_marksman", name:"Marksman Rifle", weaponClass:"sniper",damage:58,effectiveRange:112,maxRange:170,fireRate:1.5,magazine:8,reloadSeconds:2.5,spread:0.025,mobility:0.68,rarity:"rare",handling:"balanced",description:"স্নাইপার ও সাধারণ রাইফেলের মাঝামাঝি।" },

  { id:"shotgun_pump", name:"Pump Shotgun", weaponClass:"shotgun",damage:68,effectiveRange:12,maxRange:24,fireRate:0.9,magazine:6,reloadSeconds:2.8,spread:0.34,mobility:0.78,rarity:"uncommon",handling:"heavy",description:"খুব কাছের সংঘর্ষে শক্তিশালী।" },
  { id:"shotgun_compact", name:"Compact Shotgun", weaponClass:"shotgun",damage:52,effectiveRange:9,maxRange:18,fireRate:1.4,magazine:5,reloadSeconds:2.5,spread:0.42,mobility:0.86,rarity:"rare",handling:"balanced",description:"কাছাকাছি জায়গায় দ্রুত ব্যবহারযোগ্য।" },
  { id:"shotgun_guard", name:"Guard Shotgun", weaponClass:"shotgun",damage:60,effectiveRange:11,maxRange:22,fireRate:1.1,magazine:7,reloadSeconds:2.7,spread:0.37,mobility:0.73,rarity:"military",handling:"heavy",description:"ক্যাম্প প্রতিরক্ষার জন্য ভারী বিকল্প।" },

  { id:"smg_light", name:"Light SMG", weaponClass:"close_range",damage:17,effectiveRange:22,maxRange:42,fireRate:10,magazine:32,reloadSeconds:1.8,spread:0.2,mobility:0.96,rarity:"common",handling:"easy",description:"দ্রুত, কাছের দূরত্বে কার্যকর।" },
  { id:"smg_balanced", name:"Field SMG", weaponClass:"close_range",damage:19,effectiveRange:26,maxRange:48,fireRate:8.5,magazine:28,reloadSeconds:1.9,spread:0.16,mobility:0.92,rarity:"uncommon",handling:"balanced",description:"চলাচল ও নিয়ন্ত্রণের ভারসাম্য।" },
  { id:"smg_heavy", name:"Heavy SMG", weaponClass:"close_range",damage:21,effectiveRange:28,maxRange:52,fireRate:7.5,magazine:35,reloadSeconds:2.2,spread:0.18,mobility:0.84,rarity:"rare",handling:"heavy",description:"বড় ম্যাগাজিন, কিছুটা ভারী।" },
  { id:"smg_scout", name:"Scout SMG", weaponClass:"close_range",damage:16,effectiveRange:30,maxRange:55,fireRate:9,magazine:26,reloadSeconds:1.7,spread:0.12,mobility:1,rarity:"rare",handling:"precision",description:"দ্রুত চলাচল ও তুলনামূলক স্থিতিশীলতা।" },
  { id:"carbine_compact", name:"Compact Carbine", weaponClass:"close_range",damage:23,effectiveRange:34,maxRange:62,fireRate:6.5,magazine:25,reloadSeconds:2,mobility:0.9,spread:0.11,rarity:"uncommon",handling:"balanced",description:"SMG ও রাইফেলের মাঝামাঝি।" },
  { id:"machine_pistol", name:"Machine Pistol", weaponClass:"close_range",damage:14,effectiveRange:16,maxRange:30,fireRate:11,magazine:22,reloadSeconds:1.6,mobility:1,spread:0.25,rarity:"rare",handling:"easy",description:"খুব কাছের দূরত্বে দ্রুত ফায়ার।" },

  { id:"dmr_field", name:"Field DMR", weaponClass:"long_range",damage:42,effectiveRange:88,maxRange:140,fireRate:2.2,magazine:12,reloadSeconds:2.4,spread:0.035,mobility:0.72,rarity:"rare",handling:"precision",description:"মাঝারি থেকে দীর্ঘ দূরত্বের নির্ভুল অস্ত্র।" },
  { id:"support_lmg", name:"Support LMG", weaponClass:"long_range",damage:26,effectiveRange:78,maxRange:128,fireRate:7,magazine:60,reloadSeconds:4,mobility:0.48,spread:0.17,rarity:"military",handling:"heavy",description:"দলকে কভার দেওয়ার জন্য, ধীর চলাচল।" },
  { id:"battle_rifle", name:"Battle Rifle", weaponClass:"long_range",damage:36,effectiveRange:82,maxRange:135,fireRate:3.4,magazine:20,reloadSeconds:2.6,mobility:0.68,spread:0.07,rarity:"military",handling:"heavy",description:"শক্তিশালী কিন্তু নিয়ন্ত্রণে দক্ষতা প্রয়োজন।" },
  { id:"precision_carbine", name:"Precision Carbine", weaponClass:"long_range",damage:30,effectiveRange:76,maxRange:122,fireRate:4.2,magazine:24,reloadSeconds:2.2,mobility:0.78,spread:0.045,rarity:"rare",handling:"precision",description:"দীর্ঘ দূরত্বে স্থিতিশীল বহুমুখী বিকল্প।" }
] as const;

function thirty(): number { return 30; }
export const WEAPON_CLASS_COUNTS = { pistol:4, rifle:4, sniper:3, shotgun:3, close_range:6, long_range:4 } as const;
