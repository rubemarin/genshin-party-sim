import type { CharacterDef } from "../../../types/sim";

export const wriothesley: CharacterDef = {
  id: "wriothesley",
  name: "リオセスリ",
  enName: "Wriothesley",
  element: "cryo",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/wriothesley.webp",
  energyCost: 60,
  base: { hp: 13593, atk: 311, def: 763, em: 0 },
  ascension: { cd: 38.4 },
  defaultWeaponId: "cashflowsupervision",
  defaultArtifactId: "marechausseehunter",
  defaultMains: { sands: "atkPct", goblet: "cryoDmg", circlet: "cd" },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: ({ slot }) => ({
    independentMult: { normal: 1.703 },
    atkPct: 30, // A4
    dmgBonus: {
      charged: slot.constellation >= 1 ? 200 : 50, // A1 / C1 強化重撃ダメ+50% (C1で+200%)
      ...(slot.constellation >= 2 ? { burst: 200 } : {}), // C2: 爆発ダメ最大+200%
    },
    ...(slot.constellation >= 6
      ? { categoryCr: { charged: 10 }, categoryCd: { charged: 80 } }
      : {}),
  }),
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "アイスファング・ラッシュ (強化モード + 氷粒子5)",
        kind: "skill",
        duration: 0.4,
        cooldown: 16,
        cdGroup: "skill",
        particles: [
          { offset: 1.5, element: "cryo", count: 1 },
          { offset: 3.5, element: "cryo", count: 1 },
          { offset: 5.5, element: "cryo", count: 1 },
          { offset: 7.5, element: "cryo", count: 1 },
          { offset: 9.5, element: "cryo", count: 1 },
        ],
        hits: [],
      },
    {
        id: "n5c",
        shortLabel: "3(N5C)",
        name: "強化通常5段 + 恩典の重撃 × 3セット",
        kind: "normal",
        duration: 11,
        hits: [
          // 3セット: N1(0.96), N2(0.94), N3(1.22), N4(0.68×2), N5(1.63), 強化重撃(2.75)
          { offset: 0.4, label: "N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.96, gauge: 1, icdGroup: "wrio-na" },
          { offset: 0.75, label: "N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.94, gauge: 1, icdGroup: "wrio-na" },
          { offset: 1.15, label: "N3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.22, gauge: 1, icdGroup: "wrio-na" },
          { offset: 1.6, label: "N4", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.36, gauge: 1, icdGroup: "wrio-na" },
          { offset: 2.05, label: "N5", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.63, gauge: 1, icdGroup: "wrio-na" },
          { offset: 2.55, label: "恩典の重撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.75, gauge: 1, icdGroup: "none" },
          // Set 2
          { offset: 3.2, label: "N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.96, gauge: 1, icdGroup: "wrio-na" },
          { offset: 3.55, label: "N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.94, gauge: 1, icdGroup: "wrio-na" },
          { offset: 3.95, label: "N3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.22, gauge: 1, icdGroup: "wrio-na" },
          { offset: 4.4, label: "N4", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.36, gauge: 1, icdGroup: "wrio-na" },
          { offset: 4.85, label: "N5", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.63, gauge: 1, icdGroup: "wrio-na" },
          { offset: 5.35, label: "恩典の重撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.75, gauge: 1, icdGroup: "none" },
          // Set 3
          { offset: 6.0, label: "N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.96, gauge: 1, icdGroup: "wrio-na" },
          { offset: 6.35, label: "N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.94, gauge: 1, icdGroup: "wrio-na" },
          { offset: 6.75, label: "N3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.22, gauge: 1, icdGroup: "wrio-na" },
          { offset: 7.2, label: "N4", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.36, gauge: 1, icdGroup: "wrio-na" },
          { offset: 7.65, label: "N5", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.63, gauge: 1, icdGroup: "wrio-na" },
          { offset: 8.15, label: "恩典の重撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.75, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "黒金狼の噛咬 (5ヒット)",
        kind: "burst",
        duration: 1.65,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          {
            offset: 0.85,
            label: "元素爆発",
            category: "burst",
            element: "cryo",
            scaleStat: "atk",
            multiplier: 2.29,
            gauge: 1,
            hits: 5,
            hitInterval: 0.14,
          },
        ],
      },
    {
        id: "n3c_7",
        shortLabel: "7(N3C)",
        name: "燃焼溶解 7×(N3C) (本家Config準拠: 12.6s 強化重撃7連すべて溶解)",
        kind: "normal",
        duration: 13.5,
        hits: [
          // 本家 KQMsim Config: 7 × (N1, N2, N3, 恩典の重撃) 約1.75s/セット、全重撃+一部通常が燃焼溶解(1.5x)
          { offset: 0.30, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.055, gauge: 1, icdGroup: "wrio-na", hits: 7, hitInterval: 1.75 },
          { offset: 0.62, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.024, gauge: 1, icdGroup: "wrio-na", hits: 7, hitInterval: 1.75 },
          { offset: 1.00, label: "氷N3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.331, gauge: 1, icdGroup: "wrio-na", hits: 7, hitInterval: 1.75 },
          { offset: 1.48, label: "恩典の重撃 (溶解)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.753, gauge: 1, icdGroup: "none", hits: 7, hitInterval: 1.75 },
        ],
      },
    {
        id: "n5c_stellar",
        shortLabel: "4(N5C)・星電導",
        name: "星電導強化 4×(N5C) (N4・N5・強化重撃が星電導変換 + 固有星電導バフ)",
        kind: "normal",
        duration: 14.8,
        hits: [
          // 通常1〜3段 (氷): N1×5 + N2×5 + N3(2連)×4 (independentMult 1.703x はパッシブで自動適用)
          { offset: 0.35, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.055, gauge: 1, icdGroup: "wrio-na", hits: 5, hitInterval: 2.35 },
          { offset: 0.65, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.024, gauge: 1, icdGroup: "wrio-na", hits: 5, hitInterval: 2.35 },
          { offset: 1.0, label: "氷N3(2連)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.498, gauge: 1, icdGroup: "wrio-na", hits: 4, hitInterval: 2.9 },
          // 通常4段 (星電導変換: 132.9% × 1.703 × 0.6 = 135.8% × 4回, 固有星電導+72%)
          { offset: 1.45, label: "N4 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.358, gauge: 0, icdGroup: "none", hits: 4, hitInterval: 2.9, stellarType: "conduct", customBonus: { stellarDmgPct: 72 } },
          // 通常5段 (星電導変換: 179.4% × 1.703 × 0.8 = 244.4%, 1回目+72%, 2〜4回目+122%)
          { offset: 1.9, label: "N5 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.444, gauge: 0, icdGroup: "none", stellarType: "conduct", customBonus: { stellarDmgPct: 72 } },
          { offset: 4.8, label: "N5強化 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.444, gauge: 0, icdGroup: "none", hits: 3, hitInterval: 2.9, stellarType: "conduct", customBonus: { stellarDmgPct: 122 } },
          // 懲戒・躍動拳 強化重撃 (星電導変換: 275.3% × 4回, 固有星電導+122%)
          { offset: 2.45, label: "強化重撃 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.753, gauge: 0, icdGroup: "none", hits: 4, hitInterval: 2.9, stellarType: "conduct", customBonus: { stellarDmgPct: 122 } },
        ],
      },
  ],
};
