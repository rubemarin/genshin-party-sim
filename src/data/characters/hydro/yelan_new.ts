import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 夜蘭(new) (Yelan - v7.3.51 啓導・洞陰 強化版) ★5 水 / 弓
 * gi.nanoka.cc v7.3.51 + KQMsim 仕様準拠:
 * - 打破: 非打破状態で4秒経過するごとに自動獲得 (戦闘解除不要)
 * - E (絡み合う命の糸): 40F, CD10s(C1:2チャージ), 40.71%HP + 水粒子4 + C1チーム熟知+80(15s) + C4敵1体毎HP+15%(最大+60%)
 * - Q (深謀玲瓏賽): 90F, CD18s, 70族, 13.15%HP + 玲瓏一擲8.77%HP×3×14発 + C2追加水矢14%HP×7発
 * - A4 (気随気儘): 出場キャラに1%+毎秒3.5%(最大50%) + 小合儀: 待機中キャラにも60%相当を付与
 * - 固有4 (玄を啓き・玉を擲つ):
 *   - 洞陰キャラ
 *   - 小合儀: 連携攻撃時に「打破」を消費して「玲瓏打破の矢」(HP上限8%・元素爆発扱い)を発射
 *   - 大合儀: 「打破の矢」「玲瓏打破の矢」ダメ+60%
 * - C1: E+1チャージ + E命中でチーム全員の元素熟知+80 (15s)
 * - C2: 1.8s毎追加水矢(14%HP) + 小合儀: 玲瓏打破の矢扱い＆打破/玲瓏打破命中毎に気随気儘のバフ値と上限+4%(最大+40%)
 * - C4: 命の糸1体毎にチームHP上限+15% (25s, 最大+60%)
 * - C6: 権謀術数(156%打破の矢×5) + 小合儀: 打破の矢/玲瓏打破の矢の会心ダメージ+100%
 */
function buildYelanNewCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "絡み合う命の糸 (40.7%HP + 水粒子4 + C1熟知+80 + C4HP+15%/回)",
      kind: "skill",
      duration: 0.667,
      cancelDuration: { dash: 0.683, jump: 0.683 },
      cooldown: cons >= 1 ? 1.0 : 10,
      cdGroup: "skill",
      particles: [{ offset: 0.583, element: "hydro", count: 4 }],
      buffs:
        cons >= 1
          ? [
              {
                id: "yelan-new-c1-em",
                label: "夜蘭(new) C1: チーム全員の元素熟知+80 (15s)",
                target: "party",
                startOffset: 0.583,
                duration: 15,
                stats: { em: 80 },
              },
            ]
          : undefined,
      hits: [
        {
          offset: 0.583,
          label: "命の糸",
          category: "skill",
          element: "hydro",
          scaleStat: "hp",
          multiplier: Number((0.40705 * eMult).toFixed(5)),
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "深謀玲瓏賽 (玲瓏一擲×14 + A4出場/待機60% + 小合儀玲瓏打破の矢 + C2追加水矢)",
      kind: "burst",
      duration: 1.5,
      cancelDuration: { dash: 1.55, jump: 1.517 },
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        {
          offset: 1.267,
          label: "爆発初撃",
          category: "burst",
          element: "hydro",
          scaleStat: "hp",
          multiplier: Number((0.13154 * qMult).toFixed(5)),
          gauge: 2,
          icdGroup: "none",
        },
      ],
      offFields: [
        {
          id: "yelan-new-dice-1",
          label: "玲瓏一擲(1)",
          startOffset: 2.0,
          interval: 1.0,
          count: 14,
          hit: {
            label: "玲瓏一擲",
            category: "burst",
            element: "hydro",
            scaleStat: "hp",
            multiplier: Number((0.0877 * qMult).toFixed(5)),
            gauge: 1,
            icdGroup: "none",
          },
        },
        {
          id: "yelan-new-dice-23",
          label: "玲瓏一擲(2-3)",
          startOffset: 2.08,
          interval: 1.0,
          count: 14,
          hit: {
            label: "玲瓏一擲×2",
            category: "burst",
            element: "hydro",
            scaleStat: "hp",
            multiplier: Number((0.1754 * qMult).toFixed(5)),
            gauge: 0,
            icdGroup: "none",
          },
        },
        ...(cons >= 2
          ? [
              {
                id: "yelan-new-c2-arrow",
                label: "C2 追加水矢",
                startOffset: 2.15,
                interval: 2.0,
                count: 7,
                hit: {
                  label: "C2 追加水矢",
                  category: "burst" as const,
                  element: "hydro" as const,
                  scaleStat: "hp" as const,
                  multiplier: 0.14,
                  gauge: 1,
                  icdGroup: "none",
                },
              },
            ]
          : []),
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "打破の矢 (20.84%HP 水範囲 / 4s毎自動獲得)",
      kind: "charged",
      duration: 0.7,
      cancelDuration: { dash: 0.533, jump: 0.533 },
      hits: [
        {
          offset: 0.533,
          label: "打破の矢",
          category: "charged",
          element: "hydro",
          scaleStat: "hp",
          multiplier: 0.2084,
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段 / C6時は打破の矢156%)",
      kind: "normal",
      duration: 0.25,
      hits: [
        {
          offset: 0.217,
          label: cons >= 6 ? "C6 打破の矢" : "通常1段",
          category: cons >= 6 ? "charged" : "normal",
          element: cons >= 6 ? "hydro" : "physical",
          scaleStat: cons >= 6 ? "hp" : "atk",
          multiplier: cons >= 6 ? 0.3251 : 0.804,
          gauge: cons >= 6 ? 1 : 0,
          icdGroup: "yelan-na",
        },
      ],
      normalSequence: [
        {
          stepDuration: 0.25,
          hits: [{ offset: 0.217, label: cons >= 6 ? "C6 打破の矢1" : "通常1段", category: cons >= 6 ? "charged" : "normal", element: cons >= 6 ? "hydro" : "physical", scaleStat: cons >= 6 ? "hp" : "atk", multiplier: cons >= 6 ? 0.3251 : 0.804, gauge: cons >= 6 ? 1 : 0, icdGroup: "yelan-na" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.217, label: cons >= 6 ? "C6 打破の矢2" : "通常2段", category: cons >= 6 ? "charged" : "normal", element: cons >= 6 ? "hydro" : "physical", scaleStat: cons >= 6 ? "hp" : "atk", multiplier: cons >= 6 ? 0.3251 : 0.772, gauge: cons >= 6 ? 1 : 0, icdGroup: "yelan-na" }],
        },
        {
          stepDuration: 0.633,
          hits: [{ offset: 0.3, label: cons >= 6 ? "C6 打破の矢3" : "通常3段", category: cons >= 6 ? "charged" : "normal", element: cons >= 6 ? "hydro" : "physical", scaleStat: cons >= 6 ? "hp" : "atk", multiplier: cons >= 6 ? 0.3251 : 1.02, gauge: cons >= 6 ? 1 : 0, icdGroup: "yelan-na" }],
        },
        {
          stepDuration: 1.117,
          hits: [
            { offset: 0.25, label: cons >= 6 ? "C6 打破の矢4" : "通常4段-1", category: cons >= 6 ? "charged" : "normal", element: cons >= 6 ? "hydro" : "physical", scaleStat: cons >= 6 ? "hp" : "atk", multiplier: cons >= 6 ? 0.3251 : 0.643, gauge: cons >= 6 ? 1 : 0, icdGroup: "yelan-na" },
            { offset: 0.483, label: cons >= 6 ? "C6 打破の矢5" : "通常4段-2", category: cons >= 6 ? "charged" : "normal", element: cons >= 6 ? "hydro" : "physical", scaleStat: cons >= 6 ? "hp" : "atk", multiplier: cons >= 6 ? 0.3251 : 0.643, gauge: cons >= 6 ? 1 : 0, icdGroup: "yelan-na" },
          ],
        },
      ],
    },
  ];
}

export const yelan_new: CharacterDef = {
  id: "yelan_new",
  name: "夜蘭(new)",
  enName: "Yelan (New)",
  element: "hydro",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/yelan.webp",
  energyCost: 70,
  base: { hp: 14450.17, atk: 243.96, def: 547.98, em: 0 },
  ascension: { cr: 19.2 },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "hpPct", goblet: "hydroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "hpPct", "er"],
  passive: ({ partyElements }) => {
    const distinct = new Set(partyElements ?? []).size;
    const hpPct = [0, 6, 12, 18, 30][Math.min(4, distinct)] ?? 18;
    return { hpPct };
  },
  combos: buildYelanNewCombos(0),
  getCombos: buildYelanNewCombos,
};
