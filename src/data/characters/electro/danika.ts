import type { CharacterDef } from "../../../types/sim";

export const danika: CharacterDef = {
  id: "danika",
  name: "ダニカ",
  enName: "danika",
  element: "electro",
  weaponType: "claymore",
  rarity: 5,
  icon: "assets/characters/danika.webp",
  energyCost: 60,
  base: {
      "hp": 13041.9,
      "atk": 337.24,
      "def": 776.24,
      "em": 0
    },
  ascension: {
      "atkPct": 28.8
    },
  enablesStellarConduct: true,
  defaultWeaponId: "vernaltide",
  defaultArtifactId: "tenacityofthemillelith",
  defaultMains: { sands: "er", goblet: "atkPct", circlet: "atkPct" },
  subStatPriority: ["er", "atkPct", "cr", "cd"],
  constellationEnergy: (cons) => (cons >= 1 ? 20 : 0),
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "塵を払う錨 (スキルボタン発動: 雷の錨18s展開 + A1氷雷耐性-30% + 雷粒子4 / 塵払いの心得蓄積開始)",
        kind: "skill",
        duration: 0.65,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "electro", count: 4 }],
        buffs: [
          {
            id: "danika-a1-shred",
            label: "ダニカA1: 氷・雷耐性-30% & 星電導基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 25,
            dynamic: ({ sourceStats }) => ({
              resShred: { cryo: 30, electro: 30 },
              stellarBaseDmgBonus: Math.min(14, Math.floor((sourceStats.atk / 100) * 0.7 * 100) / 100),
            }),
          },
          {
            id: "danika-a4-self",
            label: "ダニカA4(侍女の護衛): 自身攻撃力+20%",
            target: "self",
            startOffset: 0.2,
            duration: 25,
            stats: { atkPct: 20 },
          },
        ],
        hits: [
          { offset: 0.35, label: "塵を払う錨", category: "skill", element: "electro", scaleStat: "atk", multiplier: 0.7695, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "danika-coord",
            label: "雷の錨 追撃",
            startOffset: 1.5,
            interval: 1.5,
            count: 12,
            hit: { label: "雷の錨 追加攻撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 0.6854, gauge: 1, icdGroup: "danika-e" },
          },
        ],
      },
    {
        id: "se",
        shortLabel: "sE",
        name: "護衛の意思 (待機中「塵払いの心得」100→キャラチェンジ自動発動: 星電導 + 錨時間リセット + 護衛シールド + 護衛の侍女)",
        kind: "skill",
        duration: 0.3,
        cooldown: 1,
        particles: [{ offset: 0.2, element: "electro", count: 4 }],
        buffs: [
          {
            id: "danika-a1-shred",
            label: "ダニカA1: 氷・雷耐性-30% & 星電導基礎ダメ+14%",
            target: "party",
            startOffset: 0.1,
            duration: 25,
            dynamic: ({ sourceStats }) => ({
              resShred: { cryo: 30, electro: 30 },
              stellarBaseDmgBonus: Math.min(14, Math.floor((sourceStats.atk / 100) * 0.7 * 100) / 100),
            }),
          },
          {
            id: "danika-a4-self",
            label: "ダニカA4(侍女の護衛): 自身攻撃力+20%",
            target: "self",
            startOffset: 0.1,
            duration: 25,
            stats: { atkPct: 20 },
          },
        ],
        hits: [
          { offset: 0.15, label: "護衛の意思 (星電導)", category: "stellarConduct", element: "electro", scaleStat: "atk", multiplier: 1.2211, gauge: 1, icdGroup: "none", stellarType: "conduct" },
        ],
        offFields: [
          // 護衛の意思発動で雷の錨の継続時間をリセット（18s・1.5s毎追撃）
          {
            id: "danika-coord",
            label: "雷の錨 追撃",
            startOffset: 1.5,
            interval: 1.5,
            count: 12,
            hit: { label: "雷の錨 追加攻撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 0.6854, gauge: 1, icdGroup: "danika-e" },
          },
        ],
      },
    {
        id: "sweep_e",
        shortLabel: "掃討E",
        name: "掃討の意思 (出場中「塵払いの心得」100で発動: 星電導 + 掃討の侍女 / 通常段スキップ最大3段・5回で錨破壊)",
        kind: "skill",
        duration: 0.45,
        cooldown: 0.5,
        hits: [
          { offset: 0.25, label: "掃討の意思 (星電導)", category: "stellarConduct", element: "electro", scaleStat: "atk", multiplier: 1.2211, gauge: 1, icdGroup: "none", stellarType: "conduct" },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "通常攻撃 N(x) (1〜4段・雷の錨存在中は各段命中で塵払いの心得+25 / 護衛の侍女中は獲得不可)",
        kind: "normal",
        duration: 0.45,
        hits: [
          { offset: 0.25, label: "雷の錨 N1", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.32, gauge: 1, icdGroup: "danika-na" },
        ],
        normalSequence: [
          {
            stepDuration: 0.45,
            hits: [{ offset: 0.25, label: "雷の錨 N1", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.32, gauge: 1, icdGroup: "danika-na" }],
          },
          {
            stepDuration: 0.48,
            hits: [{ offset: 0.26, label: "雷の錨 N2", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.24, gauge: 1, icdGroup: "danika-na" }],
          },
          {
            stepDuration: 0.55,
            hits: [{ offset: 0.30, label: "雷の錨 N3", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.56, gauge: 1, icdGroup: "danika-na" }],
          },
          {
            stepDuration: 0.65,
            hits: [{ offset: 0.38, label: "雷の錨 N4", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.98, gauge: 1, icdGroup: "danika-na" }],
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "世祓いの儀 (侍女の護衛: チーム攻撃+10%最大400/20s + 1/5段星電導)",
        kind: "burst",
        duration: 1.55,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "danika-q-atk",
            label: "ダニカQ(侍女の護衛): チーム攻撃力加算 (C0最大+400 / C1最大+800)",
            target: "party",
            startOffset: 0.5,
            duration: 20,
            dynamic: ({ sourceStats, sourceSlot }) => {
              const base = Math.min(400, sourceStats.atk * 0.1);
              return { atkFlat: base * (sourceSlot.constellation >= 1 ? 2 : 1) };
            },
          },
        ],
        hits: [
          { offset: 0.65, label: "世祓いの儀 1段", category: "burst", element: "electro", scaleStat: "atk", multiplier: 1.3461, gauge: 1, icdGroup: "danika-q" },
          { offset: 0.70, label: "世祓いの儀 1段 (星電導)", category: "stellarConduct", element: "electro", scaleStat: "atk", multiplier: 0.7959, gauge: 1, icdGroup: "none", stellarType: "conduct" },
          { offset: 0.88, label: "世祓いの儀 2-4段", category: "burst", element: "electro", scaleStat: "atk", multiplier: 0.2125, gauge: 1, icdGroup: "danika-q", hits: 3, hitInterval: 0.12 },
          { offset: 1.30, label: "世祓いの儀 5段", category: "burst", element: "electro", scaleStat: "atk", multiplier: 1.5587, gauge: 1, icdGroup: "danika-q" },
          { offset: 1.35, label: "世祓いの儀 5段 (星電導)", category: "stellarConduct", element: "electro", scaleStat: "atk", multiplier: 1.1933, gauge: 1, icdGroup: "none", stellarType: "conduct" },
        ],
      },
  ],
};
