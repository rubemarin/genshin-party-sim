import type { CharacterDef } from "../../../types/sim";

/**
 * クレー (Klee) ★5 炎 / 法器
 * 公式仕様 (kqmsim klee, Lv10):
 * - N1〜N3: 23F/27F/46F (129.89%, 112.32%, 161.86%)
 * - C (爆裂花火): 59F / D31F / J30F (283.25%, A1爆裂花火ダメ+50%)
 * - E (ボンボン爆弾): 2チャージ制, 74F / D37F / J35F (跳ね171.36%×3 + 地雷59.04%×4, 炎粒子4, C2防御-23%)
 * - Q (ドッカン花火): 101F, CD15s (76.75%×22発, C6炎ダメ+10%)
 */
export const klee: CharacterDef = {
  id: "klee",
  name: "クレー",
  enName: "Klee",
  element: "pyro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/klee.png",
  energyCost: 60,
  base: { hp: 10286.57, atk: 310.93, def: 614.84, em: 0 },
  ascension: { pyroDmg: 28.8 },
  defaultWeaponId: "lostprayertothesacredwinds",
  defaultArtifactId: "adaycarvedfromrisingwinds",
  defaultMains: { sands: "atkPct", goblet: "pyroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct"],
  passive: () => ({ dmgBonus: { charged: 50 } }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "ボンボン爆弾 (2チャージ: 跳ね171.4%×3 + 地雷59%×4 + 炎粒子4)",
      kind: "skill",
      duration: 1.23,
      cancelDuration: { dash: 0.62, jump: 0.58 },
      cooldown: 0.5,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "pyro", count: 4 }],
      buffs: [
        {
          id: "klee-c2-def",
          label: "クレーC2: ブービートラップ敵防御-23%",
          target: "party",
          startOffset: 1.0,
          duration: 10,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 2 ? { defShred: 23 } : {}),
        },
      ],
      hits: [
        { offset: 0.35, label: "ボンボン爆弾", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.7136, gauge: 1, icdGroup: "klee-e", hits: 3, hitInterval: 0.22 },
        { offset: 1.0, label: "ブービートラップ", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 0.5904, gauge: 1, icdGroup: "klee-mine", hits: 4, hitInterval: 0.12 },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "ドッカン花火 (レーザー76.8%×22発 / C6炎ダメ+10%)",
      kind: "burst",
      duration: 1.68,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "klee-c6-pyro",
          label: "クレーC6: チーム全員炎ダメ+10%",
          target: "party",
          startOffset: 0.5,
          duration: 25,
          dynamic: ({ sourceSlot }) =>
            sourceSlot.constellation >= 6 ? { dmgBonus: { pyro: 10 } } : {},
        },
      ],
      hits: [],
      offFields: [
        {
          id: "klee-q-lasers",
          label: "ドッカン花火",
          startOffset: 1.0,
          interval: 0.42,
          count: 22,
          hit: { label: "ドッカン花火", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 0.7675, gauge: 1, icdGroup: "klee-q" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃・爆裂花火 (283.2% / D・Jキャンセル対応)",
      kind: "charged",
      duration: 0.98,
      cancelDuration: { dash: 0.52, jump: 0.5 },
      hits: [
        { offset: 0.5, label: "爆裂花火・重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.8325, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n3",
      shortLabel: "N3",
      name: "通常3段 (1.60s: N1〜N3)",
      kind: "normal",
      duration: 1.6,
      hits: [
        { offset: 0.25, label: "通常1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2989, gauge: 1, icdGroup: "klee-na" },
        { offset: 0.73, label: "通常2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.1232, gauge: 1, icdGroup: "klee-na" },
        { offset: 1.4, label: "通常3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.6186, gauge: 1, icdGroup: "klee-na" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N3 可変段数)",
      kind: "normal",
      duration: 0.38,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.38,
          hits: [{ offset: 0.25, label: "通常1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2989, gauge: 1, icdGroup: "klee-na" }],
        },
        {
          stepDuration: 0.45,
          hits: [{ offset: 0.35, label: "通常2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.1232, gauge: 1, icdGroup: "klee-na" }],
        },
        {
          stepDuration: 0.77,
          hits: [{ offset: 0.57, label: "通常3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.6186, gauge: 1, icdGroup: "klee-na" }],
        },
      ],
    },
  ],
};
