import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 神里綾華 (Kamisato Ayaka) ★5 氷 / 片手剣
 * KQMsim (ayaka) 準拠:
 * - E (神里流・氷華): 48F (Swap, D 30F, J 32F), CD10s, 430.56% + 氷粒子4.5
 * - Q (神里流・霜滅): 123F (Swap, J 113F), CD20s, 80族, 斬撃202.14%×19 + 綻放303.21% + C4敵防御-30%
 * - C (重撃): 62F (D/J/Swap 39F), 108.97%×3 氷
 * - N(x) (通常5段・霰歩氷付与): 9/19/32/22/66F
 * - A1: E後通常/重撃+30%, A4: 霰歩後氷ダメ+18%, C2: Q左右小渦(+40%独立), C3: Q Lv+3, C4: 敵防御-30%, C5: E Lv+3, C6: 10s毎重撃+298%
 */
function buildAyakaCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "神里流・氷華 (430.6% + 氷粒子4.5)",
      kind: "skill",
      duration: 0.8,
      cancelDuration: { dash: 0.5, jump: 0.533 },
      cooldown: 10,
      cdGroup: "skill",
      particles: [{ offset: 0.55, element: "cryo", count: 4.5 }],
      hits: [
        { offset: 0.55, label: "神里流・氷華", category: "skill", element: "cryo", scaleStat: "atk", multiplier: Number((4.3056 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "神里流・霜滅 (斬撃202.1%×19 + 綻放303.2% + C4防御-30%)",
      kind: "burst",
      duration: 2.05,
      cancelDuration: { dash: 2.083, jump: 1.883 },
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "ayaka-c4-def",
          label: "神里綾華C4: 敵防御力-30%",
          target: "party",
          startOffset: 1.733,
          duration: 11,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 4 ? { defShred: 30 } : {}),
        },
      ],
      hits: [
        { offset: 1.733, label: "霜滅 斬撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: Number((2.0214 * qMult).toFixed(4)), gauge: 1, icdGroup: "ayaka-q", hits: 19, hitInterval: 0.25 },
        { offset: 6.733, label: "霜滅 綻放", category: "burst", element: "cryo", scaleStat: "atk", multiplier: Number((3.0321 * qMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (109.0%×3 氷)",
      kind: "charged",
      duration: 1.033,
      cancelDuration: { dash: 0.65, jump: 0.65 },
      hits: [
        { offset: 0.45, label: "氷重撃(1)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.0897, gauge: 1, icdGroup: "ayaka-ca" },
        { offset: 0.55, label: "氷重撃(2)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.0897, gauge: 1, icdGroup: "ayaka-ca" },
        { offset: 0.65, label: "氷重撃(3)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.0897, gauge: 1, icdGroup: "ayaka-ca" },
      ],
    },
    {
      id: "n2c",
      shortLabel: "N2C",
      name: "氷付与 N2→重撃 (1.50s: N1〜N2 + 氷重撃×3)",
      kind: "charged",
      duration: 1.5,
      hits: [
        { offset: 0.133, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.904, gauge: 1, icdGroup: "ayaka-na" },
        { offset: 0.317, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.962, gauge: 1, icdGroup: "ayaka-na" },
        { offset: 0.917, label: "氷重撃(1)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.0897, gauge: 1, icdGroup: "ayaka-ca" },
        { offset: 1.017, label: "氷重撃(2)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.0897, gauge: 1, icdGroup: "ayaka-ca" },
        { offset: 1.117, label: "氷重撃(3)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.0897, gauge: 1, icdGroup: "ayaka-ca" },
      ],
    },
    {
      id: "n2cd",
      shortLabel: "N2Cd",
      name: "氷付与 N2→重撃→ダッシュ (1.45s: N1〜N2 + 氷重撃×3 + ダッシュ)",
      kind: "charged",
      duration: 1.45,
      hits: [
        { offset: 0.133, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.904, gauge: 1, icdGroup: "ayaka-na" },
        { offset: 0.317, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.962, gauge: 1, icdGroup: "ayaka-na" },
        { offset: 0.917, label: "氷重撃(1)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.0897, gauge: 1, icdGroup: "ayaka-ca" },
        { offset: 1.017, label: "氷重撃(2)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.0897, gauge: 1, icdGroup: "ayaka-ca" },
        { offset: 1.117, label: "氷重撃(3)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.0897, gauge: 1, icdGroup: "ayaka-ca" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段・霰歩氷付与)",
      kind: "normal",
      duration: 0.15,
      hits: [
        { offset: 0.133, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.904, gauge: 1, icdGroup: "ayaka-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.15,
          hits: [{ offset: 0.133, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.904, gauge: 1, icdGroup: "ayaka-na" }],
        },
        {
          stepDuration: 0.317,
          hits: [{ offset: 0.167, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.962, gauge: 1, icdGroup: "ayaka-na" }],
        },
        {
          stepDuration: 0.533,
          hits: [{ offset: 0.267, label: "氷N3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.238, gauge: 1, icdGroup: "ayaka-na" }],
        },
        {
          stepDuration: 0.367,
          hits: [
            { offset: 0.133, label: "氷N4-1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.447, gauge: 1, icdGroup: "ayaka-na" },
            { offset: 0.25, label: "氷N4-2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.447, gauge: 1, icdGroup: "ayaka-na" },
            { offset: 0.367, label: "氷N4-3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.447, gauge: 1, icdGroup: "ayaka-na" },
          ],
        },
        {
          stepDuration: 1.1,
          hits: [{ offset: 0.45, label: "氷N5", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.546, gauge: 1, icdGroup: "ayaka-na" }],
        },
      ],
    },
  ];
}

export const ayaka: CharacterDef = {
  id: "ayaka",
  name: "神里綾華",
  enName: "Kamisato Ayaka",
  element: "cryo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/ayaka.png",
  energyCost: 80,
  base: {
    hp: 12858.21,
    atk: 342.03,
    def: 783.93,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "mistsplitterreforged",
  defaultArtifactId: "blizzardstrayer",
  defaultMains: {
    sands: "atkPct",
    goblet: "cryoDmg",
    circlet: "cd",
  },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: ({ slot }) => ({
    dmgBonus: { cryo: 18, normal: 30, charged: 30 + (slot.constellation >= 6 ? 75 : 0) },
    ...(slot.constellation >= 2 ? { independentMult: { burst: 1.4 } } : {}),
  }),
  combos: buildAyakaCombos(0),
  getCombos: buildAyakaCombos,
};
