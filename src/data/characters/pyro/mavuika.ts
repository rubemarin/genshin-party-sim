import type { CharacterDef } from "../../../types/sim";

export const mavuika: CharacterDef = {
  id: "mavuika",
  name: "マーヴィカ",
  enName: "Mavuika",
  element: "pyro",
  weaponType: "claymore",
  rarity: 5,
  icon: "assets/characters/mavuika.png",
  energyCost: 0,
  base: {
      "hp": 12552.06,
      "atk": 358.77,
      "def": 791.61,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "athousandblazingsuns",
  defaultArtifactId: "obsidiancodex",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cd"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "em"
    ],
  passive: ({ slot }) => ({
    atkPct: 30 + (slot.constellation >= 1 ? 40 : 0), // A1: 夜魂バースト攻撃+30%, C1: +40%
    atkFlat: slot.constellation >= 2 ? 200 : 0, // C2: 基礎攻撃力相当+200
    talentAdd: slot.constellation >= 2 ? { normal: 0.6, charged: 0.9, burst: 1.2 } : undefined,
    defShred: slot.constellation >= 2 ? 20 : 0, // C2: 焚曜の輪の敵防御-20%
  }),
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "名を呼ぶ刻 (焚曜の輪 2s毎炎追撃 + 炎粒子5)",
        kind: "skill",
        duration: 0.65,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "pyro", count: 5 }],
        hits: [
          { offset: 0.35, label: "焚曜の輪 初撃", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.3392, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "mavuika-ring",
            label: "焚曜の輪",
            startOffset: 1.75,
            interval: 2.0,
            count: 7,
            hit: { label: "焚曜の輪 追撃", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.304, gauge: 1, icdGroup: "none" },
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "墜陽斬 (所持戦意を全消費・基礎800.6% + 戦意×2.88%)",
        kind: "burst",
        duration: 1.93,
        cooldown: 18,
        cdGroup: "burst",
        // 双駆輪切替で裏の焚曜の輪を停止（シトラリの氷を邪魔しない本家仕様）
        offFields: [
          {
            id: "mavuika-ring",
            label: "双駆輪切替",
            startOffset: 0.1,
            interval: 1,
            count: 0,
            hit: { label: "停止", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 0, gauge: 0 },
          },
        ],
        hits: [
          { offset: 1.75, label: "墜陽斬", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 8.0064, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "c",
        shortLabel: "C",
        name: "双駆輪・重撃 (死生の炉中は戦意×1.02%加算)",
        kind: "charged",
        duration: 0.55,
        offFields: [
          {
            id: "mavuika-ring",
            label: "双駆輪切替",
            startOffset: 0.05,
            interval: 1,
            count: 0,
            hit: { label: "停止", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 0, gauge: 0 },
          },
        ],
        hits: [
          { offset: 0.35, label: "双駆輪・重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 1.955, gauge: 1, icdGroup: "mavuika-flamestrider" },
        ],
      },
    {
        id: "d",
        shortLabel: "d",
        name: "双駆輪・ダッシュキャンセル (死生の炉中は戦意×0.51%加算)",
        kind: "normal",
        duration: 0.25,
        hits: [
          { offset: 0.10, label: "双駆輪・ダッシュ", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.598, gauge: 1, icdGroup: "mavuika-flamestrider" },
        ],
      },
    {
        id: "f",
        shortLabel: "F",
        name: "双駆輪・終撃 (死生の炉中は戦意×1.02%加算)",
        kind: "charged",
        duration: 0.91,
        hits: [
          { offset: 0.74, label: "双駆輪・終撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.72, gauge: 1, icdGroup: "mavuika-flamestrider" },
        ],
      },
    {
        id: "q_dcf",
        shortLabel: "C Q cF 4dcF",
        name: "固定コンボ: C → Q → cF + dcF×4 (終撃F連続溶解)",
        kind: "burst",
        duration: 10.78,
        cooldown: 18,
        cdGroup: "burst",
        // 双駆輪切替で裏の焚曜の輪を停止
        offFields: [
          {
            id: "mavuika-ring",
            label: "双駆輪切替",
            startOffset: 0.05,
            interval: 1,
            count: 0,
            hit: { label: "停止", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 0, gauge: 0 },
          },
        ],
        hits: [
          // Q前 C1 (ICD開始・溶解)
          { offset: 0.35, label: "双駆輪・重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 1.955, gauge: 1, icdGroup: "mavuika-flamestrider" },
          // 墜陽斬 (基礎800.64% + 消費戦意×2.88%・独立ICDで溶解)
          { offset: 2.30, label: "墜陽斬", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 8.0064, gauge: 1, icdGroup: "none" },
          // cF #1 (cは2.48s<2.5sで非付着 → 終撃FがICD明け溶解!)
          { offset: 2.83, label: "双駆輪・重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 1.955, gauge: 1, icdGroup: "mavuika-flamestrider" },
          { offset: 3.77, label: "双駆輪・終撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.72, gauge: 1, icdGroup: "mavuika-flamestrider" },
          // dcF #2 (d,cは非付着 → 3ヒット明けで終撃Fが溶解!)
          { offset: 4.04, label: "双駆輪・ダッシュ", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.598, gauge: 1, icdGroup: "mavuika-flamestrider" },
          { offset: 4.54, label: "双駆輪・重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 1.955, gauge: 1, icdGroup: "mavuika-flamestrider" },
          { offset: 5.48, label: "双駆輪・終撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.72, gauge: 1, icdGroup: "mavuika-flamestrider" },
          // dcF #3 (d,cは2.5s未満で非付着 → 2.5s明けで終撃Fが溶解!)
          { offset: 5.75, label: "双駆輪・ダッシュ", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.598, gauge: 1, icdGroup: "mavuika-flamestrider" },
          { offset: 6.25, label: "双駆輪・重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 1.955, gauge: 1, icdGroup: "mavuika-flamestrider" },
          { offset: 7.19, label: "双駆輪・終撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.72, gauge: 1, icdGroup: "mavuika-flamestrider" },
          // dcF #4 (3ヒット明けで終撃Fが溶解・死生の炉7s以内!)
          { offset: 7.46, label: "双駆輪・ダッシュ", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.598, gauge: 1, icdGroup: "mavuika-flamestrider" },
          { offset: 7.96, label: "双駆輪・重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 1.955, gauge: 1, icdGroup: "mavuika-flamestrider" },
          { offset: 8.90, label: "双駆輪・終撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.72, gauge: 1, icdGroup: "mavuika-flamestrider" },
          // dcF #5 (2.5s明けで終撃Fが溶解・死生の炉終了後)
          { offset: 9.17, label: "双駆輪・ダッシュ", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.598, gauge: 1, icdGroup: "mavuika-flamestrider" },
          { offset: 9.67, label: "双駆輪・重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 1.955, gauge: 1, icdGroup: "mavuika-flamestrider" },
          { offset: 10.61, label: "双駆輪・終撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.72, gauge: 1, icdGroup: "mavuika-flamestrider" },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "通常攻撃 N(x) (1〜4段・上限超過時は自動で4)",
        kind: "normal",
        duration: 0.52,
        hits: [
          { offset: 0.35, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.58209, gauge: 0, icdGroup: "normal" },
        ],
        normalSequence: [
          {
            stepDuration: 0.52,
            hits: [{ offset: 0.35, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.58209, gauge: 0, icdGroup: "normal" }],
          },
          {
            stepDuration: 0.70,
            hits: [
              { offset: 0.23, label: "通常2段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.72111, gauge: 0, icdGroup: "normal" },
              { offset: 0.43, label: "通常2段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.72111, gauge: 0, icdGroup: "normal" },
            ],
          },
          {
            stepDuration: 0.77,
            hits: [
              { offset: 0.47, label: "通常3段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.65674, gauge: 0, icdGroup: "normal" },
              { offset: 0.55, label: "通常3段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.65674, gauge: 0, icdGroup: "normal" },
              { offset: 0.65, label: "通常3段-3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.65674, gauge: 0, icdGroup: "normal" },
            ],
          },
          {
            stepDuration: 1.02,
            hits: [{ offset: 0.50, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.29684, gauge: 0, icdGroup: "normal" }],
          },
        ],
      },
  ],
};
