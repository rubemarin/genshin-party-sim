import type { CharacterDef } from "../../../types/sim";

export const ayaka: CharacterDef = {
  id: "ayaka",
  name: "神里綾華",
  enName: "Kamisato Ayaka",
  element: "cryo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/ayaka.png",
  energyCost: 80,
  base: {
      "hp": 12858.21,
      "atk": 342.03,
      "def": 783.93,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "mistsplitterreforged",
  defaultArtifactId: "blizzardstrayer",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cd"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
  passive: ({ slot }) => ({
    dmgBonus: { cryo: 18, normal: 30, charged: 30 },
    ...(slot.constellation >= 2 ? { independentMult: { burst: 1.4 } } : {}), // C2: 左右小渦2本(+20%×2)
  }),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "神里流・氷華 (氷粒子4.5)",
        "kind": "skill",
        "duration": 0.8,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 4.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "神里流・氷華",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 4.3056,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "神里流・霜滅 (斬撃202%×19 + 綻放303%)",
        kind: "burst",
        duration: 2.05,
        cooldown: 20,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "ayaka-c4-def",
            label: "神里綾華C4: 敵防御力-30%",
            target: "party",
            startOffset: 1.5,
            duration: 11,
            dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 4 ? { defShred: 30 } : {}),
          },
        ],
        hits: [
          { offset: 1.5, label: "霜滅 斬撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 2.021, gauge: 1, icdGroup: "ayaka-q", hits: 19, hitInterval: 0.25 },
          { offset: 6.3, label: "霜滅 綻放", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 3.032, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        "id": "2n2c",
        "shortLabel": "2(N2C)",
        "name": "氷付与 通常2+重撃 ×2",
        "kind": "normal",
        "duration": 5.8,
        "hits": [
          {
            "offset": 0.35,
            "label": "2(N2C)",
            "category": "charged",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 2.1,
            "gauge": 1,
            "icdGroup": "ayaka-main",
            "hits": 8,
            "hitInterval": 0.49
          }
        ]
      },
    {
        id: "3n2c",
        shortLabel: "3(N2C)",
        name: "本家綾華前半: 3×(N2C) (通常2段+重撃3連 × 3セット)",
        kind: "normal",
        duration: 5.4,
        hits: [
          { offset: 0.25, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.904, gauge: 1, icdGroup: "ayaka-na", hits: 3, hitInterval: 1.75 },
          { offset: 0.55, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.962, gauge: 1, icdGroup: "ayaka-na", hits: 3, hitInterval: 1.75 },
          { offset: 1.05, label: "氷重撃(1)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.09, gauge: 1, icdGroup: "ayaka-ca", hits: 3, hitInterval: 1.75 },
          { offset: 1.15, label: "氷重撃(2)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.09, gauge: 1, icdGroup: "ayaka-ca", hits: 3, hitInterval: 1.75 },
          { offset: 1.25, label: "氷重撃(3)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.09, gauge: 1, icdGroup: "ayaka-ca", hits: 3, hitInterval: 1.75 },
        ],
      },
    {
        id: "n2c",
        shortLabel: "N2C",
        name: "本家綾華後半: 申鶴E後の N2C (通常2段+重撃3連)",
        kind: "normal",
        duration: 1.85,
        hits: [
          { offset: 0.25, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.904, gauge: 1, icdGroup: "ayaka-na" },
          { offset: 0.55, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.962, gauge: 1, icdGroup: "ayaka-na" },
          { offset: 1.05, label: "氷重撃(1)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.09, gauge: 1, icdGroup: "ayaka-ca" },
          { offset: 1.15, label: "氷重撃(2)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.09, gauge: 1, icdGroup: "ayaka-ca" },
          { offset: 1.25, label: "氷重撃(3)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.09, gauge: 1, icdGroup: "ayaka-ca" },
        ],
      },
  ],
};
