import type { CharacterDef } from "../../../types/sim";

export const mizuki: CharacterDef = {
  id: "mizuki",
  name: "夢見月瑞希",
  enName: "Yumemizuki Mizuki",
  element: "anemo",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/mizuki.png",
  energyCost: 60,
  base: {
      "hp": 12735.75,
      "atk": 215.26,
      "def": 757.03,
      "em": 0
    },
  ascension: {
      "em": 115.2
    },
  enablesStellarSwirl: true,
  defaultWeaponId: "sunnymorningsleepin",
  defaultArtifactId: "scarletproof",
  defaultMains: { sands: "em", goblet: "em", circlet: "em" },
  subStatPriority: ["em", "cr", "cd", "er"],
  passive: () => ({
      // C2元素ダメバフは E 夢浮きのチームバフ (mizuki-swirl-buff) 側で適用し本人二重加算を防止
      stellarSwirlDmgBonus: 45,
    }),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "スキル起動",
        "kind": "skill",
        "duration": 0.5,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "スキル起動",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "em",
            "multiplier": 1.0394,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発 (継続回復+風ダメ)",
        "kind": "burst",
        "duration": 1.57,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "em",
            "multiplier": 1.6934,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "mizuki-q-off",
            "label": "夢見月瑞希 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 5,
            "hit": {
              "label": "夢見月瑞希 爆発追撃",
              "category": "burst",
              "element": "anemo",
              "scaleStat": "em",
              "multiplier": 1.6,
              "gauge": 1,
              "icdGroup": "mizuki-qoff"
            }
          }
        ]
      },
    {
        id: "e_float",
        shortLabel: "E 夢浮き",
        name: "夢浮き連撃 (拡散ダメ大幅UP + 1000%星拡散追撃×6 + 風粒子4)",
        kind: "skill",
        duration: 9.7,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 1.0, element: "anemo", count: 4 }],
        buffs: [
          {
            id: "mizuki-swirl-buff",
            label: "夢見月瑞希: 拡散/星拡散ダメ大幅UP & C2元素ダメバフ",
            target: "party",
            startOffset: 0.2,
            duration: 12,
            dynamic: ({ sourceStats, sourceSlot }) => ({
              reactionDmgBonus: { swirl: Math.min(450, sourceStats.em * 0.45) },
              stellarSwirlDmgBonus: Math.min(180, sourceStats.em * 0.18),
              ...(sourceSlot.constellation >= 2
                ? {
                    dmgBonus: {
                      cryo: sourceStats.em * 0.04,
                      hydro: sourceStats.em * 0.04,
                      pyro: sourceStats.em * 0.04,
                      electro: sourceStats.em * 0.04,
                    },
                  }
                : {}),
            }),
          },
        ],
        hits: [
          { offset: 0.6, label: "夢浮き風波", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 1.1, gauge: 1, icdGroup: "none", hits: 8, hitInterval: 0.72 },
          // kqmsim-develop/mizuki/asc.go: AttackTagDirectStellarSwirl Mult: 10 (1000% EM/ATK)
          { offset: 0.85, label: "夢見星拡散 (1000%)", category: "stellarSwirl", element: "anemo", scaleStat: "em", multiplier: 10.0, gauge: 0, icdGroup: "none", hits: 8, hitInterval: 0.72, stellarType: "swirl" },
        ],
      },
  ],
};
