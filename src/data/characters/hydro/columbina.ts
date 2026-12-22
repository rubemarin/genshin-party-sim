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
      // 月兆の祝福(HP上限1000毎にチーム月反応基礎ダメ+0.2%・最大+7%)・A1(重力干渉毎にCR+5%・最大3層=+15%)・A4(月の領域中: 雷雲33%追加/山月の草露18s毎最大3/月籠33%追加)・C1〜C6はエンジン側で動的適用
    }),
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "万古の潮汐 (25秒継続水追撃 + チーム月反応で引力値蓄積→60到達で自動「引力の干渉」発動 + 水粒子5)",
        kind: "skill",
        duration: 0.433,
        cooldown: 17,
        cdGroup: "skill",
        particles: [{ offset: 0.35, element: "hydro", count: 5 }],
        buffs: [],
        hits: [
          { offset: 0.35, label: "引力初撃", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.301, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "columbina-dot",
            label: "引力のさざ波",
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
        name: "月明かりの郷愁 (20秒「月の領域」チーム月反応ダメ+40% + 58.03%HP)",
        kind: "burst",
        duration: 2.033,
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
          { offset: 1.833, label: "月の領域", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.5803, gauge: 2, icdGroup: "none" },
        ],
      },
    {
        id: "ca",
        shortLabel: "C",
        name: "月露浄化重撃 (草露1消費で月開花2.72%HP×3 / 草露0は通常重撃)",
        kind: "charged",
        duration: 0.95,
        hits: [
          { offset: 0.95, label: "コロンビーナ重撃", category: "charged", element: "hydro", scaleStat: "atk", multiplier: 2.08944, gauge: 1, icdGroup: "none" },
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
