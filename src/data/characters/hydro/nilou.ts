import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * ニィロウ (Nilou) ★5 水 / 片手剣
 * 公式仕様 (kqmsim nilou):
 * - A1/A4: チーム全員が水・草のみかつ各1名以上の時、3Eで豊穣の核(30s):
 *   チーム熟知+100＆開花ダメ+(HP30,000超過分1000毎に+9%、最大+400%)
 * - C1: 水環継続+6s (12s→18s、6回→9回水付着)
 * - C2: 豊穣の核状態で敵に水ダメ→水耐性-35%(10s)、開花ダメ→草耐性-35%(10s)
 */
function buildNilouCombos(cons: number): ComboActionDef[] {
  const ringCount = cons >= 1 ? 9 : 6;
  return [
    {
      id: "3e",
      shortLabel: "3E",
      name: `七域の舞 (豊穣の核30s: 開花最大+400%&熟知+100 + 水環${ringCount}回 + C2耐性-35%)`,
      kind: "skill",
      duration: 2.02,
      cooldown: 18,
      cdGroup: "skill",
      particles: [{ offset: 0.6, element: "hydro", count: 4.5 }],
      buffs: [
        {
          id: "nilou-bountiful-core",
          label: "ニィロウ 豊穣の核 (水草限定: 開花最大+400% & 熟知+100 & C2水草耐性-35%)",
          target: "party",
          startOffset: 0.5,
          duration: 30,
          dynamic: ({ sourceStats, sourceSlot, partyElements }) => {
            const els = partyElements ?? [];
            const onlyHydroDendro =
              els.includes("hydro") &&
              els.includes("dendro") &&
              els.every((e) => e === "hydro" || e === "dendro");
            if (!onlyHydroDendro) return {};
            return {
              em: 100,
              reactionDmgBonus: {
                bloom: Math.min(400, Math.max(0, (sourceStats.hp - 30000) / 1000) * 9),
              },
              ...(sourceSlot.constellation >= 2 ? { resShred: { hydro: 35, dendro: 35 } } : {}),
            };
          },
        },
      ],
      hits: [
        { offset: 0.27, label: "七域の舞", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.0601, gauge: 1, icdGroup: "nilou-e" },
        { offset: 0.62, label: "旋舞1", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.0587, gauge: 1, icdGroup: "nilou-e" },
        { offset: 1.05, label: "旋舞2", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.0713, gauge: 1, icdGroup: "nilou-e" },
        { offset: 1.55, label: "水輪", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.1292, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "nilou-water-ring",
          label: "天を滌ぐ水環",
          startOffset: 2.2,
          interval: 1.95,
          count: ringCount,
          hit: { label: "水環付着", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.001, gauge: 1, icdGroup: "none" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "浮蓮の舞・遠夢聆泉 (HP33.2%+40.6% + 水付着×2)",
      kind: "burst",
      duration: 1.85,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.25, label: "浮蓮の舞", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.3318, gauge: 1, icdGroup: "none" },
        { offset: 3.15, label: "永世の流転", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.4055, gauge: 1, icdGroup: "none" },
      ],
    },
  ];
}

export const nilou: CharacterDef = {
  id: "nilou",
  name: "ニィロウ",
  enName: "Nilou",
  element: "hydro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/nilou.png",
  energyCost: 70,
  base: { hp: 15184.93, atk: 229.61, def: 728.59, em: 0 },
  ascension: { hpPct: 28.8 },
  defaultWeaponId: "keyofkhajnisut",
  defaultArtifactId: "hp_2_2",
  defaultMains: { sands: "hpPct", goblet: "hpPct", circlet: "hpPct" },
  subStatPriority: ["hpPct", "em", "er", "cr"],
  combos: buildNilouCombos(0),
  getCombos: buildNilouCombos,
};
