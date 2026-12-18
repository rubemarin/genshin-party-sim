import type { CharacterDef } from "../../../types/sim";
import { HEXEREI_CHAR_IDS } from "../../weapons/utils";

export const mona: CharacterDef = {
  id: "mona",
  name: "モナ",
  enName: "Mona",
  element: "hydro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/mona.png",
  energyCost: 60,
  base: {
      "hp": 10409.02,
      "atk": 287.01,
      "def": 653.27,
      "em": 0
    },
  ascension: {
      "er": 32
    },
  defaultWeaponId: "prototypeamber",
  defaultArtifactId: "celestialgift",
  defaultMains: {
      "sands": "er",
      "goblet": "hydroDmg",
      "circlet": "cr"
    },
  subStatPriority: ["er", "cr", "cd", "atkPct"],
  passive: ({ stats }) => ({
    dmgBonus: { hydro: stats.er * 0.2 }, // A4: 元素チャージ効率の20%分、水元素ダメージアップ
  }),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "水中幻願 (継続水付着)",
        "kind": "skill",
        "duration": 0.72,
        "cooldown": 12,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "hydro",
            "count": 3.3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "水中幻願",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 0.576,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "mona-e-off",
            "label": "モナ 追撃",
            "startOffset": 1.5,
            "interval": 1.3,
            "count": 4,
            "hit": {
              "label": "モナ 追撃",
              "category": "skill",
              "element": "hydro",
              "scaleStat": "atk",
              "multiplier": 0.8,
              "gauge": 1,
              "icdGroup": "mona-off"
            }
          }
        ]
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "星命定軌 (星異+60% 魔導延長14s / C2熟知+80 / C4率+15%ダメ+15%)",
        kind: "burst",
        duration: 2.12,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "mona-omen",
            label: "モナQ 星異+60% & 魔導強化 (延長14s・蒸発+15%) & C2/C4",
            target: "party",
            startOffset: 1.2,
            duration: 14,
            dynamic: ({ sourceSlot, partySlots }) => {
              const isHex = partySlots.filter((s) => HEXEREI_CHAR_IDS.has(s.charId)).length >= 2;
              return {
                dmgBonus: { all: 60 },
                cr: sourceSlot.constellation >= 4 ? 15 : 0,
                cd: sourceSlot.constellation >= 4 && isHex ? 15 : 0,
                em: sourceSlot.constellation >= 2 ? 80 : 0,
                reactionDmgBonus: {
                  vaporize: (sourceSlot.constellation >= 1 ? 15 : 0) + (isHex ? 15 : 0),
                  electroCharged: sourceSlot.constellation >= 1 ? 15 : 0,
                  swirl: sourceSlot.constellation >= 1 ? 15 : 0,
                },
              };
            },
          },
        ],
        hits: [
          { offset: 1.5, label: "星異破裂", category: "burst", element: "hydro", scaleStat: "atk", multiplier: 7.9632, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "n1c",
        shortLabel: "N1C",
        name: "通常1 + 重撃 (ムアラニPT本家途中差し込み: 魔導星異延長)",
        kind: "charged",
        duration: 1.15,
        hits: [
          { offset: 0.25, label: "モナ通常1", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.677, gauge: 1, icdGroup: "mona-na" },
          { offset: 0.85, label: "モナ重撃", category: "charged", element: "hydro", scaleStat: "atk", multiplier: 2.695, gauge: 1, icdGroup: "none" },
        ],
      },
  ],
};
