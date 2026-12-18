import type { CharacterDef } from "../../../types/sim";

export const yoimiya: CharacterDef = {
  id: "yoimiya",
  name: "宵宮",
  enName: "Yoimiya",
  element: "pyro",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/yoimiya.png",
  energyCost: 60,
  base: {
      "hp": 10164.11,
      "atk": 322.89,
      "def": 614.84,
      "em": 0
    },
  ascension: {
      "cr": 19.2
    },
  defaultWeaponId: "thunderingpulse",
  defaultArtifactId: "shimenawasreminiscence",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "em"
    ],
  passive: ({ slot }) => ({
    independentMult: { normal: 1.617 }, // 焔硝の庭火 Lv10: 通常倍率161.7%
    // A1(通常命中毎炎ダメ+2%×最大10層=+20%)はエンジン側でリアルタイム積層計算
    ...(slot.constellation >= 2 ? { dmgBonus: { pyro: 25 } } : {}), // C2炎会心後+25%
  }),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "スキル起動",
        "kind": "skill",
        "duration": 0.52,
        "cooldown": 18,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "pyro",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "スキル起動",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 1.6174,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "琉金の雲間草",
        "kind": "burst",
        "duration": 1.82,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "yoimiya-a4-atk",
            "label": "宵宮A4: 自身以外の味方攻撃力+16〜20%",
            "target": "party",
            "startOffset": 0.9,
            "duration": 15,
            "dynamic": ({ sourceSlot, targetSlot }) =>
              sourceSlot.charId === targetSlot.charId ? {} : { atkPct: 18 },
          },
        ],
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 2.2896,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "yoimiya-q-off",
            "label": "宵宮 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 5,
            "hit": {
              "label": "宵宮 爆発追撃",
              "category": "burst",
              "element": "pyro",
              "scaleStat": "atk",
              "multiplier": 2.1,
              "gauge": 1,
              "icdGroup": "yoimiya-qoff"
            }
          }
        ]
      },
    {
        id: "e_3n5",
        shortLabel: "N1 E 3N5D N1",
        name: "焔硝の庭火 N1+E+3×(N5D)+N1 (独立乗算1.62x + 7ヒット/セットICD準拠 + 炎粒子4)",
        kind: "normal",
        duration: 11.4,
        cooldown: 18,
        cdGroup: "skill",
        particles: [
          { offset: 1.4, element: "pyro", count: 1 },
          { offset: 3.6, element: "pyro", count: 1 },
          { offset: 5.8, element: "pyro", count: 1 },
          { offset: 8.0, element: "pyro", count: 1 },
        ],
        hits: [
          // 1セット N1×2(63.6%×2), N2(122%), N3(158.6%), N4×2(82.8%×2), N5(188.9%) → 3ヒットICDで N1-1 / N3 / N5 が蒸発・過負荷
          ...[0.9, 4.15, 7.4].flatMap((t0) => [
            { offset: t0 + 0.00, label: "N1-1 (蒸発)", category: "normal" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: 0.636, gauge: 1, icdGroup: "yoi-na" },
            { offset: t0 + 0.14, label: "N1-2", category: "normal" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: 0.636, gauge: 1, icdGroup: "yoi-na" },
            { offset: t0 + 0.55, label: "N2", category: "normal" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: 1.22, gauge: 1, icdGroup: "yoi-na" },
            { offset: t0 + 1.05, label: "N3 (蒸発)", category: "normal" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: 1.586, gauge: 1, icdGroup: "yoi-na" },
            { offset: t0 + 1.65, label: "N4-1", category: "normal" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: 0.828, gauge: 1, icdGroup: "yoi-na" },
            { offset: t0 + 1.82, label: "N4-2", category: "normal" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: 0.828, gauge: 1, icdGroup: "yoi-na" },
            { offset: t0 + 2.45, label: "N5 (蒸発)", category: "normal" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: 1.889, gauge: 1, icdGroup: "yoi-na" },
          ]),
          // 末尾 N1 (attack:1)
          { offset: 10.65, label: "N1-1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.636, gauge: 1, icdGroup: "yoi-na" },
          { offset: 10.79, label: "N1-2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.636, gauge: 1, icdGroup: "yoi-na" },
        ],
      },
  ],
};
