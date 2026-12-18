import type { CharacterDef } from "../../../types/sim";

export const xilonen: CharacterDef = {
  id: "xilonen",
  name: "シロネン",
  enName: "Xilonen",
  element: "geo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/xilonen.webp",
  energyCost: 60,
  base: {
      "hp": 12405.11,
      "atk": 275.06,
      "def": 929.95,
      "em": 0
    },
  ascension: {
      "defPct": 36
    },
  defaultWeaponId: "peakpatrolsong",
  defaultArtifactId: "archaicpetra",
  defaultMains: {
      "sands": "er",
      "goblet": "defPct",
      "circlet": "cr"
    },
  subStatPriority: [
      "er",
      "defPct",
      "cr",
      "cd"
    ],
  combos: [
    {
        id: "e_n2",
        shortLabel: "E N2",
        name: "サンプル音源起動 (敵元素耐性-36% 15s + 岩粒子4)",
        kind: "skill",
        duration: 1.35,
        cooldown: 7,
        cdGroup: "skill",
        particles: [{ offset: 0.8, element: "geo", count: 4 }],
        buffs: [
          {
            id: "xilonen-res-shred",
            label: "シロネン サンプル音源 (耐性-36%/C3:-45% & C2元素別バフ)",
            target: "party",
            startOffset: 0.8,
            duration: 15,
            dynamic: ({ sourceSlot, targetSlot, partySlots, partyElements }) => {
              const els = partyElements ?? [];
              const phecCount = els.filter(
                (e) => e === "pyro" || e === "hydro" || e === "cryo" || e === "electro",
              ).length;
              const shredVal = sourceSlot.constellation >= 3 ? 45 : 36;
              const resShred =
                phecCount >= 2
                  ? {
                      pyro: els.includes("pyro") ? shredVal : 0,
                      hydro: els.includes("hydro") ? shredVal : 0,
                      cryo: els.includes("cryo") ? shredVal : 0,
                      electro: els.includes("electro") ? shredVal : 0,
                      geo: shredVal,
                    }
                  : { geo: shredVal };

              if (sourceSlot.constellation < 2) {
                return { resShred };
              }
              const tIdx = partySlots.findIndex((s) => s.charId === targetSlot.charId);
              const tEl = tIdx >= 0 ? els[tIdx] : undefined;
              return {
                resShred,
                ...(tEl === "geo" ? { dmgBonus: { geo: 50 } } : {}),
                ...(tEl === "pyro" ? { atkPct: 45 } : {}),
                ...(tEl === "hydro" ? { hpPct: 45 } : {}),
                ...(tEl === "cryo" ? { cd: 60 } : {}),
              };
            },
          },
        ],
        hits: [
          { offset: 0.4, label: "シロネン E", category: "skill", element: "geo", scaleStat: "def", multiplier: 3.22, gauge: 1, icdGroup: "none" },
          { offset: 0.85, label: "シロネン N1", category: "normal", element: "geo", scaleStat: "def", multiplier: 1.6, gauge: 1, icdGroup: "xilonen-na" },
          { offset: 1.15, label: "シロネン N2", category: "normal", element: "geo", scaleStat: "def", multiplier: 1.8, gauge: 1, icdGroup: "xilonen-na" },
        ],
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "豹霊の律動 (回復)",
        "kind": "burst",
        "duration": 1.53,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 5.063,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
  ],
};
