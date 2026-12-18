import type { CharacterDef } from "../../../types/sim";

export const varka: CharacterDef = {
  id: "varka",
  name: "ファルカ",
  enName: "Varka",
  element: "anemo",
  weaponType: "claymore",
  rarity: 5,
  icon: "assets/characters/varka.webp",
  energyCost: 60,
  base: {
      "hp": 12613.29,
      "atk": 352.79,
      "def": 795.45,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "gestofthemightywolf",
  defaultArtifactId: "adaycarvedfromrisingwinds",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "anemoDmg",
      "circlet": "cd"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct"
    ],
  passive: ({ stats, partyElements }) => {
      const anemoOrPhec = (partyElements ?? []).filter((e) => ["anemo", "pyro", "hydro", "electro", "cryo"].includes(e)).length;
      const mult = anemoOrPhec >= 4 ? 2.2 : anemoOrPhec >= 2 ? 1.4 : 1.0;
      const a1Dmg = Math.min(25, (stats.atk / 1000) * 10);
      return {
        independentMult: { skill: mult, normal: mult, charged: mult },
        dmgBonus: { all: a1Dmg + 30 }, // A1最大25% + A4 4層30%
      };
    },
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "元素スキル",
        "kind": "skill",
        "duration": 0.82,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "元素スキル",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 5.0112,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (2連強斬 風+炎)",
        kind: "burst",
        duration: 2.27,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.9, label: "爆発1段(炎)", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 5.8, gauge: 1, icdGroup: "none" },
          { offset: 1.35, label: "爆発2段(風)", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 6.4, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "e_combo",
        shortLabel: "E 連撃",
        name: "四風の剣技 (風炎二刀流 N1Cw×4 + 特殊スキル×2 + 通常連撃, A1 2.2x + 風粒子5)",
        kind: "skill",
        duration: 11.83,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 0.5, element: "anemo", count: 5 }],
        hits: [
          // スキル初撃501.1%は独立乗算2.2x対象外のため 5.0112/2.2=2.2778 として実質501.1%を再現
          { offset: 0.4, label: "スキル初撃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 2.2778, gauge: 1, icdGroup: "none" },
          // N4sE + N1sE の特殊スキル部分（風170.4%×2 + 炎316.4%×2）
          { offset: 1.5, label: "四風昇華斬(風)", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 1.704, gauge: 1, icdGroup: "varka-e-a", hits: 2, hitInterval: 3.6 },
          { offset: 1.65, label: "四風昇華斬(炎)", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 3.164, gauge: 1, icdGroup: "varka-e-p", hits: 2, hitInterval: 3.6 },
          // 強化重撃 Cw（風113.9% + 炎211.6%）×5回
          { offset: 2.0, label: "四風重撃(風)", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 1.139, gauge: 1, icdGroup: "varka-ca-a", hits: 5, hitInterval: 1.35 },
          { offset: 2.15, label: "四風重撃(炎)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.116, gauge: 1, icdGroup: "varka-ca-p", hits: 5, hitInterval: 1.35 },
          // 強化通常連撃（N1×7 + N2-N4 風498.2% / 炎276.4%）
          { offset: 1.0, label: "強化通常(風)", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.835, gauge: 1, icdGroup: "varka-na-a", hits: 8, hitInterval: 0.9 },
          { offset: 1.15, label: "強化通常(炎)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.921, gauge: 1, icdGroup: "varka-na-p", hits: 3, hitInterval: 1.2 },
        ],
      },
  ],
};
