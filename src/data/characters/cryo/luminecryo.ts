import type { CharacterDef } from "../../../types/sim";

/**
 * 氷主人公(蛍) (Lumine - Cryo) ★5 氷 / 片手剣
 * KQMsim (traveler/common/cryo, gender=1) 準拠:
 * - E (霧氷の剣): 32F (Swap) / D・J 33F, CD15s, 氷粒子3 + 氷晶追撃×8
 * - Q (飛氷の鉾): 73F (Swap) / J 74F, CD15s, 60族, 星電導/星拡散自動切替
 * - C (重撃): 58F (N1) / Swap・D・J 25F (0.417s), 蛍重撃2段目142.80% (+A1各80% → 190.5%+222.8% / 星重撃 250.5%+282.8%)
 * - N(x) (通常5段): 24/21/27/38/64F, ヒット 16/10/19/23/14F (A1氷付与+80%ATK)
 */
export const luminecryo: CharacterDef = {
  id: "luminecryo",
  name: "氷主人公(蛍)",
  enName: "Lumine (Cryo)",
  element: "cryo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/lumine.png",
  energyCost: 60,
  base: {
    hp: 10874.91,
    atk: 212.4,
    def: 682.52,
    em: 0,
  },
  ascension: {
    atkPct: 24,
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
    // 星反応基礎ダメ+7%は E のチームバフ (luminecryo-stellar) 側で適用し本人二重加算を防止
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
      cancelDuration: { dash: 0.55, jump: 0.55 },
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.317, element: "cryo", count: 3 }],
      buffs: [
        {
          id: "luminecryo-stellar",
          label: "氷主人公(蛍): チーム星反応基礎ダメ+7%",
          target: "party",
          startOffset: 0.2,
          duration: 15,
          dynamic: ({ sourceStats }) => ({
            stellarBaseDmgBonus: Math.min(7, (sourceStats.atk / 100) * 0.35),
          }),
        },
        {
          id: "luminecryo-c2-em",
          label: "氷主人公(蛍)C2(唸る隕氷): 出場キャラ熟知+120",
          target: "active",
          startOffset: 0.2,
          duration: 15,
          dynamic: ({ sourceSlot }) => ({
            em: sourceSlot.constellation >= 2 ? 120 : 0,
          }),
        },
      ],
      hits: [
        { offset: 0.317, label: "霧氷の剣", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.9482, gauge: 1, icdGroup: "luminecryo-e-cast" },
      ],
      offFields: [
        {
          id: "luminecryo-crystal",
          label: "氷晶追撃",
          startOffset: 1.5,
          interval: 1.4,
          count: 8,
          hit: { label: "氷晶", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.4546, gauge: 1, icdGroup: "luminecryo-e" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "飛氷の鉾 (状態自動切替: 星電導109.3%×5 / 星拡散164.0%×5 + C6他キャラ星反応+40%/15s)",
      kind: "burst",
      duration: 1.217,
      cancelDuration: { jump: 1.233 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "luminecryo-c6-stellar",
          label: "氷主人公(蛍)C6(殺める輝氷): 他キャラ星反応ダメ+40% (15s)",
          target: "party",
          startOffset: 0.6,
          duration: 15,
          dynamic: ({ sourceSlot, targetSlot }) => ({
            stellarDmgBonus:
              sourceSlot.constellation >= 6 && targetSlot.charId !== "luminecryo"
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
      cancelDuration: { jump: 1.233 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "luminecryo-c6-stellar",
          label: "氷主人公(蛍)C6(殺める輝氷): 他キャラ星反応ダメ+40% (15s)",
          target: "party",
          startOffset: 0.6,
          duration: 15,
          dynamic: ({ sourceSlot, targetSlot }) => ({
            stellarDmgBonus:
              sourceSlot.constellation >= 6 && targetSlot.charId !== "luminecryo"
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
      name: "重撃 (星反応CT明け初回は自動で星重撃533.3% / 通常は強化氷重撃413.3%)",
      kind: "charged",
      duration: 0.967,
      cancelDuration: { dash: 0.417, jump: 0.417, walk: 0.417 },
      hits: [
        { offset: 0.233, label: "氷重撃1", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.905, gauge: 1, icdGroup: "mc-ca" },
        { offset: 0.417, label: "氷重撃2", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.228, gauge: 1, icdGroup: "mc-ca" },
      ],
    },
    {
      id: "ca_conduct",
      shortLabel: "sC(電導)",
      hidden: true,
      name: "星重撃(星電導: 250.5%+282.8% = 533.3%)",
      kind: "charged",
      duration: 0.967,
      cancelDuration: { dash: 0.417, jump: 0.417, walk: 0.417 },
      hits: [
        { offset: 0.233, label: "星重撃(星電導1)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.505, gauge: 0, icdGroup: "none", stellarType: "conduct" },
        { offset: 0.417, label: "星重撃(星電導2)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.828, gauge: 0, icdGroup: "none", stellarType: "conduct" },
      ],
    },
    {
      id: "ca_swirl",
      shortLabel: "sC(拡散)",
      hidden: true,
      name: "星重撃(星拡散: 250.5%+282.8% = 533.3%)",
      kind: "charged",
      duration: 0.967,
      cancelDuration: { dash: 0.417, jump: 0.417, walk: 0.417 },
      hits: [
        { offset: 0.233, label: "星重撃(星拡散1)", category: "stellarSwirl", element: "cryo", scaleStat: "atk", multiplier: 2.505, gauge: 0, icdGroup: "none", stellarType: "swirl" },
        { offset: 0.417, label: "星重撃(星拡散2)", category: "stellarSwirl", element: "cryo", scaleStat: "atk", multiplier: 2.828, gauge: 0, icdGroup: "none", stellarType: "swirl" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "異邦の寒光 N(x) (1〜5段・A1氷付与+80%ATK)",
      kind: "normal",
      duration: 0.4,
      hits: [
        { offset: 0.267, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6789, gauge: 1, icdGroup: "mc-na" },
      ],
      normalSequence: [
        { stepDuration: 0.4, hits: [{ offset: 0.267, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6789, gauge: 1, icdGroup: "mc-na" }] },
        { stepDuration: 0.35, hits: [{ offset: 0.167, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6585, gauge: 1, icdGroup: "mc-na" }] },
        { stepDuration: 0.45, hits: [{ offset: 0.317, label: "氷N3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.8472, gauge: 1, icdGroup: "mc-na" }] },
        { stepDuration: 0.633, hits: [{ offset: 0.383, label: "氷N4", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.9526, gauge: 1, icdGroup: "mc-na" }] },
        { stepDuration: 1.067, hits: [{ offset: 0.233, label: "氷N5", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.1991, gauge: 1, icdGroup: "mc-na" }] },
      ],
    },
    {
      id: "n2cd",
      shortLabel: "N2Cd",
      name: "N2Cd (氷N1+N2+重撃+Dキャンセル / 星重撃CT明け自動切替)",
      kind: "charged",
      duration: 1.5,
      hits: [
        { offset: 0.267, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6789, gauge: 1, icdGroup: "mc-na" },
        { offset: 0.567, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6585, gauge: 1, icdGroup: "mc-na" },
        { offset: 0.983, label: "氷重撃1", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.905, gauge: 1, icdGroup: "mc-ca" },
        { offset: 1.167, label: "氷重撃2", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.228, gauge: 1, icdGroup: "mc-ca" },
      ],
    },
    {
      id: "n2cd_conduct",
      shortLabel: "N2sCd(電導)",
      hidden: true,
      name: "N2Cd (星重撃・星電導 自動切替)",
      kind: "charged",
      duration: 1.5,
      hits: [
        { offset: 0.267, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6789, gauge: 1, icdGroup: "mc-na" },
        { offset: 0.567, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6585, gauge: 1, icdGroup: "mc-na" },
        { offset: 0.983, label: "星重撃(星電導1)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.505, gauge: 0, icdGroup: "none", stellarType: "conduct" },
        { offset: 1.167, label: "星重撃(星電導2)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.828, gauge: 0, icdGroup: "none", stellarType: "conduct" },
      ],
    },
    {
      id: "n2cd_swirl",
      shortLabel: "N2sCd(拡散)",
      hidden: true,
      name: "N2Cd (星重撃・星拡散 自動切替)",
      kind: "charged",
      duration: 1.5,
      hits: [
        { offset: 0.267, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6789, gauge: 1, icdGroup: "mc-na" },
        { offset: 0.567, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6585, gauge: 1, icdGroup: "mc-na" },
        { offset: 0.983, label: "星重撃(星拡散1)", category: "stellarSwirl", element: "cryo", scaleStat: "atk", multiplier: 2.505, gauge: 0, icdGroup: "none", stellarType: "swirl" },
        { offset: 1.167, label: "星重撃(星拡散2)", category: "stellarSwirl", element: "cryo", scaleStat: "atk", multiplier: 2.828, gauge: 0, icdGroup: "none", stellarType: "swirl" },
      ],
    },
  ],
};
