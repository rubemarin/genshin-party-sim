import type { CharacterDef } from "../../../types/sim";

/**
 * ドリー (Dori) ★4 雷 / 両手剣
 * 公式仕様 (kqmsim dori, Lv10):
 * - E (トラブルシューター): 43F(0.72s), CD9s (265.10% + アフターサービス弾56.81%×2/C1:×3, 雷粒子2)
 * - Q (アルカサルザライ): 56F(0.93s), CD20s (28.59%×12 + チームエネ+15)
 * - N1〜N3: 44/46/108F
 */
export const dori: CharacterDef = {
  id: "dori",
  name: "ドリー",
  enName: "Dori",
  element: "electro",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/dori.webp",
  energyCost: 80,
  base: { hp: 12397.4, atk: 223.02, def: 723.47, em: 0 },
  ascension: { hpPct: 24 },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "er", goblet: "hpPct", circlet: "heal" },
  subStatPriority: ["er", "hpPct", "cr", "cd"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "ジンニーランプ・トラブルシューター (265.1% + 追撃弾56.8%×2 + 雷粒子2)",
      kind: "skill",
      duration: 0.72,
      cooldown: 9,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "electro", count: 2 }],
      hits: [
        { offset: 0.35, label: "トラブルシューター砲", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.651, gauge: 1, icdGroup: "none" },
        { offset: 1.0, label: "アフターサービス弾", category: "skill", element: "electro", scaleStat: "atk", multiplier: 0.5681, gauge: 1, icdGroup: "dori-e", hits: 2, hitInterval: 0.2 },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "アルカサルザライの極上サービス (28.6%×12 + エネ+15)",
      kind: "burst",
      duration: 0.93,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      flatEnergy: [{ offset: 2.0, amount: 15, target: "party" }],
      hits: [],
      offFields: [
        {
          id: "dori-q-tether",
          label: "ランプの精 連結",
          startOffset: 0.8,
          interval: 0.8,
          count: 12,
          hit: { label: "ランプの精 雷撃", category: "burst", element: "electro", scaleStat: "atk", multiplier: 0.2859, gauge: 1, icdGroup: "dori-q" },
        },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N3 可変段数)",
      kind: "normal",
      duration: 0.73,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.73,
          hits: [{ offset: 0.45, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.7833, gauge: 0, icdGroup: "dori-n" }],
        },
        {
          stepDuration: 0.77,
          hits: [
            { offset: 0.32, label: "通常2-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8119, gauge: 0, icdGroup: "dori-n" },
            { offset: 0.55, label: "通常2-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8524, gauge: 0, icdGroup: "dori-n" },
          ],
        },
        {
          stepDuration: 1.8,
          hits: [{ offset: 1.0, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.5381, gauge: 0, icdGroup: "dori-n" }],
        },
      ],
    },
  ],
};
