import type { CharacterDef } from "../../../types/sim";

export const alyosha: CharacterDef = {
  id: "alyosha",
  name: "アリョーシャ",
  enName: "Alyosha",
  element: "electro",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/alyosha.webp",
  energyCost: 70,
  base: { hp: 11200, atk: 245, def: 680, em: 0 },
  ascension: { er: 26.7 },
  enablesStellarConduct: true,
  defaultWeaponId: "favonius_lance",
  defaultArtifactId: "noblesse_oblige",
  defaultMains: { sands: "er", goblet: "atkPct", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  constellationEnergy: (cons) => (cons >= 1 ? 15 : 0),
  passive: ({ stats }) => {
      // A4: チャージ効率1%につきスキル・爆発ダメ+0.35% (最大70%)
      const bonus = Math.min(70, stats.er * 0.35);
      return { dmgBonus: { skill: bonus, burst: bonus } };
    },
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "元素スキル (雷粒子5 + 攻撃力&星電導バフ)",
        kind: "skill",
        duration: 0.5,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.35, element: "electro", count: 5 }],
        buffs: [
          {
            id: "alyosha-skill-buff",
            label: "アリョーシャ E バフ (攻撃力+50% / 熟知+100 / 星電導+40%)",
            target: "party",
            startOffset: 0.25,
            duration: 16,
            dynamic: ({ sourceSlot }) => ({
              atkPct: sourceSlot.constellation >= 6 ? 50 : 25,
              em: sourceSlot.constellation >= 6 ? 100 : 0,
              stellarConductDmgBonus: sourceSlot.constellation >= 6 ? 40 : 20,
            }),
          },
        ],
        hits: [
          {
            offset: 0.3,
            label: "スキル突進",
            category: "skill",
            element: "electro",
            scaleStat: "atk",
            multiplier: 2.15,
            gauge: 1,
            icdGroup: "none",
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (雷領域 + 継続雷追撃)",
        kind: "burst",
        duration: 0.87,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          {
            offset: 0.65,
            label: "爆発初撃",
            category: "burst",
            element: "electro",
            scaleStat: "atk",
            multiplier: 2.85,
            gauge: 2,
            icdGroup: "none",
          },
        ],
        offFields: [
          {
            id: "alyosha-burst-dot",
            label: "トュガーリン追撃",
            startOffset: 1.5,
            interval: 2.0,
            count: 7,
            hit: {
              label: "トュガーリン",
              category: "burst",
              element: "electro",
              scaleStat: "atk",
              multiplier: 1.15,
              gauge: 1,
              icdGroup: "alyosha-burst",
            },
          },
        ],
      },
  ],
};
