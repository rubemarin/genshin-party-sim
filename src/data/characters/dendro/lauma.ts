import type { CharacterDef } from "../../../types/sim";

/**
 * ラウマ (Lauma) ★5 草 / 法器
 * LUNABASE 仕様準拠 (Lv90 / 天賦Lv10):
 * - 通常攻撃「森を巡る旅」: 60.66% / 57.25% / 80.09% (草, 1U, 3hit/2.5s) / 重撃「召霊の祈り」232.27% (草, 1U)
 * - 元素スキル「聖言のルノ・永夜の眠り」(CT12s, 霜林の聖域15s, 草/水耐性-25% 10s):
 *   - 一回押し: 218.88% 草スキル (1U)
 *   - 長押し: 草露最大3滴消費 → 1段 284.54% 草スキル(1U) + 2段 消費草露数×273.6% EM 月開花 + 詠月獲得(15s)
 *   - 霜林の聖域: 2s毎×8回 (172.8% ATK + 345.6% EM, 1U) / 粒子: 3.3s CDで平均1.33個×4 ≈ 5.33個
 * - 元素爆発「聖言のルノ・月の心」(CT15s, エネ60):
 *   - 蒼の讃歌 18層獲得 (15s) + 詠月全消費(1層につき+6層, 最大36層)
 *   - 開花/超開花/烈開花 +499.97% EM (+C2: +500% EM) / 月開花 +400.03% EM (+C2: +400% EM)
 * - A1(霜夜に捧ぐ光, E後20s): 初照→開花系会心15/100固定 / 満照→月開花CR+10%・CD+20%
 * - A4(甘泉に捧ぐ禊): EM1毎スキルダメ+0.04% (最大+32%)
 * - 月兆祝福(千響の恩寵): EM1毎チーム月開花基礎ダメ+0.0175% (最大+14%)
 * - C1〜C6: エンジン側 laumaState で動的適用
 */
export const lauma: CharacterDef = {
  id: "lauma",
  name: "ラウマ",
  enName: "Lauma",
  element: "dendro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/lauma.png",
  energyCost: 60,
  base: {
    hp: 10653.94,
    atk: 254.96,
    def: 668.64,
    em: 0,
  },
  ascension: {
    em: 115.2,
  },
  defaultWeaponId: "etherlightspindlelute",
  defaultArtifactId: "deepwoodmemories",
  defaultMains: { sands: "em", goblet: "em", circlet: "em" },
  subStatPriority: ["em", "er", "cr", "cd"],
  passive: () => ({
    // 月兆祝福・A1・A4・C1〜C6 はすべてエンジン側 laumaState で動的適用
  }),
  constellationEnergy: (cons, rotDur) =>
    cons >= 4 ? Math.min(3, Math.max(1, Math.floor(Math.min(15, rotDur) / 5))) * 4 : 0, // C4: 聖域命中5s毎+4(最大3回=+12)
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "聖言のルノ・一回押し (218.88% + 霜林の聖域15s + 草/水耐性-25% + 草粒子5.3)",
      kind: "skill",
      duration: 0.6,
      cooldown: 12,
      cdGroup: "skill",
      particles: [
        { offset: 1.1, element: "dendro", count: 1.33 },
        { offset: 4.5, element: "dendro", count: 1.33 },
        { offset: 8.0, element: "dendro", count: 1.33 },
        { offset: 11.5, element: "dendro", count: 1.34 },
      ],
      hits: [
        { offset: 0.267, label: "霜林一回押し", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 2.1888, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "lauma-sanctuary",
          label: "霜林の聖域",
          startOffset: 1.03,
          interval: 1.95,
          count: 8,
          hit: { label: "霜林追撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.728, emMultiplier: 3.456, gauge: 1, icdGroup: "none" },
        },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "聖言のルノ・長押し (草露消費×273.6%EM月開花 + 詠月 + 霜林の聖域 + 草/水耐性-25%)",
      kind: "skill",
      duration: 0.933,
      cooldown: 12,
      cdGroup: "skill",
      particles: [
        { offset: 1.1, element: "dendro", count: 1.33 },
        { offset: 4.5, element: "dendro", count: 1.33 },
        { offset: 8.0, element: "dendro", count: 1.33 },
        { offset: 11.5, element: "dendro", count: 1.34 },
      ],
      hits: [
        { offset: 0.75, label: "霜林長押し初撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 2.8454, gauge: 1, icdGroup: "none" },
        { offset: 0.8, label: "霜林長押し月開花", category: "lunar", element: "dendro", scaleStat: "em", multiplier: 2.736, gauge: 0, icdGroup: "none", lunarType: "bloom" },
      ],
      offFields: [
        {
          id: "lauma-sanctuary",
          label: "霜林の聖域",
          startOffset: 1.03,
          interval: 1.95,
          count: 8,
          hit: { label: "霜林追撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.728, emMultiplier: 3.456, gauge: 1, icdGroup: "none" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "聖言のルノ・月の心 (蒼の讃歌18層 + 詠月×6層: 開花+500%EM / 月開花+400%EM)",
      kind: "burst",
      duration: 1.817,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.5, label: "ラウマ爆発・蒼の讃歌", category: "burst", element: "dendro", scaleStat: "em", multiplier: 0, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "召霊の祈り (232.27% 草重撃)",
      kind: "charged",
      duration: 1.133,
      hits: [
        { offset: 1.217, label: "召霊の祈り", category: "charged", element: "dendro", scaleStat: "atk", multiplier: 2.3227, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "nx",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜3段・上限超過時は自動で3 / C6蒼の讃歌時は月開花150%EM)",
      kind: "normal",
      duration: 0.483,
      hits: [
        { offset: 0.233, label: "通常1段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.6066, gauge: 1, icdGroup: "normal" },
      ],
      normalSequence: [
        {
          stepDuration: 0.483,
          hits: [{ offset: 0.233, label: "通常1段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.6066, gauge: 1, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.55,
          hits: [{ offset: 0.183, label: "通常2段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.5725, gauge: 1, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.633,
          hits: [{ offset: 0.267, label: "通常3段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.8009, gauge: 1, icdGroup: "normal" }],
        },
      ],
    },
  ],
};
