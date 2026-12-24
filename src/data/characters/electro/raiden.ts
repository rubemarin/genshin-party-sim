import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 雷電将軍 (Raiden Shogun) ★5 雷 / 長柄武器
 * KQMsim (raiden) 準拠:
 * - E (神変・悪曜開眼): 36F (Swap, D/J 17F), CD10s, 210.96% + 悪曜の眼協同75.6%×14 + チーム爆発ダメ+21%
 * - Q (奥義・夢想真説): 110F (Swap), CD18s, 90族, 夢想の一太刀721.44% (+願力60層) + 全体エネルギー+25 + 夢想の一心7s開始
 *   ※夢想の一心7s中は N(x) が自動で「一心通常5段(爆発扱い)」、C が自動で「一心重撃(爆発扱い)」へ自動切替
 * - C (重撃): 36F (D/J 22F), 196.86%
 * - N(x) (通常5段): 18/13/26/41/50F (一心中は 19/16/16/44/59F)
 * - A4: ER100%超過1%毎雷ダメ+0.4%, C2: 夢想防御60%無視, C3: Q Lv+3, C4: 終了後味方ATK+30%, C5: E Lv+3
 */
function buildRaidenCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "神変・悪曜開眼 (チーム爆発ダメ+21% + 協同雷追撃)",
      kind: "skill",
      duration: 0.6,
      cancelDuration: { dash: 0.283, jump: 0.283 },
      cooldown: 10,
      cdGroup: "skill",
      buffs: [
        {
          id: "raiden-e-buff",
          label: "雷電E: チーム爆発ダメ+21%",
          target: "party",
          startOffset: 0.2,
          duration: 25,
          stats: { dmgBonus: { burst: 21 } },
        },
      ],
      hits: [
        { offset: 0.85, label: "スキル初撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: Number((2.1096 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "raiden-eye",
          label: "悪曜の眼",
          startOffset: 1.5,
          interval: 1.1,
          count: 14,
          particlePerTick: { element: "electro", count: 1, chance: 0.5 },
          hit: {
            label: "悪曜の眼 協同",
            category: "skill",
            element: "electro",
            scaleStat: "atk",
            multiplier: Number((0.756 * eMult).toFixed(4)),
            gauge: 1,
            icdGroup: "raiden-e",
          },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "奥義・夢想真説 (夢想の一太刀 + 全体エネルギー+25 + 7s夢想の一心自動切替)",
      kind: "burst",
      duration: 1.833,
      cancelDuration: { dash: 1.85, jump: 1.867 },
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "raiden-c4-atk",
          label: "雷電C4: 爆発終了後チーム攻撃力+30%",
          target: "party",
          startOffset: 8.5,
          duration: 10,
          dynamic: ({ sourceSlot, targetSlot }) =>
            sourceSlot.constellation >= 4 && sourceSlot.charId !== targetSlot.charId
              ? { atkPct: 30 }
              : {},
        },
      ],
      flatEnergy: [
        { offset: 2.2, amount: 5, target: "party" },
        { offset: 3.3, amount: 5, target: "party" },
        { offset: 4.4, amount: 5, target: "party" },
        { offset: 5.5, amount: 5, target: "party" },
        { offset: 6.6, amount: 5, target: "party" },
      ],
      hits: [
        { offset: 1.633, label: "夢想の一太刀", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((10.5 * qMult).toFixed(4)), gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "sc",
      hidden: true,
      shortLabel: "一心C",
      name: "夢想の一心 重撃 (Q中自動切替: 爆発ダメ扱い)",
      kind: "charged",
      duration: 0.933,
      cancelDuration: { dash: 0.533, jump: 0.533 },
      hits: [
        { offset: 0.4, label: "一心重撃-1", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.72 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qca" },
        { offset: 0.533, label: "一心重撃-2", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.95 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qca" },
      ],
    },
    {
      id: "sn",
      hidden: true,
      shortLabel: "一心N(x)",
      name: "夢想の一心 通常 N(x) (Q中自動切替: 1〜5段 爆発ダメ扱い)",
      kind: "normal",
      duration: 0.317,
      hits: [
        { offset: 0.2, label: "一心N1", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.42 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qna" },
      ],
      normalSequence: [
        {
          stepDuration: 0.317,
          hits: [{ offset: 0.2, label: "一心N1", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.42 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qna" }],
        },
        {
          stepDuration: 0.267,
          hits: [{ offset: 0.217, label: "一心N2", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.4 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qna" }],
        },
        {
          stepDuration: 0.267,
          hits: [{ offset: 0.183, label: "一心N3", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.65 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qna" }],
        },
        {
          stepDuration: 0.733,
          hits: [
            { offset: 0.367, label: "一心N4-1", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.15 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qna" },
            { offset: 0.55, label: "一心N4-2", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.15 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qna" },
          ],
        },
        {
          stepDuration: 0.983,
          hits: [{ offset: 0.55, label: "一心N5", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((2.05 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qna" }],
        },
      ],
    },
    {
      id: "n1cd",
      shortLabel: "N1Cd",
      name: "夢想の一心 N1→重撃→ダッシュ (1.18s / 爆発ダメ扱い)",
      kind: "charged",
      duration: 1.183,
      hits: [
        { offset: 0.2, label: "一心N1", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.42 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qna" },
        { offset: 0.717, label: "一心重撃-1", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.72 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qca" },
        { offset: 0.85, label: "一心重撃-2", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.95 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qca" },
      ],
    },
    {
      id: "n4",
      shortLabel: "N4",
      name: "夢想の一心 通常4段 (1.58s / 爆発ダメ扱い)",
      kind: "normal",
      duration: 1.584,
      hits: [
        { offset: 0.2, label: "一心N1", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.42 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qna" },
        { offset: 0.534, label: "一心N2", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.4 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qna" },
        { offset: 0.767, label: "一心N3", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.65 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qna" },
        { offset: 1.218, label: "一心N4-1", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.15 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qna" },
        { offset: 1.401, label: "一心N4-2", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.15 * qMult).toFixed(4)), gauge: 1, icdGroup: "raiden-qna" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (196.9% / Q中は自動で一心重撃へ切替)",
      kind: "charged",
      duration: 0.6,
      cancelDuration: { dash: 0.367, jump: 0.367 },
      hits: [
        { offset: 0.367, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.9686, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段 / Q中は自動で夢想の一心へ切替)",
      kind: "normal",
      duration: 0.3,
      hits: [
        { offset: 0.233, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.783, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.3,
          hits: [{ offset: 0.233, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.783, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.217,
          hits: [{ offset: 0.15, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.785, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.433,
          hits: [{ offset: 0.233, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.986, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.683,
          hits: [
            { offset: 0.233, label: "通常4段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.573, gauge: 0, icdGroup: "none" },
            { offset: 0.45, label: "通常4段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.573, gauge: 0, icdGroup: "none" },
          ],
        },
        {
          stepDuration: 0.833,
          hits: [{ offset: 0.567, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.304, gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ];
}

export const raiden: CharacterDef = {
  id: "raiden",
  name: "雷電将軍",
  enName: "Raiden Shogun",
  element: "electro",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/raiden.png",
  energyCost: 90,
  base: { hp: 12907.19, atk: 337.24, def: 789.31, em: 0 },
  ascension: { er: 32 },
  defaultWeaponId: "engulfinglightning",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "er", goblet: "electroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: ({ stats, slot }) => {
    const electroDmg = Math.max(0, stats.er - 100) * 0.4;
    const defShred = slot.constellation >= 2 ? 60 : 0;
    return {
      dmgBonus: { electro: Number(electroDmg.toFixed(1)) },
      defShred,
    };
  },
  combos: buildRaidenCombos(0),
  getCombos: buildRaidenCombos,
};
