import type { CharacterDef } from "../../../types/sim";

export const shenhe: CharacterDef = {
  id: "shenhe",
  name: "申鶴",
  enName: "Shenhe",
  element: "cryo",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/shenhe.png",
  energyCost: 80,
  base: {
      "hp": 12992.91,
      "atk": 303.76,
      "def": 830.04,
      "em": 0
    },
  ascension: {
      "atkPct": 28.8
    },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "atkPct", goblet: "atkPct", circlet: "atkPct" },
  subStatPriority: ["atkPct", "er", "cr", "cd"],
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "仰霊威召将役呪 (氷翎 82.2%ATK実数加算 + ダメ+15%)",
        kind: "skill",
        duration: 0.65,
        cooldown: 10,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "cryo", count: 3 }],
        buffs: [
          {
            id: "shenhe-icy-quill",
            label: "申鶴 氷翎 (氷実数ダメ加算 82.2%ATK)",
            target: "party",
            startOffset: 0.2,
            duration: 12,
            dynamic: ({ sourceStats }) => ({
              flatDmg: { cryo: sourceStats.atk * 0.8218 },
              dmgBonus: { skill: 15, burst: 15, normal: 15, charged: 15 },
            }),
          },
        ],
        hits: [
          { offset: 0.35, label: "仰霊威召将役呪", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 2.5056, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "神女遣霊真訣 (氷物理耐性-15% + 氷ダメ+15%)",
        kind: "burst",
        duration: 1.65,
        cooldown: 20,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "shenhe-q-shred",
            label: "申鶴Q (氷物理耐性-15% & 氷ダメ+15% & C2氷会心ダメ+15%)",
            target: "party",
            startOffset: 0.5,
            duration: 18,
            dynamic: ({ sourceSlot, targetSlot, partySlots, partyElements }) => {
              const tIdx = partySlots.findIndex((s) => s.charId === targetSlot.charId);
              const isCryo = tIdx >= 0 && partyElements?.[tIdx] === "cryo";
              return {
                resShred: { cryo: 15, physical: 15 },
                dmgBonus: { cryo: 15 },
                ...(sourceSlot.constellation >= 2 && isCryo ? { cd: 15 } : {}),
              };
            },
          },
        ],
        hits: [
          { offset: 0.8, label: "神女遣霊真訣", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 1.8144, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "shenhe-q-dot",
            label: "領域氷追撃",
            startOffset: 2.2,
            interval: 2.0,
            count: 6,
            hit: { label: "領域追撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 0.5962, gauge: 1, icdGroup: "shenhe-q" },
          },
        ],
      },
  ],
};
