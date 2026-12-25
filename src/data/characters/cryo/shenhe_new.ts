import type { CharacterDef, ComboActionDef } from "../../../types/sim";
import { hasShogogi } from "../../weapons/utils";

/**
 * 申鶴(new) (Shenhe - v7.3.51 啓導・洞陰 強化版) ★5 氷 / 長柄武器
 * gi.nanoka.cc v7.3.51 + KQMsim 仕様準拠:
 * - E (一回押し): 27F, CD10s(C1:2チャージ), 250.56% + 氷粒子3 + 氷翎(5回, C1:7回, 10s)
 * - hE (長押し): 44F, CD15s(C1:2チャージ), 339.84% + 氷粒子4 + 氷翎(7回, C1:10回, 15s)
 * - A4 (縛霊通真法印): 一回押し(10s)/長押し(15s)ともに全攻撃種別(通常/重撃/落下/スキル/爆発)ダメ+15% (C2+小合儀時は+60%)
 * - Q (神女遣霊真訣): 98F, CD20s, 80族, 181.44% + 追撃59.62%×6(C2×9) + 氷物理耐性-15% + A1氷ダメ+15% + C2氷CD+15%
 * - 固有4 (玄啓・符言):
 *   - 洞陰キャラ
 *   - 小合儀: 啓導キャラの攻撃が水元素ダメージを与えた時にも氷翎を消費しダメージアップ可能
 *   - 大合儀: 申鶴の攻撃力+30%
 * - C1: E+1チャージ + 氷翎発動回数+2(一回押し)/+3(長押し)
 * - C2: Q継続+6s & 氷CD+15% + 小合儀: 縛霊通真法印の全攻撃ダメバフが+60%に強化
 * - C4: 氷翎発動ごとに霜霄訣+1層(最大50層, 60s), E発動時1層毎Eダメ+5% & 10層以上消費でE会心率+100%
 * - C6: 通常・重撃での氷翎発動は回数非消費
 */
function buildShenheNewCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;
  const qTicks = cons >= 2 ? 9 : 6;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "仰霊威召将役呪・一回押し (氷翎5/7回 + 全攻撃ダメ+15%/C2小合儀+60% + 氷粒子3)",
      kind: "skill",
      duration: 0.45,
      cancelDuration: { dash: 0.35, jump: 0.35 },
      cooldown: cons >= 1 ? 1.0 : 10,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "cryo", count: 3 }],
      buffs: [
        {
          id: "shenhe-new-a4",
          label: "申鶴(new) A4: 全攻撃種別ダメ+15% (C2小合儀+60%)",
          target: "party",
          startOffset: 0.1,
          duration: 10,
          dynamic: ({ sourceSlot, partySlots }) => {
            const bonus = sourceSlot.constellation >= 2 && hasShogogi(partySlots) ? 60 : 15;
            return {
              dmgBonus: {
                normal: bonus,
                charged: bonus,
                plunge: bonus,
                skill: bonus,
                burst: bonus,
              },
            };
          },
        },
      ],
      hits: [
        {
          offset: 0.067,
          label: "仰霊威召将役呪(一回)",
          category: "skill",
          element: "cryo",
          scaleStat: "atk",
          multiplier: Number((2.5056 * eMult).toFixed(4)),
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "仰霊威召将役呪・長押し (氷翎7/10回 + 全攻撃ダメ+15%/C2小合儀+60% + 氷粒子4)",
      kind: "skill",
      duration: 0.733,
      cancelDuration: { dash: 0.633, jump: 0.65 },
      cooldown: cons >= 1 ? 1.0 : 15,
      cdGroup: "skill",
      particles: [{ offset: 0.55, element: "cryo", count: 4 }],
      buffs: [
        {
          id: "shenhe-new-a4",
          label: "申鶴(new) A4: 全攻撃種別ダメ+15% (C2小合儀+60%)",
          target: "party",
          startOffset: 0.55,
          duration: 15,
          dynamic: ({ sourceSlot, partySlots }) => {
            const bonus = sourceSlot.constellation >= 2 && hasShogogi(partySlots) ? 60 : 15;
            return {
              dmgBonus: {
                normal: bonus,
                charged: bonus,
                plunge: bonus,
                skill: bonus,
                burst: bonus,
              },
            };
          },
        },
      ],
      hits: [
        {
          offset: 0.55,
          label: "仰霊威召将役呪(長押し)",
          category: "skill",
          element: "cryo",
          scaleStat: "atk",
          multiplier: Number((3.3984 * eMult).toFixed(4)),
          gauge: 2,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "神女遣霊真訣 (氷物理耐性-15% + 氷ダメ+15% + C2氷CD+15%)",
      kind: "burst",
      duration: 1.633,
      cancelDuration: { dash: 1.3, jump: 1.317 },
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "shenhe-new-q-shred",
          label: "申鶴(new) Q (氷物理耐性-15% & 氷ダメ+15% & C2氷会心ダメ+15%)",
          target: "party",
          startOffset: 0.5,
          duration: cons >= 2 ? 18 : 12,
          dynamic: ({ sourceSlot, targetSlot, partySlots, partyElements }) => {
            const tIdx = partySlots.findIndex((s) => s.charId === targetSlot.charId);
            const isCryo = tIdx >= 0 && partyElements?.[tIdx] === "cryo";
            return {
              resShred: { cryo: 15, physical: 15 },
              dmgBonus: { cryo: 15 },
              ...(sourceSlot.constellation >= 2 && isCryo ? { cd: 15 } : {}),
            };
          },
        },
      ],
      hits: [
        {
          offset: 1.3,
          label: "神女遣霊真訣",
          category: "burst",
          element: "cryo",
          scaleStat: "atk",
          multiplier: Number((1.8144 * qMult).toFixed(4)),
          gauge: 1,
          icdGroup: "none",
        },
      ],
      offFields: [
        {
          id: "shenhe-new-q-dot",
          label: "領域氷追撃",
          startOffset: 2.2,
          interval: 2.0,
          count: qTicks,
          hit: {
            label: "領域追撃",
            category: "burst",
            element: "cryo",
            scaleStat: "atk",
            multiplier: Number((0.59616 * qMult).toFixed(4)),
            gauge: 1,
            icdGroup: "shenhe-q",
          },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (218.8%)",
      kind: "charged",
      duration: 0.767,
      cancelDuration: { dash: 0.417, jump: 0.417 },
      hits: [
        {
          offset: 0.417,
          label: "重撃",
          category: "charged",
          element: "physical",
          scaleStat: "atk",
          multiplier: 2.1877,
          gauge: 0,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段)",
      kind: "normal",
      duration: 0.383,
      hits: [
        {
          offset: 0.233,
          label: "通常1段",
          category: "normal",
          element: "physical",
          scaleStat: "atk",
          multiplier: 0.855,
          gauge: 0,
          icdGroup: "none",
        },
      ],
      normalSequence: [
        {
          stepDuration: 0.383,
          hits: [{ offset: 0.233, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.855, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.283,
          hits: [{ offset: 0.283, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.796, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.533,
          hits: [{ offset: 0.317, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.054, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.417,
          hits: [
            { offset: 0.233, label: "通常4段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.52, gauge: 0, icdGroup: "none" },
            { offset: 0.3, label: "通常4段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.52, gauge: 0, icdGroup: "none" },
          ],
        },
        {
          stepDuration: 0.817,
          hits: [{ offset: 0.433, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.297, gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ];
}

export const shenhe_new: CharacterDef = {
  id: "shenhe_new",
  name: "申鶴(new)",
  enName: "Shenhe (New)",
  element: "cryo",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/shenhe.png",
  energyCost: 80,
  base: {
    hp: 12992.91,
    atk: 303.76,
    def: 830.04,
    em: 0,
  },
  ascension: {
    atkPct: 28.8,
  },
  defaultWeaponId: "calamityqueller",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "atkPct", goblet: "atkPct", circlet: "atkPct" },
  subStatPriority: ["atkPct", "er", "cr", "cd"],
  combos: buildShenheNewCombos(0),
  getCombos: buildShenheNewCombos,
};
