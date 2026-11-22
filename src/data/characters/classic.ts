import type { CharacterDef } from "../../types/sim";

export const CLASSIC_CHARACTERS: CharacterDef[] = [
  // ===================== 八重神子 (雷 / 法器) =====================
  {
    id: "yaemiko",
    name: "八重神子",
    enName: "Yae Miko",
    element: "electro",
    weaponType: "catalyst",
    rarity: 5,
    icon: "assets/characters/yaemiko.webp",
    energyCost: 90,
    base: { hp: 10372.29, atk: 339.63, def: 568.73, em: 0 },
    ascension: { cr: 19.2 },
    defaultWeaponId: "kaguras_verity",
    defaultArtifactId: "golden_troupe",
    defaultMains: { sands: "atkPct", goblet: "electroDmg", circlet: "cd" },
    subStatPriority: ["cr", "cd", "atkPct", "em"],
    constellationEnergy: (cons) => (cons >= 1 ? 24 : 0),
    passive: ({ stats, slot }) => {
      // A4: 熟知1につき殺生櫻ダメ+0.15%
      const skillBonus = Number((stats.em * 0.15).toFixed(2));
      const c4Electro = slot.constellation >= 4 ? 20 : 0;
      const c6DefShred = slot.constellation >= 6 ? 60 : 0;
      return {
        dmgBonus: { skill: skillBonus, electro: c4Electro },
        defShred: c6DefShred,
      };
    },
    combos: [
      {
        id: "3e",
        shortLabel: "3E",
        name: "殺生櫻 ×3 設置 (14秒間 継続雷追撃)",
        kind: "skill",
        duration: 1.55,
        cooldown: 9,
        cdGroup: "skill",
        particles: [
          { offset: 1.6, element: "electro", count: 1 },
          { offset: 4.5, element: "electro", count: 1 },
          { offset: 7.5, element: "electro", count: 1 },
          { offset: 10.5, element: "electro", count: 1 },
          { offset: 13.5, element: "electro", count: 1 },
        ],
        buffs: [
          {
            id: "yae-c4-electro",
            label: "八重神子 チームバフ (C4雷ダメ+20%)",
            target: "party",
            startOffset: 0.4,
            duration: 14,
            dynamic: ({ sourceSlot }) => ({
              dmgBonus: sourceSlot.constellation >= 4 ? { electro: 20 } : {},
            }),
          },
        ],
        hits: [],
        offFields: [
          {
            id: "yae-totems",
            label: "殺生櫻",
            startOffset: 1.2,
            interval: 0.95,
            count: 15,
            hit: {
              label: "殺生櫻 Lv3",
              category: "skill",
              element: "electro",
              scaleStat: "atk",
              multiplier: 1.7064,
              gauge: 1,
              icdGroup: "yae-skill",
            },
          },
        ],
      },
      {
        id: "q",
        shortLabel: "Q",
        name: "大密法・天狐顕現 (初撃 + 天狐雷霆×3)",
        kind: "burst",
        duration: 1.85,
        cooldown: 22,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          {
            offset: 1.0,
            label: "爆発初撃",
            category: "burst",
            element: "electro",
            scaleStat: "atk",
            multiplier: 4.68,
            gauge: 1,
            icdGroup: "none",
          },
          {
            offset: 1.35,
            label: "天狐雷霆",
            category: "burst",
            element: "electro",
            scaleStat: "atk",
            multiplier: 6.009,
            gauge: 1,
            icdGroup: "none",
            hits: 3,
            hitInterval: 0.35,
          },
        ],
      },
    ],
  },

  // ===================== ナヒーダ (草 / 法器) =====================
  {
    id: "nahida",
    name: "ナヒーダ",
    enName: "Nahida",
    element: "dendro",
    weaponType: "catalyst",
    rarity: 5,
    icon: "assets/characters/nahida.webp",
    energyCost: 50,
    base: { hp: 10360.04, atk: 298.97, def: 630.21, em: 0 },
    ascension: { em: 115.2 },
    defaultWeaponId: "a_thousand_floating_dreams",
    defaultArtifactId: "deepwood_memories",
    defaultMains: { sands: "em", goblet: "dendroDmg", circlet: "cr" },
    subStatPriority: ["cr", "cd", "em", "atkPct"],
    passive: ({ stats, slot }) => {
      // A4: 熟知200超過分、1につき滅浄三業ダメ+0.1%(最大80%)・会心率+0.03%(最大24%)
      const over = Math.max(0, stats.em - 200);
      const dmg = Math.min(80, over * 0.1);
      const cr = Math.min(24, over * 0.03);
      return {
        dmgBonus: { skill: dmg },
        cr,
        defShred: slot.constellation >= 2 ? 30 : 0,
      };
    },
    combos: [
      {
        id: "e",
        shortLabel: "E",
        name: "所聞遍計 (蘊種印 + 滅浄三業 2.5秒毎追撃)",
        kind: "skill",
        duration: 0.75,
        cooldown: 6,
        cdGroup: "skill",
        particles: [
          { offset: 2.5, element: "dendro", count: 3 },
          { offset: 9.5, element: "dendro", count: 3 },
          { offset: 16.5, element: "dendro", count: 3 },
        ],
        buffs: [
          {
            id: "nahida-seed",
            label: "ナヒーダ 蘊種印 (反応トリガー 2.5s ICD 滅浄三業 1.5U草)",
            target: "self",
            startOffset: 0.35,
            duration: 25,
            stats: {},
          },
        ],
        hits: [
          {
            offset: 0.35,
            label: "スキル長押し",
            category: "skill",
            element: "dendro",
            scaleStat: "atk",
            multiplier: 2.347,
            gauge: 1,
            icdGroup: "none",
          },
        ],
        offFields: [],
      },
      {
        id: "e_ca",
        shortLabel: "E CA",
        name: "所聞遍計 + 重撃 (蘊種印25s + 反応トリガー滅浄三業 + 重撃草付着)",
        kind: "skill",
        duration: 1.25,
        cooldown: 6,
        cdGroup: "skill",
        particles: [
          { offset: 2.5, element: "dendro", count: 3 },
          { offset: 9.5, element: "dendro", count: 3 },
          { offset: 16.5, element: "dendro", count: 3 },
        ],
        buffs: [
          {
            id: "nahida-seed",
            label: "ナヒーダ 蘊種印 (反応トリガー 2.5s ICD 滅浄三業 1.5U草)",
            target: "self",
            startOffset: 0.35,
            duration: 25,
            stats: {},
          },
        ],
        hits: [
          {
            offset: 0.35,
            label: "スキル長押し",
            category: "skill",
            element: "dendro",
            scaleStat: "atk",
            multiplier: 2.347,
            gauge: 1,
            icdGroup: "none",
          },
          {
            offset: 1.0,
            label: "重撃",
            category: "charged",
            element: "dendro",
            scaleStat: "atk",
            multiplier: 2.376,
            gauge: 1,
            icdGroup: "none",
          },
        ],
        offFields: [],
      },
      {
        id: "q",
        shortLabel: "Q",
        name: "心景幻成 (出場キャラ熟知最大+250)",
        kind: "burst",
        duration: 1.65,
        cooldown: 13.5,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "nahida-q-em",
            label: "ナヒーダQ: 熟知バフ (+250)",
            target: "party",
            startOffset: 0.8,
            duration: 18,
            dynamic: ({ sourceStats, sourceSlot }) => ({
              em: Math.min(250, Math.round(sourceStats.em * 0.25)),
              defShred: sourceSlot.constellation >= 2 ? 30 : 0,
            }),
          },
        ],
        hits: [],
      },
      {
        id: "n3c",
        shortLabel: "N3C",
        name: "通常3段 + 重撃 (草付着)",
        kind: "normal",
        duration: 2.1,
        hits: [
          { offset: 0.3, label: "通常1", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.725, gauge: 1 },
          { offset: 0.75, label: "通常2", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.666, gauge: 1 },
          { offset: 1.2, label: "通常3", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.826, gauge: 1 },
          { offset: 1.8, label: "重撃", category: "charged", element: "dendro", scaleStat: "atk", multiplier: 2.376, gauge: 1, icdGroup: "none" },
        ],
      },
    ],
  },

  // ===================== 行秋 (水 / 片手剣) =====================
  {
    id: "xingqiu",
    name: "行秋",
    enName: "Xingqiu",
    element: "hydro",
    weaponType: "sword",
    rarity: 4,
    icon: "assets/characters/xingqiu.webp",
    energyCost: 80,
    base: { hp: 10222.42, atk: 201.78, def: 757.6, em: 0 },
    ascension: { atkPct: 24 },
    defaultWeaponId: "sacrificial_sword",
    defaultArtifactId: "emblem_of_severed_fate",
    defaultMains: { sands: "atkPct", goblet: "hydroDmg", circlet: "cr" },
    subStatPriority: ["cr", "cd", "atkPct", "er"],
    constellationEnergy: (cons) => (cons >= 6 ? 15 : 0),
    passive: () => ({ dmgBonus: { hydro: 20 } }),
    combos: [
      {
        id: "e",
        shortLabel: "E",
        name: "画雨籠山 (2段斬り + 水粒子5)",
        kind: "skill",
        duration: 1.05,
        cooldown: 21,
        cdGroup: "skill",
        particles: [{ offset: 0.5, element: "hydro", count: 5 }],
        hits: [
          { offset: 0.25, label: "スキル1段", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 3.57, gauge: 1, icdGroup: "none" },
          { offset: 0.6, label: "スキル2段", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 4.06, gauge: 1, icdGroup: "none" },
        ],
      },
      {
        id: "q",
        shortLabel: "Q",
        name: "裁雨留虹 (18秒 剣雨追撃 + 水耐性-15%)",
        kind: "burst",
        duration: 0.95,
        cooldown: 20,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "xq-c2-res",
            label: "行秋C2: 水耐性-15%",
            target: "party",
            startOffset: 0.8,
            duration: 18,
            dynamic: ({ sourceSlot }) =>
              sourceSlot.constellation >= 2 ? { resShred: { hydro: 15 } } : {},
          },
        ],
        hits: [],
        offFields: [
          {
            id: "xq-rainswords",
            label: "剣雨追撃",
            startOffset: 1.2,
            interval: 1.05,
            count: 15,
            hit: {
              label: "剣雨 (×3.3本平均)",
              category: "burst",
              element: "hydro",
              scaleStat: "atk",
              multiplier: 1.153 * 3.3,
              gauge: 1,
              icdGroup: "xq-burst",
            },
          },
        ],
      },
    ],
  },

  // ===================== 夜蘭 (水 / 弓) =====================
  {
    id: "yelan",
    name: "夜蘭",
    enName: "Yelan",
    element: "hydro",
    weaponType: "bow",
    rarity: 5,
    icon: "assets/characters/yelan.webp",
    energyCost: 70,
    base: { hp: 14450.17, atk: 243.96, def: 547.98, em: 0 },
    ascension: { cr: 19.2 },
    defaultWeaponId: "aqua_simulacra",
    defaultArtifactId: "emblem_of_severed_fate",
    defaultMains: { sands: "hpPct", goblet: "hydroDmg", circlet: "cr" },
    subStatPriority: ["cr", "cd", "hpPct", "er"],
    passive: ({ partySlots }) => {
      // A1: 元素種数に応じてHP+6/12/18/30%
      const bonus = partySlots.length >= 4 ? 18 : 12;
      return { hpPct: bonus };
    },
    combos: [
      {
        id: "e",
        shortLabel: "E",
        name: "絡み合う命の糸 (HP参照 + 水粒子4)",
        kind: "skill",
        duration: 0.85,
        cooldown: 10,
        cdGroup: "skill",
        particles: [{ offset: 0.55, element: "hydro", count: 4 }],
        hits: [
          {
            offset: 0.5,
            label: "命の糸",
            category: "skill",
            element: "hydro",
            scaleStat: "hp",
            multiplier: 0.407,
            gauge: 1,
            icdGroup: "none",
          },
        ],
      },
      {
        id: "q",
        shortLabel: "Q",
        name: "淵図玲瓏骰 (15秒 水追撃 + 出場ダメバフ平均+25%)",
        kind: "burst",
        duration: 1.5,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "yelan-a4",
            label: "夜蘭A4: 出場キャラダメバフ (+28%平均)",
            target: "party",
            startOffset: 1.0,
            duration: 15,
            stats: { dmgBonus: { all: 28 } },
          },
        ],
        hits: [
          {
            offset: 1.0,
            label: "爆発初撃",
            category: "burst",
            element: "hydro",
            scaleStat: "hp",
            multiplier: 0.1315,
            gauge: 2,
            icdGroup: "none",
          },
        ],
        offFields: [
          {
            id: "yelan-dice",
            label: "玲瓏骰追撃",
            startOffset: 1.6,
            interval: 1.05,
            count: 13,
            hit: {
              label: "玲瓏骰 (×3本)",
              category: "burst",
              element: "hydro",
              scaleStat: "hp",
              multiplier: 0.0877 * 3,
              gauge: 1,
              icdGroup: "yelan-q",
            },
          },
        ],
      },
    ],
  },

  // ===================== 雷電将軍 (雷 / 長柄武器) =====================
  {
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
    defaultWeaponId: "engulfing_lightning",
    defaultArtifactId: "emblem_of_severed_fate",
    defaultMains: { sands: "er", goblet: "electroDmg", circlet: "cr" },
    subStatPriority: ["cr", "cd", "atkPct", "er"],
    passive: ({ stats, slot }) => {
      // A4: ER100%超過分1%ごとに雷ダメ+0.4%
      const electroDmg = Math.max(0, stats.er - 100) * 0.4;
      const defShred = slot.constellation >= 2 ? 60 : 0;
      return {
        dmgBonus: { electro: Number(electroDmg.toFixed(1)) },
        defShred,
      };
    },
    combos: [
      {
        id: "e",
        shortLabel: "E",
        name: "神変・悪曜開眼 (チーム爆発ダメバフ + 協同雷追撃)",
        kind: "skill",
        duration: 0.65,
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
          { offset: 0.35, label: "スキル初撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.11, gauge: 1, icdGroup: "none" },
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
              multiplier: 0.756,
              gauge: 1,
              icdGroup: "raiden-e",
            },
          },
        ],
      },
      {
        id: "q_combo",
        shortLabel: "Q+3N3C",
        name: "夢想の一太刀 + 夢想の一心連撃 (全体エネルギー+25)",
        kind: "burst",
        duration: 7.4,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        flatEnergy: [
          { offset: 2.2, amount: 5, target: "party" },
          { offset: 3.3, amount: 5, target: "party" },
          { offset: 4.4, amount: 5, target: "party" },
          { offset: 5.5, amount: 5, target: "party" },
          { offset: 6.6, amount: 5, target: "party" },
        ],
        hits: [
          {
            offset: 1.5,
            label: "夢想の一太刀 (願力満)",
            category: "burst",
            element: "electro",
            scaleStat: "atk",
            multiplier: 7.21 + 0.07 * 60,
            gauge: 2,
            icdGroup: "none",
          },
          {
            offset: 2.1,
            label: "夢想の一心 連撃",
            category: "burst",
            element: "electro",
            scaleStat: "atk",
            multiplier: 1.48,
            gauge: 1,
            hits: 12,
            hitInterval: 0.42,
          },
        ],
      },
    ],
  },

  // ===================== ベネット (炎 / 片手剣) =====================
  {
    id: "bennett",
    name: "ベネット",
    enName: "Bennett",
    element: "pyro",
    weaponType: "sword",
    rarity: 4,
    icon: "assets/characters/bennett.png",
    energyCost: 60,
    base: { hp: 12397.4, atk: 191.16, def: 771.25, em: 0 },
    ascension: { er: 26.7 },
    defaultWeaponId: "aquila_favonia",
    defaultArtifactId: "noblesse_oblige",
    defaultMains: { sands: "er", goblet: "hpPct", circlet: "heal" },
    subStatPriority: ["er", "hpPct", "cr", "cd"],
    combos: [
      {
        id: "e",
        shortLabel: "E",
        name: "熱情過負荷 短押し (炎粒子2.25)",
        kind: "skill",
        duration: 0.65,
        cooldown: 4,
        cdGroup: "skill",
        particles: [{ offset: 0.35, element: "pyro", count: 2.25 }],
        hits: [
          { offset: 0.3, label: "スキル短押し", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.48, gauge: 2, icdGroup: "none" },
        ],
      },
      {
        id: "q",
        shortLabel: "Q",
        name: "素晴らしい旅 (攻撃力大バフ 12秒)",
        kind: "burst",
        duration: 0.9,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "bennett-q-atk",
            label: "ベネットQ: 攻撃力バフ",
            target: "party",
            startOffset: 0.45,
            duration: 14.0, // bennett/burst.go: t=0..12s毎秒付与(持続2.1s) -> 実効14.0s
            dynamic: ({ sourceStats, sourceSlot }) => {
              // C1で+20%、C5で天賦13 (119%+20%=139%)、無凸101%
              const ratio = sourceSlot.constellation >= 5 ? 1.39 : sourceSlot.constellation >= 1 ? 1.21 : 1.01;
              return {
                atkFlat: Math.round(sourceStats.baseAtk * ratio),
                dmgBonus: sourceSlot.constellation >= 6 ? { pyro: 15 } : {},
              };
            },
          },
        ],
        hits: [
          { offset: 0.55, label: "爆発初撃", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 4.19, gauge: 2, icdGroup: "none" },
        ],
      },
    ],
  },

  // ===================== 楓原万葉 (風 / 片手剣) =====================
  {
    id: "kazuha",
    name: "楓原万葉",
    enName: "Kaedehara Kazuha",
    element: "anemo",
    weaponType: "sword",
    rarity: 5,
    icon: "assets/characters/kazuha.png",
    energyCost: 60,
    base: { hp: 13348.04, atk: 296.58, def: 806.98, em: 0 },
    ascension: { em: 115.2 },
    defaultWeaponId: "freedom_sworn",
    defaultArtifactId: "viridescentvenerer",
    defaultMains: { sands: "em", goblet: "em", circlet: "em" },
    subStatPriority: ["em", "er", "cr", "cd"],
    combos: [
      {
        id: "ep",
        shortLabel: "EP",
        name: "千早振る + 落下攻撃・乱れ嵐斬 (風粒子3 + 拡散)",
        kind: "skill",
        duration: 1.65,
        cooldown: 6,
        cdGroup: "skill",
        particles: [{ offset: 0.5, element: "anemo", count: 3 }],
        hits: [
          { offset: 0.45, label: "スキル上昇", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 3.46, gauge: 1, icdGroup: "none" },
          { offset: 1.3, label: "乱れ嵐斬(落下)", category: "plunge", element: "anemo", scaleStat: "atk", multiplier: 4.04, gauge: 1, icdGroup: "none" },
        ],
      },
      {
        id: "q",
        shortLabel: "Q",
        name: "万葉の一刀 (8秒 領域拡散 + C2熟知+200)",
        kind: "burst",
        duration: 1.55,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "kazuha-c2",
            label: "万葉C2: 領域内熟知+200",
            target: "party",
            startOffset: 0.9,
            duration: 8,
            dynamic: ({ sourceSlot }) =>
              sourceSlot.constellation >= 2 ? { em: 200 } : {},
          },
        ],
        hits: [
          { offset: 1.0, label: "一刀初撃", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 4.72, gauge: 2, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "kazuha-q-dot",
            label: "流風秋野",
            startOffset: 2.5,
            interval: 2.0,
            count: 5,
            hit: {
              label: "流風秋野 追撃",
              category: "burst",
              element: "anemo",
              scaleStat: "atk",
              multiplier: 2.16,
              gauge: 1,
              icdGroup: "none",
            },
          },
        ],
      },
    ],
  },

  // ===================== フィッシュル (雷 / 弓) =====================
  {
    id: "fischl",
    name: "フィッシュル",
    enName: "Fischl",
    element: "electro",
    weaponType: "bow",
    rarity: 4,
    icon: "assets/characters/fischl.png",
    energyCost: 60,
    base: { hp: 9189.3, atk: 244.26, def: 593.79, em: 0 },
    ascension: { atkPct: 24 },
    defaultWeaponId: "the_stringless",
    defaultArtifactId: "golden_troupe",
    defaultMains: { sands: "atkPct", goblet: "electroDmg", circlet: "cr" },
    subStatPriority: ["cr", "cd", "atkPct", "em"],
    combos: [
      {
        id: "e",
        shortLabel: "E",
        name: "夜巡りの翼 (オズ召喚 12秒 + 雷粒子)",
        kind: "skill",
        duration: 0.6,
        cooldown: 25,
        cdGroup: "skill",
        hits: [
          { offset: 0.3, label: "オズ召喚", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.45, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "fischl-oz",
            label: "オズ追撃",
            startOffset: 1.0,
            interval: 1.0,
            count: 12,
            particlePerTick: { element: "electro", count: 1, chance: 0.67 },
            hit: {
              label: "オズ攻撃 + A4",
              category: "skill",
              element: "electro",
              scaleStat: "atk",
              multiplier: 1.88 + 0.8,
              gauge: 1,
              icdGroup: "fischl-oz",
            },
          },
        ],
      },
      {
        id: "q",
        shortLabel: "Q",
        name: "夜の幻現 (オズ再召喚 12秒)",
        kind: "burst",
        duration: 1.0,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.45, label: "落雷", category: "burst", element: "electro", scaleStat: "atk", multiplier: 4.42, gauge: 2, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "fischl-oz",
            label: "オズ追撃(Q)",
            startOffset: 1.2,
            interval: 1.0,
            count: 12,
            particlePerTick: { element: "electro", count: 1, chance: 0.67 },
            hit: {
              label: "オズ攻撃 + A4",
              category: "skill",
              element: "electro",
              scaleStat: "atk",
              multiplier: 1.88 + 0.8,
              gauge: 1,
              icdGroup: "fischl-oz",
            },
          },
        ],
      },
    ],
  },
];
