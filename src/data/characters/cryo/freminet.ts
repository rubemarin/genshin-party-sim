import type { CharacterDef } from "../../../types/sim";

/**
 * フレミネ (Freminet) ★4 氷 / 両手剣
 * 公式仕様 (kqmsim freminet, Lv10):
 * - E (プレッシャー・フロウ): 46F(0.77s) / D32F / J31F, CD10s (149.47% + 高圧粉砕Lv4物理438.19%, 氷粒子2)
 * - Q (シャドウハンターの奇襲): 51F(0.85s), CD15s (573.12%)
 * - N1〜N4: 32/33/59/68F
 * - C1: 高圧粉砕CR+15% / C4: ATK+18% / C6: CD+36%
 */
export const freminet: CharacterDef = {
  id: "freminet",
  name: "フレミネ",
  enName: "Freminet",
  element: "cryo",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/freminet.webp",
  energyCost: 60,
  base: { hp: 12071.16, atk: 254.88, def: 708.46, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "atkPct", goblet: "cryoDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: ({ slot }) => ({
    atkPct: slot.constellation >= 4 ? 18 : 0,
    cd: slot.constellation >= 6 ? 36 : 0,
    ...(slot.constellation >= 1 ? { categoryCr: { skill: 15 } } : {}),
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "プレッシャー・フロウ (149.5% + 高圧粉砕Lv4物理438.2% + 氷粒子2)",
      kind: "skill",
      duration: 0.77,
      cancelDuration: { dash: 0.53, jump: 0.52 },
      cooldown: 10,
      cdGroup: "skill",
      particles: [{ offset: 0.48, element: "cryo", count: 2 }],
      hits: [
        { offset: 0.48, label: "プレッシャー・フロウ", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.4947, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "se",
      shortLabel: "高圧粉砕",
      name: "高圧粉砕 Lv.4 (物理438.2% + C2エネ+3)",
      kind: "skill",
      duration: 0.85,
      cancelDuration: { dash: 0.72, jump: 0.68 },
      hits: [
        { offset: 0.62, label: "高圧粉砕 Lv.4", category: "skill", element: "physical", scaleStat: "atk", multiplier: 4.3819, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "シャドウハンターの奇襲 (573.1%)",
      kind: "burst",
      duration: 0.85,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.73, label: "シャドウハンターの奇襲", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 5.7312, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.53,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.53,
          hits: [{ offset: 0.43, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.6652, gauge: 0, icdGroup: "freminet-n" }],
        },
        {
          stepDuration: 0.55,
          hits: [{ offset: 0.38, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.5948, gauge: 0, icdGroup: "freminet-n" }],
        },
        {
          stepDuration: 0.98,
          hits: [{ offset: 0.52, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.0144, gauge: 0, icdGroup: "freminet-n" }],
        },
        {
          stepDuration: 1.13,
          hits: [{ offset: 0.7, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.4473, gauge: 0, icdGroup: "freminet-n" }],
        },
      ],
    },
  ],
};
