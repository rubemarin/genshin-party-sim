import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 白朮 (Baizhu) ★5 草 / 法器
 * KQMsim (baizhu) 準拠:
 * - E (太素診要): 28F (Swap, D/J 29F), CD10s (C1は2チャージ), 142.56%×3 + 草粒子3.5
 * - Q (癒気全形論): 102F (Swap), CD20s, 80族, 霊気脈174.72%×5 + A4草反応バフ(激化+40%/開花系+100%) + C4熟知+80
 * - C (重撃): 68F (D/J 53F), 217.87% 草
 * - N(x) (通常4段): 22/33/40/62F
 * - C1: E+1チャージ, C2: 5s毎自動250%追撃, C3: Q Lv+3, C4: Q後15s味方熟知+80, C5: E Lv+3, C6: 霊気脈にHP8%加算
 */
function buildBaizhuCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "太素診要 (142.6%×3 + 草粒子3.5)",
      kind: "skill",
      duration: 0.467,
      cancelDuration: { dash: 0.483, jump: 0.483, walk: 0.783 },
      cooldown: cons >= 1 ? 1.0 : 10,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "dendro", count: 3.5 }],
      hits: [
        { offset: 0.217, label: "太素診要", category: "skill", element: "dendro", scaleStat: "atk", multiplier: Number((1.4256 * eMult).toFixed(4)), gauge: 1, icdGroup: "baizhu-e", hits: 3, hitInterval: 0.45 },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "癒気全形論 (霊気脈×5 + A4草反応ダメバフ + C4熟知+80)",
      kind: "burst",
      duration: 1.7,
      cancelDuration: { dash: 1.75, jump: 1.733, walk: 1.733 },
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [],
      offFields: [
        {
          id: "baizhu-q-vein",
          label: "霊気脈",
          startOffset: 2.5,
          interval: 2.5,
          count: 5,
          hit: {
            label: "霊気脈",
            category: "burst",
            element: "dendro",
            scaleStat: "atk",
            multiplier: Number((1.7472 * qMult).toFixed(4)),
            gauge: 1,
            icdGroup: "none",
          },
        },
        ...(cons >= 2
          ? [
              {
                id: "baizhu-c2",
                label: "C2 遊糸徴霊・切",
                startOffset: 5.0,
                interval: 5.0,
                count: 3,
                hit: { label: "C2 遊糸徴霊・切", category: "skill" as const, element: "dendro" as const, scaleStat: "atk" as const, multiplier: 2.5, gauge: 1, icdGroup: "none" },
              },
            ]
          : []),
      ],
      buffs: [
        {
          id: "baizhu-q-buff",
          label: "白朮A4: HP連動 草反応ダメバフ (激化最大+40% / 開花系最大+100%)",
          target: "active",
          startOffset: 0.5,
          duration: 16,
          dynamic: ({ sourceStats }) => {
            const hpK = Math.min(50, sourceStats.hp / 1000);
            return {
              reactionDmgBonus: {
                aggravate: hpK * 0.8,
                spread: hpK * 0.8,
                bloom: hpK * 2.0,
                hyperbloom: hpK * 2.0,
                burgeon: hpK * 2.0,
                burning: hpK * 2.0,
              },
            };
          },
        },
        ...(cons >= 4
          ? [
              {
                id: "baizhu-c4-em",
                label: "白朮C4: 味方全員熟知+80",
                target: "party" as const,
                startOffset: 0.5,
                duration: 15,
                stats: { em: 80 },
              },
            ]
          : []),
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (217.9% 草)",
      kind: "charged",
      duration: 1.133,
      cancelDuration: { dash: 0.883, jump: 0.883, walk: 1.25 },
      hits: [
        { offset: 0.983, label: "重撃", category: "charged", element: "dendro", scaleStat: "atk", multiplier: 2.1787, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段)",
      kind: "normal",
      duration: 0.367,
      hits: [
        { offset: 0.283, label: "通常1段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.6727, gauge: 1, icdGroup: "baizhu-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.367,
          hits: [{ offset: 0.283, label: "通常1段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.6727, gauge: 1, icdGroup: "baizhu-na" }],
        },
        {
          stepDuration: 0.55,
          hits: [{ offset: 0.417, label: "通常2段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.6557, gauge: 1, icdGroup: "baizhu-na" }],
        },
        {
          stepDuration: 0.667,
          hits: [
            { offset: 0.383, label: "通常3段-1", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.4058, gauge: 1, icdGroup: "baizhu-na" },
            { offset: 0.583, label: "通常3段-2", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.4058, gauge: 1, icdGroup: "baizhu-na" },
          ],
        },
        {
          stepDuration: 1.033,
          hits: [{ offset: 0.5, label: "通常4段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.9745, gauge: 1, icdGroup: "baizhu-na" }],
        },
      ],
    },
  ];
}

export const baizhu: CharacterDef = {
  id: "baizhu",
  name: "白朮",
  enName: "Baizhu",
  element: "dendro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/baizhu.webp",
  energyCost: 80,
  base: {
    hp: 13348.04,
    atk: 192.54,
    def: 499.56,
    em: 0,
  },
  ascension: {
    hpPct: 28.8,
  },
  defaultWeaponId: "prototypeamber",
  defaultArtifactId: "deepwoodmemories",
  defaultMains: {
    sands: "hpPct",
    goblet: "hpPct",
    circlet: "hpPct",
  },
  subStatPriority: ["hpPct", "er"],
  passive: ({ stats, slot }) => ({
    dmgBonus: { dendro: 25 }, // A1: HP50%以上時 草ダメ+25%
    ...(slot.constellation >= 6 ? { flatDmg: { burst: stats.hp * 0.08 } } : {}),
  }),
  combos: buildBaizhuCombos(0),
  getCombos: buildBaizhuCombos,
};
