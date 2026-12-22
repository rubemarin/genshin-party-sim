import type { CharacterDef } from "../../../types/sim";

/**
 * 煙緋 (Yanfei) ★4 炎 / 法器
 * 公式仕様 (kqmsim yanfei, Lv10):
 * - E (丹書契約): 44F(0.73s) / D29F / J34F, CD9s (305.28%, 炎粒子3)
 * - Q (契約成立): 46F(0.77s) / D33F / J32F, CD20s (328.32% + 重撃ダメ+54.4% 15s)
 * - C (重撃・丹火3層): 59F(0.98s) / D51F / J49F (244.69% + A4法獣の灼眼80%)
 * - N1〜N3: 26/28/73F (105.02%/93.83%/136.82%)
 * - C2: HP50%未満敵に重撃CR+20% / C6: 丹火上限4層
 */
export const yanfei: CharacterDef = {
  id: "yanfei",
  name: "煙緋",
  enName: "Yanfei",
  element: "pyro",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/yanfei.webp",
  energyCost: 80,
  base: { hp: 9352.43, atk: 240.01, def: 586.97, em: 0 },
  ascension: { pyroDmg: 24 },
  defaultWeaponId: "thewidsith",
  defaultArtifactId: "crimsonwitchofflames",
  defaultMains: { sands: "atkPct", goblet: "pyroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "em", "atkPct", "er"],
  passive: ({ slot }) => ({
    ...(slot.constellation >= 2 ? { categoryCr: { charged: 10 } } : {}),
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "丹書契約 (305.3% + 丹火最大獲得 + 炎粒子3)",
      kind: "skill",
      duration: 0.73,
      cancelDuration: { dash: 0.48, jump: 0.57 },
      cooldown: 9,
      cdGroup: "skill",
      particles: [{ offset: 0.53, element: "pyro", count: 3 }],
      hits: [
        { offset: 0.53, label: "丹書契約", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 3.0528, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "契約成立 (328.3% + 重撃ダメ+54.4% 15s + C4シールド)",
      kind: "burst",
      duration: 0.77,
      cancelDuration: { dash: 0.55, jump: 0.53 },
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "yanfei-q-ca",
          label: "煙緋Q: 重撃ダメ+54.4%",
          target: "self",
          startOffset: 0.4,
          duration: 15,
          stats: { dmgBonus: { charged: 54.4 } },
        },
      ],
      hits: [
        { offset: 0.4, label: "契約成立", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 3.2832, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃・丹火3層 (244.7% + A4法獣の灼眼80%)",
      kind: "charged",
      duration: 0.98,
      cancelDuration: { dash: 0.85, jump: 0.82 },
      hits: [
        { offset: 0.82, label: "丹火重撃(3層)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.4469, gauge: 1, icdGroup: "none" },
        { offset: 0.9, label: "A4 法獣の灼眼", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 0.8, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N3 可変段数)",
      kind: "normal",
      duration: 0.43,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.43,
          hits: [{ offset: 0.2, label: "通常1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.0502, gauge: 1, icdGroup: "yanfei-n" }],
        },
        {
          stepDuration: 0.47,
          hits: [{ offset: 0.27, label: "通常2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.9383, gauge: 1, icdGroup: "yanfei-n" }],
        },
        {
          stepDuration: 1.22,
          hits: [{ offset: 0.62, label: "通常3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.3682, gauge: 1, icdGroup: "yanfei-n" }],
        },
      ],
    },
  ],
};
