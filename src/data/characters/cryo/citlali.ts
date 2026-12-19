import type { CharacterDef } from "../../../types/sim";

/**
 * シトラリ (Citlali) ★5 氷 / 法器
 * LUNABASE 仕様準拠 (Lv90 / 天賦Lv10):
 * - 通常攻撃「憑霊影縛」: 78.13% / 69.86% / 96.79% (氷) / 重撃 178.56% (氷)
 * - 元素スキル「霜暁の黒星」(CT16s, シールド20s: 1036.8%EM+3050.92, イツパパ20s):
 *   - 初撃 131.33% / 霜落の嵐 30.64% + A4 90%EM (1s毎, 2s毎1U氷付着) / 氷粒子5
 * - 元素爆発「諸曜の令」(CT15s, エネ60): 氷晶の嵐 967.68% + A4 1200%EM (2U) + 憑霊のスカル 241.92% (1U)
 * - A1(五重天の寒雨): イツパパ存在中、凍結/溶解後12s 炎・水耐性-20% (C2: -40%)
 * - A4(白燧蝶の星衣): 霜落の嵐+90%EM / 氷晶の嵐+1200%EM
 * - C1〜C6: エンジン側 citlaliState で動的適用 (C2本人EM+125は常時パッシブ, C4エネ+16は constellationEnergy)
 */
export const citlali: CharacterDef = {
  id: "citlali",
  name: "シトラリ",
  enName: "Citlali",
  element: "cryo",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/citlali.png",
  energyCost: 60,
  base: {
    hp: 11633.62,
    atk: 126.76,
    def: 763.17,
    em: 0,
  },
  ascension: {
    em: 115.2,
  },
  defaultWeaponId: "starcallerswatch",
  defaultArtifactId: "scrolloftheheroofcindercity",
  defaultMains: { sands: "em", goblet: "em", circlet: "em" },
  subStatPriority: ["em", "er", "cr", "cd"],
  passive: ({ slot }) => ({
    // C2: シトラリ自身の元素熟知+125 (その他 A1/C1/C2出場EM+250/C3/C4/C5/C6 はエンジン側 citlaliState で動的適用)
    ...(slot.constellation >= 2 ? { em: 125 } : {}),
  }),
  constellationEnergy: (cons) => (cons >= 4 ? 16 : 0), // C4: 憑霊のスカル・黒星 8s毎+8 (×2回=+16)
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "霜暁の黒星 (シールド20s + 2s毎1U氷付着 + A1炎水耐性-20% + 氷粒子5)",
      kind: "skill",
      duration: 0.68,
      cooldown: 16,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "cryo", count: 5 }],
      buffs: [],
      hits: [
        { offset: 0.35, label: "黒曜のツィツィミトル", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.3133, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        // イツパパ: 1.0s毎攻撃、2.0s毎1U氷付着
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
    {
      id: "q",
      shortLabel: "Q",
      name: "諸曜の令 (氷嵐967.68%+1200%EM + 憑霊のスカル241.92%)",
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
    {
      id: "n1",
      shortLabel: "N1",
      name: "通常1段 (78.13% 氷)",
      kind: "normal",
      duration: 0.35,
      hits: [
        { offset: 0.2, label: "シトラリ通常1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.7813, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n2",
      shortLabel: "N2",
      name: "通常2段 (78.13% + 69.86% 氷)",
      kind: "normal",
      duration: 0.65,
      hits: [
        { offset: 0.25, label: "シトラリ通常1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.7813, gauge: 1, icdGroup: "citlali-na" },
        { offset: 0.55, label: "シトラリ通常2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.6986, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "重撃 (178.56% 氷)",
      kind: "charged",
      duration: 0.85,
      hits: [
        { offset: 0.45, label: "重撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.7856, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "nx",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜3段・上限超過時は自動で3)",
      kind: "normal",
      duration: 0.38,
      hits: [
        { offset: 0.22, label: "通常1段", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.7813, gauge: 1, icdGroup: "normal" },
      ],
      normalSequence: [
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.22, label: "通常1段", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.7813, gauge: 1, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.22, label: "通常2段", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.6986, gauge: 1, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.28, label: "通常3段", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.9679, gauge: 1, icdGroup: "normal" }],
        },
      ],
    },
  ],
};
