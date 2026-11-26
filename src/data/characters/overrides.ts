import type { CharacterDef, ComboActionDef, ElementType } from "../../types/sim";
import { DPS_CHARACTER_OVERRIDES } from "./overrides_dps";
import { REACTION_CHARACTER_OVERRIDES } from "./overrides_reactions";
import { KQMSIM_ACTION_DURATIONS, KQMSIM_COMBO_DURATIONS } from "./kqmsimFrames";

export interface CharacterOverride {
  passive?: CharacterDef["passive"];
  constellationEnergy?: CharacterDef["constellationEnergy"];
  comboOverrides?: Record<string, ComboActionDef>;
  defaultMains?: CharacterDef["defaultMains"];
  subStatPriority?: CharacterDef["subStatPriority"];
}

function countElements(els: ElementType[] | undefined, target: ElementType[]): number {
  if (!els) return 0;
  return els.filter((e) => target.includes(e)).length;
}

export const CHARACTER_OVERRIDES: Record<string, CharacterOverride> = {
  // ===================== スカーク (氷 / 片手剣 / A4 独立乗算 1.7x / 1.6x) =====================
  skirk: {
    passive: ({ partyElements, slot }) => {
      // 自分以外の水・氷キャラ数 (最大3)
      const othersHydroCryo = Math.max(
        0,
        Math.min(3, countElements(partyElements, ["hydro", "cryo"]) - 1),
      );
      const naMult = [1, 1.1, 1.2, 1.7][othersHydroCryo] ?? 1;
      const qMult = [1, 1.05, 1.15, 1.6][othersHydroCryo] ?? 1;
      return {
        independentMult: { normal: naMult, burst: qMult },
        atkPct: slot.constellation >= 2 ? 70 : 0,
      };
    },
    comboOverrides: {
      e_3n5: {
        id: "e_3n5",
        shortLabel: "E 3N5",
        name: "七相一閃: 通常5段×3セット (計21ヒット, A4独立乗算1.7x)",
        kind: "normal",
        duration: 8.6,
        cooldown: 8,
        cdGroup: "skill",
        particles: [{ offset: 0.6, element: "cryo", count: 4 }],
        hits: [
          // 1セット目 (N1, N2, N3×2, N4×2, N5)
          { offset: 0.55, label: "七相N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.6256, gauge: 1, icdGroup: "skirk-na" },
          { offset: 0.9, label: "七相N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.3681, gauge: 1, icdGroup: "skirk-na" },
          { offset: 1.3, label: "七相N3-1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.4969, gauge: 1, icdGroup: "skirk-na" },
          { offset: 1.48, label: "七相N3-2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.4969, gauge: 1, icdGroup: "skirk-na" },
          { offset: 1.9, label: "七相N4-1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.5921, gauge: 1, icdGroup: "skirk-na" },
          { offset: 2.08, label: "七相N4-2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.5921, gauge: 1, icdGroup: "skirk-na" },
          { offset: 2.65, label: "七相N5", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 3.8868, gauge: 1, icdGroup: "skirk-na" },
          // 2セット目
          { offset: 3.2, label: "七相N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.6256, gauge: 1, icdGroup: "skirk-na" },
          { offset: 3.55, label: "七相N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.3681, gauge: 1, icdGroup: "skirk-na" },
          { offset: 3.95, label: "七相N3-1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.4969, gauge: 1, icdGroup: "skirk-na" },
          { offset: 4.13, label: "七相N3-2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.4969, gauge: 1, icdGroup: "skirk-na" },
          { offset: 4.55, label: "七相N4-1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.5921, gauge: 1, icdGroup: "skirk-na" },
          { offset: 4.73, label: "七相N4-2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.5921, gauge: 1, icdGroup: "skirk-na" },
          { offset: 5.3, label: "七相N5", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 3.8868, gauge: 1, icdGroup: "skirk-na" },
          // 3セット目
          { offset: 5.85, label: "七相N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.6256, gauge: 1, icdGroup: "skirk-na" },
          { offset: 6.2, label: "七相N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.3681, gauge: 1, icdGroup: "skirk-na" },
          { offset: 6.6, label: "七相N3-1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.4969, gauge: 1, icdGroup: "skirk-na" },
          { offset: 6.78, label: "七相N3-2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.4969, gauge: 1, icdGroup: "skirk-na" },
          { offset: 7.2, label: "七相N4-1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.5921, gauge: 1, icdGroup: "skirk-na" },
          { offset: 7.38, label: "七相N4-2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.5921, gauge: 1, icdGroup: "skirk-na" },
          { offset: 7.95, label: "七相N5", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 3.8868, gauge: 1, icdGroup: "skirk-na" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "極悪技・滅 (斬撃×5 + 最終撃, 蛇の狡智加算, A4 1.6x)",
        kind: "burst",
        duration: 1.75,
        cooldown: 15,
        cdGroup: "burst",
        hits: [
          { offset: 0.7, label: "極悪技・滅 斬撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 2.5575, gauge: 1, icdGroup: "skirk-q", hits: 5, hitInterval: 0.12 },
          { offset: 1.45, label: "極悪技・滅 最終撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 4.0306, gauge: 1, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== ヴォジャニーツァ (水 / 法器 / 耐性-30% & HP実数加算+3500) =====================
  vodyanitsa: {
    defaultMains: { sands: "hpPct", goblet: "hpPct", circlet: "hpPct" },
    subStatPriority: ["hpPct", "er", "cr", "cd"],
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "レチタティーヴォ (水氷耐性-30% + A4実数ダメ加算最大+3500)",
        kind: "skill",
        duration: 0.93,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 0.5, element: "hydro", count: 1 }],
        buffs: [
          {
            id: "vodyanitsa-shred-a4",
            label: "ヴォジャニーツァ E耐性-30% & A4先唱/コーラス実数加算",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats }) => {
              const flat = Math.max(0, Math.min(3500, ((sourceStats.hp - 40000) * 140) / 1000));
              const flatSSw = Math.max(0, Math.min(6500, ((sourceStats.hp - 40000) * 260) / 1000));
              return {
                resShred: { hydro: 30, cryo: 30, anemo: 35 },
                flatDmg: { cryo: flat, hydro: flat, stellarSwirl: flatSSw },
              };
            },
          },
        ],
        hits: [
          { offset: 0.53, label: "スキル初撃", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.0589, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "vodyanitsa-horn",
            label: "春呼びの角笛",
            startOffset: 3.7,
            interval: 3.0,
            count: 5,
            particlePerTick: { element: "hydro", count: 1 },
            hit: {
              label: "春呼びの角笛",
              category: "skill",
              element: "hydro",
              scaleStat: "hp",
              multiplier: 0.0589,
              gauge: 1,
              icdGroup: "vodyanitsa-e",
            },
          },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "コーダ・汝と共に沈む (168.6% HP)",
        kind: "burst",
        duration: 1.65,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.5, label: "元素爆発", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 1.6862, gauge: 1, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== エスコフィエ (氷 / 長柄 / A4 水氷4人で耐性-55% & 20連氷追撃) =====================
  escoffier: {
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "低温調理 (氷追撃216%×20 + 水氷耐性最大-55%)",
        kind: "skill",
        duration: 0.65,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "cryo", count: 4 }],
        buffs: [
          {
            id: "escoffier-a4-shred",
            label: "エスコフィエA4: 水・氷耐性ダウン",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ partyElements }) => {
              const cnt = Math.min(4, countElements(partyElements, ["hydro", "cryo"]));
              const shred = [0, 5, 10, 15, 55][cnt] ?? 0;
              return { resShred: { cryo: shred, hydro: shred } };
            },
          },
        ],
        hits: [
          { offset: 0.35, label: "低温調理 初撃", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.9072, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "escoffier-parfait",
            label: "冷製パフェ追撃",
            startOffset: 1.1,
            interval: 1.0,
            count: 20,
            hit: {
              label: "冷製パフェ",
              category: "skill",
              element: "cryo",
              scaleStat: "atk",
              multiplier: 2.16,
              gauge: 1,
              icdGroup: "escoffier-e",
            },
          },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "花刀の冴え (1067% 氷 + 全体回復)",
        kind: "burst",
        duration: 1.55,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.1, label: "花刀の冴え", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 10.6704, gauge: 2, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== フリーナ (水 / 片手剣 / サロン3体 1.4x & テンション全ダメ+75%) =====================
  furina: {
    passive: ({ stats, slot }) => {
      // A4: HP1000毎にサロンダメ+0.7% (最大28%)
      const skillBonus = Math.min(28, (stats.hp / 1000) * 0.7);
      return {
        dmgBonus: { skill: skillBonus },
        hpPct: slot.constellation >= 2 ? 140 : 0,
      };
    },
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "サロン・ソリティア (3体独立1.4x追撃)",
        kind: "skill",
        duration: 0.65,
        cooldown: 20,
        cdGroup: "skill",
        hits: [
          { offset: 0.35, label: "サロン召喚", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.1416, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "furina-cheval",
            label: "シュヴァルマラン",
            startOffset: 1.5,
            interval: 1.65,
            count: 11,
            particlePerTick: { element: "hydro", count: 0.55 },
            hit: { label: "シュヴァルマラン", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.0582, specialMult: 1.4, gauge: 1, icdGroup: "furina-e" },
          },
          {
            id: "furina-usher",
            label: "ウッシャー",
            startOffset: 2.3,
            interval: 3.1,
            count: 6,
            hit: { label: "ウッシャー", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.1073, specialMult: 1.4, gauge: 1, icdGroup: "furina-e" },
          },
          {
            id: "furina-crab",
            label: "クラバレッタ",
            startOffset: 3.5,
            interval: 4.8,
            count: 4,
            hit: { label: "クラバレッタ", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.1492, specialMult: 1.4, gauge: 1, icdGroup: "none" },
          },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "万民のカルナバル (テンション チーム全ダメ+65〜75%)",
        kind: "burst",
        duration: 1.65,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "furina-fanfare",
            label: "フリーナQ テンション (チーム全ダメバフ)",
            target: "party",
            startOffset: 0.5,
            duration: 18,
            dynamic: ({ sourceSlot }) => ({
              dmgBonus: { all: sourceSlot.constellation >= 1 ? 85 : 68 },
            }),
          },
        ],
        hits: [
          { offset: 1.1, label: "万民のカルナバル", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.2053, gauge: 1, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== シトラリ (氷 / 法器 / 2.0s毎確実1U氷付着 & A1炎水耐性-20% & A4熟知加算) =====================
  citlali: {
    defaultMains: { sands: "em", goblet: "em", circlet: "em" },
    subStatPriority: ["em", "er", "cr", "cd"],
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "霜暁の黒星 (2s毎1U氷付着 + 炎水耐性-20%)",
        kind: "skill",
        duration: 0.68,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "cryo", count: 5 }],
        buffs: [
          {
            id: "citlali-a1-shred",
            label: "シトラリA1: 炎・水耐性-20% (C2:-40% & EM+250)",
            target: "party",
            startOffset: 0.2,
            duration: 18,
            dynamic: ({ sourceSlot }) => ({
              resShred: {
                pyro: sourceSlot.constellation >= 2 ? 40 : 20,
                hydro: sourceSlot.constellation >= 2 ? 40 : 20,
              },
              em: sourceSlot.constellation >= 2 ? 250 : 0,
            }),
          },
        ],
        hits: [
          { offset: 0.35, label: "黒曜のツィツィミトル", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.3133, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          // イツパパ: 本家1.0s毎攻撃、2.0s毎1U氷付着 (ICDなし1U付着を2.0s間隔＋合間の0U追撃で忠実再現)
          {
            id: "citlali-itzpapa-cryo",
            label: "イツパパ霜落 (氷付着)",
            startOffset: 1.55,
            interval: 1.97,
            count: 8,
            hit: {
              label: "イツパパ霜落",
              category: "skill",
              element: "cryo",
              scaleStat: "atk",
              multiplier: 0.3064,
              emMultiplier: 0.9,
              gauge: 1,
              icdGroup: "none",
            },
          },
          {
            id: "citlali-itzpapa-sub",
            label: "イツパパ霜落 (追撃)",
            startOffset: 2.53,
            interval: 1.97,
            count: 7,
            hit: {
              label: "イツパパ霜落",
              category: "skill",
              element: "cryo",
              scaleStat: "atk",
              multiplier: 0.3064,
              emMultiplier: 0.9,
              gauge: 0,
              icdGroup: "none",
            },
          },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "諸曜の令 (氷嵐967%+1200%EM + 霊骸1U氷付着)",
        kind: "burst",
        duration: 1.83,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.15, label: "氷嵐 (A4+1200%EM)", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 9.6768, emMultiplier: 12.0, gauge: 2, icdGroup: "none" },
          { offset: 2.75, label: "霊骸の頭蓋", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 2.4192, gauge: 1, icdGroup: "none" },
        ],
      },
      n1: {
        id: "n1",
        shortLabel: "N1",
        name: "通常1段 (アルレッキーノ溶解後半用の氷下地張り直し)",
        kind: "normal",
        duration: 0.35,
        hits: [
          { offset: 0.2, label: "シトラリ通常1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.87, gauge: 1, icdGroup: "none" },
        ],
      },
      n2: {
        id: "n2",
        shortLabel: "N2",
        name: "通常2段 (アルレッキーノ溶解後半用の氷下地張り直し)",
        kind: "normal",
        duration: 0.65,
        hits: [
          { offset: 0.25, label: "シトラリ通常1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.87, gauge: 1, icdGroup: "citlali-na" },
          { offset: 0.55, label: "シトラリ通常2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.81, gauge: 1, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== アルレッキーノ (炎 / 長柄 / 命の契約+285% & 通常でE CT短縮) =====================
  arlecchino: {
    passive: ({ slot }) => ({
      dmgBonus: { pyro: 40 },
      // 命の契約平均130%想定 (130〜155%開始＋2R目繰越で平均約130〜135%, masque=2.38×1.32=3.14, C1 +1.00)
      talentAdd: { normal: slot.constellation >= 1 ? 4.14 : 3.14 },
    }),
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "万象を灰に (血償の勅令 + 炎粒子5)",
        kind: "skill",
        duration: 0.65,
        cooldown: 30,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "pyro", count: 5 }],
        hits: [
          { offset: 0.35, label: "スキル突進", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.4041, gauge: 1, icdGroup: "none" },
        ],
      },
      ca_6n3d: {
        id: "ca_6n3d",
        shortLabel: "CA 6N3D",
        name: "契約回収CA + 赤死の宴 6×N3D (18ヒット, 命の契約+238%, E CT-15s)",
        kind: "normal",
        duration: 8.6,
        reducesCd: { cdGroup: "skill", amount: 15.0 },
        hits: [
          // CA (契約回収: キャンセル運用で氷を温存する実戦仕様に近い gauge: 0)
          { offset: 0.25, label: "重撃(契約回収)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 1.7952, gauge: 0, icdGroup: "none" },
          // 6 × N3D (各セット 1.38s 間隔、N1が3ヒットICDでシトラリ2s氷付着と溶解!)
          // Set 1
          { offset: 0.75, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 1.05, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 1.4, label: "赤死N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          // Set 2
          { offset: 2.1, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 2.4, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 2.75, label: "赤死N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          // Set 3
          { offset: 3.45, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 3.75, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 4.1, label: "赤死N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          // Set 4
          { offset: 4.8, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 5.1, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 5.45, label: "赤死N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          // Set 5
          { offset: 6.15, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 6.45, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 6.8, label: "赤死N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          // Set 6
          { offset: 7.5, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 7.8, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 8.15, label: "赤死N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
        ],
      },
      ca_m9: {
        id: "ca_m9",
        shortLabel: "CA m9",
        name: "無凸m9溶解コンボ (CA + 1w3w2w3 / 2w2w5: 計18ヒット中9回溶解, E CT-15s)",
        kind: "normal",
        duration: 10.6,
        reducesCd: { cdGroup: "skill", amount: 15.0 },
        hits: [
          // 本家 KQMsim Config: CA 1w3w2w3 / (citlali N2) / 2w2w5 (シトラリ2s氷付着に合わせて計9回溶解!)
          { offset: 0.25, label: "重撃(契約回収)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 1.7952, gauge: 0, icdGroup: "none" },
          // 1w (N1溶解)
          { offset: 0.65, label: "赤死N1 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          // 3w (N1/N2/N3 -> N3溶解)
          { offset: 1.25, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 1.55, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 1.95, label: "赤死N3 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          // wait + 2w (N1/N2 -> N2溶解)
          { offset: 2.85, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 3.15, label: "赤死N2 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          // 3 (N1/N2/N3 -> N3溶解)
          { offset: 3.85, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 4.15, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 4.55, label: "赤死N3 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          // 後半 2w2w5 (シトラリ氷追撃復帰後に5回溶解)
          { offset: 6.05, label: "赤死N1 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 6.35, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 6.95, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 7.25, label: "赤死N2 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 7.85, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 8.15, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 8.55, label: "赤死N3 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          { offset: 9.05, label: "赤死N4 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.46, gauge: 1, icdGroup: "none" },
          { offset: 10.1, label: "赤死N1 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "none" },
        ],
      },
      ca_1w3w2w3: {
        id: "ca_1w3w2w3",
        shortLabel: "CA 1w3w2w3",
        name: "溶解前半: CA + 1w + 3w + wait(12) + 2w + wait(2) + 3 (CA/N1/N3/N2/N3の5溶解)",
        kind: "normal",
        duration: 5.15,
        reducesCd: { cdGroup: "skill", amount: 7.5 },
        hits: [
          // CA: シトラリQ氷嵐(2U)を溶解①
          { offset: 0.25, label: "重撃(契約回収・溶解)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 1.7952, gauge: 1, icdGroup: "none" },
          // 1w: 霊骸(7.41s)をN1で溶解② → 直後のイツパパ(7.50s)で氷再付着
          { offset: 0.85, label: "赤死N1 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          // 3w: N1/N2非付着 → N3でイツパパを溶解③
          { offset: 1.30, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 1.60, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 2.00, label: "赤死N3 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          // wait(12) + 2w: 2.5s ICDリセットをN2に合わせてイツパパ(9.47s)を溶解④
          { offset: 3.05, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 3.40, label: "赤死N2 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          // wait(2) + 3: N1/N2非付着 → N3でイツパパ(11.44s)を溶解⑤
          { offset: 4.05, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 4.35, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 4.90, label: "赤死N3 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
        ],
      },
      n2w2w5: {
        id: "n2w2w5",
        shortLabel: "2w2w5",
        name: "溶解後半: 2w + 2w + 4 + wait(21) + N5 (シトラリN1後 N1/N2/N3/N5の4溶解・計9溶解)",
        kind: "normal",
        duration: 5.07,
        reducesCd: { cdGroup: "skill", amount: 7.5 },
        hits: [
          // 2w #1: シトラリN1の氷をN1で溶解⑥
          { offset: 0.30, label: "赤死N1 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 0.60, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          // 2w #2: N1非付着 → N2でイツパパ(13.41s)を溶解⑦
          { offset: 1.25, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 1.55, label: "赤死N2 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          // 4 + wait(21) + 1 (= N1, N2, N3, N4×2, wait, N5): N3でイツパパ(15.38s)を溶解⑧、N4-2までベネットバフ維持しつつN5で17.35sイツパパを溶解⑨
          { offset: 2.25, label: "赤死N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.939, gauge: 1, icdGroup: "arle-na" },
          { offset: 2.55, label: "赤死N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.03, gauge: 1, icdGroup: "arle-na" },
          { offset: 3.15, label: "赤死N3 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.2925, gauge: 1, icdGroup: "arle-na" },
          { offset: 3.60, label: "赤死N4(1)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.73, gauge: 1, icdGroup: "arle-na" },
          { offset: 3.80, label: "赤死N4(2)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.73, gauge: 1, icdGroup: "arle-na" },
          { offset: 4.35, label: "赤死N5 (溶解)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.374, gauge: 1, icdGroup: "arle-na" },
        ],
      },
    },
  },

  // ===================== マーヴィカ (炎 / 両手剣 / 戦意200加算 墜陽斬1376.6% + 双駆輪399.5%×8) =====================
  mavuika: {
    passive: ({ slot }) => ({
      atkPct: 30 + (slot.constellation >= 1 ? 40 : 0), // A1: 夜魂バースト攻撃+30%
      defShred: slot.constellation >= 2 ? 20 : 0,
    }),
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "名を呼ぶ刻 (焚曜の輪 2s毎炎追撃 + 炎粒子5)",
        kind: "skill",
        duration: 0.65,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "pyro", count: 5 }],
        hits: [
          { offset: 0.35, label: "焚曜の輪 初撃", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.3392, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "mavuika-ring",
            label: "焚曜の輪",
            startOffset: 1.75,
            interval: 2.0,
            count: 7,
            hit: { label: "焚曜の輪 追撃", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.304, gauge: 1, icdGroup: "none" },
          },
        ],
      },
      q_c8: {
        id: "q_c8",
        shortLabel: "Q C8",
        name: "墜陽斬(1376.6%) + 双駆輪 C3FD×2 (溶解×5)",
        kind: "burst",
        duration: 9.2,
        cooldown: 18,
        cdGroup: "burst",
        buffs: [
          {
            id: "mavuika-a4",
            label: "マーヴィカA4: 出場キャラ全ダメ+30% (平均)",
            target: "active",
            startOffset: 1.5,
            duration: 18,
            stats: { dmgBonus: { all: 30 } },
          },
        ],
        // 双駆輪切替で裏の焚曜の輪を停止（シトラリの氷を邪魔しない本家仕様）
        offFields: [
          {
            id: "mavuika-ring",
            label: "双駆輪切替",
            startOffset: 0.1,
            interval: 1,
            count: 0,
            hit: { label: "停止", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 0, gauge: 0 },
          },
        ],
        hits: [
          // 墜陽斬 (基本800.64% + 戦意200*2.88% = 1376.64%)
          { offset: 1.85, label: "墜陽斬 (戦意200)", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 13.7664, gauge: 1, icdGroup: "none" },
          // 第1セット: C3F (重撃1が溶解 → 重撃2,3はICD消費なし → 終撃がシトラリ氷と噛み合って溶解!)
          { offset: 3.15, label: "双駆輪・重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 3.995, gauge: 1, icdGroup: "mavuika-ca" },
          { offset: 3.7, label: "双駆輪・重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 3.995, gauge: 1, icdGroup: "mavuika-ca" },
          { offset: 4.25, label: "双駆輪・重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 3.995, gauge: 1, icdGroup: "mavuika-ca" },
          { offset: 5.15, label: "双駆輪・終撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 4.76, gauge: 1, icdGroup: "none" },
          // ダッシュキャンセル攻撃
          { offset: 5.8, label: "双駆輪・ダッシュ", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 2.618, gauge: 0, icdGroup: "mavuika-ca" },
          // 第2セット: C3F (シトラリ氷付着の直後に重撃1が溶解 → 終撃が溶解!)
          { offset: 6.95, label: "双駆輪・重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 3.995, gauge: 1, icdGroup: "mavuika-ca2" },
          { offset: 7.45, label: "双駆輪・重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 3.995, gauge: 1, icdGroup: "mavuika-ca2" },
          { offset: 7.95, label: "双駆輪・重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 3.995, gauge: 1, icdGroup: "mavuika-ca2" },
          { offset: 8.95, label: "双駆輪・終撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 4.76, gauge: 1, icdGroup: "none" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "墜陽斬 (戦意200: 1376.6%)",
        kind: "burst",
        duration: 1.9,
        cooldown: 18,
        cdGroup: "burst",
        buffs: [
          {
            id: "mavuika-a4",
            label: "マーヴィカA4: 出場キャラ全ダメ+30%",
            target: "active",
            startOffset: 1.5,
            duration: 18,
            stats: { dmgBonus: { all: 30 } },
          },
        ],
        hits: [
          { offset: 1.75, label: "墜陽斬 (戦意200)", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 13.7664, gauge: 1, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== 嘉明 (炎 / 両手剣 / 本家最新: Q+踏雲献瑞×7 (溶解6+炎残し1) + C2攻撃20% + C4エネ+14 + C6率20/ダメ40) =====================
  gaming: {
    defaultMains: { sands: "em", goblet: "pyroDmg", circlet: "cd" },
    passive: ({ slot }) => ({
      atkPct: slot.constellation >= 2 ? 20 : 0, // C2: 超過回復時 攻撃力+20% (5s, 閑雲Q+C1で常時維持)
      dmgBonus: { plunge: 20 }, // A4: HP50%以上で踏雲献瑞ダメ+20%
      cr: slot.constellation >= 6 ? 20 : 0,
      cd: slot.constellation >= 6 ? 40 : 0,
    }),
    constellationEnergy: (cons) => (cons >= 4 ? 14 : 0), // C4: 踏雲献瑞命中ごとにエネルギー+2 (×7発)
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E落下",
        name: "瑞獣登楼・初手E+低空落下 (炎下地付与 + 炎粒子2)",
        kind: "skill",
        duration: 1.45,
        cooldown: 6,
        cdGroup: "skill",
        particles: [{ offset: 0.9, element: "pyro", count: 2 }],
        hits: [
          { offset: 0.9, label: "踏雲献瑞 (初手E落下)", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
        ],
      },
      q_6e: {
        id: "q_6e",
        shortLabel: "Q 7(E落下)",
        name: "燦炎金猊舞 + 踏雲献瑞×7 (本家最新Config: 爆発+溶解6連+7発目炎残し)",
        kind: "burst",
        duration: 13.0,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [
          { offset: 2.1, element: "pyro", count: 2 },
          { offset: 5.4, element: "pyro", count: 2 },
          { offset: 9.0, element: "pyro", count: 2 },
          { offset: 12.6, element: "pyro", count: 2 },
        ],
        hits: [
          // 本家最新 KQMsim Config (19.75s): Q激突 + 溶解6落下(plunge 1〜6) + 炎残し7発目(plunge 7, R2翠緑用)
          { offset: 0.70, label: "ウェンツァイ激突", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 6.6672, gauge: 1, icdGroup: "none" },
          { offset: 2.05, label: "踏雲献瑞 (1)", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
          { offset: 3.65, label: "踏雲献瑞 (2)", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
          { offset: 5.35, label: "踏雲献瑞 (3)", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
          { offset: 7.15, label: "踏雲献瑞 (4)", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
          { offset: 9.00, label: "踏雲献瑞 (5)", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
          { offset: 11.10, label: "踏雲献瑞 (6)", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
          { offset: 12.55, label: "踏雲献瑞 (7・炎残し)", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== 閑雲 (風 / 法器 / A4 落下実数加算最大9000 + A1落下会心率+6%) =====================
  xianyun: {
    defaultMains: { sands: "er", goblet: "atkPct", circlet: "atkPct" },
    subStatPriority: ["atkPct", "er", "cr", "cd"],
    comboOverrides: {
      ep: {
        id: "ep",
        shortLabel: "EP",
        name: "朝起鶴雲 (翠緑拡散 + 風粒子5)",
        kind: "skill",
        duration: 1.35,
        cooldown: 12,
        cdGroup: "skill",
        particles: [{ offset: 0.9, element: "anemo", count: 5 }],
        hits: [
          { offset: 0.95, label: "閑雲衝撃波", category: "plunge", element: "anemo", scaleStat: "atk", multiplier: 4.5, gauge: 1, icdGroup: "none" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "暮集竹星 (A4落下実数加算 最大+9000 & A1会心率+6%)",
        kind: "burst",
        duration: 1.65,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "xianyun-a4-plunge",
            label: "閑雲A4 仙力助推 (落下実数ダメ加算最大+9000)",
            target: "party",
            startOffset: 0.4,
            duration: 16,
            dynamic: ({ sourceStats, sourceSlot }) => {
              const isC2 = sourceSlot.constellation >= 2;
              const cap = isC2 ? 18000 : 9000;
              const ratio = isC2 ? 4.0 : 2.0;
              const flat = Math.min(cap, sourceStats.atk * ratio);
              return {
                flatDmg: { plunge: flat },
                cr: 6, // A1: 敵命中による落下会心率+4〜10%
              };
            },
          },
        ],
        hits: [
          { offset: 1.0, label: "暮集竹星", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 1.944, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "xianyun-starwicker",
            label: "竹星追撃",
            startOffset: 3.0,
            interval: 2.0,
            count: 6,
            hit: { label: "竹星", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 0.7056, gauge: 0, icdGroup: "none" },
          },
        ],
      },
    },
  },

  // ===================== ニコ (炎 / 法器 / Eチーム攻撃+600 + A1+300 = +900 ATK) =====================
  nicole: {
    defaultMains: { sands: "er", goblet: "atkPct", circlet: "atkPct" },
    subStatPriority: ["atkPct", "er", "cr", "cd"],
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "元素スキル (チーム攻撃力最大+900 & 炎粒子4)",
        kind: "skill",
        duration: 0.55,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 0.35, element: "pyro", count: 4 }],
        buffs: [
          {
            id: "nicole-atk-buff",
            label: "ニコE+A1: チーム攻撃力加算 (+最大900)",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats }) => ({
              atkFlat: Math.min(600, sourceStats.atk * 0.15) + 300,
            }),
          },
        ],
        hits: [
          { offset: 0.25, label: "ニコ E", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.4912, gauge: 1, icdGroup: "none" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (570.2% + 魔導投影追撃4発)",
        kind: "burst",
        duration: 1.5,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.9, label: "ニコ Q初撃", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 5.7024, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "nicole-proj",
            label: "ニコ投影追撃",
            startOffset: 2.2,
            interval: 3.0,
            count: 4,
            // nicole/burst.go L163: 投影180%×4 (魔導出場時のみ追加加算あり)
            hit: { label: "ニコ投影", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.8, gauge: 0, icdGroup: "none" },
          },
        ],
      },
    },
  },

  // ===================== シロネン (岩 / 片手剣 / E N2 敵全元素耐性-36%) =====================
  xilonen: {
    comboOverrides: {
      e_n2: {
        id: "e_n2",
        shortLabel: "E N2",
        name: "サンプル音源起動 (敵元素耐性-36% 15s + 岩粒子4)",
        kind: "skill",
        duration: 1.35,
        cooldown: 7,
        cdGroup: "skill",
        particles: [{ offset: 0.8, element: "geo", count: 4 }],
        buffs: [
          {
            id: "xilonen-res-shred",
            label: "シロネン サンプル音源 (耐性-36%)",
            target: "party",
            startOffset: 0.8,
            duration: 15,
            dynamic: ({ sourceSlot }) => ({
              resShred: { pyro: 36, hydro: 36, cryo: 36, electro: 36, geo: 36 },
              ...(sourceSlot.constellation >= 2
                ? { atkPct: 45, hpPct: 45, cd: 60 }
                : {}),
            }),
          },
        ],
        hits: [
          { offset: 0.4, label: "シロネン E", category: "skill", element: "geo", scaleStat: "def", multiplier: 3.22, gauge: 1, icdGroup: "none" },
          { offset: 0.85, label: "シロネン N1", category: "normal", element: "geo", scaleStat: "def", multiplier: 1.6, gauge: 1, icdGroup: "xilonen-na" },
          { offset: 1.15, label: "シロネン N2", category: "normal", element: "geo", scaleStat: "def", multiplier: 1.8, gauge: 1, icdGroup: "xilonen-na" },
        ],
      },
    },
  },

  // ===================== ヌヴィレット (水 / 法器 / A1重撃独立乗算1.6x + A4水ダメ+30%) =====================
  neuvillette: {
    passive: ({ partyElements, slot }) => {
      const distinctOther = new Set(
        (partyElements ?? []).filter((e) => e !== "hydro"),
      ).size;
      const stacks = Math.min(3, distinctOther + (slot.constellation >= 1 ? 1 : 0));
      const caMult = [1.0, 1.1, 1.25, 1.6][stacks] ?? 1.0;
      return {
        independentMult: { charged: caMult },
        dmgBonus: { hydro: 30 },
        cd: slot.constellation >= 2 ? 42 : 0,
      };
    },
    comboOverrides: {
      "3ca": {
        id: "3ca",
        shortLabel: "3CA",
        name: "重撃・衡平な裁量 ×3セット (計24ヒット, A1独立乗算1.6x)",
        kind: "charged",
        duration: 10.5,
        hits: [
          { offset: 0.5, label: "衡平な裁量 (1)", category: "charged", element: "hydro", scaleStat: "hp", multiplier: 0.1447, gauge: 1, icdGroup: "neuv-ca", hits: 8, hitInterval: 0.36 },
          { offset: 3.9, label: "衡平な裁量 (2)", category: "charged", element: "hydro", scaleStat: "hp", multiplier: 0.1447, gauge: 1, icdGroup: "neuv-ca", hits: 8, hitInterval: 0.36 },
          { offset: 7.3, label: "衡平な裁量 (3)", category: "charged", element: "hydro", scaleStat: "hp", multiplier: 0.1447, gauge: 1, icdGroup: "neuv-ca", hits: 8, hitInterval: 0.36 },
        ],
      },
      ca_q_e_ca: {
        id: "ca_q_e_ca",
        shortLabel: "CA Q E CA",
        name: "本家4CA前半: 重撃 → 爆発 → スキル → 重撃 (16ヒット + 爆発3ヒット + 水粒子4)",
        kind: "burst",
        duration: 9.8,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [{ offset: 5.5, element: "hydro", count: 4 }],
        hits: [
          { offset: 0.45, label: "衡平な裁量 (1)", category: "charged", element: "hydro", scaleStat: "hp", multiplier: 0.1447, gauge: 1, icdGroup: "neuv-ca", hits: 8, hitInterval: 0.36 },
          { offset: 3.9, label: "海よ、私は帰ってきた", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.4006, gauge: 2, icdGroup: "none" },
          { offset: 4.5, label: "激浪(1)", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.1639, gauge: 1, icdGroup: "none" },
          { offset: 4.9, label: "激浪(2)", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.1639, gauge: 1, icdGroup: "none" },
          { offset: 5.4, label: "涙よ、必ず報いよう", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.2316, gauge: 1, icdGroup: "none" },
          { offset: 6.3, label: "衡平な裁量 (2)", category: "charged", element: "hydro", scaleStat: "hp", multiplier: 0.1447, gauge: 1, icdGroup: "neuv-ca", hits: 8, hitInterval: 0.36 },
        ],
      },
      "2ca": {
        id: "2ca",
        shortLabel: "2CA",
        name: "本家4CA後半: 重撃・衡平な裁量 ×2セット (計16ヒット)",
        kind: "charged",
        duration: 7.0,
        hits: [
          { offset: 0.45, label: "衡平な裁量 (3)", category: "charged", element: "hydro", scaleStat: "hp", multiplier: 0.1447, gauge: 1, icdGroup: "neuv-ca", hits: 8, hitInterval: 0.36 },
          { offset: 3.85, label: "衡平な裁量 (4)", category: "charged", element: "hydro", scaleStat: "hp", multiplier: 0.1447, gauge: 1, icdGroup: "neuv-ca", hits: 8, hitInterval: 0.36 },
        ],
      },
    },
  },

  // ===================== 申鶴 (氷 / 長柄 / 氷翎 実数加算 82.2% ATK) =====================
  shenhe: {
    defaultMains: { sands: "atkPct", goblet: "atkPct", circlet: "atkPct" },
    subStatPriority: ["atkPct", "er", "cr", "cd"],
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "仰霊威召将役呪 (氷翎 82.2%ATK実数加算 + ダメ+15%)",
        kind: "skill",
        duration: 0.65,
        cooldown: 10,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "cryo", count: 3 }],
        buffs: [
          {
            id: "shenhe-icy-quill",
            label: "申鶴 氷翎 (氷実数ダメ加算 82.2%ATK)",
            target: "party",
            startOffset: 0.2,
            duration: 12,
            dynamic: ({ sourceStats }) => ({
              flatDmg: { cryo: sourceStats.atk * 0.8218 },
              dmgBonus: { skill: 15, burst: 15, normal: 15, charged: 15 },
            }),
          },
        ],
        hits: [
          { offset: 0.35, label: "仰霊威召将役呪", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 2.5056, gauge: 1, icdGroup: "none" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "神女遣霊真訣 (氷物理耐性-15% + 氷ダメ+15%)",
        kind: "burst",
        duration: 1.65,
        cooldown: 20,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "shenhe-q-shred",
            label: "申鶴Q (氷耐性-15% & 氷ダメ+15%)",
            target: "party",
            startOffset: 0.5,
            duration: 12,
            stats: { resShred: { cryo: 15, physical: 15 }, dmgBonus: { cryo: 15 } },
          },
        ],
        hits: [
          { offset: 0.8, label: "神女遣霊真訣", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 1.8144, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "shenhe-q-dot",
            label: "領域氷追撃",
            startOffset: 2.2,
            interval: 2.0,
            count: 6,
            hit: { label: "領域追撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 0.5962, gauge: 1, icdGroup: "shenhe-q" },
          },
        ],
      },
    },
  },

  // ===================== スクロース (風 / 法器 / 翠緑拡散 + A1/A4 チーム熟知+200超) =====================
  sucrose: {
    defaultMains: { sands: "em", goblet: "em", circlet: "em" },
    subStatPriority: ["em", "er", "cr", "cd"],
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "風霊作成・陸参零捌 (C1 2チャージ + 翠緑拡散 + チーム熟知+50+20%EM)",
        kind: "skill",
        duration: 0.65,
        cooldown: 7.5,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "anemo", count: 4 }],
        buffs: [
          {
            id: "sucrose-em-share",
            label: "スクロースA1+A4: チーム熟知配布 (+50 + 20%EM)",
            target: "party",
            startOffset: 0.25,
            duration: 10,
            dynamic: ({ sourceStats }) => ({
              em: 50 + Math.round(sourceStats.em * 0.2),
            }),
          },
        ],
        hits: [
          { offset: 0.35, label: "風霊作成", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 3.8016, gauge: 1, icdGroup: "none" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "禁・風霊作成・七五同構弐型 (翠緑拡散 + チーム熟知+50+20%EM)",
        kind: "burst",
        duration: 0.78,
        cooldown: 20,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "sucrose-em-share",
            label: "スクロースA1+A4: チーム熟知配布 (+50 + 20%EM)",
            target: "party",
            startOffset: 0.45,
            duration: 10,
            dynamic: ({ sourceStats }) => ({
              em: 50 + Math.round(sourceStats.em * 0.2),
            }),
          },
        ],
        hits: [
          { offset: 0.75, label: "風霊・初撃", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 2.664, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "sucrose-q-dot",
            label: "風霊継続拡散",
            startOffset: 2.5,
            interval: 2.0,
            count: 3,
            hit: { label: "風霊追撃", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 2.664, gauge: 1, icdGroup: "none" },
          },
        ],
      },
    },
  },

  // ===================== ドゥリン (炎 / 片手剣 / E固定エネ+33 + 白龍20連追撃 + A4 1.75x + 耐性-20〜35% / 黒龍増幅+70%) =====================
  durin: {
    passive: ({ partySlots, partyElements }) => {
      const hexIds = new Set(["durin", "nicole", "varka", "klee", "albedo", "mona", "fischl", "sucrose", "razor", "venti", "lohen", "prune"]);
      const hexCnt = partySlots.filter((s) => hexIds.has(s.charId)).length;
      const isBlackMode = (partyElements ?? []).includes("cryo") || (partyElements ?? []).includes("hydro");
      const ampBonus = isBlackMode ? (hexCnt >= 2 ? 70 : 40) : 0;
      return {
        reactionDmgBonus: ampBonus > 0 ? { melt: ampBonus, vaporize: ampBonus } : {},
      };
    },
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "元素スキル (エネルギー+33固定回復 + 炎粒子4)",
        kind: "skill",
        duration: 0.65,
        cooldown: 12,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "pyro", count: 4 }],
        flatEnergy: [{ offset: 0.4, amount: 33, target: "self" }],
        hits: [
          { offset: 0.35, label: "白炎スキル", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.9008, gauge: 1, icdGroup: "none" },
        ],
      },
      "2e": {
        id: "2e",
        shortLabel: "2E",
        name: "元素スキル×2 (白龍モード転換 + エネ+33 + 炎粒子4)",
        kind: "skill",
        duration: 1.3,
        cooldown: 12,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "pyro", count: 4 }],
        flatEnergy: [{ offset: 0.4, amount: 33, target: "self" }],
        hits: [
          { offset: 0.35, label: "白炎スキル 1段", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.9008, gauge: 1, icdGroup: "none" },
          { offset: 0.95, label: "白炎スキル 2段", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.9008, gauge: 1, icdGroup: "durin-e" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "白龍顕現 (20連炎追撃 + A4最大1.75x + A1炎/雷/風/岩/草耐性-30%)",
        kind: "burst",
        duration: 1.7,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "durin-a1-shred",
            label: "ドゥリンA1: 炎・雷・風・岩・草耐性ダウン (-25〜35%)",
            target: "party",
            startOffset: 1.0,
            duration: 20,
            dynamic: ({ partySlots }) => {
              const hexIds = new Set(["durin", "nicole", "varka", "klee", "albedo", "mona", "fischl", "sucrose", "razor", "venti"]);
              const hexCnt = partySlots.filter((s) => hexIds.has(s.charId)).length;
              const shred = hexCnt >= 2 ? 35 : 20;
              return { resShred: { pyro: shred, electro: shred, anemo: shred, geo: shred, dendro: shred } };
            },
          },
        ],
        hits: [
          { offset: 1.5, label: "白龍初撃", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 2.2, gauge: 1, icdGroup: "durin-q", hits: 3, hitInterval: 0.2 },
        ],
        offFields: [
          {
            id: "durin-white-dot-a4",
            label: "白龍追撃 (A4強化)",
            startOffset: 2.6,
            interval: 0.98,
            count: 10,
            hit: { label: "白龍の炎 (A4 1.75x)", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.7035, specialMult: 1.65, gauge: 1, icdGroup: "durin-white" },
          },
          {
            id: "durin-white-dot",
            label: "白龍追撃",
            startOffset: 12.4,
            interval: 0.98,
            count: 10,
            hit: { label: "白龍の炎", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.7035, gauge: 1, icdGroup: "durin-white" },
          },
        ],
      },
    },
  },

  // ===================== シュヴルーズ (炎 / 長柄 / 過負荷 炎雷耐性-40% + ATK+40% + C6ダメ+60%) =====================
  chevreuse: {
    comboOverrides: {
      he: {
        id: "he",
        shortLabel: "hE",
        name: "近迫阻止射撃・速 (炎雷耐性-40% + A4攻撃+40% + C6炎雷+60%)",
        kind: "skill",
        duration: 0.95,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.5, element: "pyro", count: 4 }],
        buffs: [
          {
            id: "chevreuse-overload",
            label: "シュヴルーズ A1耐性-40% & A4攻撃+40% & C6炎雷+60%",
            target: "party",
            startOffset: 0.2,
            duration: 18,
            dynamic: ({ sourceSlot, partyElements }) => {
              const onlyPyroElectro = (partyElements ?? []).every((e) => e === "pyro" || e === "electro");
              const res = onlyPyroElectro ? { pyro: 40, electro: 40 } : {};
              const c6 = sourceSlot.constellation >= 6 ? { pyro: 60, electro: 60 } : {};
              return { resShred: res, atkPct: 40, dmgBonus: c6 };
            },
          },
        ],
        hits: [
          { offset: 0.55, label: "マグナムブレット", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 5.08, gauge: 1, icdGroup: "none" },
        ],
      },
      "3he": {
        id: "3he",
        shortLabel: "3hE",
        name: "C4 近迫阻止射撃・速 ×3 (マグナム1発 + 長押し2発 + 炎雷バフ)",
        kind: "skill",
        duration: 1.5,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "pyro", count: 4 }],
        buffs: [
          {
            id: "chevreuse-overload",
            label: "シュヴルーズ A1耐性-40% & A4攻撃+40% & C6炎雷+60%",
            target: "party",
            startOffset: 0.2,
            duration: 18,
            dynamic: ({ sourceSlot, partyElements }) => {
              const onlyPyroElectro = (partyElements ?? []).every((e) => e === "pyro" || e === "electro");
              const res = onlyPyroElectro ? { pyro: 40, electro: 40 } : {};
              const c6 = sourceSlot.constellation >= 6 ? { pyro: 60, electro: 60 } : {};
              return { resShred: res, atkPct: 40, dmgBonus: c6 };
            },
          },
        ],
        hits: [
          { offset: 0.35, label: "マグナムブレット", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 5.08, gauge: 1, icdGroup: "none" },
          { offset: 0.85, label: "近迫阻止射撃 (2発目)", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.398, gauge: 1, icdGroup: "none" },
          { offset: 1.32, label: "近迫阻止射撃 (3発目)", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.398, gauge: 1, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== フィッシュル (雷 / 弓 / オズ12連 + A4断罪の雷影 + 魔導2人: 攻撃+45% & 熟知+180) =====================
  fischl: {
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "夜巡りの翼 (オズ12連 + A4落雷80%×10 + 魔導2人バフ)",
        kind: "skill",
        duration: 0.55,
        cooldown: 12,
        cdGroup: "skill",
        buffs: [
          {
            id: "fischl-hexerei-buff",
            label: "フィッシュル魔導共鳴 (過負荷攻撃+22.5〜45% / 感電熟知+90〜180)",
            target: "active",
            startOffset: 0.3,
            duration: 14,
            dynamic: ({ sourceSlot, partySlots, partyElements }) => {
              const hexIds = new Set(["durin", "nicole", "varka", "klee", "albedo", "mona", "fischl", "sucrose", "razor", "venti", "lohen", "prune"]);
              const hexCnt = partySlots.filter((s) => hexIds.has(s.charId)).length;
              if (hexCnt < 2) return {};
              const mult = sourceSlot.constellation >= 6 ? 2.0 : 1.0;
              const hasPyro = (partyElements ?? []).includes("pyro");
              const hasHydro = (partyElements ?? []).includes("hydro");
              return {
                atkPct: hasPyro ? 22.5 * mult : 0,
                em: hasHydro ? 90 * mult : 0,
              };
            },
          },
        ],
        hits: [
          { offset: 0.3, label: "オズ召喚", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.0772, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "fischl-oz",
            label: "オズ連撃",
            startOffset: 1.0,
            interval: 1.0,
            count: 12,
            particlePerTick: { element: "electro", count: 0.67 },
            hit: { label: "オズ攻撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.5984, gauge: 1, icdGroup: "fischl-oz" },
          },
          {
            id: "fischl-a4",
            label: "A4 断罪の雷影",
            startOffset: 1.4,
            interval: 1.2,
            count: 10,
            hit: { label: "断罪の雷影 (A4)", category: "skill", element: "electro", scaleStat: "atk", multiplier: 0.8, gauge: 1, icdGroup: "none" },
          },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "至夜の幻現 (オズ再召喚 + A4断罪の雷影 + 魔導共鳴バフ)",
        kind: "burst",
        duration: 1.05,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "fischl-hexerei-buff",
            label: "フィッシュル魔導共鳴 (過負荷攻撃+22.5〜45% / 感電熟知+90〜180)",
            target: "active",
            startOffset: 0.4,
            duration: 14,
            dynamic: ({ sourceSlot, partySlots, partyElements }) => {
              const hexIds = new Set(["durin", "nicole", "varka", "klee", "albedo", "mona", "fischl", "sucrose", "razor", "venti", "lohen", "prune"]);
              const hexCnt = partySlots.filter((s) => hexIds.has(s.charId)).length;
              if (hexCnt < 2) return {};
              const mult = sourceSlot.constellation >= 6 ? 2.0 : 1.0;
              const hasPyro = (partyElements ?? []).includes("pyro");
              const hasHydro = (partyElements ?? []).includes("hydro");
              return {
                atkPct: hasPyro ? 22.5 * mult : 0,
                em: hasHydro ? 90 * mult : 0,
              };
            },
          },
        ],
        hits: [
          { offset: 0.4, label: "至夜の幻現・落雷", category: "burst", element: "electro", scaleStat: "atk", multiplier: 3.744, gauge: 2, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "fischl-oz",
            label: "オズ連撃 (Q召喚)",
            startOffset: 1.1,
            interval: 1.0,
            count: 12,
            particlePerTick: { element: "electro", count: 0.67 },
            hit: { label: "オズ攻撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.5984, gauge: 1, icdGroup: "fischl-oz" },
          },
          {
            id: "fischl-a4",
            label: "A4 断罪の雷影",
            startOffset: 1.5,
            interval: 1.2,
            count: 10,
            hit: { label: "断罪の雷影 (A4)", category: "skill", element: "electro", scaleStat: "atk", multiplier: 0.8, gauge: 1, icdGroup: "none" },
          },
        ],
      },
    },
  },

  // ===================== ファルザン (風 / 弓 / Q風耐性-30% & 風ダメ+32.4% & C6風会心ダメ+40%) =====================
  faruzan: {
    comboOverrides: {
      q: {
        id: "q",
        shortLabel: "Q",
        name: "搏風秘道 (風耐性-30% + 風ダメ+32.4% + C6会心ダメ+40% & サイクロン風粒子6)",
        kind: "burst",
        duration: 1.45,
        cooldown: 20,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [
          { offset: 3.0, element: "anemo", count: 2 },
          { offset: 8.5, element: "anemo", count: 2 },
          { offset: 14.0, element: "anemo", count: 2 },
        ],
        buffs: [
          {
            id: "faruzan-q-buff",
            label: "ファルザンQ (風耐性-30% & 風ダメ+32.4% & C6会心ダメ+40%)",
            target: "party",
            startOffset: 0.5,
            duration: 18,
            dynamic: ({ sourceSlot, sourceStats }) => ({
              resShred: { anemo: 30 },
              dmgBonus: { anemo: 32.4 },
              cd: sourceSlot.constellation >= 6 ? 40 : 0,
              flatDmg: { anemo: sourceStats.baseAtk * 0.32 },
            }),
          },
        ],
        hits: [
          { offset: 0.8, label: "搏風秘道", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 6.7968, gauge: 2, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "faruzan-c6-cyclone",
            label: "C6 サイクロン",
            startOffset: 3.0,
            interval: 3.0,
            count: 5,
            hit: { label: "サイクロン (C6)", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 1.944, gauge: 1, icdGroup: "none" },
          },
        ],
      },
    },
  },

  // ===================== モナ (水 / 法器 / Q星異 全ダメ+60% & 魔導延長14s・蒸発+15% & C2熟知+80 & C4率15/ダメ15) =====================
  mona: {
    comboOverrides: {
      q: {
        id: "q",
        shortLabel: "Q",
        name: "星命定軌 (星異+60% 魔導延長14s / C2熟知+80 / C4率+15%ダメ+15%)",
        kind: "burst",
        duration: 1.85,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "mona-omen",
            label: "モナQ 星異+60% & 魔導強化 (延長14s・蒸発+15%) & C2/C4",
            target: "party",
            startOffset: 1.2,
            duration: 14,
            dynamic: ({ sourceSlot, partySlots }) => {
              const hexIds = new Set(["durin", "nicole", "varka", "klee", "albedo", "mona", "fischl", "sucrose", "razor", "venti", "lohen", "prune"]);
              const isHex = partySlots.filter((s) => hexIds.has(s.charId)).length >= 2;
              return {
                dmgBonus: { all: 60 },
                cr: sourceSlot.constellation >= 4 ? 15 : 0,
                cd: sourceSlot.constellation >= 4 && isHex ? 15 : 0,
                em: sourceSlot.constellation >= 2 ? 80 : 0,
                reactionDmgBonus: {
                  vaporize: (sourceSlot.constellation >= 1 ? 15 : 0) + (isHex ? 15 : 0),
                  electroCharged: sourceSlot.constellation >= 1 ? 15 : 0,
                  swirl: sourceSlot.constellation >= 1 ? 15 : 0,
                },
              };
            },
          },
        ],
        hits: [
          { offset: 1.5, label: "星異破裂", category: "burst", element: "hydro", scaleStat: "atk", multiplier: 7.9632, gauge: 1, icdGroup: "none" },
        ],
      },
      n1c: {
        id: "n1c",
        shortLabel: "N1C",
        name: "通常1 + 重撃 (ムアラニPT本家途中差し込み: 魔導星異延長)",
        kind: "charged",
        duration: 1.15,
        hits: [
          { offset: 0.25, label: "モナ通常1", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.677, gauge: 1, icdGroup: "mona-na" },
          { offset: 0.85, label: "モナ重撃", category: "charged", element: "hydro", scaleStat: "atk", multiplier: 2.695, gauge: 1, icdGroup: "none" },
        ],
      },
    },
  },
};

export const ALL_CHARACTER_OVERRIDES: Record<string, CharacterOverride> = {
  ...CHARACTER_OVERRIDES,
  ...REACTION_CHARACTER_OVERRIDES,
  ...DPS_CHARACTER_OVERRIDES,
};

export function applyCharacterOverrides(chars: CharacterDef[]): CharacterDef[] {
  return chars.map((ch) => {
    const ov = ALL_CHARACTER_OVERRIDES[ch.id];
    const kqmDur = KQMSIM_ACTION_DURATIONS[ch.id];
    let combos = ch.combos;
    if (ov?.comboOverrides) {
      const existingIds = new Set(ch.combos.map((c) => c.id));
      combos = ch.combos.map((c) => ov.comboOverrides![c.id] ?? c);
      for (const [cid, cdef] of Object.entries(ov.comboOverrides)) {
        if (!existingIds.has(cid)) {
          combos.push(cdef);
        }
      }
    }
    // kqmsim-develop 公式のフレーム時間（単発E/Q + 複合コンボ実フレーム）を同期
    const kqmCombos = KQMSIM_COMBO_DURATIONS[ch.id];
    if (kqmDur || kqmCombos) {
      combos = combos.map((c) => {
        if (kqmCombos?.[c.id] != null) {
          return { ...c, duration: kqmCombos[c.id] };
        }
        if (kqmDur) {
          if (c.id === "e" && c.kind === "skill" && kqmDur.skill && c.duration < kqmDur.skill && c.duration < 1.3) {
            return { ...c, duration: kqmDur.skill };
          }
          if ((c.id === "q" || c.id === "q_swirl") && c.kind === "burst" && kqmDur.burst && c.duration < kqmDur.burst && c.duration < 2.6) {
            return { ...c, duration: kqmDur.burst };
          }
        }
        return c;
      });
    }
    return {
      ...ch,
      ...(ov?.passive ? { passive: ov.passive } : {}),
      ...(ov?.constellationEnergy ? { constellationEnergy: ov.constellationEnergy } : {}),
      ...(ov?.defaultMains ? { defaultMains: ov.defaultMains } : {}),
      ...(ov?.subStatPriority ? { subStatPriority: ov.subStatPriority } : {}),
      combos,
    };
  });
}
