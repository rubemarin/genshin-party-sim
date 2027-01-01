import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 鍾離(new) (Zhongli - v7.3.51 啓導・顕陽＆洞陰 強化版) ★5 岩 / 長柄武器
 * gi.nanoka.cc v7.3.51 + KQMsim 仕様準拠:
 * - 固有4 (啓導・天極):
 *   - 顕陽・洞陰の両方扱い（他啓導キャラ1名以上と組むことで小合儀・大合儀が発動）
 *   - 小合儀: 岩脊共鳴時(1.8s毎)に「天極共鳴」(HP上限25.9%岩範囲)を発動＆6s間 敵の全元素・物理耐性をHP1000毎-0.25%(最大-10%)
 *   - 大合儀: シールド強化+25%
 * - C1: 岩脊最大2本 + E使用回数+1 + 小合儀: 岩脊2本以上で天極共鳴が本来の130%
 * - C2: Qで玉璋シールド付与 + 小合儀: 玉璋シールド中の味方の与ダメージ+50%
 * - C4: 天星ダメージ+200% + Q発動後15s 鍾離HP上限+50%
 * - C6: 被弾回復 + 小合儀: 岩脊共鳴時(3.8s毎)に「天遒煌煌」を獲得、味方次撃命中で鍾離HP上限59%の岩範囲追撃
 */
function buildZhongliNewCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.2048 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "地心・一回押し (28.8% + 共鳴×6 + 小合儀天極共鳴25.9%HP&全耐性最大-10%)",
      kind: "skill",
      duration: 0.617,
      cancelDuration: { dash: 0.383, jump: 0.383 },
      cooldown: cons >= 1 ? 1.0 : 4,
      cdGroup: "skill",
      particles: [
        { offset: 2, element: "geo", count: 0.5 },
        { offset: 5, element: "geo", count: 0.5 },
        { offset: 8, element: "geo", count: 0.5 },
        { offset: 11, element: "geo", count: 0.5 },
        { offset: 14, element: "geo", count: 0.5 },
      ],
      hits: [
        {
          offset: 0.35,
          label: "地心(一回)",
          category: "skill",
          element: "geo",
          scaleStat: "atk",
          multiplier: Number((0.288 * eMult).toFixed(4)),
          gauge: 1,
          icdGroup: "none",
        },
      ],
      offFields: [
        {
          id: "zhongli-new-e-off",
          label: "岩脊共鳴",
          startOffset: 2.0,
          interval: 2.0,
          count: 15,
          hit: {
            label: "岩脊共鳴",
            category: "skill",
            element: "geo",
            scaleStat: "atk",
            multiplier: Number((0.576 * eMult).toFixed(4)),
            gauge: 1,
            icdGroup: "zhongli-off",
          },
        },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "地心・長押し (玉璋シールド全耐性-20% + 岩脊共鳴30s + 小合儀天極共鳴&耐性最大-10%/-17.5%)",
      kind: "skill",
      duration: 1.6,
      cancelDuration: { dash: 0.917, jump: 0.917 },
      cooldown: cons >= 1 ? 1.0 : 12,
      cdGroup: "skill",
      particles: [
        { offset: 2, element: "geo", count: 0.5 },
        { offset: 5, element: "geo", count: 0.5 },
        { offset: 8, element: "geo", count: 0.5 },
        { offset: 11, element: "geo", count: 0.5 },
        { offset: 14, element: "geo", count: 0.5 },
      ],
      buffs: [
        {
          id: "zhongli-new-e-buff",
          label: "鍾離(new) 玉璋シールド: 全元素・物理耐性-20%",
          target: "party",
          startOffset: 0.8,
          duration: 20,
          stats: { resShred: { all: 20 } },
        },
      ],
      hits: [
        {
          offset: 0.8,
          label: "地心(長押し)",
          category: "skill",
          element: "geo",
          scaleStat: "atk",
          multiplier: Number((1.44 * eMult).toFixed(4)),
          gauge: 1,
          icdGroup: "none",
        },
      ],
      offFields: [
        {
          id: "zhongli-new-e-off",
          label: "岩脊共鳴",
          startOffset: 2.5,
          interval: 2.0,
          count: 15,
          hit: {
            label: "岩脊共鳴",
            category: "skill",
            element: "geo",
            scaleStat: "atk",
            multiplier: Number((0.576 * eMult).toFixed(4)),
            gauge: 1,
            icdGroup: "zhongli-off",
          },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "天星 (899.7% + A4 HP33% + C2玉璋シールド + C4ダメ+200%&HP+50%)",
      kind: "burst",
      duration: 2.3,
      cancelDuration: { dash: 2.05, jump: 2.05 },
      cooldown: 12,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs:
        cons >= 2
          ? [
              {
                id: "zhongli-new-e-buff",
                label: "鍾離(new) C2 玉璋シールド: 全元素・物理耐性-20%",
                target: "party",
                startOffset: 1.683,
                duration: 20,
                stats: { resShred: { all: 20 } },
              },
            ]
          : undefined,
      hits: [
        {
          offset: 1.683,
          label: "天星",
          category: "burst",
          element: "geo",
          scaleStat: "atk",
          multiplier: Number((8.9972 * qMult).toFixed(4)),
          gauge: 4,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (219.5%)",
      kind: "charged",
      duration: 0.517,
      cancelDuration: { dash: 0.1, jump: 0.1 },
      hits: [
        {
          offset: 0.067,
          label: "重撃",
          category: "charged",
          element: "physical",
          scaleStat: "atk",
          multiplier: 2.195,
          gauge: 0,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜6段)",
      kind: "normal",
      duration: 0.3,
      hits: [
        { offset: 0.183, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.608, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.3,
          hits: [{ offset: 0.183, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.608, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.217,
          hits: [{ offset: 0.15, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.616, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.317,
          hits: [{ offset: 0.133, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.763, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.567,
          hits: [{ offset: 0.267, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.849, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.45,
          hits: [
            { offset: 0.183, label: "通常5段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.213, gauge: 0, icdGroup: "none" },
            { offset: 0.3, label: "通常5段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.213, gauge: 0, icdGroup: "none" },
            { offset: 0.383, label: "通常5段-3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.213, gauge: 0, icdGroup: "none" },
            { offset: 0.483, label: "通常5段-4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.213, gauge: 0, icdGroup: "none" },
          ],
        },
        {
          stepDuration: 0.9,
          hits: [{ offset: 0.483, label: "通常6段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.077, gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ];
}

export const zhongli_new: CharacterDef = {
  id: "zhongli_new",
  name: "鍾離(v2)",
  enName: "Zhongli (v2)",
  element: "geo",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/zhongli.webp",
  energyCost: 40,
  base: {
    hp: 14695.09,
    atk: 251.14,
    def: 737.81,
    em: 0,
  },
  ascension: {
    geoDmg: 28.8,
  },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "tenacityofthemillelith",
  defaultMains: {
    sands: "hpPct",
    goblet: "hpPct",
    circlet: "hpPct",
  },
  subStatPriority: ["hpPct", "cr", "cd", "er"],
  passive: ({ stats }) => ({
    flatDmg: {
      normal: stats.hp * 0.0139,
      charged: stats.hp * 0.0139,
      plunge: stats.hp * 0.0139,
      skill: stats.hp * 0.019,
      burst: stats.hp * 0.33,
    },
  }),
  combos: buildZhongliNewCombos(0),
  getCombos: buildZhongliNewCombos,
};
