import type { CharacterDef } from "../../../types/sim";

export const chasca: CharacterDef = {
  id: "chasca",
  name: "チャスカ",
  enName: "Chasca",
  element: "anemo",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/chasca.png",
  energyCost: 60,
  base: {
      "hp": 9796.73,
      "atk": 346.81,
      "def": 614.84,
      "em": 0
    },
  ascension: {
      "cr": 19.2
    },
  defaultWeaponId: "astralvulturescrimsonplumage",
  defaultArtifactId: "obsidiancodex",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "atkPct",
      "circlet": "cd"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "em"
    ],
  passive: () => ({
      dmgBonus: { charged: 65 }, // A1: 異元素3種でシャイニング弾ダメ+65%
    }),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "スピリットレインズ",
        "kind": "skill",
        "duration": 0.6,
        "cooldown": 6.5,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "スピリットレインズ",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 1.08,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "ソウルリーパーの猛襲 (変換弾×4 + 風弾×2)",
        kind: "burst",
        duration: 1.65,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.9, label: "ゲイルスプリット", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 1.584, gauge: 1, icdGroup: "none" },
          { offset: 1.3, label: "ラディアント弾(炎)", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 3.7224, gauge: 1, icdGroup: "none", hits: 2, hitInterval: 0.1 },
          { offset: 1.45, label: "ラディアント弾(氷)", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 3.7224, gauge: 1, icdGroup: "none", hits: 2, hitInterval: 0.1 },
        ],
      },
    {
        id: "e_4ca",
        shortLabel: "E 4CA",
        name: "スピリットリボルバー (シャイニング弾300%×16 + 追撃 + 風粒子5)",
        kind: "charged",
        duration: 9.72,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 1.5, element: "anemo", count: 5 }],
        hits: [
          // 4回のフルチャージ装填 (本家ICD準拠: シャイニング弾は2ヒット毎の付着のため各CAで炎・氷約半数が溶解)
          // CA 1
          { offset: 1.7, label: "シャイニング氷弾", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-c" },
          { offset: 1.85, label: "シャイニング炎弾", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-p" },
          { offset: 2.0, label: "シャイニング氷弾", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-c" },
          { offset: 2.15, label: "シャイニング炎弾", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-p" },
          { offset: 2.25, label: "シャドウハント風弾", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 1.7568, gauge: 1, icdGroup: "chasca-anemo" },
          // CA 2
          { offset: 3.7, label: "シャイニング氷弾", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-c" },
          { offset: 3.85, label: "シャイニング炎弾", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-p" },
          { offset: 4.0, label: "シャイニング氷弾", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-c" },
          { offset: 4.15, label: "シャイニング炎弾", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-p" },
          { offset: 4.25, label: "シャドウハント風弾", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 1.7568, gauge: 1, icdGroup: "chasca-anemo" },
          // CA 3
          { offset: 5.7, label: "シャイニング氷弾", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-c" },
          { offset: 5.85, label: "シャイニング炎弾", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-p" },
          { offset: 6.0, label: "シャイニング氷弾", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-c" },
          { offset: 6.15, label: "シャイニング炎弾", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-p" },
          { offset: 6.25, label: "シャドウハント風弾", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 1.7568, gauge: 1, icdGroup: "chasca-anemo" },
          // CA 4
          { offset: 7.7, label: "シャイニング氷弾", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-c" },
          { offset: 7.85, label: "シャイニング炎弾", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-p" },
          { offset: 8.0, label: "シャイニング氷弾", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-c" },
          { offset: 8.15, label: "シャイニング炎弾", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-p" },
          { offset: 8.25, label: "シャドウハント風弾", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 1.7568, gauge: 1, icdGroup: "chasca-anemo" },
        ],
      },
  ],
};
