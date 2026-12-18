import type { CharacterDef } from "../../../types/sim";

export const kokomi: CharacterDef = {
  id: "kokomi",
  name: "珊瑚宮心海",
  enName: "Sangonomiya Kokomi",
  element: "hydro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/kokomi.png",
  energyCost: 70,
  base: {
      "hp": 13470.5,
      "atk": 234.39,
      "def": 657.11,
      "em": 0
    },
  ascension: {
      "hydroDmg": 28.8
    },
  defaultWeaponId: "nightweaverslookingglass",
  defaultArtifactId: "flowerofparadiselost",
  defaultMains: {
      "sands": "hpPct",
      "goblet": "hydroDmg",
      "circlet": "heal"
    },
  subStatPriority: [
      "hpPct",
      "em",
      "er"
    ],
  passive: () => ({
    cr: -100, // 固有天賦: 会心率-100% / 治癒バフ+25%
  }),
  getCombos: (cons) => {
    const base = kokomi.combos;
    if (cons >= 1) return base;
    return base.map((cb) =>
      cb.id === "q_3n3"
        ? { ...cb, hits: cb.hits.filter((h) => !h.label.includes("C1魚影")) }
        : cb,
    );
  },
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "海月の誓い (2s毎水付着 + 水粒子4)",
        kind: "skill",
        duration: 1.02,
        cooldown: 20,
        cdGroup: "skill",
        particles: [
          { offset: 2.0, element: "hydro", count: 1 },
          { offset: 4.0, element: "hydro", count: 1 },
          { offset: 6.0, element: "hydro", count: 1 },
          { offset: 8.0, element: "hydro", count: 1 },
        ],
        hits: [
          { offset: 0.4, label: "化海月", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 1.965, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "kokomi-jellyfish",
            label: "化海月 水付着",
            startOffset: 2.0,
            interval: 2.0,
            count: 6,
            hit: { label: "化海月波紋", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 1.965, gauge: 1, icdGroup: "none" },
          },
        ],
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "海人の羽衣",
        "kind": "burst",
        "duration": 1.27,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.1875,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
    {
        id: "q_3n3",
        shortLabel: "Q 5N3D",
        name: "海人の羽衣 5×N3D (化海月更新 + 通常標準ICD + C1魚影5発)",
        kind: "burst",
        duration: 8.78,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.82, label: "海人の羽衣", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.1875, gauge: 2, icdGroup: "none" },
          // 本家 KQMsim Config: 5 × (N1 14f, N2 30f, N3 26f, Dash 20f) = 1.50s/セット (通常は標準ICD 2.5s/3hit で草下地を維持!)
          { offset: 1.48, label: "羽衣N1", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.145, gauge: 1, icdGroup: "kokomi-na", hits: 5, hitInterval: 1.50 },
          { offset: 1.72, label: "羽衣N2", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.145, gauge: 1, icdGroup: "kokomi-na", hits: 5, hitInterval: 1.50 },
          { offset: 2.15, label: "羽衣N3", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.165, gauge: 1, icdGroup: "kokomi-na", hits: 5, hitInterval: 1.50 },
          // 心海C1: 羽衣中のN3ごとに魚影(最大HP30%, ICDなし1U水付着!)
          { offset: 2.32, label: "C1魚影 (水1U)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.30, gauge: 1, icdGroup: "none", hits: 5, hitInterval: 1.50 },
        ],
        offFields: [
          // 心海A1: Q発動で化海月の継続時間を12sリフレッシュ!
          {
            id: "kokomi-jellyfish",
            label: "化海月 (Q延長)",
            startOffset: 2.0,
            interval: 2.0,
            count: 6,
            hit: { label: "化海月波紋", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 1.965, gauge: 1, icdGroup: "none" },
          },
        ],
      },
    {
        id: "n2c",
        shortLabel: "N2C",
        name: "通常2段 + 重撃 (開花トリガー水付着)",
        kind: "charged",
        duration: 1.75,
        hits: [
          { offset: 0.25, label: "通常1", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 1.23, gauge: 1, icdGroup: "kokomi-na" },
          { offset: 0.55, label: "通常2", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 1.11, gauge: 1, icdGroup: "kokomi-na" },
          { offset: 1.35, label: "重撃 (水1U)", category: "charged", element: "hydro", scaleStat: "atk", multiplier: 2.67, gauge: 1, icdGroup: "none" },
        ],
      },
  ],
};
