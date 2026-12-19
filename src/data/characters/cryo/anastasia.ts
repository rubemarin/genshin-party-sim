import type { CharacterDef } from "../../../types/sim";

export const anastasia: CharacterDef = {
  id: "anastasia",
  name: "アナスターシャ",
  enName: "anastasia",
  element: "cryo",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/anastasia.webp",
  energyCost: 50,
  base: {
      "hp": 12735.75,
      "atk": 356.38,
      "def": 778.55,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  enablesStellarConduct: true,
  enablesStellarSwirl: true,
  defaultWeaponId: "silverdawn",
  defaultArtifactId: "heartofthefurnace",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "atkPct",
      "circlet": "cd"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "em"
    ],
  passive: () => ({
      // 星基礎ダメ+14%とA1偉勲(会心ダメ+12%/封印分配)は E/hE/Q(栄光) のバフ側で適用
    }),
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "極星の聖裁 (慈愛: 蒼星の聖冠10発 + A1勲功会心ダメ+12%/慈愛封印時+16% + 氷粒子5)",
        kind: "skill",
        duration: 0.6,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.35, element: "cryo", count: 5 }],
        buffs: [
          {
            id: "anastasia-a1-cd",
            label: "アナスターシャA1勲功: チーム会心ダメ+12% (慈愛封印時+16% / C1+攻撃15%or熟知60 / C4×1.3) & 星基礎+14%",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats, sourceSlot, targetSlot, partySlots, partyElements }) => {
              const c4 = sourceSlot.constellation >= 4 ? 1.3 : 1.0;
              const isSelf = targetSlot.charId === "anastasia";
              const tIdx = partySlots.indexOf(targetSlot);
              const targetEl = tIdx >= 0 ? partyElements?.[tIdx] : undefined;
              // C0: 慈愛封印時は自身分(12%)を味方3人に分配(+4% -> 計+16%)
              // C1: 分配元も維持 + 慈愛封印時は300%分配(味方3人それぞれに自身分+12%＆攻撃+15%を追加)
              if (sourceSlot.constellation >= 1) {
                const selfCd = 12 * c4;
                const selfAtk = 15 * c4;
                const baseCd = 12 * c4;
                const baseAtk = targetEl === "cryo" ? 15 * c4 : 0;
                const baseEm = targetEl && targetEl !== "cryo" ? 60 * c4 : 0;
                return {
                  cd: isSelf ? baseCd : baseCd + selfCd,
                  atkPct: isSelf ? baseAtk : baseAtk + selfAtk,
                  em: baseEm,
                  stellarBaseDmgBonus: Math.min(14, Math.floor((sourceStats.atk / 100) * 0.7 * 100) / 100),
                };
              }
              return {
                cd: (isSelf ? 12 : 16) * c4,
                stellarBaseDmgBonus: Math.min(14, Math.floor((sourceStats.atk / 100) * 0.7 * 100) / 100),
              };
            },
          },
          {
            id: "anastasia-c2-love",
            label: "アナスターシャC2(慈愛): チーム星反応会心ダメ+50% (30s)",
            target: "party",
            startOffset: 0.2,
            duration: 30,
            dynamic: ({ sourceSlot }) => ({
              stellarCdBonus: sourceSlot.constellation >= 2 ? 50 : 0,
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
            count: 10,
            hit: { label: "蒼星の聖冠", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.152, gauge: 1, icdGroup: "anastasia-e" },
          },
          {
            id: "anastasia-crown-ssc",
            label: "蒼星の聖冠 (星反応)",
            startOffset: 2.07,
            interval: 1.97,
            count: 10,
            hit: { label: "蒼星の聖冠 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.6048, gauge: 0, icdGroup: "none", stellarType: "conduct" },
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "新世界へ (慈愛爆発: チーム星反応ダメ+30%/20s + 聖冠追撃強化 + 待機封印→次登場で凱旋自動発動)",
        kind: "burst",
        duration: 1.82,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "anastasia-q-stellar",
            label: "アナスターシャQ(新世界へ): チーム星反応ダメ+30% (20s)",
            target: "party",
            startOffset: 0.5,
            duration: 20,
            stats: { stellarDmgBonus: 30 },
          },
        ],
        hits: [
          { offset: 1.75, label: "新世界へ 初撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 3.6072, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "he",
        shortLabel: "hE",
        name: "極星の聖裁・長押し (栄光の加護15s + A1勲功会心ダメ+12% + 氷粒子5)",
        kind: "skill",
        duration: 0.65,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.35, element: "cryo", count: 5 }],
        buffs: [
          {
            id: "anastasia-a1-cd",
            label: "アナスターシャA1勲功: チーム会心ダメ+12% & 星基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats, sourceSlot, targetSlot, partySlots, partyElements }) => {
              const c4 = sourceSlot.constellation >= 4 ? 1.3 : 1.0;
              const tIdx = partySlots.indexOf(targetSlot);
              const targetEl = tIdx >= 0 ? partyElements?.[tIdx] : undefined;
              return {
                cd: 12 * c4,
                atkPct: sourceSlot.constellation >= 1 && targetEl === "cryo" ? 15 * c4 : 0,
                em: sourceSlot.constellation >= 1 && targetEl && targetEl !== "cryo" ? 60 * c4 : 0,
                stellarBaseDmgBonus: Math.min(14, Math.floor((sourceStats.atk / 100) * 0.7 * 100) / 100),
              };
            },
          },
        ],
        hits: [
          { offset: 0.35, label: "極星の聖裁 (長押し)", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 2.8368, gauge: 1, icdGroup: "none" },
        ],
      },
    {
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
            label: "アナスターシャ封印分配: 本人会心ダメ追加+36% (A1と計+48% / C4×1.3)",
            target: "self",
            startOffset: 0.4,
            duration: 16,
            dynamic: ({ sourceSlot }) => {
              const c4 = sourceSlot.constellation >= 4 ? 1.3 : 1.0;
              return { cd: 36 * c4 };
            },
          },
        ],
        hits: [
          { offset: 1.15, label: "明けゆく極夜 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 5.6112, gauge: 0, icdGroup: "none", stellarType: "conduct" },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "栄光 槍通常 N(x) (1〜5段自由指定・星閃時は各段最後が星反応)",
        kind: "normal",
        duration: 0.4,
        hits: [
          { offset: 0.22, label: "栄光N1 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.7801, gauge: 0, icdGroup: "anastasia-na", stellarType: "conduct" },
        ],
        normalSequence: [
          {
            stepDuration: 0.4,
            hits: [
              { offset: 0.22, label: "栄光N1 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.7801, gauge: 0, icdGroup: "anastasia-na", stellarType: "conduct" },
            ],
          },
          {
            stepDuration: 0.42,
            hits: [
              { offset: 0.14, label: "栄光N2 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.5913, gauge: 1, icdGroup: "anastasia-na" },
              { offset: 0.26, label: "栄光N2 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.8174, gauge: 0, icdGroup: "anastasia-na", stellarType: "conduct" },
            ],
          },
          {
            stepDuration: 0.46,
            hits: [
              { offset: 0.22, label: "栄光N3 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.9922, gauge: 0, icdGroup: "anastasia-na", stellarType: "conduct" },
            ],
          },
          {
            stepDuration: 0.82,
            hits: [
              { offset: 0.2, label: "栄光N4 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.5295, gauge: 1, icdGroup: "anastasia-na", hits: 2, hitInterval: 0.14 },
              { offset: 0.54, label: "栄光N4 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.134, gauge: 0, icdGroup: "anastasia-na", stellarType: "conduct" },
            ],
          },
          {
            stepDuration: 0.9,
            hits: [
              { offset: 0.2, label: "栄光N5 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.6378, gauge: 1, icdGroup: "anastasia-na", hits: 2, hitInterval: 0.16 },
              { offset: 0.6, label: "栄光N5 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.3837, gauge: 0, icdGroup: "anastasia-na", stellarType: "conduct" },
            ],
          },
        ],
      },
    {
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
    {
        id: "n5",
        shortLabel: "N5",
        name: "栄光 槍通常5段 (V4: N1-N5 星電導計510.7% + 氷292.6%)",
        kind: "normal",
        duration: 3,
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
    {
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
    {
        id: "se2",
        shortLabel: "sE2",
        name: "蒼星の聖勅・殲滅 2段目 (V4: 星電導200.4%)",
        kind: "special",
        duration: 0.75,
        hits: [
          { offset: 0.45, label: "殲滅2段 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.004, gauge: 1, icdGroup: "none", stellarType: "conduct" },
        ],
      },
    {
        id: "se3",
        shortLabel: "sE3",
        name: "蒼星の聖勅・殲滅 3段目 (V4: 星電導280.6% / 加護停止解除)",
        kind: "special",
        duration: 0.85,
        hits: [
          { offset: 0.55, label: "殲滅3段 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.8056, gauge: 1, icdGroup: "none", stellarType: "conduct" },
        ],
      },
    {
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
    {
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
  ],
};
