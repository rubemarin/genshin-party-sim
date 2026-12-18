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
        name: "レチタティーヴォ (水氷耐性-30% + A4実数ダメ加算最大+3500)",
        kind: "skill",
        duration: 0.93,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 0.5, element: "hydro", count: 1 }],
        buffs: [
          {
            id: "vodyanitsa-shred-a4",
            label: "ヴォジャニーツァ E耐性-30% & A4先唱/コーラス実数加算",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats }) => {
              const flat = Math.max(0, Math.min(3500, ((sourceStats.hp - 40000) * 140) / 1000));
              const flatSSw = Math.max(0, Math.min(6500, ((sourceStats.hp - 40000) * 260) / 1000));
              return {
                resShred: { hydro: 30, cryo: 30, anemo: 35 },
                flatDmg: { cryo: flat, hydro: flat, stellarSwirl: flatSSw },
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
            label: "春呼びの角笛",
            startOffset: 3.7,
            interval: 3.0,
            count: 5,
            particlePerTick: { element: "hydro", count: 1 },
            hit: {
              label: "春呼びの角笛",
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
        name: "コーダ・汝と共に沈む (168.6% HP)",
        kind: "burst",
        duration: 1.65,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.5, label: "元素爆発", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 1.6862, gauge: 1, icdGroup: "none" },
        ],
      },
  ],
};
