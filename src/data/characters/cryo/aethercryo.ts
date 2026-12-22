import type { CharacterDef } from "../../../types/sim";

export const aethercryo: CharacterDef = {
  id: "aethercryo",
  name: "氷主人公(空)",
  enName: "Aether (Cryo)",
  element: "cryo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/aethercryo.png",
  energyCost: 60,
  base: {
      "hp": 10874.91,
      "atk": 212.4,
      "def": 682.52,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  enablesStellarConduct: true,
  enablesStellarSwirl: true,
  defaultWeaponId: "exaiphanesblade",
  defaultArtifactId: "disenchantmentindeepshadow",
  defaultMains: { sands: "atkPct", goblet: "atkPct", circlet: "cd" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: ({ stats }) => ({
      // 異邦の積氷(7元素共鳴パッシブ): CR+10%, CD+20%, ATK+20%, HP+20%, DEF+20%, ER+20%, EM+60
      // A4「透明なる冷氷」: 攻撃力8%を熟知に変換 (最大+160)
      // 星反応基礎ダメ+7%は E のチームバフ (aethercryo-stellar) 側で適用し本人二重加算を防止
      cr: 10,
      cd: 20,
      atkPct: 20,
      hpPct: 20,
      defPct: 20,
      er: 20,
      em: 60 + Math.min(160, stats.atk * 0.08),
    }),
  constellationEnergy: (cons) => (cons >= 1 ? 15 : 0),
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "霧氷の剣 (氷粒子3 + 氷晶追撃×8 + C2出場熟知+120 + 星基礎+7%)",
        kind: "skill",
        duration: 0.533,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.317, element: "cryo", count: 3 }],
        buffs: [
          {
            id: "aethercryo-stellar",
            label: "氷主人公: チーム星反応基礎ダメ+7%",
            target: "party",
            startOffset: 0.2,
            duration: 15,
            dynamic: ({ sourceStats }) => ({
              stellarBaseDmgBonus: Math.min(7, (sourceStats.atk / 100) * 0.35),
            }),
          },
          {
            id: "aethercryo-c2-em",
            label: "氷主人公C2(唸る隕氷): 出場キャラ熟知+120",
            target: "active",
            startOffset: 0.2,
            duration: 15,
            dynamic: ({ sourceSlot }) => ({
              em: sourceSlot.constellation >= 2 ? 120 : 0,
            }),
          },
        ],
        hits: [
          { offset: 0.317, label: "霧氷の剣", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.9482, gauge: 1, icdGroup: "aethercryo-e-cast" },
        ],
        offFields: [
          {
            id: "aethercryo-crystal",
            label: "氷晶追撃",
            startOffset: 1.5,
            interval: 1.4,
            count: 8,
            hit: { label: "氷晶", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.4546, gauge: 1, icdGroup: "aethercryo-e" },
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "飛氷の鉾 (状態自動切替: 星電導109.3%×5 / 星拡散164.0%×5 + C6他キャラ星反応+40%/15s)",
        kind: "burst",
        duration: 1.217,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "aethercryo-c6-stellar",
            label: "氷主人公C6(殺める輝氷): 他キャラ星反応ダメ+40% (15s)",
            target: "party",
            startOffset: 0.6,
            duration: 15,
            dynamic: ({ sourceSlot, targetSlot }) => ({
              stellarDmgBonus:
                sourceSlot.constellation >= 6 && targetSlot.charId !== "aethercryo"
                  ? 40
                  : 0,
            }),
          },
        ],
        hits: [
          // burstSSC Lv13 (0.781) + 8層 (0.03905*8 = 0.3124) = 1.0934 × 5ヒット
          { offset: 0.6, label: "氷槍(星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.0934, gauge: 0, icdGroup: "none", hits: 5, hitInterval: 0.14, stellarType: "conduct" },
        ],
      },
    {
        id: "q_swirl",
        shortLabel: "Q(星拡散)",
        hidden: true,
        name: "氷槍の嵐 (星拡散 164.0%×5 + C6味方星反応+40%)",
        kind: "burst",
        duration: 1.217,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "aethercryo-c6-stellar",
            label: "氷主人公C6(殺める輝氷): 他キャラ星反応ダメ+40% (15s)",
            target: "party",
            startOffset: 0.6,
            duration: 15,
            dynamic: ({ sourceSlot, targetSlot }) => ({
              stellarDmgBonus:
                sourceSlot.constellation >= 6 && targetSlot.charId !== "aethercryo"
                  ? 40
                  : 0,
            }),
          },
        ],
        hits: [
          // burstSSw Lv13 (1.1715) + 8層 (0.05858*8 = 0.4686) = 1.6401 × 5ヒット
          { offset: 0.6, label: "氷槍(星拡散)", category: "stellarSwirl", element: "cryo", scaleStat: "atk", multiplier: 1.6401, gauge: 0, icdGroup: "none", hits: 5, hitInterval: 0.14, stellarType: "swirl" },
        ],
      },
    {
        id: "ca",
        shortLabel: "C",
        name: "重撃 (星反応CT明け初回は自動で星重撃510.5% / 通常は強化氷重撃390.5%)",
        kind: "charged",
        duration: 0.917,
        cancelDuration: { dash: 0.333, jump: 0.333, walk: 0.733 },
        hits: [
          { offset: 0.15, label: "氷重撃1", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.905, gauge: 1, icdGroup: "mc-ca" },
          { offset: 0.333, label: "氷重撃2", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.0002, gauge: 1, icdGroup: "mc-ca" },
        ],
      },
    {
        id: "ca_conduct",
        shortLabel: "sC(電導)",
        hidden: true,
        name: "星重撃(星電導: 250.5%+260.0% = 510.5%)",
        kind: "charged",
        duration: 0.917,
        cancelDuration: { dash: 0.333, jump: 0.333, walk: 0.733 },
        hits: [
          { offset: 0.15, label: "星重撃(星電導1)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.505, gauge: 0, icdGroup: "none", stellarType: "conduct" },
          { offset: 0.333, label: "星重撃(星電導2)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.6002, gauge: 0, icdGroup: "none", stellarType: "conduct" },
        ],
      },
    {
        id: "ca_swirl",
        shortLabel: "sC(拡散)",
        hidden: true,
        name: "星重撃(星拡散: 250.5%+260.0% = 510.5%)",
        kind: "charged",
        duration: 0.917,
        cancelDuration: { dash: 0.333, jump: 0.333, walk: 0.733 },
        hits: [
          { offset: 0.15, label: "星重撃(星拡散1)", category: "stellarSwirl", element: "cryo", scaleStat: "atk", multiplier: 2.505, gauge: 0, icdGroup: "none", stellarType: "swirl" },
          { offset: 0.333, label: "星重撃(星拡散2)", category: "stellarSwirl", element: "cryo", scaleStat: "atk", multiplier: 2.6002, gauge: 0, icdGroup: "none", stellarType: "swirl" },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "異邦の寒光 N(x) (1〜5段・A1氷付与+80%ATK)",
        kind: "normal",
        duration: 0.283,
        hits: [
          { offset: 0.217, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6789, gauge: 1, icdGroup: "mc-na" },
        ],
        normalSequence: [
          { stepDuration: 0.283, hits: [{ offset: 0.217, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6789, gauge: 1, icdGroup: "mc-na" }] },
          { stepDuration: 0.433, hits: [{ offset: 0.217, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6585, gauge: 1, icdGroup: "mc-na" }] },
          { stepDuration: 0.533, hits: [{ offset: 0.267, label: "氷N3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.8472, gauge: 1, icdGroup: "mc-na" }] },
          { stepDuration: 0.65, hits: [{ offset: 0.5, label: "氷N4", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.9526, gauge: 1, icdGroup: "mc-na" }] },
          { stepDuration: 1.15, hits: [{ offset: 0.417, label: "氷N5", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.1991, gauge: 1, icdGroup: "mc-na" }] },
        ],
      },
  ],
};
