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
        duration: 0.55,
        cooldown: 18,
        cdGroup: "skill",
        particles: [{ offset: 0.35, element: "anemo", count: 2 }],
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
          { offset: 0.45, label: "勝利の術", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.72, gauge: 1, icdGroup: "none" },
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
          { offset: 1.0, label: "爆発 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 4.7376, specialMult: 1.4, gauge: 2, icdGroup: "none", stellarType: "swirl" },
        ],
      },
    {
        id: "n3c",
        shortLabel: "星拡散連撃",
        name: "風翔剣 Lv1→Lv2→Lv3×3＋N1C連撃 (星拡散・A1平均1.45x + 風粒子3)",
        kind: "special",
        duration: 10.98,
        particles: [
          { offset: 1.5, element: "anemo", count: 1 },
          { offset: 4.5, element: "anemo", count: 1 },
          { offset: 7.5, element: "anemo", count: 1 },
        ],
        hits: [
          // Lv2 精霊 (201.6% 星拡散 × 1.2x)
          { offset: 1.2, label: "風翔剣Lv2 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.016, specialMult: 1.2, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // Lv3 精霊 DoT×4 (80.64%×4) + 終撃 (282.24%) × 3セット (A1平均1.45x)
          { offset: 2.4, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.4, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 3.3, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.4, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          { offset: 5.2, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.45, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 6.1, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.45, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          { offset: 8.0, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.5, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 8.9, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.5, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // ピニオン追撃 (vesna/skill.go L273: 通常の風スキルダメージ、星拡散扱いではない)
          { offset: 1.8, label: "羽根追撃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.5616, gauge: 1, icdGroup: "vesna-pinion", hits: 6, hitInterval: 1.3 },
        ],
      },
    {
        id: "q_se_combo",
        shortLabel: "2[N1C sE] Q sE3 2[N1C sE3]",
        name: "星拡散連撃(Qあり): 2[N1C sE] + Q sE3 + 2[N1C sE3] (風翔剣Lv2+Q+Lv3×3 + 風粒子3)",
        kind: "burst",
        duration: 11.05,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [
          { offset: 1.2, element: "anemo", count: 1 },
          { offset: 5.5, element: "anemo", count: 1 },
          { offset: 8.5, element: "anemo", count: 1 },
        ],
        hits: [
          // 1〜2段目: N1C sE1 → N1C sE2 (Lv2 精霊 201.6% 星拡散 × 1.2x)
          { offset: 2.6, label: "風翔剣Lv2 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.016, specialMult: 1.2, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // 3段目: Q (473.76% 星拡散 × 1.4x) → sE3
          { offset: 4.2, label: "爆発 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 4.7376, specialMult: 1.4, gauge: 2, icdGroup: "none", stellarType: "swirl" },
          { offset: 5.4, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.4, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 6.05, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.4, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // 4段目: N1C sE3
          { offset: 7.6, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.45, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 8.25, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.45, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // 5段目: N1C sE3
          { offset: 9.8, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.5, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 10.45, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.5, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // ピニオン追撃 (本家R1実測: 8ヒット)
          { offset: 1.0, label: "羽根追撃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.5616, gauge: 1, icdGroup: "vesna-pinion", hits: 8, hitInterval: 1.2 },
        ],
      },
    {
        id: "n3c_se_combo",
        shortLabel: "2[N1C sE] N3C sE3 2[N1C sE3]",
        name: "星拡散連撃(Qなし): 2[N1C sE] + N3C sE3 + 2[N1C sE3] (風翔剣Lv2+Lv3×3 + 風粒子3)",
        kind: "special",
        duration: 11.45,
        particles: [
          { offset: 1.2, element: "anemo", count: 1 },
          { offset: 5.7, element: "anemo", count: 1 },
          { offset: 8.7, element: "anemo", count: 1 },
        ],
        hits: [
          // 1〜2段目: N1C sE1 → N1C sE2 (Lv2 精霊 201.6% 星拡散 × 1.2x)
          { offset: 2.6, label: "風翔剣Lv2 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.016, specialMult: 1.2, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // 3段目: N3C sE3
          { offset: 5.7, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.4, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 6.35, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.4, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // 4段目: N1C sE3
          { offset: 7.9, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.45, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 8.55, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.45, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // 5段目: N1C sE3
          { offset: 10.1, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.5, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 10.75, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.5, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // ピニオン追撃 (本家R2実測: 10〜12ヒット)
          { offset: 1.0, label: "羽根追撃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.5616, gauge: 1, icdGroup: "vesna-pinion", hits: 10, hitInterval: 1.0 },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "風巡りの剣舞 N(x) (1〜6段・臨戦中は風元素付与)",
        kind: "normal",
        duration: 0.35,
        hits: [
          { offset: 0.2, label: "通常1段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.799, gauge: 1, icdGroup: "vesna-na" },
        ],
        normalSequence: [
          { stepDuration: 0.35, hits: [{ offset: 0.2, label: "通常1段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.799, gauge: 1, icdGroup: "vesna-na" }] },
          { stepDuration: 0.38, hits: [{ offset: 0.2, label: "通常2段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.9622, gauge: 1, icdGroup: "vesna-na" }] },
          { stepDuration: 0.48, hits: [{ offset: 0.18, label: "通常3段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.5551, gauge: 1, icdGroup: "vesna-na", hits: 2, hitInterval: 0.12 }] },
          { stepDuration: 0.45, hits: [{ offset: 0.24, label: "通常4段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.1696, gauge: 1, icdGroup: "vesna-na" }] },
          { stepDuration: 0.48, hits: [{ offset: 0.26, label: "通常5段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.2342, gauge: 1, icdGroup: "vesna-na" }] },
          { stepDuration: 0.55, hits: [{ offset: 0.32, label: "通常6段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.428, gauge: 1, icdGroup: "vesna-na" }] },
        ],
      },
    {
        id: "ca",
        shortLabel: "C",
        name: "重撃 (263.0%・臨戦中は風元素付与)",
        kind: "charged",
        duration: 0.65,
        hits: [
          { offset: 0.35, label: "重撃", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 2.6299, gauge: 1, icdGroup: "vesna-ca" },
        ],
      },
  ],
};
