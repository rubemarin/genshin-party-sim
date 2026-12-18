import type { CharacterDef } from "../../../types/sim";

export const clorinde: CharacterDef = {
  id: "clorinde",
  name: "クロリンデ",
  enName: "Clorinde",
  element: "electro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/clorinde.png",
  energyCost: 60,
  base: {
      "hp": 12956.17,
      "atk": 337.24,
      "def": 783.93,
      "em": 0
    },
  ascension: {
      "cr": 19.2
    },
  defaultWeaponId: "absolution",
  defaultArtifactId: "fragmentofharmonicwhimsy",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "electroDmg",
      "circlet": "cd"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "em"
    ],
  passive: ({ slot }) => ({
    // A1(雷反応3層実数加算)およびA4(契約増減CR+10%×2)はエンジン側でリアルタイム計算
    cr: slot.constellation >= 6 ? 10 : 0, // C6 +10%
    cd: slot.constellation >= 6 ? 70 : 0, // C6 +70%
  }),
  getCombos: (cons) => {
    if (cons < 1) return clorinde.combos;
    // C1: 夜巡り中1.2s毎に30%ATK×2追撃(通常扱い)
    return clorinde.combos.map((cb) =>
      cb.id === "e_6n3e"
        ? {
            ...cb,
            hits: [
              ...cb.hits,
              {
                offset: 1.2,
                label: "C1 夜燭の影(×2)",
                category: "normal" as const,
                element: "electro" as const,
                scaleStat: "atk" as const,
                multiplier: 0.6,
                gauge: 1,
                icdGroup: "clorinde-c1",
                hits: 6,
                hitInterval: 1.2,
              },
            ],
          }
        : cb,
    );
  },
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "狩夜の巡礼",
        "kind": "skill",
        "duration": 0.42,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "狩夜の巡礼",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 0.529,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "消えゆく残光 (228.8%×5ヒット)",
        kind: "burst",
        duration: 2.12,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.9, label: "消えゆく残光", category: "burst", element: "electro", scaleStat: "atk", multiplier: 2.288, gauge: 1, icdGroup: "clorinde-q", hits: 5, hitInterval: 0.1 },
        ],
      },
    {
        id: "e_6n3e",
        shortLabel: "E 6(N3E)",
        name: "夜狩の巡回 6×(銃撃×3 + 貫通契り×3 = 36ヒット + 雷粒子5)",
        kind: "normal",
        duration: 8.02,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 1.0, element: "electro", count: 5 }],
        hits: [
          // 6×(N3: 68.7%×3 + 貫通E: 79.1%×3) — 全ヒットにA1実数加算+1800が乗る!
          { offset: 0.3, label: "馳狩銃撃", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.687, gauge: 1, icdGroup: "clorinde-na", hits: 18, hitInterval: 0.36 },
          { offset: 1.0, label: "貫通・契り×3", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.791, gauge: 1, icdGroup: "clorinde-na", hits: 18, hitInterval: 0.36 },
        ],
      },
  ],
};
