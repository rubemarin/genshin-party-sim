import type { CharacterDef } from "../../../types/sim";

export const odette: CharacterDef = {
  id: "odette",
  name: "オデット",
  enName: "Odette",
  element: "cryo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/odette.webp",
  energyCost: 60,
  base: { hp: 12980.67, atk: 334.85, def: 787.0, em: 0 },
  ascension: { cd: 38.4 },
  enablesStellarConduct: true,
  enablesStellarSwirl: true,
  defaultWeaponId: "whitelake_frostfeather",
  defaultArtifactId: "heart_of_the_furnace",
  defaultMains: { sands: "atkPct", goblet: "atkPct", circlet: "cd" },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: () => ({
      // A1(春の華)・A4(星反応最大1.3x)・C1〜C6・星反応基礎ダメ+14%は E/Q バフ＆simulator.ts の動的処理側で正確に適用
    }),
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "元素スキル (粒子生成 + チーム星バフ)",
        kind: "skill",
        duration: 0.667,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.383, element: "cryo", count: 5 }],
        buffs: [
          {
            id: "odette-team-star",
            label: "オデットA1春の華: チーム星反応ダメ+60% (C1:+90% / C2:攻撃+7%/層 & 耐性-20%) & 星基礎+14%",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats, sourceSlot, stellarConductStacks, stellarSwirlStacks }) => {
              const baseB = Math.min(
                14,
                Math.floor(((sourceStats.atk / 100) * 0.7) * 100) / 100,
              );
              const layers = sourceSlot.constellation >= 1 ? 6 : 4;
              const isSwirl = stellarConductStacks === 0 && stellarSwirlStacks > 0;
              return {
                stellarDmgBonus: layers * 15,
                stellarBaseDmgBonus: baseB,
                atkPct: sourceSlot.constellation >= 2 ? layers * 7 : 0,
                ...(sourceSlot.constellation >= 2
                  ? {
                      resShred: isSwirl
                        ? { cryo: 20, anemo: 20 }
                        : { cryo: 20, electro: 20 },
                    }
                  : {}),
              };
            },
          },
        ],
        hits: [
          {
            offset: 0.383,
            label: "元素スキル",
            category: "skill",
            element: "cryo",
            scaleStat: "atk",
            multiplier: 1.9454,
            gauge: 1,
            icdGroup: "none",
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "疾きブルーバードの夢 (氷斬撃×3+最終撃 + 雪鳥の夢50%/C4味方+25% + 6s間EがsE化)",
        kind: "burst",
        duration: 1.767,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        // Q→sEルートでは直後の払暁のコーダ継続ダメで氷粒子5個(CT12s)が生成されるためここに計上
        particles: [{ offset: 2.0, element: "cryo", count: 5 }],
        buffs: [
          {
            id: "odette-snow-swans-dream",
            label: "オデットQ(雪鳥の夢): 自身星反応ダメ+50% (C4: 他キャラ+25%, 20s)",
            target: "party",
            startOffset: 2.4,
            duration: 20,
            dynamic: ({ sourceSlot, targetSlot }) => {
              const isSelf = targetSlot.charId === "odette";
              if (isSelf) return { stellarDmgBonus: 50 };
              return { stellarDmgBonus: sourceSlot.constellation >= 4 ? 25 : 0 };
            },
          },
          {
            id: "odette-team-star",
            label: "オデットA1春の華: チーム星反応ダメ+60% (C1:+90% / C2:攻撃+7%/層 & 耐性-20%) & 星基礎+14%",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats, sourceSlot, stellarConductStacks, stellarSwirlStacks }) => {
              const baseB = Math.min(
                14,
                Math.floor(((sourceStats.atk / 100) * 0.7) * 100) / 100,
              );
              const layers = sourceSlot.constellation >= 1 ? 6 : 4;
              const isSwirl = stellarConductStacks === 0 && stellarSwirlStacks > 0;
              return {
                stellarDmgBonus: layers * 15,
                stellarBaseDmgBonus: baseB,
                atkPct: sourceSlot.constellation >= 2 ? layers * 7 : 0,
                ...(sourceSlot.constellation >= 2
                  ? {
                      resShred: isSwirl
                        ? { cryo: 20, anemo: 20 }
                        : { cryo: 20, electro: 20 },
                    }
                  : {}),
              };
            },
          },
        ],
        hits: [
          {
            offset: 1.87,
            label: "元素爆発 斬撃",
            category: "burst",
            element: "cryo",
            scaleStat: "atk",
            multiplier: 1.9832,
            gauge: 1,
            icdGroup: "odette-q",
            hits: 3,
            hitInterval: 0.23,
          },
          {
            offset: 2.4,
            label: "元素爆発 最終撃",
            category: "burst",
            element: "cryo",
            scaleStat: "atk",
            multiplier: 3.0649,
            gauge: 1,
            icdGroup: "odette-q",
          },
        ],
      },
    {
        id: "se",
        shortLabel: "sE",
        hidden: true,
        name: "払暁のコーダ (氷DoT×3 + 星電導 + ダンスダブル追撃)",
        kind: "special",
        duration: 1.233,
        hits: [
          {
            offset: 0.18,
            label: "払暁のコーダ 氷DoT",
            category: "skill",
            element: "cryo",
            scaleStat: "atk",
            multiplier: 1.7251,
            gauge: 1,
            icdGroup: "odette-coda-dot",
            hits: 3,
            hitInterval: 0.14,
          },
          {
            offset: 1.03,
            label: "払暁のコーダ (星電導)",
            category: "stellarConduct",
            element: "cryo",
            scaleStat: "atk",
            multiplier: 5.5037,
            specialMult: 1.3, // A4: 攻撃力3000で最大1.3x
            gauge: 1,
            icdGroup: "none",
            stellarType: "conduct",
          },
        ],
        offFields: [
          {
            id: "odette-plume-cryo",
            label: "ブルーム攻撃 (氷)",
            startOffset: 1.9,
            interval: 3.9,
            count: 5,
            hit: {
              label: "ブルーム攻撃",
              category: "skill",
              element: "cryo",
              scaleStat: "atk",
              multiplier: 0.7747,
              gauge: 1,
              icdGroup: "none",
            },
          },
          {
            id: "odette-plume-ssc",
            label: "ブルーム攻撃 (星電導)",
            startOffset: 1.95,
            interval: 3.9,
            count: 5,
            hit: {
              label: "ブルーム攻撃 (星電導)",
              category: "stellarConduct",
              element: "cryo",
              scaleStat: "atk",
              multiplier: 0.4864,
              specialMult: 1.3,
              gauge: 0,
              icdGroup: "none",
              stellarType: "conduct",
            },
          },
          {
            id: "odette-wing-cryo",
            label: "ウィング攻撃 (氷)",
            startOffset: 3.72,
            interval: 3.9,
            count: 5,
            hit: {
              label: "ウィング攻撃",
              category: "skill",
              element: "cryo",
              scaleStat: "atk",
              multiplier: 0.9264,
              gauge: 1,
              icdGroup: "none",
            },
          },
          {
            id: "odette-wing-ssc",
            label: "ウィング攻撃 (星電導)",
            startOffset: 3.77,
            interval: 3.9,
            count: 5,
            hit: {
              label: "ウィング攻撃 (星電導)",
              category: "stellarConduct",
              element: "cryo",
              scaleStat: "atk",
              multiplier: 0.5816,
              specialMult: 1.3,
              gauge: 0,
              icdGroup: "none",
              stellarType: "conduct",
            },
          },
        ],
      },
    {
        id: "se_swirl",
        shortLabel: "sE(拡散)",
        hidden: true,
        name: "払暁のコーダ (星拡散モード + ダンスダブル星拡散追撃)",
        kind: "special",
        duration: 1.233,
        hits: [
          {
            offset: 0.18,
            label: "払暁のコーダ 氷DoT",
            category: "skill",
            element: "cryo",
            scaleStat: "atk",
            multiplier: 1.7251,
            gauge: 1,
            icdGroup: "odette-coda-dot",
            hits: 3,
            hitInterval: 0.14,
          },
          {
            offset: 1.03,
            label: "払暁のコーダ (星拡散)",
            category: "stellarSwirl",
            element: "cryo",
            scaleStat: "atk",
            multiplier: 8.2555,
            specialMult: 1.3,
            gauge: 1,
            icdGroup: "none",
            stellarType: "swirl",
          },
        ],
        offFields: [
          {
            id: "odette-plume-cryo",
            label: "ブルーム攻撃 (氷)",
            startOffset: 1.9,
            interval: 3.9,
            count: 5,
            hit: { label: "ブルーム攻撃", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.7747, gauge: 1, icdGroup: "none" },
          },
          {
            id: "odette-plume-ssw",
            label: "ブルーム攻撃 (星拡散)",
            startOffset: 1.95,
            interval: 3.9,
            count: 5,
            hit: { label: "ブルーム攻撃 (星拡散)", category: "stellarSwirl", element: "cryo", scaleStat: "atk", multiplier: 0.7295, specialMult: 1.3, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          },
          {
            id: "odette-wing-cryo",
            label: "ウィング攻撃 (氷)",
            startOffset: 3.72,
            interval: 3.9,
            count: 5,
            hit: { label: "ウィング攻撃", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.9264, gauge: 1, icdGroup: "none" },
          },
          {
            id: "odette-wing-ssw",
            label: "ウィング攻撃 (星拡散)",
            startOffset: 3.77,
            interval: 3.9,
            count: 5,
            hit: { label: "ウィング攻撃 (星拡散)", category: "stellarSwirl", element: "cryo", scaleStat: "atk", multiplier: 0.8724, specialMult: 1.3, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "雪鳥のヴァリエーション N(x) (1〜5段)",
        kind: "normal",
        duration: 0.283,
        hits: [
          { offset: 0.15, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0251, gauge: 0 },
        ],
        normalSequence: [
          { stepDuration: 0.283, hits: [{ offset: 0.15, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0251, gauge: 0 }] },
          { stepDuration: 0.317, hits: [{ offset: 0.15, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0182, gauge: 0 }] },
          {
            stepDuration: 0.9,
            hits: [
              { offset: 0.267, label: "通常3段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6446, gauge: 0 },
              { offset: 0.517, label: "通常3段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7567, gauge: 0 },
            ],
          },
          { stepDuration: 0.883, hits: [{ offset: 0.25, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.4741, gauge: 0 }] },
          { stepDuration: 1.033, hits: [{ offset: 0.25, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.7833, gauge: 0 }] },
        ],
      },
    {
        id: "ca",
        shortLabel: "C",
        name: "重撃 (212.3% ATK)",
        kind: "charged",
        duration: 0.5,
        hits: [
          { offset: 0.35, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.1233, gauge: 0 },
        ],
      },
  ],
};
