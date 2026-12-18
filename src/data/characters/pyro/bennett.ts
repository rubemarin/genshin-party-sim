import type { CharacterDef } from "../../../types/sim";

export const bennett: CharacterDef = {
  id: "bennett",
  name: "ベネット",
  enName: "Bennett",
  element: "pyro",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/bennett.png",
  energyCost: 60,
  base: { hp: 12397.4, atk: 191.16, def: 771.25, em: 0 },
  ascension: { er: 26.7 },
  defaultWeaponId: "skywardblade",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "er", goblet: "hpPct", circlet: "heal" },
  subStatPriority: ["er", "hpPct", "cr", "cd"],
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "熱情過負荷 短押し (炎粒子2.25)",
        kind: "skill",
        duration: 0.68,
        cooldown: 4,
        cdGroup: "skill",
        particles: [{ offset: 0.35, element: "pyro", count: 2.25 }],
        hits: [
          { offset: 0.3, label: "スキル短押し", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.48, gauge: 2, icdGroup: "none" },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "素晴らしい旅 (攻撃力大バフ 12秒)",
        kind: "burst",
        duration: 0.9,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "bennett-q-atk",
            label: "ベネットQ: 攻撃力バフ",
            target: "party",
            startOffset: 0.45,
            duration: 14.0, // bennett/burst.go: t=0..12s毎秒付与(持続2.1s) -> 実効14.0s
            dynamic: ({ sourceStats, sourceSlot }) => {
              // C1で+20%、C5で天賦13 (119%+20%=139%)、無凸101%
              const ratio = sourceSlot.constellation >= 5 ? 1.39 : sourceSlot.constellation >= 1 ? 1.21 : 1.01;
              return {
                atkFlat: Math.round(sourceStats.baseAtk * ratio),
                dmgBonus: sourceSlot.constellation >= 6 ? { pyro: 15 } : {},
              };
            },
          },
        ],
        hits: [
          { offset: 0.55, label: "爆発初撃", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 4.19, gauge: 2, icdGroup: "none" },
        ],
      },
  ],
};
