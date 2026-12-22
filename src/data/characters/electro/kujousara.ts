import type { CharacterDef } from "../../../types/sim";

/**
 * 九条裟羅 (Kujou Sara) ★4 雷 / 弓
 * 公式仕様 (kqmsim sara, Lv10):
 * - E (烏天狗雷霆召呪): 50F(0.83s), CD10s (226.37%, 雷粒子3 + 基礎ATK×77.3%/C5:91.3%＆C6雷会心ダメ+60%)
 * - Q (煌煌千道鎮式): 56F(0.93s), CD20s (737.28% + 雷礫61.42%×4 + バフ付与)
 * - C (狙い撃ち): 60F(1.00s), 223.2%
 * - N1〜N5: 25/28/37/38/45F
 */
export const kujousara: CharacterDef = {
  id: "kujousara",
  name: "九条裟羅",
  enName: "Kujou Sara",
  element: "electro",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/kujousara.webp",
  energyCost: 80,
  base: { hp: 9569.93, atk: 195.41, def: 627.92, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "er", goblet: "electroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "er", "atkPct"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "烏天狗雷霆召呪 (226.4% + 基礎ATKバフ + C6雷会心ダメ+60% + 雷粒子3)",
      kind: "skill",
      duration: 0.83,
      cooldown: 10,
      cdGroup: "skill",
      particles: [{ offset: 1.2, element: "electro", count: 3 }],
      hits: [
        { offset: 1.2, label: "烏天狗雷霆召呪", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.2637, gauge: 1, icdGroup: "none" },
      ],
      buffs: [
        {
          id: "kujousara-e-buff",
          label: "九条裟羅 E攻撃力バフ(基礎ATK×77.3%/C5:91.3%, 6s) & C6雷会心ダメ+60%",
          target: "active",
          startOffset: 0.8,
          duration: 6,
          dynamic: ({ sourceStats, sourceSlot, targetSlot, partySlots, partyElements }) => {
            const ratio = sourceSlot.constellation >= 5 ? 0.913 : 0.773;
            const tIdx = partySlots.findIndex((s) => s.charId === targetSlot.charId);
            const isElectro = tIdx >= 0 && partyElements?.[tIdx] === "electro";
            return {
              atkFlat: Math.round(sourceStats.baseAtk * ratio),
              ...(sourceSlot.constellation >= 6 && isElectro ? { cd: 60 } : {}),
            };
          },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "煌煌千道鎮式 (737.3% + 雷礫61.4%×4 + 攻撃バフ/C6雷会心ダメ+60%)",
      kind: "burst",
      duration: 0.93,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "kujousara-q-buff",
          label: "九条裟羅 Q攻撃力バフ & C6雷会心ダメ+60%",
          target: "active",
          startOffset: 0.85,
          duration: 6,
          dynamic: ({ sourceStats, sourceSlot, targetSlot, partySlots, partyElements }) => {
            const ratio = sourceSlot.constellation >= 5 ? 0.913 : 0.773;
            const tIdx = partySlots.findIndex((s) => s.charId === targetSlot.charId);
            const isElectro = tIdx >= 0 && partyElements?.[tIdx] === "electro";
            return {
              atkFlat: Math.round(sourceStats.baseAtk * ratio),
              ...(sourceSlot.constellation >= 6 && isElectro ? { cd: 60 } : {}),
            };
          },
        },
      ],
      hits: [
        { offset: 0.85, label: "天狗呪雷・金剛壊", category: "burst", element: "electro", scaleStat: "atk", multiplier: 7.3728, gauge: 1, icdGroup: "none" },
        { offset: 1.67, label: "天狗呪雷・雷礫", category: "burst", element: "electro", scaleStat: "atk", multiplier: 0.6142, gauge: 1, icdGroup: "sara-q", hits: 4, hitInterval: 0.3 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃・狙い撃ち (223.2%)",
      kind: "charged",
      duration: 1.0,
      cancelDuration: { dash: 0.83, jump: 0.83 },
      hits: [
        { offset: 0.83, label: "狙い撃ち", category: "charged", element: "electro", scaleStat: "atk", multiplier: 2.232, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数)",
      kind: "normal",
      duration: 0.42,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.42,
          hits: [{ offset: 0.23, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7293, gauge: 0, icdGroup: "sara-n" }],
        },
        {
          stepDuration: 0.47,
          hits: [{ offset: 0.22, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.765, gauge: 0, icdGroup: "sara-n" }],
        },
        {
          stepDuration: 0.62,
          hits: [{ offset: 0.32, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9588, gauge: 0, icdGroup: "sara-n" }],
        },
        {
          stepDuration: 0.63,
          hits: [{ offset: 0.32, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9962, gauge: 0, icdGroup: "sara-n" }],
        },
        {
          stepDuration: 0.75,
          hits: [{ offset: 0.53, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1475, gauge: 0, icdGroup: "sara-n" }],
        },
      ],
    },
  ],
};
