import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * シグウィン (Sigewinne) ★5 水 / 弓
 * 公式仕様 (kqmsim sigewinne):
 * - E (ぴょんぴょんハイドロセラピー): CD18s, HP参照(4.1%×5バウンド) + 水粒子4 + A1待機キャラのスキル実数加算(HP3万超1000毎+80、最大+2800 / C1は+100・最大+3500)
 * - C2: スキル/爆発命中で敵の水耐性-35%(8s)
 * - Q (過飽和まごころお注射): HP参照 21.19% × 6ヒット（C4で13ヒット）
 */
function buildSigewinneCombos(cons: number): ComboActionDef[] {
  const qHits = cons >= 4 ? 13 : 6;
  return [
    {
      id: "e",
      shortLabel: "E",
      name: "ぴょんぴょんハイドロセラピー (A1待機スキル加算最大+2800/3500 + C2水耐性-35% + 水粒子4)",
      kind: "skill",
      duration: 0.68,
      cooldown: 18,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "hydro", count: 4 }],
      buffs: [
        {
          id: "sigewinne-a1-c2",
          label: "シグウィン A1待機スキル実数加算 & C2水耐性-35%",
          target: "party",
          startOffset: 0.35,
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
        { offset: 0.35, label: "癒しの水球", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.041, gauge: 1, icdGroup: "sigewinne-e", hits: 5, hitInterval: 0.8 },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `過飽和まごころお注射 (21.2%HP×${qHits}ヒット)`,
      kind: "burst",
      duration: cons >= 4 ? 5.0 : 2.5,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.65, label: "過飽和まごころお注射", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.2119, gauge: 1, icdGroup: "sigewinne-q", hits: qHits, hitInterval: 0.3 },
      ],
    },
    {
      id: "n3c",
      shortLabel: "N3C",
      name: "通常連撃 + 重撃",
      kind: "normal",
      duration: 2.2,
      hits: [
        { offset: 0.3, label: "通常連撃", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.04, gauge: 0, icdGroup: "sigewinne-n", hits: 4, hitInterval: 0.42 },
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
  combos: buildSigewinneCombos(0),
  getCombos: buildSigewinneCombos,
};
