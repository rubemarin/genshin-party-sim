import type { CharacterDef } from "../../../types/sim";

export const lohen: CharacterDef = {
  id: "lohen",
  name: "ローエン",
  enName: "Lohen",
  element: "cryo",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/lohen.webp",
  energyCost: 60,
  base: {
      "hp": 12858.21,
      "atk": 344.42,
      "def": 783.93,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "disasterandremorse",
  defaultArtifactId: "adaycarvedfromrisingwinds",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cd"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "em"
    ],
  passive: () => ({
      atkPct: 15,
      dmgBonus: { normal: 40, charged: 40 }, // 魔導バフ
    }),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "元素スキル",
        "kind": "skill",
        "duration": 0.35,
        "cooldown": 18,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "元素スキル",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.6009,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "戦意爆発 (213.8%×1.4 × 6段 = 1796%)",
        kind: "burst",
        duration: 2.15,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.75, label: "戦意爆発斬", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 2.9932, gauge: 1, icdGroup: "lohen-q", hits: 6, hitInterval: 0.12 },
        ],
      },
    {
        id: "e_combo",
        shortLabel: "E 連撃",
        name: "氷刃連撃 (N1C2×9 + 特殊スキル×2 + 氷粒子5)",
        kind: "normal",
        duration: 10.62,
        cooldown: 15,
        cdGroup: "skill",
        particles: [
          { offset: 1.0, element: "cryo", count: 2 },
          { offset: 4.0, element: "cryo", count: 2 },
          { offset: 7.0, element: "cryo", count: 1 },
        ],
        hits: [
          // N1 (171.4%) × 9 + 重撃2連 (209.1% × 2) × 9
          { offset: 0.4, label: "氷刃 N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.714, gauge: 1, icdGroup: "lohen-na", hits: 9, hitInterval: 0.85 },
          { offset: 0.65, label: "氷刃重撃(1)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.091, gauge: 1, icdGroup: "lohen-ca", hits: 9, hitInterval: 0.85 },
          { offset: 0.85, label: "氷刃重撃(2)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.091, gauge: 1, icdGroup: "lohen-ca", hits: 9, hitInterval: 0.85 },
          // 特殊スキル (114%×4 × 1.4倍 = 638.4%) × 2回
          { offset: 1.2, label: "特殊スキル貫通撃", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.596, gauge: 1, icdGroup: "lohen-e", hits: 4, hitInterval: 0.12 },
          { offset: 5.2, label: "特殊スキル貫通撃", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.596, gauge: 1, icdGroup: "lohen-e", hits: 4, hitInterval: 0.12 },
        ],
      },
  ],
};
