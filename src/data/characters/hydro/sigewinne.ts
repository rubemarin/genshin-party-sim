import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * シグウィン (Sigewinne) ★5 水 / 弓
 * KQMsim (sigewinne) 準拠:
 * - 通常3段: 20/36/67F, 重撃: 94F (223.2% + ミニ泡44.64%×2)
 * - E (ぴょんぴょんハイドロセラピー): 41F, CD18s, HP参照 4.104%×5バウンド + ウーシア1.231%HP + 水粒子4 + A1待機スキル実数加算
 * - Q (過飽和まごころお注射): CD18s, 70族, HP参照 21.187% × 6ヒット（C4で13ヒット）
 * - C1: A1加算+100/1000HP(最大+3500), C2: 敵水耐性-35%(8s), C3: E Lv+3, C4: Q13ヒット, C5: Q Lv+3, C6: Q CR+20%/CD+110%
 */
function buildSigewinneCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.18 : 1.0;
  const qMult = cons >= 5 ? 1.18 : 1.0;
  const qHits = cons >= 4 ? 13 : 6;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "ぴょんぴょんハイドロセラピー (A1待機スキル加算 + C2水耐性-35% + 水粒子4)",
      kind: "skill",
      duration: 0.683,
      cancelDuration: { walk: 0.667 },
      cooldown: 18,
      cdGroup: "skill",
      particles: [{ offset: 0.583, element: "hydro", count: 4 }],
      buffs: [
        {
          id: "sigewinne-a1-c2",
          label: "シグウィン A1待機スキル実数加算 & C2水耐性-35%",
          target: "party",
          startOffset: 0.583,
          duration: 18,
          dynamic: ({ sourceStats, sourceSlot, targetSlot }) => {
            const isSelf = sourceSlot.charId === targetSlot.charId;
            const excessK = Math.max(0, (sourceStats.hp - 30000) / 1000);
            const flatSkill =
              sourceSlot.constellation >= 1
                ? Math.min(3500, excessK * 100)
                : Math.min(2800, excessK * 80);
            return {
              ...(!isSelf && flatSkill > 0 ? { flatDmg: { skill: flatSkill } } : {}),
              ...(sourceSlot.constellation >= 2 ? { resShred: { hydro: 35 } } : {}),
            };
          },
        },
      ],
      hits: [
        { offset: 0.583, label: "癒しの水球", category: "skill", element: "hydro", scaleStat: "hp", multiplier: Number((0.04104 * eMult).toFixed(5)), gauge: 1, icdGroup: "sigewinne-e", hits: 5, hitInterval: 0.8 },
        { offset: 0.667, label: "迸発の刃", category: "skill", element: "hydro", scaleStat: "hp", multiplier: Number((0.01231 * eMult).toFixed(5)), gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `過飽和まごころお注射 (21.19%HP×${qHits}ヒット)`,
      kind: "burst",
      duration: cons >= 4 ? 4.8 : 2.5,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.65, label: "過飽和まごころお注射", category: "burst", element: "hydro", scaleStat: "hp", multiplier: Number((0.21187 * qMult).toFixed(5)), gauge: 1, icdGroup: "sigewinne-q", hits: qHits, hitInterval: 0.3 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "フルチャージ狙い撃ち (223.2%水 + 癒しの泡×2)",
      kind: "charged",
      duration: 1.567,
      cancelDuration: { dash: 1.433, jump: 1.433 },
      hits: [
        { offset: 1.433, label: "狙い撃ち", category: "charged", element: "hydro", scaleStat: "atk", multiplier: 2.232, gauge: 1, icdGroup: "none" },
        { offset: 1.5, label: "癒しの泡", category: "charged", element: "hydro", scaleStat: "atk", multiplier: 0.4464, gauge: 1, icdGroup: "sigewinne-ca", hits: 2, hitInterval: 0.1 },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜3段)",
      kind: "normal",
      duration: 0.333,
      hits: [
        { offset: 0.2, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.04, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.333,
          hits: [{ offset: 0.2, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.04, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.6,
          hits: [{ offset: 0.233, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0095, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 1.117,
          hits: [{ offset: 0.633, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.5476, gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ];
}

export const sigewinne: CharacterDef = {
  id: "sigewinne",
  name: "シグウィン",
  enName: "Sigewinne",
  element: "hydro",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/sigewinne.webp",
  energyCost: 70,
  base: { hp: 13348.04, atk: 192.54, def: 499.56, em: 0 },
  ascension: { hpPct: 28.8 },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "tenacityofthemillelith",
  defaultMains: { sands: "hpPct", goblet: "hpPct", circlet: "hpPct" },
  subStatPriority: ["hpPct", "er", "cr", "cd"],
  passive: ({ stats, slot }) => ({
    dmgBonus: { hydro: 8 }, // A1: 自身の水ダメ+8%
    ...(slot.constellation >= 6
      ? {
          categoryCr: { burst: Math.min(20, (stats.hp / 1000) * 0.4) },
          categoryCd: { burst: Math.min(110, (stats.hp / 1000) * 2.2) },
        }
      : {}),
  }),
  combos: buildSigewinneCombos(0),
  getCombos: buildSigewinneCombos,
};
