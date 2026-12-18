import type { CharacterDef } from "../../../types/sim";

export const columbina: CharacterDef = {
  id: "columbina",
  name: "コロンビーナ",
  enName: "Columbina",
  element: "hydro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/columbina.png",
  energyCost: 60,
  base: {
      "hp": 14695.09,
      "atk": 95.67,
      "def": 514.93,
      "em": 0
    },
  ascension: {
      "cr": 19.2
    },
  defaultWeaponId: "nocturnescurtaincall",
  defaultArtifactId: "silkenmoonsserenade",
  defaultMains: { sands: "hpPct", goblet: "hpPct", circlet: "cr" },
  subStatPriority: ["cr", "cd", "hpPct", "er"],
  passive: () => ({
      // A1(重力干渉毎にCR+5%・最大3層=+15%)・C2(重力干渉後HP+40%)はエンジン側で動的適用
    }),
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "潮汐の引力 (25秒継続水追撃 + チーム月反応で重力値蓄積→60到達で自動「重力干渉」発動 + 水粒子5)",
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
            duration: 25,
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
            startOffset: 1.95,
            interval: 1.95,
            count: 12,
            hit: { label: "潮汐水波", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.1685, gauge: 1, icdGroup: "columbina-e" },
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "月の領域 (チーム月反応ダメ+40% + 58%HP)",
        kind: "burst",
        duration: 2.03,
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
    {
        id: "ca",
        shortLabel: "C",
        name: "月露浄化重撃 (草露1消費で月開花2.72%HP×3 / 草露0は通常重撃)",
        kind: "charged",
        duration: 0.9,
        hits: [
          { offset: 0.45, label: "コロンビーナ重撃", category: "charged", element: "hydro", scaleStat: "atk", multiplier: 2.08944, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "nx",
        shortLabel: "N(x)",
        name: "通常攻撃 N(x) (1〜3段・上限超過時は自動で3)",
        kind: "normal",
        duration: 0.4,
        hits: [
          { offset: 23 / 60, label: "通常1段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.84226, gauge: 1, icdGroup: "normal" },
        ],
        normalSequence: [
          {
            stepDuration: 24 / 60,
            hits: [{ offset: 23 / 60, label: "通常1段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.84226, gauge: 1, icdGroup: "normal" }],
          },
          {
            stepDuration: 20 / 60,
            hits: [{ offset: 20 / 60, label: "通常2段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.65926, gauge: 1, icdGroup: "normal" }],
          },
          {
            stepDuration: 74 / 60,
            hits: [{ offset: 41 / 60, label: "通常3段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 1.05271, gauge: 1, icdGroup: "normal" }],
          },
        ],
      },
  ],
};
