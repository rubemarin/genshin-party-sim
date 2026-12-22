import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 申鶴 (Shenhe) ★5 氷 / 長柄武器
 * KQMsim (shenhe) 準拠:
 * - E (一回押し): 27F (Swap, D/J 21F), CD10s (C1は2チャージ), 250.56% + 氷粒子3 + 氷翎82.18%ATK + スキル/爆発ダメ+15%
 * - hE (長押し): 44F (Swap, D 38F, J 39F), CD15s (C1は2チャージ), 339.84% + 氷粒子4 + 氷翎82.18%ATK + 通常/重撃/落下ダメ+15%
 * - Q (神女遣霊真訣): 98F (Swap, D 78F), CD20s, 80族, 181.44% + 追撃59.62%×6(C2×9) + 氷物理耐性-15% + 氷ダメ+15% + C2氷CD+15%
 * - C (重撃): 46F (D/J 25F), 218.77%
 * - N(x) (通常5段): 23/17/32/25/49F
 * - C1: E+1チャージ, C2: Q継続+6s&氷CD+15%, C3: E Lv+3(氷翎97.02%ATK), C5: Q Lv+3
 */
function buildShenheCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;
  const quillRatio = cons >= 3 ? 0.9702 : 0.8218;
  const qTicks = cons >= 2 ? 9 : 6;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "仰霊威召将役呪・一回押し (氷翎82.2%ATK + E/Qダメ+15% + 氷粒子3)",
      kind: "skill",
      duration: 0.45,
      cancelDuration: { dash: 0.35, jump: 0.35 },
      cooldown: cons >= 1 ? 1.0 : 10,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "cryo", count: 3 }],
      buffs: [
        {
          id: "shenhe-icy-quill",
          label: `申鶴 氷翎 (氷実数ダメ加算 ${Math.round(quillRatio * 100)}%ATK + E/Q+15%)`,
          target: "party",
          startOffset: 0.1,
          duration: 10,
          dynamic: ({ sourceStats }) => ({
            flatDmg: { cryo: sourceStats.atk * quillRatio },
            dmgBonus: { skill: 15, burst: 15 },
          }),
        },
      ],
      hits: [
        { offset: 0.067, label: "仰霊威召将役呪(一回)", category: "skill", element: "cryo", scaleStat: "atk", multiplier: Number((2.5056 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "仰霊威召将役呪・長押し (氷翎82.2%ATK + 通常/重撃/落下+15% + 氷粒子4)",
      kind: "skill",
      duration: 0.733,
      cancelDuration: { dash: 0.633, jump: 0.65 },
      cooldown: cons >= 1 ? 1.0 : 15,
      cdGroup: "skill",
      particles: [{ offset: 0.55, element: "cryo", count: 4 }],
      buffs: [
        {
          id: "shenhe-icy-quill",
          label: `申鶴 氷翎 (氷実数ダメ加算 ${Math.round(quillRatio * 100)}%ATK + 通常/重撃+15%)`,
          target: "party",
          startOffset: 0.55,
          duration: 15,
          dynamic: ({ sourceStats }) => ({
            flatDmg: { cryo: sourceStats.atk * quillRatio },
            dmgBonus: { normal: 15, charged: 15, plunge: 15 },
          }),
        },
      ],
      hits: [
        { offset: 0.55, label: "仰霊威召将役呪(長押し)", category: "skill", element: "cryo", scaleStat: "atk", multiplier: Number((3.3984 * eMult).toFixed(4)), gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "神女遣霊真訣 (氷物理耐性-15% + 氷ダメ+15% + C2氷CD+15%)",
      kind: "burst",
      duration: 1.633,
      cancelDuration: { dash: 1.3, jump: 1.317 },
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "shenhe-q-shred",
          label: "申鶴Q (氷物理耐性-15% & 氷ダメ+15% & C2氷会心ダメ+15%)",
          target: "party",
          startOffset: 0.5,
          duration: cons >= 2 ? 18 : 12,
          dynamic: ({ sourceSlot, targetSlot, partySlots, partyElements }) => {
            const tIdx = partySlots.findIndex((s) => s.charId === targetSlot.charId);
            const isCryo = tIdx >= 0 && partyElements?.[tIdx] === "cryo";
            return {
              resShred: { cryo: 15, physical: 15 },
              dmgBonus: { cryo: 15 },
              ...(sourceSlot.constellation >= 2 && isCryo ? { cd: 15 } : {}),
            };
          },
        },
      ],
      hits: [
        { offset: 1.3, label: "神女遣霊真訣", category: "burst", element: "cryo", scaleStat: "atk", multiplier: Number((1.8144 * qMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "shenhe-q-dot",
          label: "領域氷追撃",
          startOffset: 2.2,
          interval: 2.0,
          count: qTicks,
          hit: { label: "領域追撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: Number((0.59616 * qMult).toFixed(4)), gauge: 1, icdGroup: "shenhe-q" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (218.8%)",
      kind: "charged",
      duration: 0.767,
      cancelDuration: { dash: 0.417, jump: 0.417 },
      hits: [
        { offset: 0.417, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.1877, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段)",
      kind: "normal",
      duration: 0.383,
      hits: [
        { offset: 0.233, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.855, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.383,
          hits: [{ offset: 0.233, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.855, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.283,
          hits: [{ offset: 0.283, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.797, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.533,
          hits: [{ offset: 0.317, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.057, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.417,
          hits: [
            { offset: 0.233, label: "通常4段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.516, gauge: 0, icdGroup: "none" },
            { offset: 0.3, label: "通常4段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.516, gauge: 0, icdGroup: "none" },
          ],
        },
        {
          stepDuration: 0.817,
          hits: [{ offset: 0.433, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.32, gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ];
}

export const shenhe: CharacterDef = {
  id: "shenhe",
  name: "申鶴",
  enName: "Shenhe",
  element: "cryo",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/shenhe.png",
  energyCost: 80,
  base: {
    hp: 12992.91,
    atk: 303.76,
    def: 830.04,
    em: 0,
  },
  ascension: {
    atkPct: 28.8,
  },
  defaultWeaponId: "calamityqueller",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "atkPct", goblet: "atkPct", circlet: "atkPct" },
  subStatPriority: ["atkPct", "er", "cr", "cd"],
  combos: buildShenheCombos(0),
  getCombos: buildShenheCombos,
};
