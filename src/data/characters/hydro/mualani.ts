import type { CharacterDef } from "../../../types/sim";

export const mualani: CharacterDef = {
  id: "mualani",
  name: "ムアラニ",
  enName: "Mualani",
  element: "hydro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/mualani.png",
  energyCost: 60,
  base: {
      "hp": 15184.93,
      "atk": 181.78,
      "def": 570.27,
      "em": 0
    },
  ascension: {
      "cr": 19.2
    },
  defaultWeaponId: "surfsup",
  defaultArtifactId: "obsidiancodex",
  defaultMains: { sands: "hpPct", goblet: "hydroDmg", circlet: "cd" },
  subStatPriority: ["cr", "cd", "hpPct", "em"],
  passive: ({ slot }) => ({
    ...(slot.constellation >= 4 ? { dmgBonus: { burst: 75 } } : {}), // C4: サメミサイルダメ+75% ※A4/C1/C6はエンジン側で動的計算
  }),
  constellationEnergy: (cons) => (cons >= 4 ? 8 : 0), // C4: プクフグ回収でエネルギー+8
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "スキル起動",
        "kind": "skill",
        "duration": 1.08,
        "cooldown": 6,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "hydro",
            "count": 5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "スキル起動",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.1562,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "爆裂サメミサイル (105.2% + A4 2層30% = 135.2% HP 蒸発)",
        kind: "burst",
        duration: 1.8,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.2, label: "サメミサイル", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 1.0519, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "e_3bite",
        shortLabel: "E 3噛み",
        name: "ザブザブサメくん (3層噛みつき 78.1%HP×3 毎回蒸発2.0x + 水粒子5)",
        kind: "normal",
        duration: 10.02,
        cooldown: 6,
        cdGroup: "skill",
        particles: [{ offset: 1.5, element: "hydro", count: 5 }],
        hits: [
          // 15.62% + 3*7.81% + 39.06% = 78.1% HP (Lv10満額) を 2.1s 間隔で 3回 (毎回蒸発!)
          { offset: 1.8, label: "サメくん3層噛みつき(1)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.7812, gauge: 1, icdGroup: "none" },
          { offset: 4.1, label: "サメくん3層噛みつき(2)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.7812, gauge: 1, icdGroup: "none" },
          { offset: 6.4, label: "サメくん3層噛みつき(3)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.7812, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "e_1bite_q",
        shortLabel: "E 1噛み Q",
        name: "本家ムアラニ前半: E + 3層噛みつき1回 + E解除 + 爆発 (蒸発2連 + 水粒子5)",
        kind: "burst",
        duration: 6,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [{ offset: 1.5, element: "hydro", count: 5 }],
        hits: [
          { offset: 1.9, label: "サメくん3層噛みつき(1)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.7812, gauge: 1, icdGroup: "none" },
          { offset: 4.5, label: "サメミサイル", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 1.0519, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "e_1bite",
        shortLabel: "E 1噛み",
        name: "本家ムアラニ後半: E + 3層噛みつき1回 + E解除 (蒸発1発 + 水粒子5)",
        kind: "normal",
        duration: 4.1,
        cooldown: 6,
        cdGroup: "skill",
        particles: [{ offset: 1.5, element: "hydro", count: 5 }],
        hits: [
          { offset: 2.0, label: "サメくん3層噛みつき(2)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.7812, gauge: 1, icdGroup: "none" },
        ],
      },
  ],
};
