import type { CharacterDef } from "../../../types/sim";

export const klee: CharacterDef = {
  id: "klee",
  name: "クレー",
  enName: "Klee",
  element: "pyro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/klee.png",
  energyCost: 60,
  base: {
      "hp": 10286.57,
      "atk": 310.93,
      "def": 614.84,
      "em": 0
    },
  ascension: {
      "pyroDmg": 28.8
    },
  defaultWeaponId: "lostprayertothesacredwinds",
  defaultArtifactId: "adaycarvedfromrisingwinds",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct"
    ],
  passive: () => ({ dmgBonus: { charged: 50 } }),
  combos: [
    {
        id: "2e",
        shortLabel: "2E",
        name: "ボンボン爆弾×2 (跳ね3回×2 + ブービートラップ + 炎粒子8)",
        kind: "skill",
        duration: 2.47,
        cooldown: 20,
        cdGroup: "skill",
        particles: [
          { offset: 0.4, element: "pyro", count: 4 },
          { offset: 1.1, element: "pyro", count: 4 },
        ],
        buffs: [
          {
            id: "klee-c2-def",
            label: "クレーC2: ブービートラップ敵防御-23%",
            target: "party",
            startOffset: 1.1,
            duration: 10,
            dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 2 ? { defShred: 23 } : {}),
          },
        ],
        hits: [
          { offset: 0.35, label: "ボンボン爆弾", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.714, gauge: 1, icdGroup: "klee-e", hits: 6, hitInterval: 0.18 },
          { offset: 1.1, label: "ブービートラップ", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 0.59, gauge: 1, icdGroup: "klee-mine", hits: 8, hitInterval: 0.12 },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "ドッカン花火 (レーザー76.8%×24発)",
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
        id: "n1c_combo",
        shortLabel: "N1C連打",
        name: "爆裂花火重撃ループ (N1+強化重撃×6)",
        kind: "charged",
        duration: 9.2,
        hits: [
          { offset: 0.35, label: "通常1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.299, gauge: 1, icdGroup: "klee-na", hits: 6, hitInterval: 1.0 },
          { offset: 0.75, label: "爆裂花火・重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.832, gauge: 1, icdGroup: "none", hits: 6, hitInterval: 1.0 },
        ],
      },
    {
        id: "e",
        shortLabel: "E",
        name: "ボンボン爆弾×1 (跳ね3回 + ブービートラップ + 炎粒子4)",
        kind: "skill",
        duration: 1.23,
        cooldown: 10,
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
          { offset: 0.35, label: "ボンボン爆弾", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.714, gauge: 1, icdGroup: "klee-e", hits: 3, hitInterval: 0.22 },
          { offset: 1.0, label: "ブービートラップ", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 0.59, gauge: 1, icdGroup: "klee-mine", hits: 4, hitInterval: 0.12 },
        ],
      },
  ],
};
