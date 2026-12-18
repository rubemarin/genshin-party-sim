import type { CharacterDef } from "../../../types/sim";

export const hutao: CharacterDef = {
  id: "hutao",
  name: "胡桃",
  enName: "Hu Tao",
  element: "pyro",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/hutao.png",
  energyCost: 60,
  base: {
      "hp": 15552.31,
      "atk": 106.43,
      "def": 876.15,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "staffofhoma",
  defaultArtifactId: "shimenawasreminiscence",
  defaultMains: { sands: "hpPct", goblet: "pyroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "em", "hpPct"],
  passive: ({ stats, slot }) => {
    // 蝶引来生 HP→ATK変換: Lv10=6.26%、C3(Lv13)=7.15%
    const rate = slot.constellation >= 3 ? 0.0715 : 0.0626;
    return {
      atkFlat: Math.min(stats.baseAtk * 4, stats.hp * rate),
      // A4(実HP50%以下炎ダメ+33%)・C6(HP25%以下CR+100%)はエンジン側で実HP%からリアルタイム計算
      ...(slot.constellation >= 2 ? { flatDmg: { skill: stats.hp * 0.1 } } : {}), // C2: 血梅香にHP10%加算
    };
  },
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "蝶引来生",
        "kind": "skill",
        "duration": 0.87,
        "cooldown": 16,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "pyro",
            "count": 2.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "血梅香",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 1.152,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "安神秘法 (HP50%以下 617.4% ATK)",
        "kind": "burst",
        "duration": 1.58,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "安神秘法",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 6.1744,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
    {
        id: "e_9n1cd",
        shortLabel: "E 9N1CD",
        name: "蝶導来世 (9×N1+重撃 毎回蒸発 + 血梅香 + 炎粒子3)",
        kind: "charged",
        duration: 10.53,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 1.5, element: "pyro", count: 3 }],
        hits: [
          // 9×N1 (83.6%) + 9×重撃 (242.6%, ICDなし毎回蒸発!)
          { offset: 0.45, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.836, gauge: 1, icdGroup: "hutao-na", hits: 9, hitInterval: 0.92 },
          { offset: 0.72, label: "胡桃 重撃 (蒸発)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.426, gauge: 1, icdGroup: "none", hits: 9, hitInterval: 0.92 },
          { offset: 4.2, label: "血梅香", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.152, gauge: 1, icdGroup: "none", hits: 2, hitInterval: 4.0 },
        ],
      },
    {
        id: "e_8n2c_2n1c",
        shortLabel: "E 8N2C 2N1C",
        name: "蝶導来世 (8×N2CD + 2×N1C: 重撃10連毎回蒸発 + 血梅香 + 炎粒子3)",
        kind: "charged",
        duration: 10.8,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 1.5, element: "pyro", count: 3 }],
        hits: [
          // 本家 KQMsim Config: 8×(N2CD) + 2×(N1C) = N1×10, N2×8, 重撃×10(ICDなし毎回蒸発!) + 血梅香×2
          { offset: 0.35, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8365, gauge: 1, icdGroup: "hutao-na", hits: 10, hitInterval: 0.88 },
          { offset: 0.55, label: "胡桃 N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8609, gauge: 1, icdGroup: "hutao-na", hits: 8, hitInterval: 0.88 },
          { offset: 0.78, label: "胡桃 重撃 (蒸発)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.4257, gauge: 1, icdGroup: "none", hits: 10, hitInterval: 0.88 },
          { offset: 4.2, label: "血梅香", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.152, gauge: 1, icdGroup: "none", hits: 2, hitInterval: 4.0 },
        ],
      },
  ],
};
