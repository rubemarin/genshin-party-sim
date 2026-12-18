import type { CharacterDef } from "../../../types/sim";

export const yanfei: CharacterDef = {
  id: "yanfei",
  name: "煙緋",
  enName: "Yanfei",
  element: "pyro",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/yanfei.webp",
  energyCost: 80,
  base: {
      "hp": 9352.43,
      "atk": 240.01,
      "def": 586.97,
      "em": 0
    },
  ascension: {
      "pyroDmg": 24
    },
  defaultWeaponId: "thewidsith",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cr"
    },
  subStatPriority: ["cr", "cd", "em", "atkPct", "er"],
  passive: () => ({
    // A1(丹火の印消費で炎ダメ+5%×枚数, 6s)はエンジン側でリアルタイム計算
  }),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "丹書契約 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.73,
        "cooldown": 9,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "pyro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "丹書契約",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 3.0528,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "契約成立 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.77,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "yanfei-q-ca",
            "label": "煙緋Q: 重撃ダメ+54.4%",
            "target": "self",
            "startOffset": 0.5,
            "duration": 15,
            "stats": { "dmgBonus": { "charged": 54.4 } },
          },
        ],
        "hits": [
          {
            "offset": 0.85,
            "label": "契約成立",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 3.2832,
            "gauge": 2,
            "icdGroup": "none"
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
          { "offset": 0.3, "label": "通常連撃", "category": "normal", "element": "pyro", "scaleStat": "atk", "multiplier": 1.0501, "gauge": 1, "icdGroup": "yanfei-n", "hits": 3, "hitInterval": 0.35 },
          { "offset": 1.55, "label": "丹火重撃(3層)", "category": "charged", "element": "pyro", "scaleStat": "atk", "multiplier": 2.46, "gauge": 1, "icdGroup": "none" },
          { "offset": 1.65, "label": "A4 法獣の灼眼", "category": "charged", "element": "pyro", "scaleStat": "atk", "multiplier": 0.8, "gauge": 1, "icdGroup": "none" },
        ]
      },
  ],
};
