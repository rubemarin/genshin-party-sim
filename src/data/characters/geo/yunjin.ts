import type { CharacterDef } from "../../../types/sim";

export const yunjin: CharacterDef = {
  id: "yunjin",
  name: "雲菫",
  enName: "Yun Jin",
  element: "geo",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/yunjin.webp",
  energyCost: 60,
  base: {
      "hp": 10657.42,
      "atk": 191.16,
      "def": 734.39,
      "em": 0
    },
  ascension: {
      "er": 26.67
    },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "noblesseoblige",
  defaultMains: {
      "sands": "defPct",
      "goblet": "defPct",
      "circlet": "defPct"
    },
  subStatPriority: [
      "defPct",
      "er",
      "cr"
    ],
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "旋雲開相 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.98,
        "cooldown": 7.38,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "geo",
            "count": 2.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "旋雲開相",
            "category": "skill",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 2.6842,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "破嶂の旌儀 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.92,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "破嶂の旌儀",
            "category": "burst",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 4.392,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "yunjin-q-buff",
            "label": "雲菫 Q飛雲の旗印 (通常攻撃へ防御実数加算 + C2通常ダメ+15%)",
            "target": "party",
            "startOffset": 0.5,
            "duration": 12,
            "dynamic": ({ sourceStats, sourceSlot, partyElements }) => {
              const distinct = Math.min(4, Math.max(1, new Set(partyElements ?? []).size));
              const a4Bonus = [0, 0.025, 0.05, 0.075, 0.115][distinct] ?? 0.025;
              const baseRate = sourceSlot.constellation >= 3 ? 0.6834 : 0.5789;
              return {
                flatDmg: { normal: sourceStats.def * (baseRate + a4Bonus) },
                ...(sourceSlot.constellation >= 2 ? { dmgBonus: { normal: 15 } } : {}),
              };
            },
          }
        ]
      },
    {
        "id": "n3c",
        "shortLabel": "N3C",
        "name": "通常連撃 + 重撃",
        "kind": "normal",
        "duration": 2.2,
        "hits": [
          {
            "offset": 0.3,
            "label": "通常連撃",
            "category": "normal",
            "element": "physical",
            "scaleStat": "atk",
            "multiplier": 0.8007,
            "gauge": 1,
            "icdGroup": "yunjin-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
