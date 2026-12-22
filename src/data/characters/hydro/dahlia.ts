import type { CharacterDef } from "../../../types/sim";

/**
 * ダリア (Dahlia) ★4 水 / 片手剣
 * 公式仕様 (kqmsim dahlia, Lv10):
 * - E (受洗の礼典): 31F(0.52s) / J29F, CD9s (419.04%, 水粒子3)
 * - Q (純光の祈り): 52F(0.87s) / D・J51F, CD15s (731.52% + シールド + 攻撃速度バフ)
 * - C (重撃): 42F(0.70s) / D・J10F (78.83% + 108.85%)
 * - N1〜N4: 21/21/39/62F
 */
export const dahlia: CharacterDef = {
  id: "dahlia",
  name: "ダリア",
  enName: "Dahlia",
  element: "hydro",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/dahlia.webp",
  energyCost: 60,
  base: { hp: 12506.15, atk: 189.03, def: 559.67, em: 0 },
  ascension: { hpPct: 24 },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "er", goblet: "hpPct", circlet: "hpPct" },
  subStatPriority: ["er", "hpPct", "cr", "cd"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "受洗の礼典 (419.0% + 水粒子3)",
      kind: "skill",
      duration: 0.52,
      cancelDuration: { jump: 0.48 },
      cooldown: 9,
      cdGroup: "skill",
      particles: [{ offset: 0.45, element: "hydro", count: 3 }],
      hits: [
        { offset: 0.45, label: "受洗の礼典", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 4.1904, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "純光の祈り (731.5% + シールド)",
      kind: "burst",
      duration: 0.87,
      cancelDuration: { dash: 0.85, jump: 0.85 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.5, label: "純光の祈り", category: "burst", element: "hydro", scaleStat: "atk", multiplier: 7.3152, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (78.8% + 108.9%)",
      kind: "charged",
      duration: 0.7,
      cancelDuration: { dash: 0.17, jump: 0.17 },
      hits: [
        { offset: 0.17, label: "重撃 1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 0.7883, gauge: 0, icdGroup: "dahlia-c" },
        { offset: 0.17, label: "重撃 2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.0885, gauge: 0, icdGroup: "dahlia-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.35,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.25, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8608, gauge: 0, icdGroup: "dahlia-n" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.22, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7927, gauge: 0, icdGroup: "dahlia-n" }],
        },
        {
          stepDuration: 0.65,
          hits: [
            { offset: 0.23, label: "通常3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4694, gauge: 0, icdGroup: "dahlia-n" },
            { offset: 0.25, label: "通常3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5736, gauge: 0, icdGroup: "dahlia-n" },
          ],
        },
        {
          stepDuration: 1.03,
          hits: [{ offset: 0.35, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.2979, gauge: 0, icdGroup: "dahlia-n" }],
        },
      ],
    },
  ],
};
