import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 煙緋(new) (Yanfei - v7.3.51 啓導・顕陽 強化版) ★4 炎 / 法器
 * gi.nanoka.cc v7.3.51 + KQMsim 仕様準拠:
 * - E (丹書契約): 44F, CD9s (305.3% + 丹火最大獲得 + 炎粒子3)
 * - Q (契約成立): 46F, CD20s, 80族 (328.3% + 重撃ダメ+54.4% 15s + 灼灼1s毎印獲得 + C4シールド)
 * - C (丹火重撃): 59F (160/188.2/216.5/244.7/272.9% + A4法獣の灼眼80%)
 * - 固有4 (啓導・誓炎):
 *   - 顕陽キャラ
 *   - 小合儀: 重撃は本来の240%ダメージ / 丹火の印上限到達で「蓋印論定」(次の重撃炎ダメ+20%)
 *   - 大合儀: 炎元素ダメージ+30%
 * - C6: 印上限4枚 + 印0枚時の通常命中/灼灼付与で追加+1枚(計2枚) + 消費印1枚毎に重撃CR+5%(最大+20%)
 */
function buildYanfeiNewCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;
  const qCaBonus = cons >= 5 ? 62.1 : 54.4;

  return [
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
        {
          offset: 0.53,
          label: "丹書契約",
          category: "skill",
          element: "pyro",
          scaleStat: "atk",
          multiplier: Number((3.0528 * eMult).toFixed(4)),
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `契約成立 (328.3% + 重撃ダメ+${qCaBonus.toFixed(1)}% 15s + C4シールド)`,
      kind: "burst",
      duration: 0.77,
      cancelDuration: { dash: 0.55, jump: 0.53 },
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "yanfei-new-q-ca",
          label: `煙緋(new) Q: 重撃ダメ+${qCaBonus.toFixed(1)}%`,
          target: "self",
          startOffset: 0.4,
          duration: 15,
          stats: { dmgBonus: { charged: qCaBonus } },
        },
      ],
      hits: [
        {
          offset: 0.4,
          label: "契約成立",
          category: "burst",
          element: "pyro",
          scaleStat: "atk",
          multiplier: Number((3.2832 * qMult).toFixed(4)),
          gauge: 2,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "丹火重撃 (小合儀240% + 蓋印論定+20% + A4法獣の灼眼80%)",
      kind: "charged",
      duration: 0.98,
      cancelDuration: { dash: 0.85, jump: 0.82 },
      hits: [
        {
          offset: 0.82,
          label: "丹火重撃",
          category: "charged",
          element: "pyro",
          scaleStat: "atk",
          multiplier: 2.447,
          gauge: 1,
          icdGroup: "none",
        },
        {
          offset: 0.9,
          label: "A4 法獣の灼眼",
          category: "charged",
          element: "pyro",
          scaleStat: "atk",
          multiplier: 0.8,
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "n1c",
      shortLabel: "N1C",
      name: "通常1→丹火重撃 (1.41s / 爆発中ループ用)",
      kind: "charged",
      duration: 1.41,
      hits: [
        { offset: 0.2, label: "通常1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.05, gauge: 1, icdGroup: "yanfei-n" },
        { offset: 1.25, label: "丹火重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.447, gauge: 1, icdGroup: "none" },
        { offset: 1.33, label: "A4 法獣の灼眼", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 0.8, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n2c",
      shortLabel: "N2C",
      name: "通常2→丹火重撃 (1.88s / 非爆発ループ用)",
      kind: "charged",
      duration: 1.88,
      hits: [
        { offset: 0.2, label: "通常1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.05, gauge: 1, icdGroup: "yanfei-n" },
        { offset: 0.7, label: "通常2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.938, gauge: 1, icdGroup: "yanfei-n" },
        { offset: 1.72, label: "丹火重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.447, gauge: 1, icdGroup: "none" },
        { offset: 1.8, label: "A4 法獣の灼眼", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 0.8, gauge: 1, icdGroup: "none" },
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
          hits: [{ offset: 0.2, label: "通常1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.05, gauge: 1, icdGroup: "yanfei-n" }],
        },
        {
          stepDuration: 0.47,
          hits: [{ offset: 0.27, label: "通常2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.938, gauge: 1, icdGroup: "yanfei-n" }],
        },
        {
          stepDuration: 1.22,
          hits: [{ offset: 0.62, label: "通常3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.368, gauge: 1, icdGroup: "yanfei-n" }],
        },
      ],
    },
  ];
}

export const yanfei_new: CharacterDef = {
  id: "yanfei_new",
  name: "煙緋(new)",
  enName: "Yanfei (New)",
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
  combos: buildYanfeiNewCombos(0),
  getCombos: buildYanfeiNewCombos,
};
