import type { CharacterDef } from "../../../types/sim";

export const iansan: CharacterDef = {
  id: "iansan",
  name: "イアンサ",
  enName: "Iansan",
  element: "electro",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/iansan.webp",
  energyCost: 70,
  base: {
      "hp": 10657.42,
      "atk": 257,
      "def": 638.16,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "scrolloftheheroofcindercity",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "atkPct",
      "circlet": "atkPct"
    },
  subStatPriority: ["atkPct", "er", "cr", "cd"],
  passive: () => ({
    atkPct: 20, // A1: 強化トレーニング(攻撃力+20%)
  }),
  constellationEnergy: (cons) => (cons >= 1 ? 15 : 0), // C1: 夜魂消費でエネルギー回復
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "サンダーボルト・スプリント (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.55,
        "cooldown": 16,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "サンダーボルト・スプリント",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 5.1552,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "力の三原則 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.68,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "力の三原則",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 7.7472,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "iansan-q-buff",
            "label": "イアンサ Q攻撃力バフ(最大690/C5:810) / C2攻撃+30% / C6全ダメ+25%",
            "target": "active",
            "startOffset": 0.5,
            "duration": 15,
            "dynamic": ({ sourceStats, sourceSlot }) => {
              const isC5 = sourceSlot.constellation >= 5;
              const cap = isC5 ? 810 : 690;
              const ratio = isC5 ? 0.315 : 0.27;
              return {
                atkFlat: Math.min(cap, sourceStats.atk * ratio),
                ...(sourceSlot.constellation >= 2 ? { atkPct: 30 } : {}),
                ...(sourceSlot.constellation >= 6 ? { dmgBonus: { all: 25 } } : {}),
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
            "multiplier": 0.9286,
            "gauge": 1,
            "icdGroup": "iansan-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
