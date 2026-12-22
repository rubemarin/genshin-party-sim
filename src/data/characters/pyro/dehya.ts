import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * ディシア (Dehya) ★5 炎 / 両手剣
 * KQMsim (dehya) 準拠:
 * - E (熔鉄流獄): 25F (Swap, D 26F, J 28F), CD20s, 初撃203.18% + 浄焔剣獄連携(2.5s毎×4回/C2×6回, 108.36%ATK+1.858%HP) + 炎粒子4〜5
 * - Q (炎哮獅子咬): 4.5s, CD18s, 70族, 熾鬣拳10連撃(177.66%ATK+3.046%HP) + 炎咆連撃(250.74%ATK+4.298%HP)
 * - C (重撃): 1.0s, 122.8%×2
 * - N(x) (通常4段): 31/34/43/85F
 * - C1: HP+20%&スキルHP+3.6%&爆発HP+6.0%, C2: 継続+6s&連携ダメ+50%, C3: Q Lv+3, C4: エネルギー+15, C5: E Lv+3, C6: Q CR+10%/CD+45%
 */
function buildDehyaCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;
  const fieldTicks = cons >= 2 ? 6 : 4;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: `熔鉄流獄 (初撃 + 浄焔剣獄連携${fieldTicks}回 + 炎粒子${Math.min(5, fieldTicks)})`,
      kind: "skill",
      duration: 0.417,
      cancelDuration: { dash: 0.433, jump: 0.467 },
      cooldown: 20,
      cdGroup: "skill",
      particles: [{ offset: 2.5, element: "pyro", count: Math.min(5, fieldTicks) }],
      hits: [
        { offset: 0.333, label: "熔鉄流獄 初撃", category: "skill", element: "pyro", scaleStat: "atk", multiplier: Number((2.03184 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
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
            multiplier: Number((1.0836 * eMult).toFixed(4)),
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
        { offset: 1.75, label: "熾鬣拳", category: "burst", element: "pyro", scaleStat: "atk", multiplier: Number((1.7766 * qMult).toFixed(4)), gauge: 1, icdGroup: "dehya-q", hits: 10, hitInterval: 0.3 },
        { offset: 4.45, label: "炎咆連撃", category: "burst", element: "pyro", scaleStat: "atk", multiplier: Number((2.5074 * qMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (122.8%×2)",
      kind: "charged",
      duration: 1.0,
      hits: [
        { offset: 0.45, label: "重撃-1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.2279, gauge: 0, icdGroup: "none" },
        { offset: 0.85, label: "重撃-2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.2279, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段)",
      kind: "normal",
      duration: 0.517,
      hits: [
        { offset: 0.367, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.2279, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.517,
          hits: [{ offset: 0.367, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.2279, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.567,
          hits: [{ offset: 0.433, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.2199, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.717,
          hits: [{ offset: 0.433, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.5148, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 1.417,
          hits: [{ offset: 0.683, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.8837, gauge: 0, icdGroup: "none" }],
        },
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
    const skillHpRate = 0.01858 + (slot.constellation >= 1 ? 0.036 : 0);
    const burstHpRate = 0.03046 + (slot.constellation >= 1 ? 0.06 : 0);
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
