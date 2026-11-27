import type { CharacterOverride } from "./overrides";

export const REACTION_CHARACTER_OVERRIDES: Record<string, CharacterOverride> = {
  // ===================== ダニカ (雷 / 両手剣 / サポート: A1氷雷耐性-30% & Qチーム攻撃+400 & シールド / nanoka 7.2.53準拠) =====================
  danika: {
    defaultMains: { sands: "er", goblet: "atkPct", circlet: "atkPct" },
    subStatPriority: ["er", "atkPct", "cr", "cd"],
    constellationEnergy: (cons) => (cons >= 1 ? 20 : 0), // C1: 護衛の意思発動でエネルギー+20回復(14s CD)
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "sE",
        name: "塵を払う錨 / 護衛の意思 (シールド + A1氷雷耐性-30% + 雷の錨追撃 + 雷粒子4)",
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
          { offset: 0.55, label: "護衛の意思 (星電導)", category: "stellarConduct", element: "electro", scaleStat: "atk", multiplier: 1.2211, gauge: 1, icdGroup: "none", stellarType: "conduct" },
        ],
        offFields: [
          // 待機中「雷の錨」追加攻撃: 1.5s毎に雷元素スキルダメージ68.54% (掃討の意思はメイン運用専用のためサポート時は不発)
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
      q: {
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
    },
  },

  // ===================== アナスターシャ (氷 / 弓 / 星電導・星拡散 V4 7.2.53準拠) =====================
  anastasia: {
    passive: () => ({
      // 星基礎ダメ+14%とA1偉勲(会心ダメ+12%/封印分配)は E/hE/Q(栄光) のバフ側で適用
    }),
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "極星の聖裁 (慈愛: 蒼星の聖冠9発 + A1会心ダメ+18% + 氷粒子5)",
        kind: "skill",
        duration: 0.6,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.35, element: "cryo", count: 5 }],
        buffs: [
          {
            id: "anastasia-a1-cd",
            label: "アナスターシャA1: チーム会心ダメ+18% & 星基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats }) => ({
              cd: 18,
              stellarBaseDmgBonus: Math.min(14, Math.floor((sourceStats.atk / 100) * 0.7 * 100) / 100),
            }),
          },
        ],
        hits: [
          { offset: 0.3, label: "極星の聖裁", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 2.1276, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "anastasia-crown-cryo",
            label: "蒼星の聖冠 (氷)",
            startOffset: 2.0,
            interval: 1.97,
            count: 9,
            hit: { label: "蒼星の聖冠", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.152, gauge: 1, icdGroup: "anastasia-e" },
          },
          {
            id: "anastasia-crown-ssc",
            label: "蒼星の聖冠 (星反応)",
            startOffset: 2.07,
            interval: 1.97,
            count: 9,
            hit: { label: "蒼星の聖冠 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.8064, gauge: 0, icdGroup: "none", stellarType: "conduct" },
          },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "新世界へ (慈愛爆発: チーム星反応ダメ+30% + 凱旋400.8%)",
        kind: "burst",
        duration: 1.82,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "anastasia-q-stellar",
            label: "アナスターシャQ: チーム星反応ダメ+30%",
            target: "party",
            startOffset: 0.5,
            duration: 20,
            stats: { stellarDmgBonus: 30 },
          },
        ],
        hits: [
          { offset: 0.9, label: "新世界へ 初撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 3.6072, gauge: 1, icdGroup: "none" },
          { offset: 1.4, label: "凱旋 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 4.008, gauge: 1, icdGroup: "none", stellarType: "conduct" },
          { offset: 1.75, label: "明けゆく極夜 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 5.6112, gauge: 1, icdGroup: "none", stellarType: "conduct" },
        ],
      },
      he: {
        id: "he",
        shortLabel: "hE",
        name: "極星の聖裁・長押し (栄光の加護 + A1偉勲会心ダメ+12% + 氷粒子5)",
        kind: "skill",
        duration: 0.65,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.35, element: "cryo", count: 5 }],
        buffs: [
          {
            id: "anastasia-a1-cd",
            label: "アナスターシャA1偉勲: チーム会心ダメ+12% & 星基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats }) => ({
              cd: 12,
              stellarBaseDmgBonus: Math.min(14, Math.floor((sourceStats.atk / 100) * 0.7 * 100) / 100),
            }),
          },
        ],
        hits: [
          { offset: 0.35, label: "極星の聖裁 (長押し)", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 2.8368, gauge: 1, icdGroup: "none" },
        ],
      },
      q_honor: {
        id: "q_honor",
        shortLabel: "Q(栄光)",
        name: "明けゆく極夜 (栄光爆発 561.1% + 他3名封印で本人会心ダメ+36%/計+48%)",
        kind: "burst",
        duration: 1.85,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "anastasia-seal-cd",
            label: "アナスターシャ封印分配: 本人会心ダメ追加+36% (A1と計+48%)",
            target: "self",
            startOffset: 0.4,
            duration: 16,
            stats: { cd: 36 },
          },
        ],
        hits: [
          { offset: 1.15, label: "明けゆく極夜 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 5.6112, gauge: 2, icdGroup: "none", stellarType: "conduct" },
        ],
      },
      n3: {
        id: "n3",
        shortLabel: "N3",
        name: "栄光 槍通常3段 (V4: N1 78.0% / N2 59.1%+81.7% / N3 99.2%)",
        kind: "normal",
        duration: 1.28,
        hits: [
          { offset: 0.22, label: "栄光N1 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.7801, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 0.50, label: "栄光N2 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.5913, gauge: 1, icdGroup: "anastasia-na" },
          { offset: 0.62, label: "栄光N2 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.8174, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 1.00, label: "栄光N3 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.9922, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
        ],
      },
      n5: {
        id: "n5",
        shortLabel: "N5",
        name: "栄光 槍通常5段 (V4: N1-N5 星電導計510.7% + 氷292.6%)",
        kind: "normal",
        duration: 3.0,
        hits: [
          { offset: 0.22, label: "栄光N1 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.7801, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 0.50, label: "栄光N2 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.5913, gauge: 1, icdGroup: "anastasia-na" },
          { offset: 0.62, label: "栄光N2 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.8174, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 1.00, label: "栄光N3 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.9922, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 1.48, label: "栄光N4 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.5295, gauge: 1, icdGroup: "anastasia-na", hits: 2, hitInterval: 0.14 },
          { offset: 1.82, label: "栄光N4 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.134, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 2.30, label: "栄光N5 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.6378, gauge: 1, icdGroup: "anastasia-na", hits: 2, hitInterval: 0.16 },
          { offset: 2.70, label: "栄光N5 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.3837, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
        ],
      },
      se1: {
        id: "se1",
        shortLabel: "sE1",
        name: "蒼星の聖勅・殲滅 1段目 (V4: 氷48.1%×5 + 星電導120.2%)",
        kind: "special",
        duration: 1.05,
        hits: [
          { offset: 0.15, label: "殲滅1段 (氷)", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.481, gauge: 1, icdGroup: "anastasia-se1", hits: 5, hitInterval: 0.12 },
          { offset: 0.85, label: "殲滅1段 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.2024, gauge: 1, icdGroup: "none", stellarType: "conduct" },
        ],
      },
      se2: {
        id: "se2",
        shortLabel: "sE2",
        name: "蒼星の聖勅・殲滅 2段目 (V4: 星電導200.4%)",
        kind: "special",
        duration: 0.75,
        hits: [
          { offset: 0.45, label: "殲滅2段 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.004, gauge: 1, icdGroup: "none", stellarType: "conduct" },
        ],
      },
      se3: {
        id: "se3",
        shortLabel: "sE3",
        name: "蒼星の聖勅・殲滅 3段目 (V4: 星電導280.6% / 加護停止解除)",
        kind: "special",
        duration: 0.85,
        hits: [
          { offset: 0.55, label: "殲滅3段 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.8056, gauge: 1, icdGroup: "none", stellarType: "conduct" },
        ],
      },
      he_n3_q_3n5_se12: {
        id: "he_n3_q_3n5_se12",
        shortLabel: "hE N3 Q 3N5 sE1 sE2",
        name: "栄光V4標準コンボ (hE N3 Q 3N5 sE1 sE2 / 14.58s)",
        kind: "special",
        duration: 14.58,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [{ offset: 0.35, element: "cryo", count: 5 }],
        buffs: [
          {
            id: "anastasia-a1-cd",
            label: "アナスターシャA1偉勲: チーム会心ダメ+12% & 星基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats }) => ({
              cd: 12,
              stellarBaseDmgBonus: Math.min(14, Math.floor((sourceStats.atk / 100) * 0.7 * 100) / 100),
            }),
          },
          {
            id: "anastasia-seal-cd",
            label: "アナスターシャ封印分配: 本人会心ダメ追加+36% (A1と計+48%)",
            target: "self",
            startOffset: 2.33,
            duration: 16,
            stats: { cd: 36 },
          },
        ],
        hits: [
          // hE (0.00 - 0.65)
          { offset: 0.35, label: "極星の聖裁 (長押し)", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 2.8368, gauge: 1, icdGroup: "none" },
          // N3 (0.65 - 1.93)
          { offset: 0.87, label: "栄光N1 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.7801, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 1.15, label: "栄光N2 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.5913, gauge: 1, icdGroup: "anastasia-na" },
          { offset: 1.27, label: "栄光N2 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.8174, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 1.65, label: "栄光N3 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.9922, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          // Q 明けゆく極夜 (1.93 - 3.78)
          { offset: 3.08, label: "明けゆく極夜 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 5.6112, gauge: 2, icdGroup: "none", stellarType: "conduct" },
          // N5 #1 (3.78 - 6.78)
          { offset: 4.00, label: "栄光N1 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.7801, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 4.28, label: "栄光N2 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.5913, gauge: 1, icdGroup: "anastasia-na" },
          { offset: 4.40, label: "栄光N2 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.8174, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 4.78, label: "栄光N3 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.9922, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 5.26, label: "栄光N4 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.5295, gauge: 1, icdGroup: "anastasia-na", hits: 2, hitInterval: 0.14 },
          { offset: 5.60, label: "栄光N4 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.134, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 6.08, label: "栄光N5 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.6378, gauge: 1, icdGroup: "anastasia-na", hits: 2, hitInterval: 0.16 },
          { offset: 6.48, label: "栄光N5 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.3837, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          // N5 #2 (6.78 - 9.78)
          { offset: 7.00, label: "栄光N1 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.7801, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 7.28, label: "栄光N2 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.5913, gauge: 1, icdGroup: "anastasia-na" },
          { offset: 7.40, label: "栄光N2 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.8174, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 7.78, label: "栄光N3 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.9922, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 8.26, label: "栄光N4 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.5295, gauge: 1, icdGroup: "anastasia-na", hits: 2, hitInterval: 0.14 },
          { offset: 8.60, label: "栄光N4 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.134, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 9.08, label: "栄光N5 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.6378, gauge: 1, icdGroup: "anastasia-na", hits: 2, hitInterval: 0.16 },
          { offset: 9.48, label: "栄光N5 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.3837, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          // N5 #3 (9.78 - 12.78)
          { offset: 10.00, label: "栄光N1 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.7801, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 10.28, label: "栄光N2 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.5913, gauge: 1, icdGroup: "anastasia-na" },
          { offset: 10.40, label: "栄光N2 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.8174, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 10.78, label: "栄光N3 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.9922, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 11.26, label: "栄光N4 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.5295, gauge: 1, icdGroup: "anastasia-na", hits: 2, hitInterval: 0.14 },
          { offset: 11.60, label: "栄光N4 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.134, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 12.08, label: "栄光N5 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.6378, gauge: 1, icdGroup: "anastasia-na", hits: 2, hitInterval: 0.16 },
          { offset: 12.48, label: "栄光N5 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.3837, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          // sE1 (12.78 - 13.83)
          { offset: 12.93, label: "殲滅1段 (氷)", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.481, gauge: 1, icdGroup: "anastasia-se1", hits: 5, hitInterval: 0.12 },
          { offset: 13.63, label: "殲滅1段 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.2024, gauge: 1, icdGroup: "none", stellarType: "conduct" },
          // sE2 (13.83 - 14.58)
          { offset: 14.28, label: "殲滅2段 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.004, gauge: 1, icdGroup: "none", stellarType: "conduct" },
        ],
      },
      he_q_7n3d_se12: {
        id: "he_q_7n3d_se12",
        shortLabel: "hE Q 7N3d sE1 sE2",
        name: "栄光V4上位コンボ (hE Q 2[N3d] N3 sE1 N3 sE2 2[N3d] N3 / 13.26s)",
        kind: "special",
        duration: 13.26,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [{ offset: 0.35, element: "cryo", count: 5 }],
        buffs: [
          {
            id: "anastasia-a1-cd",
            label: "アナスターシャA1偉勲: チーム会心ダメ+12% & 星基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats }) => ({
              cd: 12,
              stellarBaseDmgBonus: Math.min(14, Math.floor((sourceStats.atk / 100) * 0.7 * 100) / 100),
            }),
          },
          {
            id: "anastasia-seal-cd",
            label: "アナスターシャ封印分配: 本人会心ダメ追加+36% (A1と計+48%)",
            target: "self",
            startOffset: 1.05,
            duration: 16,
            stats: { cd: 36 },
          },
        ],
        hits: [
          // hE (0.00 - 0.65)
          { offset: 0.35, label: "極星の聖裁 (長押し)", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 2.8368, gauge: 1, icdGroup: "none" },
          // Q 明けゆく極夜 (0.65 - 2.50)
          { offset: 1.80, label: "明けゆく極夜 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 5.6112, gauge: 2, icdGroup: "none", stellarType: "conduct" },
          // 2[N3d] + N3 (2.50 - 6.34)
          ...[2.50, 3.78, 5.06].flatMap((t0) => [
            { offset: t0 + 0.22, label: "栄光N1 (星電導)", category: "stellarConduct" as const, element: "cryo" as const, scaleStat: "atk" as const, multiplier: 0.7801, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" as const },
            { offset: t0 + 0.50, label: "栄光N2 (氷)", category: "normal" as const, element: "cryo" as const, scaleStat: "atk" as const, multiplier: 0.5913, gauge: 1, icdGroup: "anastasia-na" },
            { offset: t0 + 0.62, label: "栄光N2 (星電導)", category: "stellarConduct" as const, element: "cryo" as const, scaleStat: "atk" as const, multiplier: 0.8174, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" as const },
            { offset: t0 + 1.00, label: "栄光N3 (星電導)", category: "stellarConduct" as const, element: "cryo" as const, scaleStat: "atk" as const, multiplier: 0.9922, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" as const },
          ]),
          // sE1 (6.34 - 7.39)
          { offset: 6.49, label: "殲滅1段 (氷)", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.481, gauge: 1, icdGroup: "anastasia-se1", hits: 5, hitInterval: 0.12 },
          { offset: 7.19, label: "殲滅1段 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.2024, gauge: 1, icdGroup: "none", stellarType: "conduct" },
          // N3 (7.39 - 8.67)
          { offset: 7.61, label: "栄光N1 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.7801, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 7.89, label: "栄光N2 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.5913, gauge: 1, icdGroup: "anastasia-na" },
          { offset: 8.01, label: "栄光N2 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.8174, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 8.39, label: "栄光N3 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.9922, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" },
          // sE2 (8.67 - 9.42)
          { offset: 9.12, label: "殲滅2段 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.004, gauge: 1, icdGroup: "none", stellarType: "conduct" },
          // 2[N3d] + N3 (9.42 - 13.26)
          ...[9.42, 10.70, 11.98].flatMap((t0) => [
            { offset: t0 + 0.22, label: "栄光N1 (星電導)", category: "stellarConduct" as const, element: "cryo" as const, scaleStat: "atk" as const, multiplier: 0.7801, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" as const },
            { offset: t0 + 0.50, label: "栄光N2 (氷)", category: "normal" as const, element: "cryo" as const, scaleStat: "atk" as const, multiplier: 0.5913, gauge: 1, icdGroup: "anastasia-na" },
            { offset: t0 + 0.62, label: "栄光N2 (星電導)", category: "stellarConduct" as const, element: "cryo" as const, scaleStat: "atk" as const, multiplier: 0.8174, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" as const },
            { offset: t0 + 1.00, label: "栄光N3 (星電導)", category: "stellarConduct" as const, element: "cryo" as const, scaleStat: "atk" as const, multiplier: 0.9922, gauge: 1, icdGroup: "anastasia-na", stellarType: "conduct" as const },
          ]),
        ],
      },
    },
  },

  // ===================== ヴェスナ (風 / 片手剣 / 星拡散メインアタッカー: A1最大1.6x + 基礎ダメ+14%) =====================
  vesna: {
    passive: ({ partyElements }) => {
      // 星拡散基礎ダメ+14%は E のチームバフ (vesna-ssw-base) 側で適用し本人二重加算を防止
      const cryoAnemo = (partyElements ?? []).filter((e) => e === "cryo" || e === "anemo").length;
      const other = Math.max(0, (partyElements ?? []).length - cryoAnemo);
      return {
        atkPct: cryoAnemo * 6,
        em: other * 25,
      };
    },
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "勝利の術 (星拡散モード起動 + 風粒子2)",
        kind: "skill",
        duration: 0.55,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.35, element: "anemo", count: 2 }],
        buffs: [
          {
            id: "vesna-ssw-base",
            label: "ヴェスナ: チーム星拡散基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 18,
            dynamic: ({ sourceStats }) => ({
              stellarBaseDmgBonus: Math.min(14, Math.floor((sourceStats.atk / 100) * 0.7 * 100) / 100),
            }),
          },
        ],
        hits: [
          { offset: 0.45, label: "勝利の術", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.72, gauge: 1, icdGroup: "none" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (星拡散 473.8% × A1 1.4x)",
        kind: "burst",
        duration: 1.5,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.0, label: "爆発 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 4.7376, specialMult: 1.4, gauge: 2, icdGroup: "none", stellarType: "swirl" },
        ],
      },
      n3c: {
        id: "n3c",
        shortLabel: "星拡散連撃",
        name: "風翔剣 Lv1→Lv2→Lv3×3＋N1C連撃 (星拡散・A1平均1.45x + 風粒子3)",
        kind: "special",
        duration: 10.2,
        particles: [
          { offset: 1.5, element: "anemo", count: 1 },
          { offset: 4.5, element: "anemo", count: 1 },
          { offset: 7.5, element: "anemo", count: 1 },
        ],
        hits: [
          // Lv2 精霊 (201.6% 星拡散 × 1.2x)
          { offset: 1.2, label: "風翔剣Lv2 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.016, specialMult: 1.2, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // Lv3 精霊 DoT×4 (80.64%×4) + 終撃 (282.24%) × 3セット (A1平均1.45x)
          { offset: 2.4, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.4, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 3.3, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.4, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          { offset: 5.2, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.45, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 6.1, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.45, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          { offset: 8.0, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.5, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 8.9, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.5, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // ピニオン追撃 (vesna/skill.go L273: 通常の風スキルダメージ、星拡散扱いではない)
          { offset: 1.8, label: "羽根追撃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.5616, gauge: 1, icdGroup: "vesna-pinion", hits: 6, hitInterval: 1.3 },
        ],
      },
      q_se_combo: {
        id: "q_se_combo",
        shortLabel: "2[N1C sE] Q sE3 2[N1C sE3]",
        name: "星拡散連撃(Qあり): 2[N1C sE] + Q sE3 + 2[N1C sE3] (風翔剣Lv2+Q+Lv3×3 + 風粒子3)",
        kind: "burst",
        duration: 11.05,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [
          { offset: 1.2, element: "anemo", count: 1 },
          { offset: 5.5, element: "anemo", count: 1 },
          { offset: 8.5, element: "anemo", count: 1 },
        ],
        hits: [
          // 1〜2段目: N1C sE1 → N1C sE2 (Lv2 精霊 201.6% 星拡散 × 1.2x)
          { offset: 2.6, label: "風翔剣Lv2 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.016, specialMult: 1.2, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // 3段目: Q (473.76% 星拡散 × 1.4x) → sE3
          { offset: 4.2, label: "爆発 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 4.7376, specialMult: 1.4, gauge: 2, icdGroup: "none", stellarType: "swirl" },
          { offset: 5.4, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.4, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 6.05, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.4, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // 4段目: N1C sE3
          { offset: 7.6, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.45, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 8.25, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.45, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // 5段目: N1C sE3
          { offset: 9.8, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.5, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 10.45, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.5, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // ピニオン追撃 (本家R1実測: 8ヒット)
          { offset: 1.0, label: "羽根追撃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.5616, gauge: 1, icdGroup: "vesna-pinion", hits: 8, hitInterval: 1.2 },
        ],
      },
      n3c_se_combo: {
        id: "n3c_se_combo",
        shortLabel: "2[N1C sE] N3C sE3 2[N1C sE3]",
        name: "星拡散連撃(Qなし): 2[N1C sE] + N3C sE3 + 2[N1C sE3] (風翔剣Lv2+Lv3×3 + 風粒子3)",
        kind: "special",
        duration: 11.45,
        particles: [
          { offset: 1.2, element: "anemo", count: 1 },
          { offset: 5.7, element: "anemo", count: 1 },
          { offset: 8.7, element: "anemo", count: 1 },
        ],
        hits: [
          // 1〜2段目: N1C sE1 → N1C sE2 (Lv2 精霊 201.6% 星拡散 × 1.2x)
          { offset: 2.6, label: "風翔剣Lv2 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.016, specialMult: 1.2, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // 3段目: N3C sE3
          { offset: 5.7, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.4, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 6.35, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.4, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // 4段目: N1C sE3
          { offset: 7.9, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.45, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 8.55, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.45, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // 5段目: N1C sE3
          { offset: 10.1, label: "風翔剣Lv3連撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 0.8064, specialMult: 1.5, gauge: 0, icdGroup: "vesna-e", hits: 4, hitInterval: 0.16, stellarType: "swirl" },
          { offset: 10.75, label: "風翔剣Lv3終撃 (星拡散)", category: "stellarSwirl", element: "anemo", scaleStat: "atk", multiplier: 2.8224, specialMult: 1.5, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          // ピニオン追撃 (本家R2実測: 10〜12ヒット)
          { offset: 1.0, label: "羽根追撃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.5616, gauge: 1, icdGroup: "vesna-pinion", hits: 10, hitInterval: 1.0 },
        ],
      },
    },
  },

  // ===================== ミティヤ (雷 / 法器 / 熟知参照プリズム星電導連撃 + 基礎ダメ+14% + 爆発1201%EM) =====================
  mitya: {
    defaultMains: { sands: "em", goblet: "em", circlet: "cd" },
    subStatPriority: ["cr", "cd", "em", "atkPct"],
    passive: () => ({
      // 星電導基礎ダメ+14%は E のチームバフ (mitya-stellar-base) 側で適用し本人二重加算を防止
      cr: 15,
    }),
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "プリズム展開 (雷粒子5 + チーム星電導基礎+14% + パルス)",
        kind: "skill",
        duration: 0.6,
        cooldown: 12,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "electro", count: 5 }],
        buffs: [
          {
            id: "mitya-stellar-base",
            label: "ミティヤ: チーム星電導基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats }) => ({
              stellarBaseDmgBonus: Math.min(14, sourceStats.em * 0.028),
            }),
          },
        ],
        hits: [
          { offset: 0.35, label: "スキル長押し", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.3328, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "mitya-pulse",
            label: "プリズムパルス",
            startOffset: 1.5,
            interval: 1.8,
            count: 6,
            hit: { label: "プリズムパルス", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.296, gauge: 1, icdGroup: "mitya-e" },
          },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (600.5%ATK + 1201%EM)",
        kind: "burst",
        duration: 1.5,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.9, label: "爆発 (EM+1201%)", category: "burst", element: "electro", scaleStat: "atk", multiplier: 6.0048, emMultiplier: 12.0096, gauge: 2, icdGroup: "none" },
        ],
      },
      "3ca": {
        id: "3ca",
        shortLabel: "3CA",
        name: "プリズム重撃連撃 (熟知参照403%×12発 星電導)",
        kind: "charged",
        duration: 6.2,
        hits: [
          { offset: 0.6, label: "プリズム重撃", category: "charged", element: "electro", scaleStat: "atk", multiplier: 3.024, gauge: 1, icdGroup: "none", hits: 3, hitInterval: 1.8 },
          // mitya/prism.go: UseEM: true (熟知参照 星電導 403.2% × 12〜14発)
          { offset: 0.85, label: "プリズムシャード (星電導/EM)", category: "stellarConduct", element: "electro", scaleStat: "em", multiplier: 4.032, gauge: 1, icdGroup: "mitya-ca", hits: 12, hitInterval: 0.46, stellarType: "conduct" },
        ],
      },
      "3ca_14": {
        id: "3ca_14",
        shortLabel: "3CA(14発)",
        name: "プリズム重撃連撃・20s独自ローテ (熟知参照403%×14発 星電導)",
        kind: "charged",
        duration: 7.4,
        hits: [
          { offset: 0.6, label: "プリズム重撃", category: "charged", element: "electro", scaleStat: "atk", multiplier: 3.024, gauge: 1, icdGroup: "none", hits: 3, hitInterval: 2.1 },
          { offset: 0.85, label: "プリズムシャード (星電導/EM)", category: "stellarConduct", element: "electro", scaleStat: "em", multiplier: 4.032, gauge: 1, icdGroup: "mitya-ca", hits: 14, hitInterval: 0.46, stellarType: "conduct" },
        ],
      },
    },
  },

  // ===================== バレリー (雷 / 片手剣 / 特殊重撃 星電導実数加算 + C2熟知100 + C6雷率10%/星電導ダメ40%) =====================
  valeriy: {
    defaultMains: { sands: "atkPct", goblet: "atkPct", circlet: "atkPct" },
    subStatPriority: ["atkPct", "er", "cr", "cd"],
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "元素スキル (シールド + C2チーム熟知+100 + 雷粒子3)",
        kind: "skill",
        duration: 0.52,
        cooldown: 10,
        cdGroup: "skill",
        particles: [{ offset: 0.45, element: "electro", count: 3 }],
        buffs: [
          {
            id: "valeriy-c2-em",
            label: "バレリーC2: チーム熟知+100",
            target: "party",
            startOffset: 0.45,
            duration: 15,
            dynamic: ({ sourceSlot }) => ({
              em: sourceSlot.constellation >= 2 ? 100 : 0,
            }),
          },
        ],
        hits: [
          { offset: 0.45, label: "スキル斬撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.988, gauge: 1, icdGroup: "none" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 + 特殊重撃 (雷追撃×12 + 星電導実数加算 + C6会心率10%/星ダメ40%)",
        kind: "burst",
        duration: 2.05,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "valeriy-ca-buff",
            label: "バレリー特殊重撃+A4+C6: 星電導実数加算 & C6雷CR+10%/星CD+40%",
            target: "party",
            startOffset: 1.5,
            duration: 18,
            dynamic: ({ sourceStats, sourceSlot, targetSlot }) => {
              // valeriy/zz_valeriy.dm.go ssc[9]=1.31328 + A4 0.009*momentum (C4+: ~120, C0-3: ~90)
              const momentum = sourceSlot.constellation >= 4 ? 125 : 90;
              const sscScale = 1.31328 + 0.009 * momentum;
              // valeriy/cons.go C6: 敵への雷ダメージCR+10%, 星電導CD+40%
              const isC6 = sourceSlot.constellation >= 6;
              const isElectroChar = new Set([
                "mitya", "yaemiko", "cyno", "valeriy", "danika", "fischl", "clorinde", "varesa", "flins", "ineffa", "raiden",
              ]).has(targetSlot.charId);
              return {
                cr: isC6 && isElectroChar ? 10 : 0,
                stellarCdBonus: isC6 && isElectroChar ? 40 : 0,
                flatDmg:
                  targetSlot.charId === "mitya" || targetSlot.charId === "cyno" || targetSlot.charId === "yaemiko"
                    ? { stellarConduct: sourceStats.atk * sscScale * (targetSlot.charId === "yaemiko" ? 0.35 : 1.0) }
                    : {},
              };
            },
          },
        ],
        hits: [
          { offset: 0.78, label: "爆発初撃", category: "burst", element: "electro", scaleStat: "atk", multiplier: 2.4322, gauge: 1, icdGroup: "none" },
          { offset: 1.72, label: "特殊重撃", category: "charged", element: "electro", scaleStat: "atk", multiplier: 4.1976, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "valeriy-q-dot",
            label: "バレリー爆発追撃",
            startOffset: 1.5,
            interval: 1.0,
            count: 12,
            hit: { label: "雷撃シェル", category: "burst", element: "electro", scaleStat: "atk", multiplier: 0.5674, gauge: 1, icdGroup: "valeriy-q" },
          },
        ],
      },
    },
  },

  // ===================== 夢見月瑞希 (風 / 法器 / 星拡散フロート: EM参照1000%星拡散連撃) =====================
  mizuki: {
    defaultMains: { sands: "em", goblet: "em", circlet: "em" },
    subStatPriority: ["em", "cr", "cd", "er"],
    passive: () => ({
      // C2元素ダメバフは E 夢浮きのチームバフ (mizuki-swirl-buff) 側で適用し本人二重加算を防止
      stellarSwirlDmgBonus: 45,
    }),
    comboOverrides: {
      e_float: {
        id: "e_float",
        shortLabel: "E 夢浮き",
        name: "夢浮き連撃 (拡散ダメ大幅UP + 1000%星拡散追撃×6 + 風粒子4)",
        kind: "skill",
        duration: 6.5,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 1.0, element: "anemo", count: 4 }],
        buffs: [
          {
            id: "mizuki-swirl-buff",
            label: "夢見月瑞希: 拡散/星拡散ダメ大幅UP & C2元素ダメバフ",
            target: "party",
            startOffset: 0.2,
            duration: 12,
            dynamic: ({ sourceStats, sourceSlot }) => ({
              reactionDmgBonus: { swirl: Math.min(450, sourceStats.em * 0.45) },
              stellarSwirlDmgBonus: Math.min(180, sourceStats.em * 0.18),
              ...(sourceSlot.constellation >= 2
                ? {
                    dmgBonus: {
                      cryo: sourceStats.em * 0.04,
                      hydro: sourceStats.em * 0.04,
                      pyro: sourceStats.em * 0.04,
                      electro: sourceStats.em * 0.04,
                    },
                  }
                : {}),
            }),
          },
        ],
        hits: [
          { offset: 0.6, label: "夢浮き風波", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 1.1, gauge: 1, icdGroup: "none", hits: 8, hitInterval: 0.72 },
          // kqmsim-develop/mizuki/asc.go: AttackTagDirectStellarSwirl Mult: 10 (1000% EM/ATK)
          { offset: 0.85, label: "夢見星拡散 (1000%)", category: "stellarSwirl", element: "anemo", scaleStat: "em", multiplier: 10.0, gauge: 0, icdGroup: "none", hits: 8, hitInterval: 0.72, stellarType: "swirl" },
        ],
      },
    },
  },

  // ===================== 氷主人公 (氷 / 片手剣 / C6星電導・星拡散アタッカー＆サポーター: 星重撃533%・星爆発5段・C2熟知+120・C6星ダメ+40%) =====================
  aethercryo: {
    defaultMains: { sands: "atkPct", goblet: "atkPct", circlet: "cd" },
    subStatPriority: ["cr", "cd", "atkPct", "er"],
    passive: ({ stats }) => ({
      em: Math.min(160, stats.atk * 0.08), // A4: 攻撃力8%を熟知に変換 (最大+160)
      // 星反応基礎ダメ+7%は E のチームバフ (aethercryo-stellar) 側で適用し本人二重加算を防止
    }),
    constellationEnergy: (cons) => (cons >= 1 ? 15 : 0), // C1: 星反応ダメ毎にエネルギー+5 (0.5s ICD)
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "氷霧貫通 (氷粒子4 + 氷晶追撃×8 + C2熟知+120 + 星基礎+7%)",
        kind: "skill",
        duration: 0.65,
        cooldown: 12,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "cryo", count: 4 }],
        buffs: [
          {
            id: "aethercryo-stellar",
            label: "氷主人公: 星基礎ダメ+7% & C2熟知+120",
            target: "party",
            startOffset: 0.2,
            duration: 18,
            dynamic: ({ sourceStats, sourceSlot }) => ({
              stellarBaseDmgBonus: Math.min(7, (sourceStats.atk / 100) * 0.35),
              em: sourceSlot.constellation >= 2 ? 120 : 0,
            }),
          },
        ],
        hits: [
          { offset: 0.35, label: "氷霧貫通", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.948, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "aethercryo-crystal",
            label: "氷晶追撃",
            startOffset: 1.5,
            interval: 1.4,
            count: 8,
            hit: { label: "氷晶", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.455, gauge: 1, icdGroup: "aethercryo-e" },
          },
        ],
      },
      n2c_conduct: {
        id: "n2c_conduct",
        shortLabel: "4×N2C(星電導)",
        name: "星重撃(星電導533.3%) + 強化N2C×4 (A1氷付与+80%ATK)",
        kind: "charged",
        duration: 5.8,
        hits: [
          // 1セット目: N2 (A1 +80%) + 星重撃 (星電導扱い: 110.5%+140% + 142.8%+140% = 533.3%)
          { offset: 0.35, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6789, gauge: 1, icdGroup: "mc-na" },
          { offset: 0.65, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6585, gauge: 1, icdGroup: "mc-na" },
          { offset: 1.1, label: "星重撃(星電導1)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.505, gauge: 0, icdGroup: "none", stellarType: "conduct" },
          { offset: 1.25, label: "星重撃(星電導2)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.828, gauge: 0, icdGroup: "none", stellarType: "conduct" },
          // 2〜4セット目: A1氷強化 N2C×3
          { offset: 1.8, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6789, gauge: 1, icdGroup: "mc-na", hits: 3, hitInterval: 1.35 },
          { offset: 2.1, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6585, gauge: 1, icdGroup: "mc-na", hits: 3, hitInterval: 1.35 },
          { offset: 2.5, label: "氷重撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 4.133, gauge: 1, icdGroup: "mc-ca", hits: 3, hitInterval: 1.35 },
        ],
      },
      n2c_swirl: {
        id: "n2c_swirl",
        shortLabel: "N2C(星拡散)",
        name: "N2 + 星重撃(星拡散533.3%)",
        kind: "charged",
        duration: 1.35,
        hits: [
          { offset: 0.3, label: "通常1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.8789, gauge: 1, icdGroup: "mc-na" },
          { offset: 0.75, label: "星重撃(星拡散1)", category: "stellarSwirl", element: "cryo", scaleStat: "atk", multiplier: 2.505, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          { offset: 0.9, label: "星重撃(星拡散2)", category: "stellarSwirl", element: "cryo", scaleStat: "atk", multiplier: 2.828, gauge: 0, icdGroup: "none", stellarType: "swirl" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q(星電導)",
        name: "氷槍の嵐 (星電導 109.3%×5 + C6味方星反応+40%)",
        kind: "burst",
        duration: 1.35,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "aethercryo-c6-stellar",
            label: "氷主人公C6: チーム星反応ダメ+40% (15s)",
            target: "party",
            startOffset: 0.6,
            duration: 15,
            dynamic: ({ sourceSlot }) => ({
              stellarDmgBonus: sourceSlot.constellation >= 6 ? 40 : 0,
            }),
          },
        ],
        hits: [
          // burstSSC Lv13 (0.781) + 8層 (0.03905*8 = 0.3124) = 1.0934 × 5ヒット
          { offset: 0.7, label: "氷槍(星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.0934, gauge: 0, icdGroup: "none", hits: 5, hitInterval: 0.14, stellarType: "conduct" },
        ],
      },
      q_swirl: {
        id: "q_swirl",
        shortLabel: "Q(星拡散)",
        name: "氷槍の嵐 (星拡散 164.0%×5 + C6味方星反応+40%)",
        kind: "burst",
        duration: 1.35,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "aethercryo-c6-stellar",
            label: "氷主人公C6: チーム星反応ダメ+40% (15s)",
            target: "party",
            startOffset: 0.6,
            duration: 15,
            dynamic: ({ sourceSlot }) => ({
              stellarDmgBonus: sourceSlot.constellation >= 6 ? 40 : 0,
            }),
          },
        ],
        hits: [
          // burstSSw Lv13 (1.1715) + 8層 (0.05858*8 = 0.4686) = 1.6401 × 5ヒット
          { offset: 0.7, label: "氷槍(星拡散)", category: "stellarSwirl", element: "cryo", scaleStat: "atk", multiplier: 1.6401, gauge: 0, icdGroup: "none", hits: 5, hitInterval: 0.14, stellarType: "swirl" },
        ],
      },
    },
  },

  // ===================== コロンビーナ (水 / 法器 / 月反応中核: Q月ダメ+40%・重力波追撃・基礎+7%) =====================
  columbina: {
    defaultMains: { sands: "hpPct", goblet: "hpPct", circlet: "cr" },
    subStatPriority: ["cr", "cd", "hpPct", "er"],
    passive: () => ({
      cr: 15, // A1: 3スタックで会心率+15% (月反応基礎ダメ+7%はEのチームバフ側で適用し二重加算を防止)
    }),
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "潮汐の引力 (継続水追撃 + 月反応重力波×6 + 水粒子5)",
        kind: "skill",
        duration: 0.65,
        cooldown: 17,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "hydro", count: 5 }],
        buffs: [
          {
            id: "columbina-moonsign",
            label: "コロンビーナ: チーム月反応基礎ダメ+7%",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats }) => ({
              stellarBaseDmgBonus: Math.min(7, (sourceStats.hp / 1000) * 0.2),
            }),
          },
        ],
        hits: [
          { offset: 0.35, label: "引力初撃", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.301, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "columbina-dot",
            label: "潮汐DoT",
            startOffset: 2.0,
            interval: 2.0,
            count: 9,
            hit: { label: "潮汐水波", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.1685, gauge: 1, icdGroup: "columbina-e" },
          },
          {
            id: "columbina-lunar-wave",
            label: "重力波 (月反応)",
            startOffset: 2.5,
            interval: 2.8,
            count: 6,
            hit: { label: "重力波 (月結晶/月感電)", category: "lunar", element: "hydro", scaleStat: "hp", multiplier: 0.1588, gauge: 0, icdGroup: "none", lunarType: "crystallize" },
          },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "月の領域 (チーム月反応ダメ+40% + 58%HP)",
        kind: "burst",
        duration: 1.5,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "columbina-q-lunar",
            label: "コロンビーナQ: チーム月反応ダメ+40%",
            target: "party",
            startOffset: 0.5,
            duration: 20,
            stats: {
              reactionDmgBonus: { lunarBloom: 40, lunarCharged: 40, lunarCrystallize: 40 },
            },
          },
        ],
        hits: [
          { offset: 0.9, label: "月の領域", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.5803, gauge: 2, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== ラウマ (草 / 法器 / 草水耐性-25% + 月開花会心10/20 + Q実数加算 400%EM/500%EM) =====================
  lauma: {
    defaultMains: { sands: "em", goblet: "em", circlet: "em" },
    subStatPriority: ["em", "er", "cr", "cd"],
    comboOverrides: {
      he: {
        id: "he",
        shortLabel: "hE",
        name: "霜林の聖域 (草・水耐性-25% + 継続草追撃 + 草粒子5)",
        kind: "skill",
        duration: 0.85,
        cooldown: 12,
        cdGroup: "skill",
        particles: [{ offset: 0.45, element: "dendro", count: 5 }],
        buffs: [
          {
            id: "lauma-shred-a1",
            label: "ラウマ: 草・水耐性-25% & A1 (初照:開花会心15/100, 満照:月開花+10/+20)",
            target: "party",
            startOffset: 0.2,
            duration: 18,
            dynamic: ({ partySlots }) => {
              const moonsignIds = new Set([
                "lauma", "nefer", "flins", "ineffa", "columbina", "zibai", "illuga", "linnea", "aino",
              ]);
              const msCount = partySlots.filter((s) => moonsignIds.has(s.charId)).length;
              return {
                resShred: { dendro: 25, hydro: 25 },
                // lauma/asc.go: 満照(月兆2人以上)のときのみ月開花CR+10%/CD+20% (初照は開花会心15/100をdamage.tsで適用)
                cr: msCount >= 2 ? 10 : 0,
                cd: msCount >= 2 ? 20 : 0,
              };
            },
          },
        ],
        hits: [
          // lauma/skill.go L123, L156: 草露3層消費で skillHold2(284.54%) × 3 = 853.62% EM の月開花ダメ!
          { offset: 0.45, label: "霜林長押し初撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 2.37, gauge: 1, icdGroup: "none" },
          { offset: 0.75, label: "霜林長押し (月開花×3層)", category: "lunar", element: "dendro", scaleStat: "em", multiplier: 8.5362, gauge: 0, icdGroup: "none", lunarType: "bloom" },
        ],
        offFields: [
          {
            id: "lauma-sanctuary",
            label: "霜林の聖域",
            // lauma/skill.go: skillFirstTickDelay=62f(1.03s), interval=117f(1.95s), skillTicks=8, ICDTagNone(毎回1U草付着!)
            startOffset: 1.03,
            interval: 1.95,
            count: 8,
            hit: { label: "霜林追撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.728, emMultiplier: 3.456, gauge: 1, icdGroup: "none" },
          },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "聖歌 (開花+500%EM & 月開花+400%EM 実数ダメージ加算)",
        kind: "burst",
        duration: 1.5,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "lauma-q-flat",
            label: "ラウマQ: 開花+500%EM / 月開花+400%EM 実数加算",
            target: "party",
            startOffset: 0.5,
            duration: 18,
            dynamic: ({ sourceStats }) => ({
              flatDmg: {
                bloom: sourceStats.em * 5.0,
                lunarBloom: sourceStats.em * 4.0,
              },
            }),
          },
        ],
        hits: [],
      },
    },
  },

  // ===================== ネフェル (草 / 法器 / 月開花メインアタッカー: 重撃幻影連撃) =====================
  nefer: {
    defaultMains: { sands: "em", goblet: "em", circlet: "cd" },
    subStatPriority: ["cr", "cd", "em", "atkPct"],
    passive: ({ stats }) => ({
      stellarBaseDmgBonus: Math.min(14, (stats.em / 100) * 1.4),
      reactionDmgBonus: { lunarBloom: 30 },
    }),
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "幻影展開 (草粒子4)",
        kind: "skill",
        duration: 0.55,
        cooldown: 8,
        cdGroup: "skill",
        particles: [{ offset: 0.35, element: "dendro", count: 4 }],
        hits: [
          { offset: 0.3, label: "スキル展開", category: "skill", element: "dendro", scaleStat: "em", multiplier: 1.8, gauge: 1, icdGroup: "none" },
        ],
      },
      mabo: {
        id: "mabo",
        shortLabel: "月開花連撃",
        name: "幻影重撃 6連 (各3ヒット=18発 月開花ダメージ)",
        kind: "charged",
        duration: 7.2,
        particles: [{ offset: 3.5, element: "dendro", count: 4 }],
        hits: [
          // 6回の特殊重撃 × 各3ヒット (月開花扱い, EM参照)
          { offset: 0.5, label: "幻影重撃・本撃 (月開花)", category: "lunar", element: "dendro", scaleStat: "em", multiplier: 2.65, gauge: 1, icdGroup: "nefer-ca", hits: 6, hitInterval: 1.1, lunarType: "bloom" },
          { offset: 0.7, label: "幻影重撃・追撃1 (月開花)", category: "lunar", element: "dendro", scaleStat: "em", multiplier: 2.15, gauge: 0, icdGroup: "none", hits: 6, hitInterval: 1.1, lunarType: "bloom" },
          { offset: 0.9, label: "幻影重撃・追撃2 (月開花)", category: "lunar", element: "dendro", scaleStat: "em", multiplier: 2.15, gauge: 0, icdGroup: "none", hits: 6, hitInterval: 1.1, lunarType: "bloom" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (月開花大ダメージ)",
        kind: "burst",
        duration: 1.5,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.9, label: "爆発 (月開花)", category: "lunar", element: "dendro", scaleStat: "em", multiplier: 6.2, gauge: 2, icdGroup: "none", lunarType: "bloom" },
        ],
      },
    },
  },

  // ===================== 茲白 (岩 / 片手剣 / 防御参照 月結晶メインアタッカー) =====================
  zibai: {
    defaultMains: { sands: "defPct", goblet: "defPct", circlet: "cd" },
    subStatPriority: ["cr", "cd", "defPct", "em"],
    passive: ({ stats, partyElements }) => {
      const geos = Math.max(0, (partyElements ?? []).filter((e) => e === "geo").length - 1);
      const hydros = (partyElements ?? []).filter((e) => e === "hydro").length;
      return {
        defPct: geos * 15,
        em: hydros * 60,
        stellarBaseDmgBonus: Math.min(14, (stats.def / 100) * 0.7),
      };
    },
    comboOverrides: {
      e_combo: {
        id: "e_combo",
        shortLabel: "E 連撃",
        name: "月結晶剣舞 (防御参照 月結晶連撃×12 + 岩粒子5)",
        kind: "skill",
        duration: 8.2,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.5, element: "geo", count: 5 }],
        hits: [
          { offset: 0.5, label: "月結晶剣撃", category: "lunar", element: "geo", scaleStat: "def", multiplier: 1.65, gauge: 1, icdGroup: "zibai-na", hits: 8, hitInterval: 0.85, lunarType: "crystallize" },
          { offset: 1.7, label: "駿馬踏破 (月結晶+60%DEF)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 2.85, gauge: 1, icdGroup: "none", hits: 4, hitInterval: 1.85, lunarType: "crystallize" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (月結晶2連撃)",
        kind: "burst",
        duration: 1.5,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.8, label: "爆発1段 (月結晶)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 2.4, gauge: 1, icdGroup: "none", lunarType: "crystallize" },
          { offset: 1.2, label: "爆発2段 (月結晶)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 3.4, gauge: 1, icdGroup: "none", lunarType: "crystallize" },
        ],
      },
    },
  },

  // ===================== イルーガ (岩 / 長柄 / 月結晶特化サポ: Q実数加算567%EM + 会心/熟知) =====================
  illuga: {
    defaultMains: { sands: "em", goblet: "em", circlet: "em" },
    subStatPriority: ["em", "er", "cr", "cd"],
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "元素スキル (岩粒子4)",
        kind: "skill",
        duration: 0.6,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "geo", count: 4 }],
        hits: [
          { offset: 0.35, label: "イルーガ E", category: "skill", element: "geo", scaleStat: "em", multiplier: 8.6861, gauge: 1, icdGroup: "none" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (月結晶+567%EM実数加算 + 岩+84%EM + 会心/熟知配布)",
        kind: "burst",
        duration: 1.45,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "illuga-q-lcr",
            label: "イルーガQ+A1+A4: 月結晶実数加算567%EM & 会心/熟知配布",
            target: "party",
            startOffset: 0.4,
            duration: 20,
            dynamic: ({ sourceStats, sourceSlot }) => {
              const isC6 = sourceSlot.constellation >= 6;
              return {
                flatDmg: {
                  lunarCrystallize: sourceStats.em * (4.0666 + 1.6),
                  geo: sourceStats.em * (0.6048 + 0.24),
                },
                cr: isC6 ? 10 : 5,
                cd: isC6 ? 30 : 10,
                em: isC6 ? 80 : 50,
              };
            },
          },
        ],
        hits: [
          { offset: 0.85, label: "イルーガ Q", category: "burst", element: "geo", scaleStat: "em", multiplier: 14.8896, gauge: 1, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== リンネア (岩 / 弓 / A1岩耐性-30% + 基礎ダメ+14% + 月結晶720%DEF連撃) =====================
  linnea: {
    defaultMains: { sands: "defPct", goblet: "defPct", circlet: "cd" },
    subStatPriority: ["cr", "cd", "defPct", "er"],
    // 月結晶基礎ダメ+14%および熟知配布(DEF*5%)は E のチームバフ (linnea-a1-a4) 側で適用し本人二重加算を防止
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "ルミ召喚 (岩耐性-30% + 基礎+14% + 月結晶ミリオン720%DEF×3 + 岩粒子4)",
        kind: "skill",
        duration: 0.65,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "geo", count: 4 }],
        buffs: [
          {
            id: "linnea-a1-a4",
            label: "リンネア: 岩耐性-30% & 熟知配布 & 月結晶基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats }) => ({
              resShred: { geo: 30 },
              em: Math.round(sourceStats.def * 0.05),
              stellarBaseDmgBonus: Math.min(14, (sourceStats.def / 100) * 0.7),
            }),
          },
        ],
        hits: [
          { offset: 0.35, label: "ルミ強打", category: "skill", element: "geo", scaleStat: "def", multiplier: 1.728, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "linnea-lumi-lcr",
            label: "ルミ・ミリオン (月結晶)",
            startOffset: 2.2,
            interval: 4.0,
            count: 4,
            hit: { label: "ルミ・ミリオン (月結晶)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 3.6, gauge: 1, icdGroup: "none", lunarType: "crystallize" },
          },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (全体回復 & 防御参照支援)",
        kind: "burst",
        duration: 1.4,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.8, label: "リンネア Q", category: "burst", element: "geo", scaleStat: "def", multiplier: 2.88, gauge: 1, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== フリンズ (雷 / 長柄 / 月感電メイン: 特殊爆発シンフォニー連発 + 基礎+14%) =====================
  flins: {
    passive: ({ stats }) => ({
      stellarBaseDmgBonus: Math.min(14, (stats.atk / 100) * 0.7),
      reactionDmgBonus: { lunarCharged: 20 }, // A1
      em: Math.min(160, stats.atk * 0.08), // A4
    }),
    comboOverrides: {
      e_q_combo: {
        id: "e_q_combo",
        shortLabel: "E sQ連撃",
        name: "北国の嵐 (強化通常 + 特殊爆発シンフォニー×3 月感電 + 雷粒子6)",
        kind: "special",
        duration: 8.6,
        cooldown: 16,
        cdGroup: "skill",
        usesBurstEnergy: true,
        particles: [
          { offset: 0.5, element: "electro", count: 3 },
          { offset: 4.5, element: "electro", count: 3 },
        ],
        hits: [
          { offset: 0.45, label: "スキル突進", category: "skill", element: "electro", scaleStat: "atk", multiplier: 3.2112, gauge: 1, icdGroup: "none" },
          // 1回目の特殊爆発シンフォニー (128.6% + 追加187.1%, 月感電係数3.0x!)
          { offset: 1.3, label: "雷鳴交響曲 (月感電)", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 1.2862, gauge: 1, icdGroup: "none", lunarType: "charged" },
          { offset: 1.55, label: "雷鳴交響曲・追加 (月感電)", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 1.8709, gauge: 0, icdGroup: "none", lunarType: "charged" },
          // 雷通常連撃
          { offset: 2.2, label: "強化通常連撃", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.6, gauge: 1, icdGroup: "flins-na", hits: 6, hitInterval: 0.42 },
          // 2回目の特殊爆発シンフォニー (月感電係数3.0x!)
          { offset: 4.8, label: "雷鳴交響曲 (月感電)", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 1.2862, gauge: 1, icdGroup: "none", lunarType: "charged" },
          { offset: 5.05, label: "雷鳴交響曲・追加 (月感電)", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 1.8709, gauge: 0, icdGroup: "none", lunarType: "charged" },
          // 通常連撃2
          { offset: 5.7, label: "強化通常連撃2", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.6, gauge: 1, icdGroup: "flins-na", hits: 5, hitInterval: 0.42 },
          // 3回目の締めシンフォニー (月感電)
          { offset: 7.9, label: "雷鳴交響曲・終 (月感電)", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 1.2862, gauge: 1, icdGroup: "none", lunarType: "charged" },
          { offset: 8.15, label: "雷鳴交響曲・終追加 (月感電)", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 1.8709, gauge: 0, icdGroup: "none", lunarType: "charged" },
        ],
      },
    },
  },

  // ===================== イネファ (雷 / 長柄 / A1月感電追撃65%×10 + A4熟知配布 + 基礎+14%) =====================
  ineffa: {
    // 月感電基礎ダメ+14%は E のチームバフ (ineffa-moonsign) 側で適用し本人二重加算を防止
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "ビルギッタ展開 (継続雷173% + A1月感電65%×10 + 雷粒子5)",
        kind: "skill",
        duration: 0.65,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "electro", count: 5 }],
        buffs: [
          {
            id: "ineffa-moonsign",
            label: "イネファ: チーム月感電基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats }) => ({
              stellarBaseDmgBonus: Math.min(14, (sourceStats.atk / 100) * 0.7),
            }),
          },
        ],
        hits: [
          { offset: 0.35, label: "スキル初撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.5552, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "ineffa-dot",
            label: "ビルギッタ雷撃",
            startOffset: 2.0,
            interval: 2.0,
            count: 9,
            hit: { label: "ビルギッタ雷撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.728, gauge: 1, icdGroup: "ineffa-e" },
          },
          {
            id: "ineffa-a1-lc",
            label: "A1 過電流 (月感電)",
            startOffset: 2.1,
            interval: 2.0,
            count: 9,
            hit: { label: "A1 過電流 (月感電)", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 0.65, gauge: 0, icdGroup: "none", lunarType: "charged" },
          },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (1218%雷 + A4チーム熟知6%ATK配布)",
        kind: "burst",
        duration: 1.5,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "ineffa-a4-em",
            label: "イネファA4: チーム熟知配布 (6% ATK)",
            target: "party",
            startOffset: 0.5,
            duration: 20,
            dynamic: ({ sourceStats }) => ({ em: Math.round(sourceStats.atk * 0.06) }),
          },
        ],
        hits: [
          { offset: 0.9, label: "爆発雷撃", category: "burst", element: "electro", scaleStat: "atk", multiplier: 12.1824, gauge: 2, icdGroup: "none" },
        ],
      },
    },
  },
};
