import type { CharacterDef } from "../../../types/sim";
import { MOONSIGN_CHAR_IDS } from "../../weapons/utils";

/**
 * アイノ (Aino) ★4 水 / 両手剣
 * 公式仕様 (kqmsim aino, Lv10):
 * - E (アイデアキャッチャー): 49F(0.82s) / D39F / J38F, CD10s (118.08% + 339.84%, 水粒子3)
 * - Q (お水ひえひえ装置): 54F(0.90s), CD13.5s (36.20%×10 + A4熟知50%加算)
 * - N1〜N3: 32/43/62F
 * - C1: E/Q後熟知+80 / C6: 月反応ダメ+15%(満照+35%)
 */
export const aino: CharacterDef = {
  id: "aino",
  name: "アイノ",
  enName: "Aino",
  element: "hydro",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/aino.webp",
  energyCost: 50,
  base: { hp: 11201.16, atk: 242.13, def: 607.44, em: 0 },
  ascension: { em: 96 },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "silkenmoonsserenade",
  defaultMains: { sands: "er", goblet: "em", circlet: "cr" },
  subStatPriority: ["er", "em", "cr", "cd"],
  passive: ({ slot, partySlots, stats }) => {
    const moonsign = partySlots.filter((s) => MOONSIGN_CHAR_IDS.has(s.charId)).length;
    const c6Lunar = slot.constellation >= 6 ? (moonsign >= 2 ? 35 : 15) : 0;
    return {
      ...(slot.constellation >= 1 ? { em: 80 } : {}),
      flatDmg: { burst: stats.em * 0.5 },
      ...(c6Lunar > 0
        ? { reactionDmgBonus: { lunarBloom: c6Lunar, lunarCharged: c6Lunar, lunarCrystallize: c6Lunar } }
        : {}),
    };
  },
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "アイデアキャッチャー (118.1% + 339.8% + 水粒子3)",
      kind: "skill",
      duration: 0.82,
      cancelDuration: { dash: 0.65, jump: 0.63 },
      cooldown: 10,
      cdGroup: "skill",
      particles: [{ offset: 0.55, element: "hydro", count: 3 }],
      hits: [
        { offset: 0.25, label: "アイデアキャッチャー 1", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 1.1808, gauge: 1, icdGroup: "aino-e" },
        { offset: 0.55, label: "アイデアキャッチャー 2", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 3.3984, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "お水ひえひえ装置 (36.2%×10 + A4熟知50%加算)",
      kind: "burst",
      duration: 0.9,
      cooldown: 13.5,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [],
      offFields: [
        {
          id: "aino-q-off",
          label: "お水ひえひえ装置",
          startOffset: 1.2,
          interval: 1.1,
          count: 10,
          hit: { label: "水弾", category: "burst", element: "hydro", scaleStat: "atk", multiplier: 0.362, gauge: 1, icdGroup: "aino-qoff" },
        },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N3 可変段数)",
      kind: "normal",
      duration: 0.53,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.53,
          hits: [{ offset: 0.38, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.3145, gauge: 0, icdGroup: "aino-n" }],
        },
        {
          stepDuration: 0.72,
          hits: [{ offset: 0.33, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.3084, gauge: 0, icdGroup: "aino-n" }],
        },
        {
          stepDuration: 1.03,
          hits: [
            { offset: 0.58, label: "通常3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9729, gauge: 0, icdGroup: "aino-n" },
            { offset: 0.72, label: "通常3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9729, gauge: 0, icdGroup: "aino-n" },
          ],
        },
      ],
    },
  ],
};
