import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 放浪者 (Wanderer) ★5 風 / 法器
 * KQMsim (wanderer) 準拠:
 * - E (羽画・風姿華伝): 28F, CD6s, 171.36% 風 + 浮遊状態(独立乗算 N1.537x / C1.430x + 風粒子5)
 * - Q (狂言・式楽伍番): 94F (Swap), CD15s, 60族, 264.96%×5
 * - C (重撃): 49F (D/J 38F), 237.74% 風
 * - N(x) (通常3段・空居基準): 30/17/54F (135.8% / 128.5% / 94.2%×2 + A4風矢)
 * - A1: 炎ATK+30%/氷CR+20%, C1: 攻速+10%&風矢+25%, C2: Qダメ+200%, C3: Q Lv+3, C5: E Lv+3, C6: 空居通常40%追撃
 */
function buildWandererCombos(cons: number): ComboActionDef[] {
  const qMult = cons >= 3 ? 1.1806 : 1.0;
  const c6Mult = cons >= 6 ? 1.4 : 1.0;
  const a4Mult = cons >= 1 ? 0.6 : 0.35;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "羽画・風姿華伝 (浮遊起動 + 風粒子5)",
      kind: "skill",
      duration: 0.467,
      cooldown: 6,
      cdGroup: "skill",
      particles: [
        { offset: 1.2, element: "anemo", count: 1 },
        { offset: 2.8, element: "anemo", count: 1 },
        { offset: 4.4, element: "anemo", count: 1 },
        { offset: 6.0, element: "anemo", count: 1 },
        { offset: 7.6, element: "anemo", count: 1 },
      ],
      hits: [
        { offset: 0.033, label: "浮遊起動", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 1.7136, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "狂言・式楽伍番 (265%×5)",
      kind: "burst",
      duration: 1.567,
      cancelDuration: { dash: 1.617, jump: 1.6 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.533, label: "式楽伍番", category: "burst", element: "anemo", scaleStat: "atk", multiplier: Number((2.6496 * qMult).toFixed(4)), gauge: 1, icdGroup: "wand-q", hits: 5, hitInterval: 0.1 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (237.7% 風)",
      kind: "charged",
      duration: 0.817,
      cancelDuration: { dash: 0.633, jump: 0.633 },
      hits: [
        { offset: 0.6, label: "重撃", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 2.3774, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n3d",
      shortLabel: "N3d",
      name: "空居 N3+A4ダッシュキャンセル (1.42s: N1〜N3 + A4風矢×4)",
      kind: "normal",
      duration: cons >= 1 ? 1.38 : 1.48,
      hits: [
        { offset: 0.23, label: "空居N1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: Number((1.3583 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "wand-na" },
        { offset: 0.65, label: "空居N2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: Number((1.2852 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "wand-na" },
        { offset: 1.0, label: "空居N3-1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: Number((0.9418 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "wand-na" },
        { offset: 1.13, label: "空居N3-2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: Number((0.9418 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "wand-na" },
        { offset: 1.3, label: "A4 風矢×4", category: "skill", element: "anemo", scaleStat: "atk", multiplier: Number((a4Mult * 4).toFixed(4)), gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "n2c",
      shortLabel: "N2C",
      name: "空居 N2→重撃 (1.48s: N1〜N2 + 空居重撃)",
      kind: "charged",
      duration: cons >= 1 ? 1.42 : 1.5,
      hits: [
        { offset: 0.23, label: "空居N1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: Number((1.3583 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "wand-na" },
        { offset: 0.65, label: "空居N2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: Number((1.2852 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "wand-na" },
        { offset: 1.25, label: "重撃", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 2.3774, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜3段 + A4風矢)",
      kind: "normal",
      duration: 0.5,
      hits: [
        { offset: 0.25, label: "空居N1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: Number((1.3583 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "wand-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.25, label: "空居N1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: Number((1.3583 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "wand-na" }],
        },
        {
          stepDuration: 0.283,
          hits: [{ offset: 0.2, label: "空居N2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: Number((1.2852 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "wand-na" }],
        },
        {
          stepDuration: 0.9,
          hits: [
            { offset: 0.35, label: "空居N3-1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: Number((0.9418 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "wand-na" },
            { offset: 0.5, label: "空居N3-2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: Number((0.9418 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "wand-na" },
            { offset: 0.7, label: "A4 風矢×4", category: "skill", element: "anemo", scaleStat: "atk", multiplier: Number((a4Mult * 4 * 0.65).toFixed(4)), gauge: 0, icdGroup: "none" },
          ],
        },
      ],
    },
  ];
}

export const wanderer: CharacterDef = {
  id: "wanderer",
  name: "放浪者",
  enName: "Wanderer",
  element: "anemo",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/wanderer.png",
  energyCost: 60,
  base: {
    hp: 10164.11,
    atk: 327.67,
    def: 607.16,
    em: 0,
  },
  ascension: {
    cr: 19.2,
  },
  defaultWeaponId: "tulaytullahsremembrance",
  defaultArtifactId: "desertpavilionchronicle",
  defaultMains: {
    sands: "atkPct",
    goblet: "anemoDmg",
    circlet: "cd",
  },
  subStatPriority: ["cr", "cd", "atkPct"],
  passive: ({ slot, partyElements }) => {
    const els = partyElements ?? [];
    const hasPyro = els.includes("pyro");
    const hasCryo = els.includes("cryo");
    return {
      independentMult: {
        normal: slot.constellation >= 5 ? 1.6142 : 1.5372,
        charged: slot.constellation >= 5 ? 1.4914 : 1.4298,
      },
      atkPct: hasPyro ? 30 : 0, // A1: 炎吸収
      cr: hasCryo ? 20 : 0, // A1: 氷吸収
      ...(slot.constellation >= 2 ? { dmgBonus: { burst: 200 } } : {}),
    };
  },
  combos: buildWandererCombos(0),
  getCombos: buildWandererCombos,
};
