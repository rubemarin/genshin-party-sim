import type { CharacterDef } from "../../../types/sim";
import { MOONSIGN_CHAR_IDS } from "../../weapons/utils";

export const aino: CharacterDef = {
  id: "aino",
  name: "アイノ",
  enName: "Aino",
  element: "hydro",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/aino.webp",
  energyCost: 50,
  base: {
      "hp": 11201.16,
      "atk": 242.13,
      "def": 607.44,
      "em": 0
    },
  ascension: {
      "em": 96
    },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "silkenmoonsserenade",
  defaultMains: {
      "sands": "er",
      "goblet": "em",
      "circlet": "cr"
    },
  subStatPriority: ["er", "em", "cr", "cd"],
  passive: ({ slot, partySlots }) => {
    const moonsign = partySlots.filter((s) => MOONSIGN_CHAR_IDS.has(s.charId)).length;
    const c6Lunar = slot.constellation >= 6 ? (moonsign >= 2 ? 35 : 15) : 0;
    return {
      ...(slot.constellation >= 1 ? { em: 80 } : {}), // C1: E/Q後15s 熟知+80
      ...(c6Lunar > 0
        ? { reactionDmgBonus: { lunarBloom: c6Lunar, lunarCharged: c6Lunar, lunarCrystallize: c6Lunar } }
        : {}),
    };
  },
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "アイデアキャッチャー (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.82,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "hydro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "アイデアキャッチャー",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "em",
            "multiplier": 1.1808,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "お水ひえひえ装置 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.9,
        "cooldown": 13.5,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "お水ひえひえ装置",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "em",
            "multiplier": 0.362,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "aino-q-off",
            "label": "アイノ 爆発追撃",
            "startOffset": 1.5,
            "interval": 1,
            "count": 8,
            "hit": {
              "label": "アイノ 爆発追撃",
              "category": "burst",
              "element": "hydro",
              "scaleStat": "em",
              "multiplier": 1.2,
              "gauge": 1,
              "icdGroup": "aino-qoff"
            }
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
            "multiplier": 1.3145,
            "gauge": 1,
            "icdGroup": "aino-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
