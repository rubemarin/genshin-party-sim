import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * ニィロウ (Nilou) ★5 水 / 片手剣
 * KQMsim (nilou) 準拠:
 * - E (七域の舞): 19F (E->E) / 21F (Swap), CD18s, 6.01%HP
 *   ※E連打で自動で 旋舞1(27F) → 旋舞2(32F) → 水輪(61F, 豊穣の核30s + 水環12s/C1 18s) へ自動進行
 * - Q (浮蓮の舞・遠夢聆泉): 107F (Swap), CD18s, 70族, 33.18%HP + 永世の流転40.55%HP
 * - C (重撃): 42F (D/J/Swap 27F), 112%×2
 * - N(x) (通常3段): 20/21/58F
 * - A1/A4: 水草限定で豊穣の核(熟知+100＆開花最大+400%), C1: 水環+6s, C2: 水草耐性-35%, C3: Q Lv+3, C5: E Lv+3, C6: HP基準CR/CD
 */
function buildNilouCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;
  const ringCount = cons >= 1 ? 9 : 6;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "七域の舞 (E×4連打で自動旋舞→水輪＆豊穣の核30s発動)",
      kind: "skill",
      duration: 0.317,
      cancelDuration: { dash: 0.283, jump: 0.283 },
      cooldown: 18,
      cdGroup: "skill",
      particles: [{ offset: 0.267, element: "hydro", count: 1.5 }],
      hits: [
        { offset: 0.267, label: "七域の舞", category: "skill", element: "hydro", scaleStat: "hp", multiplier: Number((0.0601 * eMult).toFixed(5)), gauge: 1, icdGroup: "nilou-e" },
      ],
    },
    {
      id: "se1",
      hidden: true,
      shortLabel: "旋舞1",
      name: "旋舞ステップ1 (自動切替)",
      kind: "skill",
      duration: 0.45,
      particles: [{ offset: 0.2, element: "hydro", count: 1.0 }],
      hits: [
        { offset: 0.25, label: "旋舞1", category: "skill", element: "hydro", scaleStat: "hp", multiplier: Number((0.0587 * eMult).toFixed(5)), gauge: 1, icdGroup: "nilou-e" },
      ],
    },
    {
      id: "se2",
      hidden: true,
      shortLabel: "旋舞2",
      name: "旋舞ステップ2 (自動切替)",
      kind: "skill",
      duration: 0.533,
      particles: [{ offset: 0.2, element: "hydro", count: 1.0 }],
      hits: [
        { offset: 0.3, label: "旋舞2", category: "skill", element: "hydro", scaleStat: "hp", multiplier: Number((0.0713 * eMult).toFixed(5)), gauge: 1, icdGroup: "nilou-e" },
      ],
    },
    {
      id: "se3",
      hidden: true,
      shortLabel: "水輪(豊穣)",
      name: `水輪 (自動切替: 豊穣の核30s + 水環${ringCount}回 + C2耐性-35%)`,
      kind: "skill",
      duration: 1.017,
      cancelDuration: { dash: 0.95, jump: 0.95 },
      particles: [{ offset: 0.3, element: "hydro", count: 1.0 }],
      buffs: [
        {
          id: "nilou-bountiful-core",
          label: "ニィロウ 豊穣の核 (水草限定: 開花最大+400% & 熟知+100 & C2水草耐性-35%)",
          target: "party",
          startOffset: 0.3,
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
        { offset: 0.45, label: "水輪", category: "skill", element: "hydro", scaleStat: "hp", multiplier: Number((0.1292 * eMult).toFixed(5)), gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "nilou-water-ring",
          label: "天を滌ぐ水環",
          startOffset: 1.5,
          interval: 1.95,
          count: ringCount,
          hit: { label: "水環付着", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.001, gauge: 1, icdGroup: "none" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "浮蓮の舞・遠夢聆泉 (33.2%HP + 40.6%HP)",
      kind: "burst",
      duration: 1.783,
      cancelDuration: { dash: 1.833, jump: 1.817 },
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.517, label: "浮蓮の舞", category: "burst", element: "hydro", scaleStat: "hp", multiplier: Number((0.33178 * qMult).toFixed(5)), gauge: 1, icdGroup: "none" },
        { offset: 3.533, label: "永世の流転", category: "burst", element: "hydro", scaleStat: "hp", multiplier: Number((0.4055 * qMult).toFixed(5)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (112%×2)",
      kind: "charged",
      duration: 0.7,
      cancelDuration: { dash: 0.45, jump: 0.45 },
      hits: [
        { offset: 0.433, label: "重撃-1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.12, gauge: 0, icdGroup: "none" },
        { offset: 0.45, label: "重撃-2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.12, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜3段)",
      kind: "normal",
      duration: 0.333,
      hits: [
        { offset: 0.2, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.99, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.333,
          hits: [{ offset: 0.2, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.99, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.15, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.967,
          hits: [{ offset: 0.283, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.42, gauge: 0, icdGroup: "none" }],
        },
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
  passive: ({ stats, slot }) => ({
    ...(slot.constellation >= 4 ? { dmgBonus: { burst: 50 } } : {}),
    ...(slot.constellation >= 6
      ? {
          cr: Math.min(30, (stats.hp / 1000) * 0.6),
          cd: Math.min(60, (stats.hp / 1000) * 1.2),
        }
      : {}),
  }),
  constellationEnergy: (cons) => (cons >= 4 ? 15 : 0),
  combos: buildNilouCombos(0),
  getCombos: buildNilouCombos,
};
