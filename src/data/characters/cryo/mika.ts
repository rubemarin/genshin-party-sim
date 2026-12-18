import type { CharacterDef } from "../../../types/sim";

export const mika: CharacterDef = {
  id: "mika",
  name: "ミカ",
  enName: "Mika",
  element: "cryo",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/mika.webp",
  energyCost: 70,
  base: {
      "hp": 12506.15,
      "atk": 223.02,
      "def": 713.23,
      "em": 0
    },
  ascension: {
      "hpPct": 24
    },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "スターフロストスワール (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.62,
        "cooldown": 15,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 4
          }
        ],
        "buffs": [
          {
            "id": "mika-e-phys",
            "label": "ミカE: 物理ダメ+30% & C6物理会心ダメ+60%",
            "target": "active",
            "startOffset": 0.35,
            "duration": 12,
            "dynamic": ({ sourceSlot }) => ({
              dmgBonus: { physical: sourceSlot.constellation >= 6 ? 40 : 30 },
              ...(sourceSlot.constellation >= 6 ? { cd: 60 } : {}),
            }),
          },
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "スターフロストスワール",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.2096,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "スカイフェザーソング (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.98,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": []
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
            "multiplier": 0.8552,
            "gauge": 1,
            "icdGroup": "mika-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
