import type { CharacterDef } from "../../../types/sim";
import { HEXEREI_CHAR_IDS } from "../../weapons/utils";

/**
 * モナ (Mona) ★5 水 / 法器
 * 公式仕様 (kqmsim mona, Lv10):
 * - E (水中幻願): 43F(0.72s) / D36F / J28F, CD12s (57.6%×4 + 破裂239.04%, 水粒子3.3)
 * - Q (星命定軌): 127F(2.12s) / J104F, CD15s (星異+60% 14s + 破裂796.32% / 魔導・C1・C2・C4)
 * - C (重撃): 54F(0.90s), 269.50%
 * - N1〜N4: 18/23/39/67F (67.68%/64.80%/80.64%/101.09%)
 */
export const mona: CharacterDef = {
  id: "mona",
  name: "モナ",
  enName: "Mona",
  element: "hydro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/mona.png",
  energyCost: 60,
  base: { hp: 10409.02, atk: 287.01, def: 653.27, em: 0 },
  ascension: { er: 32 },
  defaultWeaponId: "prototypeamber",
  defaultArtifactId: "celestialgift",
  defaultMains: { sands: "er", goblet: "hydroDmg", circlet: "cr" },
  subStatPriority: ["er", "cr", "cd", "atkPct"],
  passive: ({ stats }) => ({
    dmgBonus: { hydro: stats.er * 0.2 }, // A4: 元素チャージ効率の20%分、水元素ダメージアップ
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "水中幻願 (57.6%×4 + 破裂239% + 水粒子3.3)",
      kind: "skill",
      duration: 0.72,
      cancelDuration: { dash: 0.6, jump: 0.47 },
      cooldown: 12,
      cdGroup: "skill",
      particles: [{ offset: 4.5, element: "hydro", count: 3.3 }],
      hits: [
        { offset: 1.43, label: "水中幻願 破裂", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 2.3904, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "mona-e-off",
          label: "水中幻願 継続",
          startOffset: 1.43,
          interval: 0.98,
          count: 4,
          hit: { label: "水中幻願", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 0.576, gauge: 1, icdGroup: "mona-off" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "星命定軌 (星異+60% 魔導延長14s / C1反応+15% / C2熟知+80 / C4率+15%)",
      kind: "burst",
      duration: 2.12,
      cancelDuration: { jump: 1.73 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "mona-omen",
          label: "モナQ 星異+60% & 魔導強化 (延長14s・蒸発+15%) & C1/C2/C4",
          target: "party",
          startOffset: 1.2,
          duration: 14,
          dynamic: ({ sourceSlot, partySlots }) => {
            const isHex = partySlots.filter((s) => HEXEREI_CHAR_IDS.has(s.charId)).length >= 2;
            return {
              dmgBonus: { all: 60 },
              cr: sourceSlot.constellation >= 4 ? 15 : 0,
              cd: sourceSlot.constellation >= 4 && isHex ? 15 : 0,
              em: sourceSlot.constellation >= 2 ? 80 : 0,
              reactionDmgBonus: {
                vaporize: (sourceSlot.constellation >= 1 ? 15 : 0) + (isHex ? 15 : 0),
                electroCharged: sourceSlot.constellation >= 1 ? 15 : 0,
                swirl: sourceSlot.constellation >= 1 ? 15 : 0,
              },
            };
          },
        },
      ],
      hits: [
        { offset: 1.78, label: "星異破裂", category: "burst", element: "hydro", scaleStat: "atk", multiplier: 7.9632, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (269.5% / 魔導星異延長)",
      kind: "charged",
      duration: 0.9,
      hits: [
        { offset: 0.75, label: "モナ重撃", category: "charged", element: "hydro", scaleStat: "atk", multiplier: 2.695, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.3,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.3,
          hits: [{ offset: 0.18, label: "通常1", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.6768, gauge: 1, icdGroup: "mona-na" }],
        },
        {
          stepDuration: 0.38,
          hits: [{ offset: 0.23, label: "通常2", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.648, gauge: 1, icdGroup: "mona-na" }],
        },
        {
          stepDuration: 0.65,
          hits: [{ offset: 0.42, label: "通常3", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.8064, gauge: 1, icdGroup: "mona-na" }],
        },
        {
          stepDuration: 1.12,
          hits: [{ offset: 0.45, label: "通常4", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 1.0109, gauge: 1, icdGroup: "mona-na" }],
        },
      ],
    },
  ],
};
