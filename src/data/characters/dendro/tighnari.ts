import type { CharacterDef } from "../../../types/sim";

export const tighnari: CharacterDef = {
  id: "tighnari",
  name: "ティナリ",
  enName: "Tighnari",
  element: "dendro",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/tighnari.webp",
  energyCost: 40,
  base: {
      "hp": 10849.88,
      "atk": 267.88,
      "def": 630.21,
      "em": 0
    },
  ascension: {
      "dendroDmg": 28.8
    },
  defaultWeaponId: "hunterspath",
  defaultArtifactId: "wandererstroupe",
  defaultMains: {
      "sands": "em",
      "goblet": "dendroDmg",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "em",
      "atkPct"
    ],
  passive: ({ stats, slot }) => ({
    em: 50,
    dmgBonus: {
      charged: Math.min(60, stats.em * 0.06),
      burst: Math.min(60, stats.em * 0.06),
      ...(slot.constellation >= 2 ? { dendro: 20 } : {}),
    },
    ...(slot.constellation >= 1 ? { categoryCr: { charged: 15 } } : {}),
  }),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "識果の種 (草粒子3.5)",
        "kind": "skill",
        "duration": 0.35,
        "cooldown": 12,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "dendro",
            "count": 3.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "識果の種",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 2.6928,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "造生・蔓纏の矢",
        "kind": "burst",
        "duration": 1.92,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "tighnari-c4-em",
            "label": "ティナリC4: チーム熟知+120",
            "target": "party",
            "startOffset": 0.85,
            "duration": 8,
            "dynamic": ({ sourceSlot }) => (sourceSlot.constellation >= 4 ? { em: 120 } : {}),
          },
        ],
        "hits": [
          {
            "offset": 0.85,
            "label": "造生・蔓纏の矢",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 1.08,
            "gauge": 1,
            "icdGroup": "tigh-q",
            "hits": 12,
            "hitInterval": 0.08
          }
        ]
      },
    {
        id: "e_3ca_q",
        shortLabel: "E 3CA Q",
        name: "識果の種 + 花筐の矢×3 (蔵蘊×12) + 爆発12発 (草粒子4)",
        kind: "charged",
        duration: 5.3,
        cooldown: 12,
        cdGroup: "skill",
        usesBurstEnergy: true,
        particles: [{ offset: 0.4, element: "dendro", count: 4 }],
        hits: [
          { offset: 0.35, label: "スキル", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 2.69, gauge: 1, icdGroup: "none" },
          // 3×花筐(157%) + 12×蔵蘊(69.5%, 各セット1〜2発草激化!)
          { offset: 0.95, label: "花筐の矢", category: "charged", element: "dendro", scaleStat: "atk", multiplier: 1.57, gauge: 1, icdGroup: "none", hits: 3, hitInterval: 0.9 },
          { offset: 1.15, label: "蔵蘊の矢", category: "charged", element: "dendro", scaleStat: "atk", multiplier: 0.695, gauge: 1, icdGroup: "tigh-ca", hits: 12, hitInterval: 0.22 },
          // Q 12発
          { offset: 3.8, label: "造生・蔓纏の矢", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 1.08, gauge: 1, icdGroup: "tigh-q", hits: 12, hitInterval: 0.08 },
        ],
      },
  ],
};
