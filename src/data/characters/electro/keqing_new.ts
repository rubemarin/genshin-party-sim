import type { CharacterDef, ComboActionDef } from "../../../types/sim";
import { hasShogogi, isKeidouCharId } from "../../weapons/utils";

/**
 * 刻晴(new) (Keqing - v7.3.51 啓導・顕陽 強化版) ★5 雷 / 片手剣
 * gi.nanoka.cc v7.3.51 仕様準拠:
 * - A4 (玉衡の貴): Q後8s CR+15% / ER+15% / EM+80
 * - 固有4 (啓導・玉晨):
 *   - 顕陽キャラ
 *   - 小合儀: E雷楔で「雷痕」(10s)。重撃で雷痕消費→玄恩星斬(280%ATK 雷スキル)、Q最終撃で雷痕あり→玄恩星斬 / なし→雷痕付与
 *   - 大合儀: 通常・重撃115% / スキル・爆発125% (独立乗算)
 * - C1: E再発動50%×2 + 雷痕付与後10s 雷ダメ+15%
 * - C2: 粒子100%(5s) + Q初撃でも雷痕あり→玄恩星斬 / なし→雷痕付与
 * - C4: 雷反応ATK+25% + 控え攻撃が雷痕敵へ命中で刻晴通常・重撃+20%(10s) + 小合儀:全啓導キャラのスキル・爆発+20%
 * - C6: 通常/重撃/スキル/爆発で各 雷ダメ+6% & CD+6% (最大+24%/+24%)
 */
function buildKeqingNewCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "星辰帰位 (1回目90.7%+雷痕10s → 再発動で自動切替302.4% + 雷粒子2.5)",
      kind: "skill",
      duration: 0.47,
      cancelDuration: { dash: 0.35, jump: 0.35 },
      cooldown: 7.5,
      cdGroup: "skill",
      buffs: [
        {
          id: "keqing-new-c4-team",
          label: "刻晴(new) C4(小合儀): 全啓導キャラのスキル・爆発ダメ+20%",
          target: "party",
          startOffset: 0.1,
          duration: 20,
          dynamic: ({ sourceSlot, targetSlot, partySlots }) =>
            sourceSlot.constellation >= 4 &&
            hasShogogi(partySlots) &&
            isKeidouCharId(targetSlot.charId)
              ? { dmgBonus: { skill: 20, burst: 20 } }
              : {},
        },
      ],
      hits: [
        { offset: 0.42, label: "星辰帰位 雷楔", category: "skill", element: "electro", scaleStat: "atk", multiplier: Number((0.9072 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "se",
      shortLabel: "E2",
      name: "星辰帰位・再発動 (302.4% + 雷粒子2.5 + 雷付与5s)",
      kind: "skill",
      hidden: true,
      duration: 0.7,
      cancelDuration: { dash: 0.27, jump: 0.27 },
      particles: [{ offset: 0.27, element: "electro", count: 2.5 }],
      hits: [
        { offset: 0.27, label: "星辰帰位 斬撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: Number((3.024 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
        ...(cons >= 1
          ? [
              { offset: 0.27, label: "C1 迅雷(消去/出現×2)", category: "skill" as const, element: "electro" as const, scaleStat: "atk" as const, multiplier: 1.0, gauge: 1, icdGroup: "keqing-c1" },
            ]
          : []),
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "天街巡遊 (158.4% + 43.2%×8 + 339.8% + A4 CR+15%/ER+15%/EM+80)",
      kind: "burst",
      duration: 2.03,
      cooldown: 12,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "keqing-new-a4",
          label: "刻晴(new) A4: 会心率+15% / 元チャ+15% / 熟知+80",
          target: "self",
          startOffset: 0.4,
          duration: 8,
          stats: { cr: 15, er: 15, em: 80 },
        },
      ],
      hits: [
        { offset: 0.93, label: "天街巡遊 初撃", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((1.584 * qMult).toFixed(4)), gauge: 1, icdGroup: "keqing-q" },
        { offset: 1.15, label: "天街巡遊 連斬", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((0.432 * qMult).toFixed(4)), gauge: 1, icdGroup: "keqing-q", hits: 8, hitInterval: 0.08 },
        { offset: 1.85, label: "天街巡遊 最終撃", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((3.3984 * qMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (151.8% + 170.0% 雷付与 / 小合儀:雷痕消費→玄恩星斬280%)",
      kind: "charged",
      duration: 0.58,
      cancelDuration: { dash: 0.4, jump: 0.4 },
      hits: [
        { offset: 0.35, label: "重撃 1", category: "charged", element: "electro", scaleStat: "atk", multiplier: 1.5181, gauge: 1, icdGroup: "keqing-ca" },
        { offset: 0.4, label: "重撃 2", category: "charged", element: "electro", scaleStat: "atk", multiplier: 1.7, gauge: 1, icdGroup: "keqing-ca" },
      ],
    },
    {
      id: "n1c",
      shortLabel: "N1C",
      name: "通常1段→重撃 (N1 81.1% + 重撃 151.8%+170.0% / 小合儀:雷痕消費→玄恩星斬280%)",
      kind: "charged",
      duration: 0.83,
      cancelDuration: { dash: 0.65, jump: 0.65 },
      hits: [
        { offset: 0.17, label: "通常1", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.8109, gauge: 1, icdGroup: "keqing-n" },
        { offset: 0.6, label: "重撃 1", category: "charged", element: "electro", scaleStat: "atk", multiplier: 1.5181, gauge: 1, icdGroup: "keqing-ca" },
        { offset: 0.65, label: "重撃 2", category: "charged", element: "electro", scaleStat: "atk", multiplier: 1.7, gauge: 1, icdGroup: "keqing-ca" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数 / 雷付与)",
      kind: "normal",
      duration: 0.25,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.25,
          hits: [{ offset: 0.17, label: "通常1", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.8109, gauge: 1, icdGroup: "keqing-n" }],
        },
        {
          stepDuration: 0.27,
          hits: [{ offset: 0.17, label: "通常2", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.8109, gauge: 1, icdGroup: "keqing-n" }],
        },
        {
          stepDuration: 0.45,
          hits: [{ offset: 0.23, label: "通常3", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.0761, gauge: 1, icdGroup: "keqing-n" }],
        },
        {
          stepDuration: 0.52,
          hits: [
            { offset: 0.18, label: "通常4-1", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.6222, gauge: 1, icdGroup: "keqing-n" },
            { offset: 0.35, label: "通常4-2", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.68, gauge: 1, icdGroup: "keqing-n" },
          ],
        },
        {
          stepDuration: 1.1,
          hits: [{ offset: 0.37, label: "通常5", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.3243, gauge: 1, icdGroup: "keqing-n" }],
        },
      ],
    },
  ];
}

export const keqing_new: CharacterDef = {
  id: "keqing_new",
  name: "刻晴(new)",
  enName: "Keqing (new)",
  element: "electro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/keqing.webp",
  energyCost: 40,
  base: { hp: 13103.12, atk: 322.89, def: 799.3, em: 0 },
  ascension: { cd: 38.4 },
  defaultWeaponId: "mistsplitterreforged",
  defaultArtifactId: "thunderingfury",
  defaultMains: { sands: "atkPct", goblet: "electroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: ({ slot }) => ({
    atkPct: slot.constellation >= 4 ? 25 : 0,
    dmgBonus: { electro: slot.constellation >= 6 ? 24 : 0 },
    cd: slot.constellation >= 6 ? 24 : 0,
  }),
  constellationEnergy: (cons, rotDur) => (cons >= 2 ? Math.max(1, Math.floor(rotDur / 5.0)) * 3 : 0),
  combos: buildKeqingNewCombos(0),
  getCombos: buildKeqingNewCombos,
};
