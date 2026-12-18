import type { CharacterDef } from "../../../types/sim";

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
      "hp": 13103.12,
      "atk": 342.03,
      "def": 764.71,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "crimsonmoonssemblance",
  defaultArtifactId: "fragmentofharmonicwhimsy",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "em"
    ],
  passive: ({ slot }) => ({
    dmgBonus: { pyro: 40 },
    // 赤死の宴(通常倍率+契約%×238.04%/C1:+338.04%)およびC6爆発(+契約%×700%)はエンジン側で動的「命の契約」からリアルタイム計算
    ...(slot.constellation >= 6
      ? {
          categoryCr: { normal: 10, burst: 10 },
          categoryCd: { normal: 70, burst: 70 },
        }
      : {}),
  }),
  constellationEnergy: (cons) => (cons >= 4 ? 15 : 0), // C4: 勅令回収時エネルギー+15
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "万象を灰に (血償の勅令 + 炎粒子5)",
        kind: "skill",
        duration: 1,
        cooldown: 30,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "pyro", count: 5 }],
        hits: [
          { offset: 0.35, label: "スキル突進", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.4041, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "昇りゆく凶月 (契約全消費 + Eクールタイムリセット)",
        kind: "burst",
        duration: 2.42,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        reducesCd: { cdGroup: "skill", amount: 30 },
        hits: [
          {
            offset: 0.85,
            label: "元素爆発",
            category: "burst",
            element: "pyro",
            scaleStat: "atk",
            multiplier: 6.6672,
            gauge: 2,
            icdGroup: "none",
          },
        ],
      },
    {
        id: "c",
        shortLabel: "C",
        name: "重撃 (血償の勅令を回収し命の契約+65%/結+130%)",
        kind: "charged",
        duration: 0.55,
        hits: [
          { offset: 0.25, label: "重撃(契約回収)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 1.7952, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "ca_6n3d",
        shortLabel: "CA 6N3D",
        name: "契約回収CA + 赤死の宴 6×N3D (18ヒット, 命の契約+238%, E CT-15s)",
        kind: "normal",
        duration: 10,
        reducesCd: { cdGroup: "skill", amount: 15.0 },
        hits: [
          // CA (契約回収: キャンセル運用で氷を温存する実戦仕様に近い gauge: 0)
          { offset: 0.25, label: "重撃(契約回収)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 1.7952, gauge: 0, icdGroup: "none" },
          // 6 × N3D (各セット 1.38s 間隔、N1が3ヒットICDでシトラリ2s氷付着と溶解!)
          // Set 1
          { offset: 0.75, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 1.05, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 1.4, label: "赤死N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          // Set 2
          { offset: 2.1, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 2.4, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 2.75, label: "赤死N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          // Set 3
          { offset: 3.45, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 3.75, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 4.1, label: "赤死N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          // Set 4
          { offset: 4.8, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 5.1, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 5.45, label: "赤死N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          // Set 5
          { offset: 6.15, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 6.45, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 6.8, label: "赤死N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          // Set 6
          { offset: 7.5, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 7.8, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 8.15, label: "赤死N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
        ],
      },
    {
        id: "ca_m9",
        shortLabel: "CA m9",
        name: "無凸m9溶解コンボ (CA + 1w3w2w3 / 2w2w5: 計18ヒット中9回溶解, E CT-15s)",
        kind: "normal",
        duration: 10.6,
        reducesCd: { cdGroup: "skill", amount: 15.0 },
        hits: [
          // 本家 KQMsim Config: CA 1w3w2w3 / (citlali N2) / 2w2w5 (シトラリ2s氷付着に合わせて計9回溶解!)
          { offset: 0.25, label: "重撃(契約回収)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 1.7952, gauge: 0, icdGroup: "none" },
          // 1w (N1溶解)
          { offset: 0.65, label: "赤死N1 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          // 3w (N1/N2/N3 -> N3溶解)
          { offset: 1.25, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 1.55, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 1.95, label: "赤死N3 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          // wait + 2w (N1/N2 -> N2溶解)
          { offset: 2.85, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 3.15, label: "赤死N2 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          // 3 (N1/N2/N3 -> N3溶解)
          { offset: 3.85, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 4.15, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 4.55, label: "赤死N3 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          // 後半 2w2w5 (シトラリ氷追撃復帰後に5回溶解)
          { offset: 6.05, label: "赤死N1 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 6.35, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 6.95, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 7.25, label: "赤死N2 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 7.85, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 8.15, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 8.55, label: "赤死N3 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          { offset: 9.05, label: "赤死N4 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.46, gauge: 1, icdGroup: "none" },
          { offset: 10.1, label: "赤死N1 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "ca_1w3w2w3",
        shortLabel: "CA 1w3w2w3",
        name: "溶解前半: CA + 1w + 3w + wait(12) + 2w + wait(2) + 3 (CA/N1/N3/N2/N3の5溶解)",
        kind: "normal",
        duration: 5.15,
        reducesCd: { cdGroup: "skill", amount: 7.5 },
        hits: [
          // CA: シトラリQ氷嵐(2U)を溶解①
          { offset: 0.25, label: "重撃(契約回収・溶解)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 1.7952, gauge: 1, icdGroup: "none" },
          // 1w: 霊骸(7.41s)をN1で溶解② → 直後のイツパパ(7.50s)で氷再付着
          { offset: 0.85, label: "赤死N1 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          // 3w: N1/N2非付着 → N3でイツパパを溶解③
          { offset: 1.30, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 1.60, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 2.00, label: "赤死N3 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          // wait(12) + 2w: 2.5s ICDリセットをN2に合わせてイツパパ(9.47s)を溶解④
          { offset: 3.05, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 3.40, label: "赤死N2 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          // wait(2) + 3: N1/N2非付着 → N3でイツパパ(11.44s)を溶解⑤
          { offset: 4.05, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 4.35, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 4.90, label: "赤死N3 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
        ],
      },
    {
        id: "n2w2w5",
        shortLabel: "2w2w5",
        name: "溶解後半: 2w + 2w + 4 + wait(21) + N5 (シトラリN1後 N1/N2/N3/N5の4溶解・計9溶解)",
        kind: "normal",
        duration: 5.07,
        reducesCd: { cdGroup: "skill", amount: 7.5 },
        hits: [
          // 2w #1: シトラリN1の氷をN1で溶解⑥
          { offset: 0.30, label: "赤死N1 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 0.60, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          // 2w #2: N1非付着 → N2でイツパパ(13.41s)を溶解⑦
          { offset: 1.25, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 1.55, label: "赤死N2 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          // 4 + wait(21) + 1 (= N1, N2, N3, N4×2, wait, N5): N3でイツパパ(15.38s)を溶解⑧、N4-2までベネットバフ維持しつつN5で17.35sイツパパを溶解⑨
          { offset: 2.25, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 2.55, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 3.15, label: "赤死N3 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          { offset: 3.60, label: "赤死N4(1)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.73, gauge: 1, icdGroup: "arle-na" },
          { offset: 3.80, label: "赤死N4(2)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.73, gauge: 1, icdGroup: "arle-na" },
          { offset: 4.35, label: "赤死N5 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.374, gauge: 1, icdGroup: "arle-na" },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "通常攻撃 N(x) (1〜6段・契約30%以上で赤死の宴・上限超過時は自動で6)",
        kind: "normal",
        duration: 0.28,
        reducesCd: { cdGroup: "skill", amount: 0.8 },
        hits: [
          { offset: 0.18, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.93896, gauge: 1, icdGroup: "arle-na" },
        ],
        normalSequence: [
          {
            stepDuration: 0.28,
            hits: [{ offset: 0.18, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.93896, gauge: 1, icdGroup: "arle-na" }],
          },
          {
            stepDuration: 0.35,
            hits: [{ offset: 0.27, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" }],
          },
          {
            stepDuration: 0.52,
            hits: [{ offset: 0.28, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.29251, gauge: 1, icdGroup: "arle-na" }],
          },
          {
            stepDuration: 0.82,
            hits: [
              { offset: 0.40, label: "通常4段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.73426, gauge: 1, icdGroup: "arle-na" },
              { offset: 0.58, label: "通常4段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.73426, gauge: 1, icdGroup: "arle-na" },
            ],
          },
          {
            stepDuration: 0.50,
            hits: [{ offset: 0.35, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.38336, gauge: 1, icdGroup: "arle-na" }],
          },
          {
            stepDuration: 0.97,
            hits: [{ offset: 0.73, label: "通常6段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.68771, gauge: 1, icdGroup: "arle-na" }],
          },
        ],
      },
  ],
};
