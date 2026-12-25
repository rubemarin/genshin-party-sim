import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 魈(new) (Xiao - v7.3.51 啓導・顕陽 強化版) ★5 風 / 長柄武器
 * gi.nanoka.cc v7.3.51 + KQMsim 仕様準拠:
 * - E (風輪両立): 24F, 2チャージ(C1は3チャージ), 455.04% + 風粒子3 + A4(本来の150%ダメ & Eダメ+15%×3層)
 * - Q (靖妖儺舞): 60F, CD18s, 70族, 15s落下/通常/重撃ダメ+95.2% (C5: 108.85%) + A1(時間+落下/E命中で即座に最大+25%)
 * - 固有4 (啓導・青金):
 *   - 顕陽キャラ
 *   - 小合儀: 着地時落下攻撃が本来の120% / E・Q発動で「奮羽」+1層(12s, 最大3層) / 風着地衝撃命中で1層消費し攻撃力450%風範囲ダメ(落下扱い)
 *   - 大合儀: 獲得時に魈の元素エネルギー+50 (戦闘ごと最大1回)
 * - C1: E+1チャージ + 奮羽消費時に元素エネルギー30回復 (15s毎)
 * - C2: 待機中ER+25% + 出場中被弾ごとにCD+25% (15s, 最大3層=+75%, 爆発中の毎秒自傷でシールド有無を問わず常時発動)
 * - C4: HP50%未満防御+100% + 爆発中ダメ軽減50%(HP50%未満+20%)
 * - C6: 奮羽消費/2体命中でE回数+1＆1sCD無視 + 落下衝撃で全奮羽同時消費し1層毎+180%風範囲追加ダメ(落下扱い)
 */
function buildXiaoNewCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qBonus = cons >= 5 ? 108.85 : 95.2;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "風輪両立 (455%×150% + 風粒子3 + 奮羽+1層 / 2〜3チャージ)",
      kind: "skill",
      duration: 0.4,
      cancelDuration: { dash: 0.583 },
      cooldown: 0.5,
      cdGroup: "skill",
      particles: [{ offset: 0.25, element: "anemo", count: 3 }],
      hits: [
        {
          offset: 0.067,
          label: "風輪両立",
          category: "skill",
          element: "anemo",
          scaleStat: "atk",
          multiplier: Number((4.5504 * eMult).toFixed(4)),
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `靖妖儺舞 (15s落下/通常/重撃+${qBonus.toFixed(1)}% + A1最大25% + 奮羽+1層)`,
      kind: "burst",
      duration: 1.0,
      cancelDuration: { dash: 0.983, jump: 1.0 },
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "xiao-new-q-buff",
          label: `靖妖儺舞 (通常/重撃/落下ダメ+${qBonus.toFixed(1)}%)`,
          target: "self",
          startOffset: 0.2,
          duration: 15,
          stats: { dmgBonus: { normal: qBonus, charged: qBonus, plunge: qBonus } },
        },
      ],
      hits: [],
    },
    {
      id: "p",
      shortLabel: "P",
      name: "高空落下攻撃 (404.0% 風 + 衝突ダメ / 小合儀120% & 奮羽消費450%)",
      kind: "normal",
      duration: 1.1,
      cancelDuration: { dash: 1.0, jump: 1.083 },
      hits: [
        {
          offset: 0.667,
          label: "落下衝突ダメ",
          category: "plunge",
          element: "anemo",
          scaleStat: "atk",
          multiplier: 0.8088,
          gauge: 0,
          icdGroup: "none",
        },
        {
          offset: 0.767,
          label: "靖妖高空落下",
          category: "plunge",
          element: "anemo",
          scaleStat: "atk",
          multiplier: 4.0402,
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (216.0%)",
      kind: "charged",
      duration: 0.717,
      cancelDuration: { dash: 0.267, jump: 0.267 },
      hits: [
        {
          offset: 0.267,
          label: "重撃",
          category: "charged",
          element: "anemo",
          scaleStat: "atk",
          multiplier: 2.1603,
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
      duration: 0.417,
      hits: [
        { offset: 0.067, label: "通常1段-1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.491, gauge: 1, icdGroup: "xiao-na" },
        { offset: 0.283, label: "通常1段-2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.491, gauge: 1, icdGroup: "xiao-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.417,
          hits: [
            { offset: 0.067, label: "通常1段-1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.491, gauge: 1, icdGroup: "xiao-na" },
            { offset: 0.283, label: "通常1段-2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.491, gauge: 1, icdGroup: "xiao-na" },
          ],
        },
        {
          stepDuration: 0.367,
          hits: [{ offset: 0.25, label: "通常2段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.016, gauge: 1, icdGroup: "xiao-na" }],
        },
        {
          stepDuration: 0.433,
          hits: [{ offset: 0.25, label: "通常3段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.223, gauge: 1, icdGroup: "xiao-na" }],
        },
        {
          stepDuration: 0.65,
          hits: [
            { offset: 0.233, label: "通常4段-1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.672, gauge: 1, icdGroup: "xiao-na" },
            { offset: 0.517, label: "通常4段-2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.672, gauge: 1, icdGroup: "xiao-na" },
          ],
        },
        {
          stepDuration: 0.4,
          hits: [{ offset: 0.267, label: "通常5段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.276, gauge: 1, icdGroup: "xiao-na" }],
        },
        {
          stepDuration: 1.317,
          hits: [{ offset: 0.65, label: "通常6段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.71, gauge: 1, icdGroup: "xiao-na" }],
        },
      ],
    },
  ];
}

export const xiao_new: CharacterDef = {
  id: "xiao_new",
  name: "魈(new)",
  enName: "Xiao (New)",
  element: "anemo",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/xiao.png",
  energyCost: 70,
  base: {
    hp: 12735.75,
    atk: 349.2,
    def: 799.3,
    em: 0,
  },
  ascension: {
    cr: 19.2,
  },
  defaultWeaponId: "primordialjadewingedspear",
  defaultArtifactId: "longnightsoath",
  defaultMains: {
    sands: "atkPct",
    goblet: "anemoDmg",
    circlet: "cd",
  },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  constellationEnergy: (cons) => (cons >= 1 ? 30 : 0),
  combos: buildXiaoNewCombos(0),
  getCombos: buildXiaoNewCombos,
};
