import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 荒瀧一斗 (Arataki Itto) ★5 岩 / 両手剣
 * KQMsim (itto) 準拠:
 * - E (魔殺絶技・岩牛発破！): 41F (Swap, D/J 28F), CD10s, 552.96% + 岩粒子3.5
 * - Q (最凶鬼王・一斗轟臨！！): 90F (Swap, D 84F), CD18s, 70族, 防御103.68%→ATK変換11s (C5: 122.4%)
 * - C (荒瀧逆袈裟): 57F (連斬180.2%) / 76F (最終斬377.4%) + A4防御35%加算
 * - N(x) (通常4段): 33/36/43/83F (Q中は岩元素付与)
 * - C3: E Lv+3, C4: Q後味方ATK+20%/DEF+20%, C5: Q Lv+3, C6: 重撃CD+70%
 */
function buildIttoCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const defConv = cons >= 5 ? 1.224 : 1.0368;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "魔殺絶技・岩牛発破！ (553% + 岩粒子3.5)",
      kind: "skill",
      duration: 0.683,
      cancelDuration: { dash: 0.467, jump: 0.467 },
      cooldown: 10,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "geo", count: 3.5 }],
      hits: [
        { offset: 0.35, label: "魔殺絶技・岩牛発破！", category: "skill", element: "geo", scaleStat: "atk", multiplier: Number((5.5296 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `最凶鬼王・一斗轟臨！！ (防御${(defConv * 100).toFixed(1)}%→攻撃力変換 11s)`,
      kind: "burst",
      duration: 1.5,
      cancelDuration: { dash: 1.4, jump: 1.417 },
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "itto-q-conv",
          label: `一斗Q 怒目鬼王 (防御${(defConv * 100).toFixed(1)}%→攻撃力変換)`,
          target: "self",
          startOffset: 0.5,
          duration: 11,
          dynamic: ({ sourceStats }) => ({ atkFlat: sourceStats.def * defConv }),
        },
        ...(cons >= 4
          ? [
              {
                id: "itto-c4",
                label: "一斗C4: 味方ATK+20% / DEF+20%",
                target: "party" as const,
                startOffset: 11.5,
                duration: 10,
                stats: { atkPct: 20, defPct: 20 },
              },
            ]
          : []),
      ],
      hits: [],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "荒瀧逆袈裟 (連斬180.2% + 最終斬377.4% / A4防御35%加算)",
      kind: "charged",
      duration: 0.95,
      cancelDuration: { dash: 0.85, jump: 0.85 },
      hits: [
        { offset: 0.4, label: "荒瀧逆袈裟・連斬", category: "charged", element: "geo", scaleStat: "atk", multiplier: 1.802, gauge: 1, icdGroup: "itto-ca" },
        { offset: 0.85, label: "荒瀧逆袈裟・最終斬", category: "charged", element: "geo", scaleStat: "atk", multiplier: 3.774, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段・Q中は岩付与)",
      kind: "normal",
      duration: 0.55,
      hits: [
        { offset: 0.383, label: "通常1段", category: "normal", element: "geo", scaleStat: "atk", multiplier: 1.5662, gauge: 1, icdGroup: "itto-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.55,
          hits: [{ offset: 0.383, label: "通常1段", category: "normal", element: "geo", scaleStat: "atk", multiplier: 1.5662, gauge: 1, icdGroup: "itto-na" }],
        },
        {
          stepDuration: 0.6,
          hits: [{ offset: 0.417, label: "通常2段", category: "normal", element: "geo", scaleStat: "atk", multiplier: 1.5096, gauge: 1, icdGroup: "itto-na" }],
        },
        {
          stepDuration: 0.717,
          hits: [{ offset: 0.267, label: "通常3段", category: "normal", element: "geo", scaleStat: "atk", multiplier: 1.8114, gauge: 1, icdGroup: "itto-na" }],
        },
        {
          stepDuration: 1.383,
          hits: [{ offset: 0.8, label: "通常4段", category: "normal", element: "geo", scaleStat: "atk", multiplier: 2.3172, gauge: 1, icdGroup: "itto-na" }],
        },
      ],
    },
  ];
}

export const aratakiitto: CharacterDef = {
  id: "aratakiitto",
  name: "荒瀧一斗",
  enName: "Arataki Itto",
  element: "geo",
  weaponType: "claymore",
  rarity: 5,
  icon: "assets/characters/aratakiitto.webp",
  energyCost: 70,
  base: {
    hp: 12858.21,
    atk: 227.22,
    def: 959.16,
    em: 0,
  },
  ascension: {
    cr: 19.2,
  },
  defaultWeaponId: "redhornstonethresher",
  defaultArtifactId: "huskofopulentdreams",
  defaultMains: {
    sands: "defPct",
    goblet: "geoDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "defPct", "er"],
  passive: ({ stats, slot }) => ({
    flatDmg: { charged: stats.def * 0.35 }, // A4: 荒瀧逆袈裟に防御力35%加算
    ...(slot.constellation >= 6 ? { categoryCd: { charged: 70 } } : {}),
  }),
  combos: buildIttoCombos(0),
  getCombos: buildIttoCombos,
};
