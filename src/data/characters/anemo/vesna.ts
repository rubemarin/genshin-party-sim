import type { CharacterDef } from "../../../types/sim";

export const vesna: CharacterDef = {
  id: "vesna",
  name: "ヴェスナ",
  enName: "Vesna",
  element: "anemo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/vesna.webp",
  energyCost: 60,
  base: { hp: 13262, atk: 354, def: 730, em: 0 },
  ascension: { cr: 19.2 },
  enablesStellarSwirl: true,
  defaultWeaponId: "beyond_the_chrysalis",
  defaultArtifactId: "heart_of_the_furnace",
  defaultMains: { sands: "atkPct", goblet: "atkPct", circlet: "cd" },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: ({ partyElements, slot }) => {
      // 星拡散基礎ダメ+14%は E のチームバフ (vesna-ssw-base) 側で適用し本人二重加算を防止
      // A4「法典『冬の凱旋』」(C4で3倍): 氷/風1人につきATK+6%(C4:+18%)、その他1人につきEM+25(C4:+75)
      const mult = slot.constellation >= 4 ? 3 : 1;
      const cryoAnemo = (partyElements ?? []).filter((e) => e === "cryo" || e === "anemo").length;
      const other = Math.max(0, (partyElements ?? []).length - cryoAnemo);
      return {
        atkPct: cryoAnemo * 6 * mult,
        em: other * 25 * mult,
      };
    },
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "操典「勝利への道筋」 (風巡りの臨戦15s + 剣気2層 + 風粒子2)",
        kind: "skill",
        duration: 0.433,
        cooldown: 18,
        cdGroup: "skill",
        particles: [{ offset: 0.483, element: "anemo", count: 2 }],
        buffs: [
          {
            id: "vesna-ssw-base",
            label: "ヴェスナ: チーム星拡散基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 18,
            dynamic: ({ sourceStats }) => ({
              stellarBaseDmgBonus: Math.min(14, Math.floor((sourceStats.atk / 100) * 0.7 * 100) / 100),
            }),
          },
        ],
        hits: [
          { offset: 0.483, label: "勝利の術", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.72, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "se1",
        shortLabel: "sE1",
        hidden: true,
        name: "風翔剣 Lv1 (羽根追撃56.16%×2 + 風粒子1)",
        kind: "special",
        duration: 0.417,
        particles: [{ offset: 0.15, element: "anemo", count: 1 }],
        hits: [
          { offset: 0.15, label: "羽根追撃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.5616, gauge: 1, icdGroup: "vesna-pinion", hits: 2, hitInterval: 0.15 },
        ],
      },
    {
        id: "se2",
        shortLabel: "sE2",
        hidden: true,
        name: "風翔剣 Lv2 (星拡散 201.6% × A1 1.2x + 羽根追撃×2 + 風粒子1)",
        kind: "special",
        duration: 0.667,
        particles: [{ offset: 0.283, element: "anemo", count: 1 }],
        hits: [
          { offset: 0.783, label: "風翔剣Lv2 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.016, specialMult: 1.2, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          { offset: 0.283, label: "羽根追撃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.5616, gauge: 1, icdGroup: "vesna-pinion", hits: 2, hitInterval: 0.2 },
        ],
      },
    {
        id: "se3",
        shortLabel: "sE3",
        hidden: true,
        name: "風翔剣 Lv3 (星拡散 80.64%×4 + 終撃282.24% × A1 1.45x + 羽根追撃×2 + 風粒子1)",
        kind: "special",
        duration: 1.167,
        particles: [{ offset: 0.4, element: "anemo", count: 1 }],
        hits: [
          { offset: 0.4, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.45, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.144, stellarType: "swirl" },
          { offset: 1.167, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.45, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          { offset: 0.3, label: "羽根追撃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.5616, gauge: 1, icdGroup: "vesna-pinion", hits: 2, hitInterval: 0.3 },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (星拡散 473.8% × A1 1.4x)",
        kind: "burst",
        duration: 2.1,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 2.2, label: "爆発 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 4.7376, specialMult: 1.4, gauge: 2, icdGroup: "none", stellarType: "swirl" },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "風巡りの剣舞 N(x) (1〜6段・臨戦中は風元素付与)",
        kind: "normal",
        duration: 0.233,
        hits: [
          { offset: 0.217, label: "通常1段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.799, gauge: 1, icdGroup: "vesna-na" },
        ],
        normalSequence: [
          { stepDuration: 0.233, hits: [{ offset: 0.217, label: "通常1段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.799, gauge: 1, icdGroup: "vesna-na" }] },
          { stepDuration: 0.55, hits: [{ offset: 0.317, label: "通常2段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.9622, gauge: 1, icdGroup: "vesna-na" }] },
          { stepDuration: 0.4, hits: [{ offset: 0.167, label: "通常3段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.5551, gauge: 1, icdGroup: "vesna-na", hits: 2, hitInterval: 0.183 }] },
          { stepDuration: 0.517, hits: [{ offset: 0.35, label: "通常4段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.1696, gauge: 1, icdGroup: "vesna-na" }] },
          { stepDuration: 0.667, hits: [{ offset: 0.333, label: "通常5段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.2342, gauge: 1, icdGroup: "vesna-na" }] },
          { stepDuration: 0.833, hits: [{ offset: 0.483, label: "通常6段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.428, gauge: 1, icdGroup: "vesna-na" }] },
        ],
      },
    {
        id: "ca",
        shortLabel: "C",
        name: "重撃 (263.0%・臨戦中は風元素付与)",
        kind: "charged",
        duration: 0.517,
        hits: [
          { offset: 0.517, label: "重撃", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 2.6299, gauge: 1, icdGroup: "vesna-ca" },
        ],
      },
    {
        id: "n1c",
        shortLabel: "N1C",
        name: "N1C (通常1段+重撃 / 臨戦中 剣気+3pt)",
        kind: "charged",
        duration: 0.75,
        hits: [
          { offset: 0.217, label: "通常1段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.799, gauge: 1, icdGroup: "vesna-na" },
          { offset: 0.75, label: "重撃", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 2.6299, gauge: 1, icdGroup: "vesna-ca" },
        ],
      },
    {
        id: "n3c",
        shortLabel: "N3C",
        name: "N3C (通常1〜3段+重撃 / 臨戦中 剣気+6pt)",
        kind: "charged",
        duration: 1.7,
        hits: [
          { offset: 0.217, label: "通常1段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.799, gauge: 1, icdGroup: "vesna-na" },
          { offset: 0.55, label: "通常2段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.9622, gauge: 1, icdGroup: "vesna-na" },
          { offset: 0.95, label: "通常3段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.5551, gauge: 1, icdGroup: "vesna-na", hits: 2, hitInterval: 0.183 },
          { offset: 1.7, label: "重撃", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 2.6299, gauge: 1, icdGroup: "vesna-ca" },
        ],
      },
    {
        id: "se",
        shortLabel: "sE",
        name: "風翔剣 (特殊スキル: sE1→sE2→sE3×3 自動切替 / 剣気6pt消費)",
        kind: "special",
        duration: 0.417,
        particles: [{ offset: 0.15, element: "anemo", count: 1 }],
        hits: [
          { offset: 0.15, label: "羽根追撃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.5616, gauge: 1, icdGroup: "vesna-pinion", hits: 2, hitInterval: 0.15 },
        ],
      },
  ],
};
