import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * ディシア (Dehya) ★5 炎 / 両手剣
 * 公式仕様 (kqmsim dehya):
 * - E (熔鉄流獄): 初撃203.2% + 浄焔剣獄連携攻撃(2.5s毎×4回, C2で6回, 108.4%ATK + HP1.86%加算)
 * - Q (炎哮獅子咬): 熾鬣拳10連撃(各177.7%ATK + HP3.05%) + 炎咆連撃フィニッシュ(250.7%ATK + HP4.3%)
 * - C1: HP上限+20%、スキルにHP3.6%加算、爆発にHP6.0%加算
 * - C2: 浄焔剣獄の継続延長(+6s)＆連携ダメ+50%
 * - C6: 爆発の会心率+10%、会心ダメ最大+60%
 */
function buildDehyaCombos(cons: number): ComboActionDef[] {
  const fieldTicks = cons >= 2 ? 6 : 4;
  return [
    {
      id: "e",
      shortLabel: "E",
      name: `熔鉄流獄 (初撃 + 浄焔剣獄連携${fieldTicks}回 + 炎粒子${fieldTicks})`,
      kind: "skill",
      duration: 0.42,
      cooldown: 20,
      cdGroup: "skill",
      particles: [{ offset: 2.5, element: "pyro", count: Math.min(5, fieldTicks) }],
      hits: [
        { offset: 0.35, label: "熔鉄流獄 初撃", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.0318, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "dehya-e-field",
          label: "浄焔剣獄 連携攻撃",
          startOffset: 2.5,
          interval: 2.5,
          count: fieldTicks,
          hit: {
            label: "浄焔剣獄",
            category: "skill",
            element: "pyro",
            scaleStat: "atk",
            multiplier: 1.084,
            gauge: 1,
            icdGroup: "none",
          },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "炎哮獅子咬 (熾鬣拳10連撃 + 炎咆連撃)",
      kind: "burst",
      duration: 4.5,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.85, label: "熾鬣拳", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.7766, gauge: 1, icdGroup: "dehya-q", hits: 10, hitInterval: 0.32 },
        { offset: 4.2, label: "炎咆連撃", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 2.507, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n3c",
      shortLabel: "N3C",
      name: "通常連撃 + 重撃",
      kind: "normal",
      duration: 2.2,
      hits: [
        { offset: 0.3, label: "通常連撃", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.2279, gauge: 0, icdGroup: "dehya-n", hits: 4, hitInterval: 0.42 },
      ],
    },
  ];
}

export const dehya: CharacterDef = {
  id: "dehya",
  name: "ディシア",
  enName: "Dehya",
  element: "pyro",
  weaponType: "claymore",
  rarity: 5,
  icon: "assets/characters/dehya.webp",
  energyCost: 70,
  base: { hp: 15674.77, atk: 265.49, def: 627.91, em: 0 },
  ascension: { hpPct: 28.8 },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "er", goblet: "pyroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "er", "hpPct", "atkPct"],
  passive: ({ stats, slot }) => {
    const hpPct = slot.constellation >= 1 ? 20 : 0;
    const skillHpRate = 0.0186 + (slot.constellation >= 1 ? 0.036 : 0);
    const burstHpRate = 0.0305 + (slot.constellation >= 1 ? 0.06 : 0);
    return {
      hpPct,
      flatDmg: {
        skill: stats.hp * skillHpRate,
        burst: stats.hp * burstHpRate,
      },
      ...(slot.constellation >= 2 ? { dmgBonus: { skill: 50 } } : {}),
      ...(slot.constellation >= 6
        ? { categoryCr: { burst: 10 }, categoryCd: { burst: 45 } }
        : {}),
    };
  },
  constellationEnergy: (cons) => (cons >= 4 ? 15 : 0),
  combos: buildDehyaCombos(0),
  getCombos: buildDehyaCombos,
};
