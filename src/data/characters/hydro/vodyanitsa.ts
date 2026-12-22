import type { CharacterDef } from "../../../types/sim";

export const vodyanitsa: CharacterDef = {
  id: "vodyanitsa",
  name: "ヴォジャニーツァ",
  enName: "Vodyanitsa",
  element: "hydro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/vodyanitsa.webp",
  energyCost: 60,
  base: {
      "hp": 14817.55,
      "atk": 107.63,
      "def": 484.19,
      "em": 0
    },
  ascension: {
      "hpPct": 28.8
    },
  defaultWeaponId: "hymnofthemaelstrom",
  defaultArtifactId: "tenacityofthemillelith",
  defaultMains: { sands: "hpPct", goblet: "hpPct", circlet: "hpPct" },
  subStatPriority: ["hpPct", "er", "cr", "cd"],
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "流れる朝のレチタティーヴォ (悠久の歌16s/C2:25s + 水氷耐性-30% + 星拡散時風耐性-35% + A4メロディ25/コーラス10)",
        kind: "skill",
        duration: 0.933,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 0.5, element: "hydro", count: 1 }],
        buffs: [
          {
            id: "vodyanitsa-shred",
            label: "ヴォジャニーツァ E: 水・氷耐性-30% (星拡散時 風耐性-35%)",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceSlot, sourceStats, stellarSwirlStacks }) => {
              const effHp = sourceStats.hp * (sourceSlot.constellation >= 4 ? 1.4 : 1.0);
              const c1Atk = sourceSlot.constellation >= 1 ? effHp * 0.008 : 0;
              return {
                resShred: {
                  hydro: 30,
                  cryo: 30,
                  ...(stellarSwirlStacks > 0 ? { anemo: 35 } : {}),
                },
                atkFlat: c1Atk,
                ...(sourceSlot.constellation >= 6
                  ? { dmgBonus: { hydro: 60, cryo: 60 } }
                  : {}),
              };
            },
          },
        ],
        hits: [
          { offset: 0.53, label: "スキル初撃", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.0589, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "vodyanitsa-horn",
            label: "春を呼ぶ角笛",
            startOffset: 3.7,
            interval: 3.0,
            count: 5,
            particlePerTick: { element: "hydro", count: 1 },
            hit: {
              label: "春を呼ぶ角笛",
              category: "skill",
              element: "hydro",
              scaleStat: "hp",
              multiplier: 0.0589,
              gauge: 1,
              icdGroup: "vodyanitsa-e",
            },
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "共に沈みゆくコーダ (82.2% HP / 悠久の歌中 +86.4% = 168.6% HP)",
        kind: "burst",
        duration: 1.65,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.517, label: "共に沈みゆくコーダ", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.8222, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "水色のアリア N(x) (1〜4段)",
        kind: "normal",
        duration: 0.55,
        hits: [
          { offset: 0.3, label: "通常1段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.7809, gauge: 1, icdGroup: "vodyanitsa-na" },
        ],
        normalSequence: [
          { stepDuration: 0.55, hits: [{ offset: 0.3, label: "通常1段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.7809, gauge: 1, icdGroup: "vodyanitsa-na" }] },
          { stepDuration: 0.433, hits: [{ offset: 0.2, label: "通常2段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.7242, gauge: 1, icdGroup: "vodyanitsa-na" }] },
          { stepDuration: 0.75, hits: [{ offset: 0.4, label: "通常3段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.8874, gauge: 1, icdGroup: "vodyanitsa-na" }] },
          { stepDuration: 1.0, hits: [{ offset: 0.533, label: "通常4段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 1.1801, gauge: 1, icdGroup: "vodyanitsa-na" }] },
        ],
      },
    {
        id: "ca",
        shortLabel: "C",
        name: "重撃 (222.8% ATK)",
        kind: "charged",
        duration: 0.683,
        hits: [
          { offset: 0.567, label: "重撃", category: "charged", element: "hydro", scaleStat: "atk", multiplier: 2.2277, gauge: 1, icdGroup: "none" },
        ],
      },
  ],
};
