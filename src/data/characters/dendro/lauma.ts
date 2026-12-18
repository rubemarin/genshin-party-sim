import type { CharacterDef } from "../../../types/sim";
import { MOONSIGN_CHAR_IDS } from "../../weapons/utils";

export const lauma: CharacterDef = {
  id: "lauma",
  name: "ラウマ",
  enName: "Lauma",
  element: "dendro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/lauma.png",
  energyCost: 60,
  base: {
      "hp": 10653.94,
      "atk": 254.96,
      "def": 668.64,
      "em": 0
    },
  ascension: {
      "em": 115.2
    },
  defaultWeaponId: "etherlightspindlelute",
  defaultArtifactId: "deepwoodmemories",
  defaultMains: { sands: "em", goblet: "em", circlet: "em" },
  subStatPriority: ["em", "er", "cr", "cd"],
  combos: [
    {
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
            dynamic: ({ sourceStats, partySlots }) => {
              const msCount = partySlots.filter((s) => MOONSIGN_CHAR_IDS.has(s.charId)).length;
              return {
                resShred: { dendro: 25, hydro: 25 },
                // lauma/asc.go L113: 月兆祝福・月開花基礎ダメ+0.0175%*EM (最大+14%)
                stellarBaseDmgBonus: Math.min(14, sourceStats.em * 0.0175),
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
    {
        id: "q",
        shortLabel: "Q",
        name: "聖歌 (開花+500%EM & 月開花+400%EM 実数ダメージ加算)",
        kind: "burst",
        duration: 1.82,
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
  ],
};
