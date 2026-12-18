import type { CharacterDef } from "../../../types/sim";

export const aratakiitto: CharacterDef = {
  id: "aratakiitto",
  name: "荒瀧一斗",
  enName: "Arataki Itto",
  element: "geo",
  weaponType: "claymore",
  rarity: 5,
  icon: "assets/characters/aratakiitto.webp",
  energyCost: 70,
  base: {
      "hp": 12858.21,
      "atk": 227.22,
      "def": 959.16,
      "em": 0
    },
  ascension: {
      "cr": 19.2
    },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "archaicpetra",
  defaultMains: {
      "sands": "defPct",
      "goblet": "geoDmg",
      "circlet": "cr"
    },
  subStatPriority: ["cr", "cd", "defPct", "er"],
  passive: ({ stats, slot }) => ({
    flatDmg: { charged: stats.def * 0.35 }, // A4: 荒瀧逆袈裟に防御力35%加算
    ...(slot.constellation >= 6 ? { categoryCd: { charged: 70 } } : {}),
  }),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "魔殺絶技·岩牛発破！ (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.68,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "geo",
            "count": 3.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "魔殺絶技·岩牛発破！",
            "category": "skill",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 5.5296,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "最凶鬼王·一斗轟臨！！ (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.5,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "itto-q-conv",
            "label": "一斗Q 怒目鬼王 (防御103.7%→攻撃力変換)",
            "target": "self",
            "startOffset": 0.5,
            "duration": 11,
            "dynamic": ({ sourceStats }) => ({ atkFlat: sourceStats.def * 1.0368 }),
          },
        ],
        "hits": []
      },
    {
        "id": "n3c",
        "shortLabel": "コンボ",
        "name": "通常連撃 + 重撃",
        "kind": "normal",
        "duration": 6.5,
        "hits": [
          {
            "offset": 0.3,
            "label": "通常連撃",
            "category": "normal",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 1.5662,
            "gauge": 1,
            "icdGroup": "aratakiitto-n",
            "hits": 10,
            "hitInterval": 0.52
          }
        ]
      },
  ],
};
