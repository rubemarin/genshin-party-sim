import type { CharacterDef } from "../../../types/sim";

/**
 * バレリー (Valeriy) ★4 雷 / 片手剣
 * 公式仕様 (kqmsim valeriy, Lv10):
 * - E: 31F(0.52s), CD10s (298.8%, 雷粒子3 + シールド + C2チーム熟知+100)
 * - Q: 56F(0.93s) + 特殊重撃67F(1.12s) = 2.05s, CD15s (爆発243.22% + 特殊重撃412.56% + 雷撃56.74%×12 + 星電導実数加算 + C6)
 * - C (重撃): 50F(0.83s), 198.22%
 * - N1〜N3: 16/20/43F (64.21%/57.97%/89.78%)
 */
export const valeriy: CharacterDef = {
  id: "valeriy",
  name: "バレリー",
  enName: "Valeriy",
  element: "electro",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/valeriy.webp",
  energyCost: 60,
  base: { hp: 10004.92, atk: 254.88, def: 703, em: 0 },
  ascension: { atkPct: 24 },
  enablesStellarConduct: true,
  defaultWeaponId: "finaleofthedeep",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "atkPct", goblet: "atkPct", circlet: "atkPct" },
  subStatPriority: ["atkPct", "er", "cr", "cd"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "元素スキル (298.8% + シールド + C2チーム熟知+100 + 雷粒子3)",
      kind: "skill",
      duration: 0.52,
      cooldown: 10,
      cdGroup: "skill",
      particles: [{ offset: 0.45, element: "electro", count: 3 }],
      buffs: [
        {
          id: "valeriy-c2-em",
          label: "バレリーC2: チーム熟知+100",
          target: "party",
          startOffset: 0.45,
          duration: 15,
          dynamic: ({ sourceSlot }) => ({
            em: sourceSlot.constellation >= 2 ? 100 : 0,
          }),
        },
      ],
      hits: [
        { offset: 0.45, label: "スキル斬撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.988, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "元素爆発 + 特殊重撃 (雷追撃×12 + 星電導実数加算 + C6会心率10%/星ダメ40%)",
      kind: "burst",
      duration: 2.05,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "valeriy-ca-buff",
          label: "バレリー特殊重撃+A4+C6: 星電導実数加算 & C6雷CR+10%/星CD+40%",
          target: "party",
          startOffset: 1.5,
          duration: 18,
          dynamic: ({ sourceStats, sourceSlot, targetSlot }) => {
            const momentum = sourceSlot.constellation >= 4 ? 125 : 90;
            const sscScale = 1.31328 + 0.009 * momentum;
            const isC6 = sourceSlot.constellation >= 6;
            const isElectroChar = new Set([
              "mitya", "yaemiko", "cyno", "valeriy", "danika", "fischl", "clorinde", "varesa", "flins", "ineffa", "raiden",
            ]).has(targetSlot.charId);
            return {
              cr: isC6 && isElectroChar ? 10 : 0,
              stellarCdBonus: isC6 && isElectroChar ? 40 : 0,
              flatDmg:
                targetSlot.charId === "mitya" || targetSlot.charId === "cyno" || targetSlot.charId === "yaemiko"
                  ? { stellarConduct: sourceStats.atk * sscScale * (targetSlot.charId === "yaemiko" ? 0.35 : 1.0) }
                  : {},
            };
          },
        },
      ],
      hits: [
        { offset: 0.78, label: "爆発初撃", category: "burst", element: "electro", scaleStat: "atk", multiplier: 2.4322, gauge: 1, icdGroup: "none" },
        { offset: 1.72, label: "特殊重撃", category: "charged", element: "electro", scaleStat: "atk", multiplier: 4.1256, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "valeriy-q-dot",
          label: "バレリー爆発追撃",
          startOffset: 1.5,
          interval: 1.0,
          count: 12,
          hit: { label: "雷撃シェル", category: "burst", element: "electro", scaleStat: "atk", multiplier: 0.5674, gauge: 1, icdGroup: "valeriy-q" },
        },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "重撃 (198.2%)",
      kind: "charged",
      duration: 0.83,
      hits: [
        { offset: 0.65, label: "重撃", category: "charged", element: "electro", scaleStat: "atk", multiplier: 1.9822, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N3 可変段数)",
      kind: "normal",
      duration: 0.27,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.27,
          hits: [{ offset: 0.22, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6421, gauge: 0, icdGroup: "valeriy-n" }],
        },
        {
          stepDuration: 0.33,
          hits: [{ offset: 0.1, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5797, gauge: 0, icdGroup: "valeriy-n" }],
        },
        {
          stepDuration: 0.72,
          hits: [{ offset: 0.55, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8978, gauge: 0, icdGroup: "valeriy-n" }],
        },
      ],
    },
  ],
};
