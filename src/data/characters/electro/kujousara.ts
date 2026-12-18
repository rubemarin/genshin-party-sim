import type { CharacterDef } from "../../../types/sim";

export const kujousara: CharacterDef = {
  id: "kujousara",
  name: "九条裟羅",
  enName: "Kujou Sara",
  element: "electro",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/kujousara.webp",
  energyCost: 80,
  base: {
      "hp": 9569.93,
      "atk": 195.41,
      "def": 627.92,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "er",
      "goblet": "electroDmg",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "er",
      "atkPct"
    ],
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "烏天狗雷霆召呪 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.83,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "烏天狗雷霆召呪",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.2637,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "kujousara-e-buff",
            "label": "九条裟羅 E攻撃力バフ(基礎ATK×77.3%/C5:91.3%, 6s) & C6雷会心ダメ+60%",
            "target": "active",
            "startOffset": 0.25,
            "duration": 6,
            "dynamic": ({ sourceStats, sourceSlot, targetSlot, partySlots, partyElements }) => {
              const ratio = sourceSlot.constellation >= 5 ? 0.913 : 0.773;
              const tIdx = partySlots.findIndex((s) => s.charId === targetSlot.charId);
              const isElectro = tIdx >= 0 && partyElements?.[tIdx] === "electro";
              return {
                atkFlat: Math.round(sourceStats.baseAtk * ratio),
                ...(sourceSlot.constellation >= 6 && isElectro ? { cd: 60 } : {}),
              };
            },
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "煌煌千道鎮式 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.93,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "kujousara-q-buff",
            "label": "九条裟羅 Q攻撃力バフ & C6雷会心ダメ+60%",
            "target": "active",
            "startOffset": 0.85,
            "duration": 6,
            "dynamic": ({ sourceStats, sourceSlot, targetSlot, partySlots, partyElements }) => {
              const ratio = sourceSlot.constellation >= 5 ? 0.913 : 0.773;
              const tIdx = partySlots.findIndex((s) => s.charId === targetSlot.charId);
              const isElectro = tIdx >= 0 && partyElements?.[tIdx] === "electro";
              return {
                atkFlat: Math.round(sourceStats.baseAtk * ratio),
                ...(sourceSlot.constellation >= 6 && isElectro ? { cd: 60 } : {}),
              };
            },
          },
        ],
        "hits": [
          {
            "offset": 0.85,
            "label": "煌煌千道鎮式",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 7.3728,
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
          {
            "offset": 0.3,
            "label": "通常連撃",
            "category": "normal",
            "element": "physical",
            "scaleStat": "atk",
            "multiplier": 0.7293,
            "gauge": 1,
            "icdGroup": "kujousara-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
