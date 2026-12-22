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
        name: "塵を払う錨 (スキルボタン発動: 雷の錨25s展開 + A1氷雷耐性-30% + 雷粒子5 / 塵払いの心得蓄積開始)",
        kind: "skill",
        duration: 0.567,
        cooldown: 18,
        cdGroup: "skill",
        particles: [{ offset: 0.367, element: "electro", count: 5 }],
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
        ],
        hits: [
          { offset: 0.367, label: "塵を払う錨", category: "skill", element: "electro", scaleStat: "atk", multiplier: 0.7695, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "danika-coord",
            label: "雷の錨 追撃",
            startOffset: 1.5,
            interval: 1.5,
            count: 16,
            hit: { label: "雷の錨 追加攻撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 0.6854, gauge: 1, icdGroup: "none" },
          },
        ],
      },
    {
        id: "se",
        shortLabel: "sE",
        hidden: true,
        name: "護衛の意思 (待機中「塵払いの心得」100→キャラチェンジ自動発動: 星電導122.1% + 錨25sリセット + 護衛シールド + A4攻撃+20% + 雷粒子5)",
        kind: "skill",
        duration: 0.3,
        cooldown: 16,
        particles: [{ offset: 0.2, element: "electro", count: 5 }],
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
            label: "ダニカA4(護衛の意思): 自身攻撃力+20%",
            target: "self",
            startOffset: 0.1,
            duration: 25,
            stats: { atkPct: 20 },
          },
        ],
        hits: [
          { offset: 0.15, label: "護衛の意思 (星電導)", category: "stellarConduct", element: "electro", scaleStat: "atk", multiplier: 1.2211, gauge: 0, icdGroup: "none", stellarType: "conduct" },
        ],
        offFields: [
          // 護衛の意思発動で雷の錨の継続時間をリセット（25s・1.5s毎追撃・ICDなし）
          {
            id: "danika-coord",
            label: "雷の錨 追撃",
            startOffset: 1.5,
            interval: 1.5,
            count: 16,
            hit: { label: "雷の錨 追加攻撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 0.6854, gauge: 1, icdGroup: "none" },
          },
        ],
      },
    {
        id: "sweep_e",
        shortLabel: "掃討E",
        hidden: true,
        name: "掃討の意思 (出場中「塵払いの心得」100で発動: 星電導143.7% + 掃討の侍女 / A4攻速+20%＆心得+25×最大3層・5回で錨破壊)",
        kind: "skill",
        duration: 0.567,
        cooldown: 0.5,
        hits: [
          { offset: 0.367, label: "掃討の意思 (星電導)", category: "stellarConduct", element: "electro", scaleStat: "atk", multiplier: 1.4365, gauge: 0, icdGroup: "none", stellarType: "conduct" },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "通常攻撃 N(x) (1〜4段・雷の錨存在中は各段命中で塵払いの心得+25 / A4掃討層で追加獲得)",
        kind: "normal",
        duration: 0.633,
        hits: [
          { offset: 0.45, label: "雷の錨 N1", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.3261, gauge: 1, icdGroup: "danika-na" },
        ],
        normalSequence: [
          {
            stepDuration: 0.633,
            hits: [{ offset: 0.45, label: "雷の錨 N1", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.3261, gauge: 1, icdGroup: "danika-na" }],
          },
          {
            stepDuration: 0.767,
            hits: [{ offset: 0.4, label: "雷の錨 N2", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.2131, gauge: 1, icdGroup: "danika-na" }],
          },
          {
            stepDuration: 0.517,
            hits: [
              { offset: 0.317, label: "雷の錨 N3", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.7911, gauge: 1, icdGroup: "danika-na", hits: 2, hitInterval: 0.14 },
            ],
          },
          {
            stepDuration: 1.767,
            hits: [{ offset: 0.683, label: "雷の錨 N4", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.9386, gauge: 1, icdGroup: "danika-na" }],
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "世祓いの威儀 (護衛: チーム攻撃+10%最大400/C1最大800・掃討: 心得100＆掃討ダメ+70.3%/C1+154.6% + 1/5段星電導)",
        kind: "burst",
        duration: 1.667,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "danika-q-atk",
            label: "ダニカQ(護衛の侍女): チーム攻撃力加算 (C0最大+400 / C1最大+800)",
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
          { offset: 0.65, label: "世祓いの儀 1段", category: "burst", element: "electro", scaleStat: "atk", multiplier: 1.3461, gauge: 1, icdGroup: "none" },
          { offset: 0.70, label: "世祓いの儀 1段 (星電導)", category: "stellarConduct", element: "electro", scaleStat: "atk", multiplier: 0.7959, gauge: 0, icdGroup: "none", stellarType: "conduct" },
          { offset: 0.88, label: "世祓いの儀 2-4段", category: "burst", element: "electro", scaleStat: "atk", multiplier: 0.2125, gauge: 1, icdGroup: "none", hits: 3, hitInterval: 0.12 },
          { offset: 1.30, label: "世祓いの儀 5段", category: "burst", element: "electro", scaleStat: "atk", multiplier: 1.5587, gauge: 1, icdGroup: "none" },
          { offset: 1.35, label: "世祓いの儀 5段 (星電導)", category: "stellarConduct", element: "electro", scaleStat: "atk", multiplier: 1.1933, gauge: 0, icdGroup: "none", stellarType: "conduct" },
        ],
      },
  ],
};
