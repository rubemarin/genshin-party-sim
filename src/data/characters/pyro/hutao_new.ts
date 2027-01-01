import type { CharacterDef, ComboActionDef } from "../../../types/sim";
import { hasShogogi, isKeidouCharId } from "../../weapons/utils";

/**
 * 胡桃(new) (Hu Tao - v7.3.51 啓導・顕陽 強化版) ★5 炎 / 長柄武器
 * gi.nanoka.cc v7.3.51 仕様準拠:
 * - A1 (蝶隠の時): E終了後8s他キャラCR+12% + E中9sは全啓導キャラ(本人含む)CR+12%
 * - A4 (血のかまど): HP50%未満で炎ダメ+44%(回復後も8s維持) / 75%以下で+33%
 * - 固有4 (啓導・散花):
 *   - 顕陽キャラ
 *   - 小合儀: E中 通常ダメージ175% / 重撃ダメージ110% (独立乗算)
 *   - 大合儀: 会心ダメージ+40% (エンジン側で動的適用)
 * - C1 (小合儀): E中通常・重撃ダメ+33% + 通常毎「蝶影」+1層(最大4), 重撃で全消費し+30%ATK/層(4層時さらに+380%ATK=計+500%ATK), E中重撃3回まで獲得可
 * - C2 (小合儀): 通常も血梅香付与, 血梅香敵へ通常+3%HP / 重撃+3.33%HP 実数加算
 * - C4 (常時): 爆発に+450%ATK 実数加算
 * - C6 (小合儀): HP50%以下発動(10s/CT30s): CR+100% + 100%超過CR×1.5% のCD(最大+150%)
 */
function buildHuTaoNewCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1434 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "蝶導来世 (9s冥蝶の舞 + A1啓導CR+12% + 血梅香×2 + 炎粒子3)",
      kind: "skill",
      duration: 0.483,
      cancelDuration: { dash: 0.617, jump: 0.617 },
      cooldown: 16,
      cdGroup: "skill",
      particles: [{ offset: 1.5, element: "pyro", count: 3 }],
      buffs: [
        {
          id: "hutao-new-a1-during",
          label: "胡桃(new) A1: 冥蝶の舞中 全啓導キャラCR+12%",
          target: "party",
          startOffset: 0.1,
          duration: 9,
          dynamic: ({ targetSlot }) => (isKeidouCharId(targetSlot.charId) ? { cr: 12 } : {}),
        },
        {
          id: "hutao-new-a1-after",
          label: "胡桃(new) A1: 冥蝶の舞終了後 他キャラCR+12% (8s)",
          target: "party",
          startOffset: 9.0,
          duration: 8,
          dynamic: ({ targetSlot }) =>
            targetSlot.charId !== "hutao_new" && targetSlot.charId !== "hutao_v3" ? { cr: 12 } : {},
        },
      ],
      hits: [
        { offset: 0.1, label: "冥蝶の舞 起動", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 0, gauge: 0, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "hutao-bloodblossom",
          label: "血梅香",
          startOffset: 4.0,
          interval: 4.0,
          count: 2,
          hit: { label: "血梅香", category: "skill", element: "pyro", scaleStat: "atk", multiplier: Number((1.152 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "安神秘法 (HP50%以下 617.4% / C4:+450%ATK加算)",
      kind: "burst",
      duration: 1.583,
      cancelDuration: { dash: 1.633, jump: 1.633 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.1, label: "安神秘法", category: "burst", element: "pyro", scaleStat: "atk", multiplier: Number((6.1744 * qMult).toFixed(4)), gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (242.6% 炎・ICDなし毎回蒸発 / D・J即キャンセル対応)",
      kind: "charged",
      duration: 0.7,
      cancelDuration: { dash: 0.15, jump: 0.15 },
      hits: [
        { offset: 0.12, label: "胡桃 重撃 (蒸発)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.4257, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n2cd",
      shortLabel: "N2Cd",
      name: "N2→重撃→ダッシュ (0.92s / 重撃ICDなし毎回蒸発)",
      kind: "charged",
      duration: 0.916,
      hits: [
        { offset: 0.2, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8365, gauge: 1, icdGroup: "hutao-na" },
        { offset: 0.383, label: "胡桃 N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8609, gauge: 1, icdGroup: "hutao-na" },
        { offset: 0.553, label: "胡桃 重撃 (蒸発)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.4257, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n2jn2cd",
      shortLabel: "N2jN2Cd",
      name: "N2ジャンプ→N2→重撃→ダッシュ (1.85s / C1蝶影4層溜め+蒸発重撃)",
      kind: "charged",
      duration: 1.85,
      hits: [
        { offset: 0.2, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8365, gauge: 1, icdGroup: "hutao-na" },
        { offset: 0.383, label: "胡桃 N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8609, gauge: 1, icdGroup: "hutao-na" },
        { offset: 1.133, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8365, gauge: 1, icdGroup: "hutao-na" },
        { offset: 1.316, label: "胡桃 N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8609, gauge: 1, icdGroup: "hutao-na" },
        { offset: 1.486, label: "胡桃 重撃 (蒸発)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.4257, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n4cd",
      shortLabel: "N4Cd",
      name: "N4→重撃→ダッシュ (1.87s / C1蝶影4層溜め+蒸発重撃)",
      kind: "charged",
      duration: 1.866,
      hits: [
        { offset: 0.2, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8365, gauge: 1, icdGroup: "hutao-na" },
        { offset: 0.383, label: "胡桃 N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8609, gauge: 1, icdGroup: "hutao-na" },
        { offset: 0.716, label: "胡桃 N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.0892, gauge: 1, icdGroup: "hutao-na" },
        { offset: 1.233, label: "胡桃 N4", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.1711, gauge: 1, icdGroup: "hutao-na" },
        { offset: 1.503, label: "胡桃 重撃 (蒸発)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.4257, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜6段・冥蝶の舞炎付与)",
      kind: "normal",
      duration: 0.233,
      hits: [
        { offset: 0.2, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8365, gauge: 1, icdGroup: "hutao-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.233,
          hits: [{ offset: 0.2, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8365, gauge: 1, icdGroup: "hutao-na" }],
        },
        {
          stepDuration: 0.2,
          hits: [{ offset: 0.15, label: "胡桃 N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8609, gauge: 1, icdGroup: "hutao-na" }],
        },
        {
          stepDuration: 0.433,
          hits: [{ offset: 0.283, label: "胡桃 N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.0892, gauge: 1, icdGroup: "hutao-na" }],
        },
        {
          stepDuration: 0.517,
          hits: [{ offset: 0.367, label: "胡桃 N4", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.1711, gauge: 1, icdGroup: "hutao-na" }],
        },
        {
          stepDuration: 0.6,
          hits: [
            { offset: 0.25, label: "胡桃 N5-1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.5936, gauge: 1, icdGroup: "hutao-na" },
            { offset: 0.433, label: "胡桃 N5-2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.628, gauge: 1, icdGroup: "hutao-na" },
          ],
        },
        {
          stepDuration: 1.2,
          hits: [{ offset: 0.45, label: "胡桃 N6", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.534, gauge: 1, icdGroup: "hutao-na" }],
        },
      ],
    },
    {
      id: "d",
      shortLabel: "D",
      name: "ダッシュキャンセル (20F / N2CD・N1CD用)",
      kind: "special",
      duration: 0.333,
      hits: [],
    },
  ];
}

export const hutao_new: CharacterDef = {
  id: "hutao_new",
  name: "胡桃(v2)",
  enName: "Hu Tao (v2)",
  element: "pyro",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/hutao.png",
  energyCost: 60,
  base: {
    hp: 15552.31,
    atk: 106.43,
    def: 876.15,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "staffofhoma",
  defaultArtifactId: "shimenawasreminiscence",
  defaultMains: { sands: "hpPct", goblet: "pyroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "em", "hpPct"],
  passive: ({ stats, slot, partySlots }) => {
    const rate = slot.constellation >= 3 ? 0.0715 : 0.0626;
    const shogogi = hasShogogi(partySlots);
    return {
      atkFlat: Math.min(stats.baseAtk * 4, stats.hp * rate),
      // A4(血のかまど v7.3.51): HP50%未満で炎ダメ+44%(回復後も8s維持)
      dmgBonus: {
        pyro: 44,
        ...(shogogi && slot.constellation >= 1 ? { normal: 33, charged: 33 } : {}),
      },
      // 固有4(小合儀): 冥蝶の舞中 通常175% / 重撃110% 独立乗算
      ...(shogogi ? { independentMult: { normal: 1.75, charged: 1.1 } } : {}),
      // C2: 血梅香+10%HP (+小合儀: 通常+3%HP / 重撃+3.33%HP)
      ...(slot.constellation >= 2
        ? {
            flatDmg: {
              skill: stats.hp * 0.1,
              ...(shogogi ? { normal: stats.hp * 0.03, charged: stats.hp * 0.0333 } : {}),
            },
          }
        : {}),
    };
  },
  combos: buildHuTaoNewCombos(0),
  getCombos: buildHuTaoNewCombos,
};
