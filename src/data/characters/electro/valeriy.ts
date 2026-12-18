import type { CharacterDef } from "../../../types/sim";

export const valeriy: CharacterDef = {
  id: "valeriy",
  name: "バレリー",
  enName: "Valeriy",
  element: "electro",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/valeriy.webp",
  energyCost: 60,
  base: {
      "hp": 10004.92,
      "atk": 254.88,
      "def": 703,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  enablesStellarConduct: true,
  defaultWeaponId: "finaleofthedeep",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "atkPct", goblet: "atkPct", circlet: "atkPct" },
  subStatPriority: ["atkPct", "er", "cr", "cd"],
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "元素スキル (シールド + C2チーム熟知+100 + 雷粒子3)",
        kind: "skill",
        duration: 0.52,
        cooldown: 10,
        cdGroup: "skill",
        particles: [{ offset: 0.45, element: "electro", count: 3 }],
        buffs: [
          {
            id: "valeriy-c2-em",
            label: "バレリーC2: チーム熟知+100",
            target: "party",
            startOffset: 0.45,
            duration: 15,
            dynamic: ({ sourceSlot }) => ({
              em: sourceSlot.constellation >= 2 ? 100 : 0,
            }),
          },
        ],
        hits: [
          { offset: 0.45, label: "スキル斬撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.988, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 + 特殊重撃 (雷追撃×12 + 星電導実数加算 + C6会心率10%/星ダメ40%)",
        kind: "burst",
        duration: 2.05,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "valeriy-ca-buff",
            label: "バレリー特殊重撃+A4+C6: 星電導実数加算 & C6雷CR+10%/星CD+40%",
            target: "party",
            startOffset: 1.5,
            duration: 18,
            dynamic: ({ sourceStats, sourceSlot, targetSlot }) => {
              // valeriy/zz_valeriy.dm.go ssc[9]=1.31328 + A4 0.009*momentum (C4+: ~120, C0-3: ~90)
              const momentum = sourceSlot.constellation >= 4 ? 125 : 90;
              const sscScale = 1.31328 + 0.009 * momentum;
              // valeriy/cons.go C6: 敵への雷ダメージCR+10%, 星電導CD+40%
              const isC6 = sourceSlot.constellation >= 6;
              const isElectroChar = new Set([
                "mitya", "yaemiko", "cyno", "valeriy", "danika", "fischl", "clorinde", "varesa", "flins", "ineffa", "raiden",
              ]).has(targetSlot.charId);
              return {
                cr: isC6 && isElectroChar ? 10 : 0,
                stellarCdBonus: isC6 && isElectroChar ? 40 : 0,
                flatDmg:
                  targetSlot.charId === "mitya" || targetSlot.charId === "cyno" || targetSlot.charId === "yaemiko"
                    ? { stellarConduct: sourceStats.atk * sscScale * (targetSlot.charId === "yaemiko" ? 0.35 : 1.0) }
                    : {},
              };
            },
          },
        ],
        hits: [
          { offset: 0.78, label: "爆発初撃", category: "burst", element: "electro", scaleStat: "atk", multiplier: 2.4322, gauge: 1, icdGroup: "none" },
          { offset: 1.72, label: "特殊重撃", category: "charged", element: "electro", scaleStat: "atk", multiplier: 4.1976, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "valeriy-q-dot",
            label: "バレリー爆発追撃",
            startOffset: 1.5,
            interval: 1.0,
            count: 12,
            hit: { label: "雷撃シェル", category: "burst", element: "electro", scaleStat: "atk", multiplier: 0.5674, gauge: 1, icdGroup: "valeriy-q" },
          },
        ],
      },
    {
        "id": "ca",
        "shortLabel": "C",
        "name": "重撃",
        "kind": "charged",
        "duration": 0.75,
        "hits": [
          {
            "offset": 0.45,
            "label": "重撃",
            "category": "charged",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 1.8,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
  ],
};
