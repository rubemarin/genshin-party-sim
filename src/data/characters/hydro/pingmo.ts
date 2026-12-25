import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 萍末 (Pingmo - v7.3.51 新規 ★5 水 / 長柄武器 / 啓導・顕陽＆洞陰)
 * gi.nanoka.cc v7.3.51 仕様準拠:
 * - E (筝を奏で、穢れを祓う): 外景20s, CT15s, 177.1% 水 + 元虚生成(3.2s毎, 他璃月キャラ1名毎-0.4s/最大-0.8s)
 *   - 出場通常/重撃/落下命中で「池中荷」(CT3s), スキル/爆発命中で「山中亭」(CT4s)顕現→水付着＆滌塵+1層
 * - Q (琴心三畳): 外景縁覚20s, CT18s, 55族, 381.6% 水 + 滌塵3層獲得 + 樹下琴(277.2%, 3.4s毎)自動顕現 + 池中荷/山中亭も水範囲ダメ(226.8%)化
 * - 滌塵 (最大5層, 20s): 出場通常/重撃/落下 +131.3%ATK / 控えスキル/爆発 +58.3%ATK (参照ATK上限2500, C1:3000, C2:150%)
 * - A4 (存服真景): Q発動 or 6s以内3種顕現で10s チーム全元素ダメ+40% (ATK100毎+1.6%)
 * - 固有4 (啓導・直符避凶): 顕陽＆洞陰の両方 / 小合儀: 他全啓導キャラにも滌塵付与 / 大合儀: 萍末＆全啓導キャラATK+30%
 * - C1: 滌塵ATK上限3000 + 景色顕現毎ATK+10%(最大3層) + 存服真景ATK+20%
 * - C2: 滌塵150%化 + 小合儀: 非啓導含む全味方へ滌塵付与
 * - C4: 元虚顕現で敵防御-30% (6s)
 * - C6: 滌塵獲得後3s CD+100% + Q後8s通常水付与＆ATK360%加算(7回)
 */
function buildPingmoCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "筝を奏で、穢れを祓う (177.1% + 外景20s + 元虚生成 + 水粒子4)",
      kind: "skill",
      duration: 0.55,
      cancelDuration: { dash: 0.42, jump: 0.42 },
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "hydro", count: 4 }],
      hits: [
        {
          offset: 0.35,
          label: "筝を奏で、穢れを祓う",
          category: "skill",
          element: "hydro",
          scaleStat: "atk",
          multiplier: Number((1.771 * eMult).toFixed(4)),
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "琴心三畳 (381.6% + 外景縁覚20s + 滌塵3層 + 存服真景全元素ダメ最大+40%)",
      kind: "burst",
      duration: 1.5,
      cancelDuration: { dash: 1.35, jump: 1.35 },
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        {
          offset: 1.0,
          label: "琴心三畳",
          category: "burst",
          element: "hydro",
          scaleStat: "atk",
          multiplier: Number((3.816 * qMult).toFixed(4)),
          gauge: 2,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (205.4%)",
      kind: "charged",
      duration: 0.65,
      cancelDuration: { dash: 0.45, jump: 0.45 },
      hits: [
        {
          offset: 0.4,
          label: "重撃",
          category: "charged",
          element: "physical",
          scaleStat: "atk",
          multiplier: 2.054,
          gauge: 0,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段 / C6 Q後は水付与＆ATK360%加算)",
      kind: "normal",
      duration: 0.32,
      hits: [
        { offset: 0.2, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.843, gauge: 0, icdGroup: "pingmo-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.32,
          hits: [{ offset: 0.2, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.843, gauge: 0, icdGroup: "pingmo-na" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.22, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.849, gauge: 0, icdGroup: "pingmo-na" }],
        },
        {
          stepDuration: 0.55,
          hits: [
            { offset: 0.2, label: "通常3段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.338, gauge: 0, icdGroup: "pingmo-na" },
            { offset: 0.32, label: "通常3段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.338, gauge: 0, icdGroup: "pingmo-na" },
            { offset: 0.44, label: "通常3段-3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.338, gauge: 0, icdGroup: "pingmo-na" },
          ],
        },
        {
          stepDuration: 0.48,
          hits: [{ offset: 0.3, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.179, gauge: 0, icdGroup: "pingmo-na" }],
        },
        {
          stepDuration: 0.72,
          hits: [{ offset: 0.42, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.458, gauge: 0, icdGroup: "pingmo-na" }],
        },
      ],
    },
  ];
}

export const pingmo: CharacterDef = {
  id: "pingmo",
  name: "萍末",
  enName: "Pingmo",
  element: "hydro",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/yelan.webp",
  energyCost: 55,
  base: {
    hp: 12368,
    atk: 359,
    def: 811,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "primordialjadewingedspear",
  defaultArtifactId: "noblesseoblige",
  defaultMains: {
    sands: "atkPct",
    goblet: "atkPct",
    circlet: "cr",
  },
  subStatPriority: ["atkPct", "cr", "cd", "er"],
  combos: buildPingmoCombos(0),
  getCombos: buildPingmoCombos,
};
