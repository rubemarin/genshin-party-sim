import type { CharacterDef } from "../../../types/sim";
import { countElements } from "../utils";

export const escoffier: CharacterDef = {
  id: "escoffier",
  name: "エスコフィエ",
  enName: "Escoffier",
  element: "cryo",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/escoffier.png",
  energyCost: 60,
  base: {
      "hp": 13348.04,
      "atk": 346.81,
      "def": 731.66,
      "em": 0
    },
  ascension: {
      "cr": 19.2
    },
  defaultWeaponId: "symphonistofscents",
  defaultArtifactId: "goldentroupe",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "低温調理 (氷追撃216%×20 + 水氷耐性最大-55%)",
        kind: "skill",
        duration: 0.65,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "cryo", count: 4 }],
        buffs: [
          {
            id: "escoffier-a4-shred",
            label: "エスコフィエ A4水氷耐性ダウン / C1氷会心ダメ+60% / C2氷実数加算",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceSlot, sourceStats, targetSlot, partyElements, partySlots }) => {
              const cnt = Math.min(4, countElements(partyElements, ["hydro", "cryo"]));
              const shred = [0, 5, 10, 15, 55][cnt] ?? 0;
              const isSelf = sourceSlot.charId === targetSlot.charId;
              const tIdx = partySlots.findIndex((s) => s.charId === targetSlot.charId);
              const targetIsCryo = tIdx >= 0 && partyElements?.[tIdx] === "cryo";
              const c1Cd = sourceSlot.constellation >= 1 && cnt >= 4 && targetIsCryo ? 60 : 0;
              const c2Flat = !isSelf && sourceSlot.constellation >= 2 ? sourceStats.atk * 2.4 : 0;
              return {
                resShred: { cryo: shred, hydro: shred },
                ...(c1Cd > 0 ? { cd: c1Cd } : {}),
                ...(c2Flat > 0 ? { flatDmg: { cryo: c2Flat } } : {}),
              };
            },
          },
        ],
        hits: [
          { offset: 0.35, label: "低温調理 初撃", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.9072, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "escoffier-parfait",
            label: "冷製パフェ追撃",
            startOffset: 1.1,
            interval: 1.0,
            count: 20,
            hit: {
              label: "冷製パフェ",
              category: "skill",
              element: "cryo",
              scaleStat: "atk",
              multiplier: 2.16,
              gauge: 1,
              icdGroup: "escoffier-e",
            },
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "花刀の冴え (1067% 氷 + 全体回復)",
        kind: "burst",
        duration: 1.8,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.1, label: "花刀の冴え", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 10.6704, gauge: 2, icdGroup: "none" },
        ],
      },
  ],
};
