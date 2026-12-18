import type { CharacterDef } from "../../../types/sim";

export const citlali: CharacterDef = {
  id: "citlali",
  name: "シトラリ",
  enName: "Citlali",
  element: "cryo",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/citlali.png",
  energyCost: 60,
  base: {
      "hp": 11633.62,
      "atk": 126.76,
      "def": 763.17,
      "em": 0
    },
  ascension: {
      "em": 115.2
    },
  defaultWeaponId: "starcallerswatch",
  defaultArtifactId: "scrolloftheheroofcindercity",
  defaultMains: { sands: "em", goblet: "em", circlet: "em" },
  subStatPriority: ["em", "er", "cr", "cd"],
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "霜暁の黒星 (2s毎1U氷付着 + 炎水耐性-20%)",
        kind: "skill",
        duration: 0.68,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "cryo", count: 5 }],
        buffs: [
          {
            id: "citlali-a1-shred",
            label: "シトラリ A1炎水耐性-20% / C1熟知200%実数加算 / C2耐性-40%&EM+250 / C6炎水+60%",
            target: "party",
            startOffset: 0.2,
            duration: 18,
            dynamic: ({ sourceSlot, sourceStats, targetSlot }) => {
              const isSelf = sourceSlot.charId === targetSlot.charId;
              return {
                resShred: {
                  pyro: sourceSlot.constellation >= 2 ? 40 : 20,
                  hydro: sourceSlot.constellation >= 2 ? 40 : 20,
                },
                em: sourceSlot.constellation >= 2 ? (isSelf ? 125 : 250) : 0,
                ...(!isSelf && sourceSlot.constellation >= 1
                  ? { flatDmg: { all: sourceStats.em * 2.0 } }
                  : {}),
                ...(sourceSlot.constellation >= 6 ? { dmgBonus: { pyro: 60, hydro: 60 } } : {}),
              };
            },
          },
        ],
        hits: [
          { offset: 0.35, label: "黒曜のツィツィミトル", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.3133, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          // イツパパ: 本家1.0s毎攻撃、2.0s毎1U氷付着 (ICDなし1U付着を2.0s間隔＋合間の0U追撃で忠実再現)
          {
            id: "citlali-itzpapa-cryo",
            label: "イツパパ霜落 (氷付着)",
            startOffset: 1.55,
            interval: 1.97,
            count: 8,
            hit: {
              label: "イツパパ霜落",
              category: "skill",
              element: "cryo",
              scaleStat: "atk",
              multiplier: 0.3064,
              emMultiplier: 0.9,
              gauge: 1,
              icdGroup: "none",
            },
          },
          {
            id: "citlali-itzpapa-sub",
            label: "イツパパ霜落 (追撃)",
            startOffset: 2.53,
            interval: 1.97,
            count: 7,
            hit: {
              label: "イツパパ霜落",
              category: "skill",
              element: "cryo",
              scaleStat: "atk",
              multiplier: 0.3064,
              emMultiplier: 0.9,
              gauge: 0,
              icdGroup: "none",
            },
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "諸曜の令 (氷嵐967%+1200%EM + 霊骸1U氷付着)",
        kind: "burst",
        duration: 1.83,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.15, label: "氷嵐 (A4+1200%EM)", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 9.6768, emMultiplier: 12.0, gauge: 2, icdGroup: "none" },
          { offset: 2.75, label: "霊骸の頭蓋", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 2.4192, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "n1",
        shortLabel: "N1",
        name: "通常1段 (アルレッキーノ溶解後半用の氷下地張り直し)",
        kind: "normal",
        duration: 0.35,
        hits: [
          { offset: 0.2, label: "シトラリ通常1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.87, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "n2",
        shortLabel: "N2",
        name: "通常2段 (アルレッキーノ溶解後半用の氷下地張り直し)",
        kind: "normal",
        duration: 0.65,
        hits: [
          { offset: 0.25, label: "シトラリ通常1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.87, gauge: 1, icdGroup: "citlali-na" },
          { offset: 0.55, label: "シトラリ通常2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.81, gauge: 1, icdGroup: "none" },
        ],
      },
  ],
};
