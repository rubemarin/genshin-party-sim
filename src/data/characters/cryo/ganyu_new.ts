import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 甘雨(new) (Ganyu - v7.3.51 啓導・顕陽 強化版) ★5 氷 / 弓
 * gi.nanoka.cc v7.3.51 + KQMsim 仕様準拠:
 * - E (山沢麟跡): 27F (Swap), CD10s (小合儀/C2でチャージ+1, 最大3チャージ), 237.6% + 氷粒子2
 * - Q (降衆天華): 122F (Swap), CD15s, 60族
 *   - 氷2名以上: 1.5s毎に2発(固定1+ランダム1)×10セット=20発 (126.49%) + 3秒毎に氷柱ダメ+10%
 *   - 氷1名のみ: 通常氷柱の頻度を半分(3s毎に2発×5セット=10発) + 追加で巨大氷柱(758.9%)を3s毎に5発
 * - A4 (天地安泰): Q領域内の全キャラ氷ダメ+20% + チーム内の全啓導キャラ全元素ダメ+20%
 * - 固有4 (啓導・暁角):
 *   - 顕陽キャラ
 *   - 小合儀: E回数+1 / 氷1名時: 霜華の矢発射時に氷蓮消費で霜華開花が本来の300% / 氷2名以上: E毎に玄霜章典(最大2層, C2最大3層)、霜華の矢命中で消費し200%追加霜華開花
 *   - 大合儀: 会心ダメージ+40%
 * - C1: 敵氷耐性-15%(6s) + Q領域内の敵への霜華満開ダメ+60% + エネルギー2回復
 * - C2: E回数+1 + 小合儀: E発動で攻撃力+50%(10s) & 玄霜章典最大3層
 * - C4: Q領域内の敵被ダメ 初期5% + 3秒毎に+15%(最大50%)
 * - C6: E後30s以内の最初の霜華の矢は無チャージ発動 + 小合儀: その霜華の矢＆開花のCD+60%
 */
function buildGanyuNewCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "山沢麟跡 (237.6% + 氷粒子2 / 小合儀で氷蓮消費・玄霜章典)",
      kind: "skill",
      duration: 0.45,
      cooldown: 1.0,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "cryo", count: 2 }],
      hits: [
        {
          offset: 0.35,
          label: "山沢麟跡",
          category: "skill",
          element: "cryo",
          scaleStat: "atk",
          multiplier: Number((2.376 * eMult).toFixed(4)),
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "降衆天華 (氷1名:3s氷柱+巨大氷柱758.9%×5 / 氷2名+:1.5s氷柱×20・3s毎+10%)",
      kind: "burst",
      duration: 2.033,
      cancelDuration: { dash: 2.083, jump: 2.083 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        {
          offset: 0.85,
          label: "降衆天華 氷柱(初撃)",
          category: "burst",
          element: "cryo",
          scaleStat: "atk",
          multiplier: Number((1.2649 * qMult).toFixed(4)),
          gauge: 1,
          icdGroup: "ganyu-qoff",
        },
        {
          offset: 1.15,
          label: "降衆天華 氷柱",
          category: "burst",
          element: "cryo",
          scaleStat: "atk",
          multiplier: Number((1.2649 * qMult).toFixed(4)),
          gauge: 1,
          icdGroup: "ganyu-qoff",
        },
      ],
      offFields: [
        {
          id: "ganyu-new-q-fixed",
          label: "甘雨(new) 爆発氷柱(固定)",
          startOffset: 2.35,
          interval: 1.5,
          count: 9,
          hit: {
            label: "降衆天華 氷柱",
            category: "burst",
            element: "cryo",
            scaleStat: "atk",
            multiplier: Number((1.2649 * qMult).toFixed(4)),
            gauge: 1,
            icdGroup: "ganyu-qoff",
          },
        },
        {
          id: "ganyu-new-q-rand",
          label: "甘雨(new) 爆発氷柱(ランダム)",
          startOffset: 2.65,
          interval: 1.5,
          count: 9,
          hit: {
            label: "降衆天華 氷柱",
            category: "burst",
            element: "cryo",
            scaleStat: "atk",
            multiplier: Number((1.2649 * qMult).toFixed(4)),
            gauge: 1,
            icdGroup: "ganyu-qoff",
          },
        },
      ],
    },
    {
      id: "q_solo",
      shortLabel: "Q(氷1)",
      name: "降衆天華・氷1名 (通常氷柱3s毎×10 + 巨大氷柱758.9%×5)",
      kind: "burst",
      hidden: true,
      duration: 2.033,
      cancelDuration: { dash: 2.083, jump: 2.083 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        {
          offset: 0.85,
          label: "降衆天華 氷柱(初撃)",
          category: "burst",
          element: "cryo",
          scaleStat: "atk",
          multiplier: Number((1.2649 * qMult).toFixed(4)),
          gauge: 1,
          icdGroup: "ganyu-qoff",
        },
        {
          offset: 1.15,
          label: "降衆天華 氷柱",
          category: "burst",
          element: "cryo",
          scaleStat: "atk",
          multiplier: Number((1.2649 * qMult).toFixed(4)),
          gauge: 1,
          icdGroup: "ganyu-qoff",
        },
      ],
      offFields: [
        {
          id: "ganyu-new-q-solo-fixed",
          label: "甘雨(new) 爆発氷柱(3s固定)",
          startOffset: 3.85,
          interval: 3.0,
          count: 4,
          hit: {
            label: "降衆天華 氷柱",
            category: "burst",
            element: "cryo",
            scaleStat: "atk",
            multiplier: Number((1.2649 * qMult).toFixed(4)),
            gauge: 1,
            icdGroup: "ganyu-qoff",
          },
        },
        {
          id: "ganyu-new-q-solo-rand",
          label: "甘雨(new) 爆発氷柱(3sランダム)",
          startOffset: 4.15,
          interval: 3.0,
          count: 4,
          hit: {
            label: "降衆天華 氷柱",
            category: "burst",
            element: "cryo",
            scaleStat: "atk",
            multiplier: Number((1.2649 * qMult).toFixed(4)),
            gauge: 1,
            icdGroup: "ganyu-qoff",
          },
        },
        {
          id: "ganyu-new-q-big",
          label: "甘雨(new) 巨大氷柱",
          startOffset: 1.6,
          interval: 3.0,
          count: 5,
          hit: {
            label: "降衆天華 巨大氷柱",
            category: "burst",
            element: "cryo",
            scaleStat: "atk",
            multiplier: Number((7.589 * qMult).toFixed(4)),
            gauge: 1,
            icdGroup: "ganyu-qbig",
          },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "霜華の矢 (直撃230.4% + 開花391.7%・ICDなし毎回溶解)",
      kind: "charged",
      duration: 1.883,
      cancelDuration: { dash: 1.717, jump: 1.717 },
      hits: [
        {
          offset: 1.6,
          label: "霜華の矢・直撃",
          category: "charged",
          element: "cryo",
          scaleStat: "atk",
          multiplier: 2.304,
          gauge: 1,
          icdGroup: "none",
        },
        {
          offset: 1.88,
          label: "霜華の矢・開花",
          category: "charged",
          element: "cryo",
          scaleStat: "atk",
          multiplier: 3.9168,
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "c_instant",
      shortLabel: "C(C6即射)",
      name: "霜華の矢・C6無チャージ (直撃230.4% + 開花391.7%)",
      kind: "charged",
      hidden: true,
      duration: 0.65,
      cancelDuration: { dash: 0.55, jump: 0.55 },
      hits: [
        {
          offset: 0.3,
          label: "霜華の矢・直撃(C6)",
          category: "charged",
          element: "cryo",
          scaleStat: "atk",
          multiplier: 2.304,
          gauge: 1,
          icdGroup: "none",
        },
        {
          offset: 0.55,
          label: "霜華の矢・開花(C6)",
          category: "charged",
          element: "cryo",
          scaleStat: "atk",
          multiplier: 3.9168,
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜6段)",
      kind: "normal",
      duration: 0.317,
      hits: [
        {
          offset: 0.217,
          label: "通常1段",
          category: "normal",
          element: "physical",
          scaleStat: "atk",
          multiplier: 0.627,
          gauge: 0,
          icdGroup: "none",
        },
      ],
      normalSequence: [
        {
          stepDuration: 0.317,
          hits: [{ offset: 0.217, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.627, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.45,
          hits: [{ offset: 0.233, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.704, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.633,
          hits: [{ offset: 0.333, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.899, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.617,
          hits: [{ offset: 0.433, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.899, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.467,
          hits: [{ offset: 0.35, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.954, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.983,
          hits: [{ offset: 0.367, label: "通常6段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.139, gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ];
}

export const ganyu_new: CharacterDef = {
  id: "ganyu_new",
  name: "甘雨(new)",
  enName: "Ganyu (New)",
  element: "cryo",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/ganyu.png",
  energyCost: 60,
  base: {
    hp: 9796.73,
    atk: 334.85,
    def: 630.21,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "amosbow",
  defaultArtifactId: "unfinishedreverie",
  defaultMains: {
    sands: "em",
    goblet: "cryoDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: () => ({
    categoryCr: { charged: 20 },
  }),
  constellationEnergy: (cons) => (cons >= 1 ? 10 : 0),
  combos: buildGanyuNewCombos(0),
  getCombos: buildGanyuNewCombos,
};
