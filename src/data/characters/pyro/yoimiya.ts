import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 宵宮 (Yoimiya) ★5 炎 / 弓
 * KQMsim (yoimiya) 準拠:
 * - E (焔硝の庭火): 22F (N) / 31F (Swap), CD18s, 10s炎付与＆通常独立乗算161.74% (C3: 170.6%) + 炎粒子4
 * - Q (琉金の雲間草): 109F (Swap), CD15s, 60族, 228.96% + 爆発追撃219.6%×5 + A4味方ATK+18%
 * - C (フルチャージ狙い撃ち): 97F (D/J 86F), 223.2% 炎
 * - N(x) (通常5段): 35/26/39/44/52F (N1×2 / N2 / N3 / N4×2 / N5 = 7ヒット/セット)
 * - A1: 通常命中毎炎ダメ+2%(最大20%), C2: 炎ダメ+25%, C3: E Lv+3, C5: Q Lv+3, C6: 50%確率で60%追撃(期待値1.3x)
 */
function buildYoimiyaCombos(cons: number): ComboActionDef[] {
  const qMult = cons >= 5 ? 1.1806 : 1.0;
  const c6Mult = cons >= 6 ? 1.3 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "焔硝の庭火 (10s炎付与＆通常161.7%独立乗算 + 炎粒子4)",
      kind: "skill",
      duration: 0.367,
      cancelDuration: { jump: 0.533 },
      cooldown: 18,
      cdGroup: "skill",
      particles: [
        { offset: 1.4, element: "pyro", count: 1 },
        { offset: 3.6, element: "pyro", count: 1 },
        { offset: 5.8, element: "pyro", count: 1 },
        { offset: 8.0, element: "pyro", count: 1 },
      ],
      hits: [],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "琉金の雲間草 (229% + 爆発追撃219.6%×5 + A4味方ATK+18%)",
      kind: "burst",
      duration: 1.817,
      cancelDuration: { dash: 1.85, jump: 1.867 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "yoimiya-a4-atk",
          label: "宵宮A4: 自身以外の味方攻撃力+18%",
          target: "party",
          startOffset: 0.9,
          duration: 15,
          dynamic: ({ sourceSlot, targetSlot }) =>
            sourceSlot.charId === targetSlot.charId ? {} : { atkPct: 18 },
        },
      ],
      hits: [
        { offset: 1.25, label: "琉金の雲間草", category: "burst", element: "pyro", scaleStat: "atk", multiplier: Number((2.2896 * qMult).toFixed(4)), gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "yoimiya-q-off",
          label: "琉金の炎",
          startOffset: 2.0,
          interval: 2.0,
          count: cons >= 1 ? 7 : 5,
          hit: {
            label: "琉金の炎 爆発",
            category: "burst",
            element: "pyro",
            scaleStat: "atk",
            multiplier: Number((2.196 * qMult).toFixed(4)),
            gauge: 1,
            icdGroup: "yoimiya-qoff",
          },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "フルチャージ狙い撃ち (223.2% 炎)",
      kind: "charged",
      duration: 1.617,
      cancelDuration: { dash: 1.433, jump: 1.433 },
      hits: [
        { offset: 1.433, label: "狙い撃ち", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.232, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n5d",
      shortLabel: "N5d",
      name: "通常5段+ダッシュキャンセル (3.02s: 7ヒット/セット)",
      kind: "normal",
      duration: 3.015,
      hits: [
        { offset: 0.25, label: "N1-1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: Number((0.636 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "yoi-na" },
        { offset: 0.4, label: "N1-2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: Number((0.636 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "yoi-na" },
        { offset: 0.866, label: "N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: Number((1.22 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "yoi-na" },
        { offset: 1.433, label: "N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: Number((1.586 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "yoi-na" },
        { offset: 1.849, label: "N4-1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: Number((0.828 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "yoi-na" },
        { offset: 2.099, label: "N4-2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: Number((0.828 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "yoi-na" },
        { offset: 2.682, label: "N5", category: "normal", element: "pyro", scaleStat: "atk", multiplier: Number((1.889 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "yoi-na" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段・7ヒット/セット)",
      kind: "normal",
      duration: 0.583,
      hits: [
        { offset: 0.25, label: "N1-1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: Number((0.636 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "yoi-na" },
        { offset: 0.4, label: "N1-2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: Number((0.636 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "yoi-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.583,
          hits: [
            { offset: 0.25, label: "N1-1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: Number((0.636 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "yoi-na" },
            { offset: 0.4, label: "N1-2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: Number((0.636 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "yoi-na" },
          ],
        },
        {
          stepDuration: 0.433,
          hits: [{ offset: 0.283, label: "N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: Number((1.22 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "yoi-na" }],
        },
        {
          stepDuration: 0.65,
          hits: [{ offset: 0.417, label: "N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: Number((1.586 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "yoi-na" }],
        },
        {
          stepDuration: 0.733,
          hits: [
            { offset: 0.183, label: "N4-1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: Number((0.828 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "yoi-na" },
            { offset: 0.433, label: "N4-2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: Number((0.828 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "yoi-na" },
          ],
        },
        {
          stepDuration: 0.867,
          hits: [{ offset: 0.283, label: "N5", category: "normal", element: "pyro", scaleStat: "atk", multiplier: Number((1.889 * c6Mult).toFixed(4)), gauge: 1, icdGroup: "yoi-na" }],
        },
      ],
    },
  ];
}

export const yoimiya: CharacterDef = {
  id: "yoimiya",
  name: "宵宮",
  enName: "Yoimiya",
  element: "pyro",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/yoimiya.png",
  energyCost: 60,
  base: {
    hp: 10164.11,
    atk: 322.89,
    def: 614.84,
    em: 0,
  },
  ascension: {
    cr: 19.2,
  },
  defaultWeaponId: "thunderingpulse",
  defaultArtifactId: "shimenawasreminiscence",
  defaultMains: {
    sands: "atkPct",
    goblet: "pyroDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: ({ slot }) => ({
    independentMult: { normal: slot.constellation >= 3 ? 1.706 : 1.6174 },
    ...(slot.constellation >= 2 ? { dmgBonus: { pyro: 25 } } : {}),
  }),
  combos: buildYoimiyaCombos(0),
  getCombos: buildYoimiyaCombos,
};
