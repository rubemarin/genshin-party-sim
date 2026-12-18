import type { CharacterDef } from "../../../types/sim";

/**
 * アルハイゼン (Alhaitham) ★5 草 / 片手剣
 * 公式仕様 (kqmsim alhaitham):
 * - A4: 熟知1につき光幕攻撃(スキル)と爆発ダメ+0.1% (最大+100%)
 * - E (共相・イデア模写): 初撃(348.5%ATK + 278.8%EM) + 光幕攻撃(3層剣雨: 1.6s毎に3連撃, ATK+EM複合参照!)
 * - Q (殊境・顕象結縛): 4〜10ヒット (各 218.9%ATK + 175.1%EM)
 * - C2: 熟知最大+200 / C6: 会心率+10%・会心ダメ+70%
 */
export const alhaitham: CharacterDef = {
  id: "alhaitham",
  name: "アルハイゼン",
  enName: "Alhaitham",
  element: "dendro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/alhaitham.webp",
  energyCost: 70,
  base: { hp: 13348.04, atk: 313.32, def: 781.62, em: 0 },
  ascension: { dendroDmg: 28.8 },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "gildeddreams",
  defaultMains: { sands: "em", goblet: "dendroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "em", "atkPct"],
  passive: ({ stats, slot }) => {
    const emBonus = Math.min(100, stats.em * 0.1);
    return {
      em: slot.constellation >= 2 ? 200 : 0,
      dmgBonus: { skill: emBonus, burst: emBonus },
      ...(slot.constellation >= 6 ? { cr: 10, cd: 70 } : {}),
    };
  },
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "共相・イデア模写 (初撃 + 3層光幕剣雨×6 + 草粒子5)",
      kind: "skill",
      duration: 0.75,
      cooldown: 18,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "dendro", count: 5 }],
      hits: [
        { offset: 0.35, label: "共相・イデア模写", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 3.4848, emMultiplier: 2.7878, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "alhaitham-e-off",
          label: "光幕攻撃(3層剣雨)",
          startOffset: 1.6,
          interval: 1.6,
          count: 6,
          hit: {
            label: "光幕攻撃",
            category: "skill",
            element: "dendro",
            scaleStat: "atk",
            multiplier: 1.2096,
            emMultiplier: 2.4192,
            gauge: 1,
            icdGroup: "alhaitham-off",
          },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "殊境・顕象結縛 (6連撃 ATK+EM複合)",
      kind: "burst",
      duration: 1.45,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.85, label: "殊境・顕象結縛", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 2.1888, emMultiplier: 1.751, gauge: 1, icdGroup: "alhaitham-q", hits: 6, hitInterval: 0.2 },
      ],
    },
    {
      id: "n3c",
      shortLabel: "コンボ",
      name: "草付与通常連撃",
      kind: "normal",
      duration: 6.5,
      hits: [
        { offset: 0.3, label: "草通常連撃", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.979, gauge: 1, icdGroup: "alhaitham-n", hits: 10, hitInterval: 0.52 },
      ],
    },
  ],
};
