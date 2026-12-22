import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * アルレッキーノ (Arlecchino) ★5 炎 / 長柄武器
 * KQMsim (arlecchino) 準拠:
 * - E (万象を灰に): 60F (Swap), CD30s, 突進26.71% + 斬撃240.41% + 血償の勅令(57.24%×2) + 炎粒子5
 * - Q (昇りゆく凶月): 113F (N) / 145F (Swap), CD15s, 60族, 666.72% + 契約全消費 + E CTリセット
 * - C (重撃): 42F (D/J 37F), 179.52% + 血償の勅令回収(契約+65%/結+130%)
 * - N(x) (通常6段): 11/21/31/49/30/58F (契約30%以上で赤死の宴・炎付与＆通常1段毎にE CT-0.8s)
 * - C1: 赤死の宴+100%, C2: 即結＆回収時900%炎爆, C3: 通常Lv+3, C4: 回収時エネルギー+15, C5: Q Lv+3, C6: Q+契約×700% & N/Q CR+10%/CD+70%
 */
function buildArlecchinoCombos(cons: number): ComboActionDef[] {
  const naMult = cons >= 3 ? 1.2118 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "万象を灰に (血償の勅令 + 炎粒子5)",
      kind: "skill",
      duration: 1.0,
      cancelDuration: { dash: 1.2, jump: 1.217 },
      cooldown: 30,
      cdGroup: "skill",
      particles: [{ offset: 0.633, element: "pyro", count: 5 }],
      hits: [
        { offset: 0.283, label: "スキル突進", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 0.26712, gauge: 1, icdGroup: "arle-e" },
        { offset: 0.633, label: "スキル斬撃", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.40408, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "昇りゆく凶月 (666.7% + 契約全消費 + E CTリセット)",
      kind: "burst",
      duration: 1.883,
      cancelDuration: { dash: 1.85, jump: 1.883 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      reducesCd: { cdGroup: "skill", amount: 30 },
      hits: [
        {
          offset: 1.833,
          label: "元素爆発",
          category: "burst",
          element: "pyro",
          scaleStat: "atk",
          multiplier: Number((6.6672 * qMult).toFixed(4)),
          gauge: 2,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (179.5% + 血償の勅令回収)",
      kind: "charged",
      duration: 0.7,
      cancelDuration: { dash: 0.617, jump: 0.617 },
      hits: [
        { offset: 0.617, label: "重撃(契約回収)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: Number((1.7952 * naMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜6段・契約30%以上で赤死の宴・1段毎E CT-0.8s)",
      kind: "normal",
      duration: 0.183,
      reducesCd: { cdGroup: "skill", amount: 0.8 },
      hits: [
        { offset: 0.183, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: Number((0.93896 * naMult).toFixed(4)), gauge: 1, icdGroup: "arle-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.183,
          hits: [{ offset: 0.183, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: Number((0.93896 * naMult).toFixed(4)), gauge: 1, icdGroup: "arle-na" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.267, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: Number((1.03 * naMult).toFixed(4)), gauge: 1, icdGroup: "arle-na" }],
        },
        {
          stepDuration: 0.517,
          hits: [{ offset: 0.283, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: Number((1.29251 * naMult).toFixed(4)), gauge: 1, icdGroup: "arle-na" }],
        },
        {
          stepDuration: 0.817,
          hits: [
            { offset: 0.4, label: "通常4段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: Number((0.73426 * naMult).toFixed(4)), gauge: 1, icdGroup: "arle-na" },
            { offset: 0.583, label: "通常4段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: Number((0.73426 * naMult).toFixed(4)), gauge: 1, icdGroup: "arle-na" },
          ],
        },
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.35, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: Number((1.38336 * naMult).toFixed(4)), gauge: 1, icdGroup: "arle-na" }],
        },
        {
          stepDuration: 0.967,
          hits: [{ offset: 0.733, label: "通常6段", category: "normal", element: "physical", scaleStat: "atk", multiplier: Number((1.68771 * naMult).toFixed(4)), gauge: 1, icdGroup: "arle-na" }],
        },
      ],
    },
  ];
}

export const arlecchino: CharacterDef = {
  id: "arlecchino",
  name: "アルレッキーノ",
  enName: "Arlecchino",
  element: "pyro",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/arlecchino.png",
  energyCost: 60,
  base: {
    hp: 13103.12,
    atk: 342.03,
    def: 764.71,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "crimsonmoonssemblance",
  defaultArtifactId: "fragmentofharmonicwhimsy",
  defaultMains: {
    sands: "atkPct",
    goblet: "pyroDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: ({ slot }) => ({
    dmgBonus: { pyro: 40 },
    ...(slot.constellation >= 6
      ? {
          categoryCr: { normal: 10, burst: 10 },
          categoryCd: { normal: 70, burst: 70 },
        }
      : {}),
  }),
  constellationEnergy: (cons) => (cons >= 4 ? 15 : 0),
  combos: buildArlecchinoCombos(0),
  getCombos: buildArlecchinoCombos,
};
