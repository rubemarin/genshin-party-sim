import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 千織 (Chiori) ★5 岩 / 片手剣
 * KQMsim (chiori) 準拠:
 * - E (羽袖一触): 49F (Swap) / 42F (N/D/J), CD16s (C6は4s), 斬撃 268.7%ATK+335.88%DEF, たもと(147.74%ATK+184.68%DEF)×5回(3.6s間隔, 17s) + A1追撃2発
 *   ※岩創造物またはC1+他岩キャラでたもと2体
 * - Q (二刀の型・比翼): 99F, CD13.5s, 50族, 461.38%ATK+576.72%DEF (+ C2 絹×3発)
 * - C (重撃): 39F (D/J 26F), 107.36%×2
 * - N(x) (通常4段): 19/22/41/59F (C6はDEF×235%実数加算)
 * - A4: 岩ダメ+20% (20s), C3: E Lv+3, C4: 絹×3発追加, C5: Q Lv+3
 */
function buildChioriCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;
  const dollCount = cons >= 1 ? 2 : 1; // 岩創造物非依存の基本体数 (C1で他岩キャラあり前提2体)

  return [
    {
      id: "e",
      shortLabel: "E",
      name: `羽袖一触 (斬撃 + たもと${dollCount}体×5発 + A1追撃 + 岩粒子4.8)`,
      kind: "skill",
      duration: 0.817,
      cancelDuration: { dash: 0.7, jump: 0.7, walk: 0.85 },
      cooldown: cons >= 6 ? 4 : 16,
      cdGroup: "skill",
      particles: [
        { offset: 3.6, element: "geo", count: 1.2 },
        { offset: 7.2, element: "geo", count: 1.2 },
        { offset: 10.8, element: "geo", count: 1.2 },
        { offset: 14.4, element: "geo", count: 1.2 },
      ],
      hits: [
        { offset: 0.35, label: "羽袖一触(ATK)", category: "skill", element: "geo", scaleStat: "atk", multiplier: Number((2.68704 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
        { offset: 0.35, label: "羽袖一触(DEF)", category: "skill", element: "geo", scaleStat: "def", multiplier: Number((3.3588 * eMult).toFixed(4)), gauge: 0, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "chiori-tamoto-atk",
          label: `たもと${dollCount}体(ATK)`,
          startOffset: 3.6,
          interval: 3.6,
          count: 5,
          hit: { label: "たもと(ATK)", category: "skill", element: "geo", scaleStat: "atk", multiplier: Number((1.47744 * dollCount * eMult).toFixed(4)), gauge: 1, icdGroup: "chiori-tamoto" },
        },
        {
          id: "chiori-tamoto-def",
          label: `たもと${dollCount}体(DEF)`,
          startOffset: 3.6,
          interval: 3.6,
          count: 5,
          hit: { label: "たもと(DEF)", category: "skill", element: "geo", scaleStat: "def", multiplier: Number((1.8468 * dollCount * eMult).toFixed(4)), gauge: 0, icdGroup: "none" },
        },
        {
          id: "chiori-a1-atk",
          label: "A1 追撃(ATK)",
          startOffset: 2.0,
          interval: 2.0,
          count: 2,
          hit: { label: "A1 追撃(ATK)", category: "skill", element: "geo", scaleStat: "atk", multiplier: Number((1.47744 * eMult).toFixed(4)), gauge: 1, icdGroup: "chiori-a1" },
        },
        {
          id: "chiori-a1-def",
          label: "A1 追撃(DEF)",
          startOffset: 2.0,
          interval: 2.0,
          count: 2,
          hit: { label: "A1 追撃(DEF)", category: "skill", element: "geo", scaleStat: "def", multiplier: Number((1.8468 * eMult).toFixed(4)), gauge: 0, icdGroup: "none" },
        },
        ...(cons >= 4
          ? [
              {
                id: "chiori-c4-atk",
                label: "C4 絹(ATK)",
                startOffset: 1.5,
                interval: 2.0,
                count: 3,
                hit: { label: "C4 絹(ATK)", category: "skill" as const, element: "geo" as const, scaleStat: "atk" as const, multiplier: Number((1.47744 * 1.7 * eMult).toFixed(4)), gauge: 1, icdGroup: "chiori-kinu" },
              },
              {
                id: "chiori-c4-def",
                label: "C4 絹(DEF)",
                startOffset: 1.5,
                interval: 2.0,
                count: 3,
                hit: { label: "C4 絹(DEF)", category: "skill" as const, element: "geo" as const, scaleStat: "def" as const, multiplier: Number((1.8468 * 1.7 * eMult).toFixed(4)), gauge: 0, icdGroup: "none" },
              },
            ]
          : []),
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "二刀の型・比翼 (461.4%ATK + 576.7%DEF)",
      kind: "burst",
      duration: 1.65,
      cancelDuration: { dash: 1.667 },
      cooldown: 13.5,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.533, label: "二刀の型・比翼(ATK)", category: "burst", element: "geo", scaleStat: "atk", multiplier: Number((4.61376 * qMult).toFixed(4)), gauge: 2, icdGroup: "none" },
        { offset: 1.533, label: "二刀の型・比翼(DEF)", category: "burst", element: "geo", scaleStat: "def", multiplier: Number((5.7672 * qMult).toFixed(4)), gauge: 0, icdGroup: "none" },
      ],
      ...(cons >= 2
        ? {
            offFields: [
              {
                id: "chiori-c2-atk",
                label: "C2 絹(ATK)",
                startOffset: 3.0,
                interval: 3.0,
                count: 3,
                hit: { label: "C2 絹(ATK)", category: "skill" as const, element: "geo" as const, scaleStat: "atk" as const, multiplier: Number((1.47744 * 1.7 * eMult).toFixed(4)), gauge: 1, icdGroup: "chiori-kinu" },
              },
              {
                id: "chiori-c2-def",
                label: "C2 絹(DEF)",
                startOffset: 3.0,
                interval: 3.0,
                count: 3,
                hit: { label: "C2 絹(DEF)", category: "skill" as const, element: "geo" as const, scaleStat: "def" as const, multiplier: Number((1.8468 * 1.7 * eMult).toFixed(4)), gauge: 0, icdGroup: "none" },
              },
            ],
          }
        : {}),
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (107.4%×2)",
      kind: "charged",
      duration: 0.65,
      cancelDuration: { dash: 0.433, jump: 0.433, walk: 0.733 },
      hits: [
        { offset: 0.417, label: "重撃-1", category: "charged", element: "geo", scaleStat: "atk", multiplier: 1.0736, gauge: 1, icdGroup: "chiori-ca" },
        { offset: 0.433, label: "重撃-2", category: "charged", element: "geo", scaleStat: "atk", multiplier: 1.0736, gauge: 1, icdGroup: "chiori-ca" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段)",
      kind: "normal",
      duration: 0.317,
      hits: [
        { offset: 0.283, label: "通常1段", category: "normal", element: "geo", scaleStat: "atk", multiplier: 0.9767, gauge: 1, icdGroup: "chiori-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.317,
          hits: [{ offset: 0.283, label: "通常1段", category: "normal", element: "geo", scaleStat: "atk", multiplier: 0.9767, gauge: 1, icdGroup: "chiori-na" }],
        },
        {
          stepDuration: 0.367,
          hits: [{ offset: 0.267, label: "通常2段", category: "normal", element: "geo", scaleStat: "atk", multiplier: 0.9258, gauge: 1, icdGroup: "chiori-na" }],
        },
        {
          stepDuration: 0.683,
          hits: [
            { offset: 0.4, label: "通常3段-1", category: "normal", element: "geo", scaleStat: "atk", multiplier: 0.6013, gauge: 1, icdGroup: "chiori-na" },
            { offset: 0.533, label: "通常3段-2", category: "normal", element: "geo", scaleStat: "atk", multiplier: 0.6013, gauge: 1, icdGroup: "chiori-na" },
          ],
        },
        {
          stepDuration: 0.983,
          hits: [{ offset: 0.617, label: "通常4段", category: "normal", element: "geo", scaleStat: "atk", multiplier: 1.485, gauge: 1, icdGroup: "chiori-na" }],
        },
      ],
    },
  ];
}

export const chiori: CharacterDef = {
  id: "chiori",
  name: "千織",
  enName: "Chiori",
  element: "geo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/chiori.webp",
  energyCost: 50,
  base: {
    hp: 11437.68,
    atk: 322.89,
    def: 953.01,
    em: 0,
  },
  ascension: {
    cr: 19.2,
  },
  defaultWeaponId: "urakumisugiri",
  defaultArtifactId: "goldentroupe",
  defaultMains: {
    sands: "defPct",
    goblet: "geoDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "defPct", "atkPct"],
  passive: ({ stats, slot }) => ({
    dmgBonus: { geo: 20 }, // A4: 岩ダメ+20%
    ...(slot.constellation >= 6
      ? { flatDmg: { normal: stats.def * 2.35 } } // C6: 通常攻撃にDEF×235%実数加算
      : {}),
  }),
  combos: buildChioriCombos(0),
  getCombos: buildChioriCombos,
};
