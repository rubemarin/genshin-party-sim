import type { CharacterDef } from "../../../types/sim";

export const prune: CharacterDef = {
  id: "prune",
  name: "プルーネ",
  enName: "Prune",
  element: "anemo",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/prune.webp",
  energyCost: 70,
  base: {
      "hp": 9678.67,
      "atk": 220.89,
      "def": 580.14,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  defaultWeaponId: "oathsworneye",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "er", goblet: "atkPct", circlet: "atkPct" },
  subStatPriority: ["atkPct", "er", "cr", "cd"],
  passive: ({ partySlots }) => {
      const hexIds = new Set(["durin", "nicole", "lohen", "varka", "prune", "albedo", "klee", "mona", "fischl", "sucrose", "venti", "razor"]);
      const hexCount = partySlots.filter((s) => hexIds.has(s.charId)).length;
      return hexCount >= 2 ? { atkPct: 60 } : {};
    },
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "元素スキル (A4チーム全ダメ最大+50% & 魔導攻撃+30% + 風粒子5)",
        kind: "skill",
        duration: 0.65,
        cooldown: 12,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "anemo", count: 5 }],
        buffs: [
          {
            id: "prune-a4-dmg",
            label: "プルーネA4+魔導: チーム全ダメ最大+50% & 攻撃+30%",
            target: "party",
            startOffset: 0.2,
            duration: 18,
            dynamic: ({ sourceStats, partySlots }) => {
              const hexIds = new Set(["durin", "nicole", "lohen", "varka", "prune", "albedo", "klee", "mona", "fischl", "sucrose", "venti", "razor"]);
              const hexCount = partySlots.filter((s) => hexIds.has(s.charId)).length;
              return {
                dmgBonus: { all: Math.min(50, Math.max(0, sourceStats.atk - 2000) * 0.025) },
                atkPct: hexCount >= 2 ? 30 : 0,
              };
            },
          },
        ],
        hits: [
          { offset: 0.35, label: "プルーネ E", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 3.0139, gauge: 1, icdGroup: "none" },
          { offset: 0.55, label: "プルーネ変換撃", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 3.6821, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (継続追撃×10)",
        kind: "burst",
        duration: 1.5,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.9, label: "プルーネ Q初撃", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 1.7453, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "prune-q-dot",
            label: "プルーネ爆発追撃",
            startOffset: 2.0,
            interval: 1.35,
            count: 9,
            hit: { label: "爆発追撃", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 1.2679, gauge: 1, icdGroup: "prune-q" },
          },
        ],
      },
  ],
};
