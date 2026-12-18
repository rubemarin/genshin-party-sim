import type { CharacterDef } from "../../../types/sim";

export const kamisatoayato: CharacterDef = {
  id: "kamisatoayato",
  name: "神里綾人",
  enName: "Kamisato Ayato",
  element: "hydro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/kamisatoayato.webp",
  energyCost: 80,
  base: {
      "hp": 13715.42,
      "atk": 298.97,
      "def": 768.55,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "atk_2_2",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "hydroDmg",
      "circlet": "cr"
    },
  subStatPriority: ["cr", "cd", "atkPct", "hpPct"],
  passive: () => ({
    // 浪閃(最大4層/C2:5層, 各層HP1.11%加算)およびC2(3層以上HP+50%)はエンジン側でリアルタイム計算
  }),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "神里流·鏡花 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.35,
        "cooldown": 12,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "hydro",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "神里流·鏡花",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 1.0455,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "神里流·水囿 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 2,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "ayato-q-na",
            "label": "神里綾人Q: 通常攻撃ダメ+20%",
            "target": "active",
            "startOffset": 0.85,
            "duration": 18,
            "stats": { "dmgBonus": { "normal": 20 } },
          },
        ],
        "hits": [
          {
            "offset": 0.85,
            "label": "神里流·水囿",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 1.1962,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "kamisatoayato-q-off",
            "label": "神里綾人 爆発追撃",
            "startOffset": 1.5,
            "interval": 1,
            "count": 10,
            "hit": {
              "label": "神里綾人 爆発追撃",
              "category": "burst",
              "element": "hydro",
              "scaleStat": "atk",
              "multiplier": 1.1,
              "gauge": 1,
              "icdGroup": "kamisatoayato-qoff"
            }
          }
        ]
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
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 0.8888,
            "gauge": 1,
            "icdGroup": "kamisatoayato-n",
            "hits": 15,
            "hitInterval": 0.52
          }
        ]
      },
  ],
};
