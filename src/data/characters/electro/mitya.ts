import type { CharacterDef } from "../../../types/sim";

export const mitya: CharacterDef = {
  id: "mitya",
  name: "ミティヤ",
  enName: "Mitya",
  element: "electro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/mitya.webp",
  energyCost: 60,
  base: { hp: 11634, atk: 263, def: 792, em: 0 },
  ascension: { cd: 38.4 },
  enablesStellarConduct: true,
  defaultWeaponId: "starsealededict",
  defaultArtifactId: "disenchantmentindeepshadow",
  defaultMains: { sands: "em", goblet: "em", circlet: "cd" },
  subStatPriority: ["cr", "cd", "em", "atkPct"],
  passive: () => ({
      // 星電導基礎ダメ+14%は E のチームバフ (mitya-stellar-base) 側で適用し本人二重加算を防止
      // A4「臨界爆発性試薬」: 変形ビーコン生成毎に会心率+5% (15s, 最大4層=+20%)
      cr: 20,
    }),
  constellationEnergy: (cons) => (cons >= 1 ? 20 : 0),
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "短押しE・サブアタッカーモード (雷粒子5 + パルス追撃 + チーム熟知+30×プリズム + 星電導基礎+14%)",
        kind: "skill",
        duration: 0.383,
        cooldown: 18,
        cdGroup: "skill",
        particles: [{ offset: 0.383, element: "electro", count: 5 }],
        buffs: [
          {
            id: "mitya-stellar-base",
            label: "ミティヤ: チーム星電導基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 25,
            dynamic: ({ sourceStats }) => ({
              stellarBaseDmgBonus: Math.min(14, sourceStats.em * 0.028),
            }),
          },
        ],
        hits: [
          { offset: 0.38, label: "スキル短押し", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.633, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "mitya-pulse",
            label: "プリズムパルス",
            startOffset: 1.47,
            interval: 1.47,
            count: 16,
            hit: { label: "プリズムパルス", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.296, gauge: 1, icdGroup: "mitya-e" },
          },
        ],
      },
    {
        id: "se",
        shortLabel: "sE",
        name: "E再発動・モード切替 (サブアタ⇔アタッカーモードへ変更)",
        kind: "skill",
        duration: 0.15,
        cooldown: 1.5,
        cdGroup: "mitya-recast",
        hits: [
          {
            offset: 0.02,
            label: "モード切替",
            category: "skill",
            element: "electro",
            scaleStat: "atk",
            multiplier: 0,
            gauge: 0,
            icdGroup: "none",
          },
        ],
      },
    {
        id: "he",
        shortLabel: "hE",
        name: "長押しE・即アタッカーモード (雷粒子5 + プリズム+1 + 星電導基礎+14%)",
        kind: "skill",
        duration: 0.917,
        cooldown: 18,
        cdGroup: "skill",
        particles: [{ offset: 0.6, element: "electro", count: 5 }],
        buffs: [
          {
            id: "mitya-stellar-base",
            label: "ミティヤ: チーム星電導基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 25,
            dynamic: ({ sourceStats }) => ({
              stellarBaseDmgBonus: Math.min(14, sourceStats.em * 0.028),
            }),
          },
        ],
        hits: [
          { offset: 0.6, label: "スキル長押し", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.3328, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (600.5%ATK + 1201%EM / プリズム+3)",
        kind: "burst",
        duration: 1.767,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.9, label: "爆発 (EM+1201%)", category: "burst", element: "electro", scaleStat: "atk", multiplier: 6.0048, emMultiplier: 12.0096, gauge: 2, icdGroup: "none" },
        ],
      },
    {
        id: "ca",
        shortLabel: "C",
        name: "勾配爆破重撃 (所持プリズム数に応じて自動連射 / 星電導)",
        kind: "charged",
        duration: 2.1,
        hits: [
          {
            offset: 1.03,
            label: "特殊重撃初撃",
            category: "charged",
            element: "electro",
            scaleStat: "atk",
            multiplier: 3.024,
            gauge: 1,
            icdGroup: "none",
          },
        ],
      },
    {
        id: "nx",
        shortLabel: "N(x)",
        name: "通常攻撃 N(x) (1〜3段、上限超過時は自動で3)",
        kind: "normal",
        duration: 0.47,
        hits: [
          {
            offset: 0.32,
            label: "通常1段",
            category: "normal",
            element: "electro",
            scaleStat: "atk",
            multiplier: 1.0584,
            gauge: 1,
            icdGroup: "normal",
          },
        ],
        normalSequence: [
          {
            stepDuration: 28 / 60,
            hits: [
              {
                offset: 19 / 60,
                label: "通常1段",
                category: "normal",
                element: "electro",
                scaleStat: "atk",
                multiplier: 1.0584,
                gauge: 1,
                icdGroup: "normal",
              },
            ],
          },
          {
            stepDuration: 33 / 60,
            hits: [
              {
                offset: 20 / 60,
                label: "通常2段",
                category: "normal",
                element: "electro",
                scaleStat: "atk",
                multiplier: 0.8694,
                gauge: 1,
                icdGroup: "normal",
              },
            ],
          },
          {
            stepDuration: 51 / 60,
            hits: [
              {
                offset: 32 / 60,
                label: "通常3段",
                category: "normal",
                element: "electro",
                scaleStat: "atk",
                multiplier: 1.2424,
                gauge: 1,
                icdGroup: "normal",
              },
            ],
          },
        ],
      },
  ],
};
