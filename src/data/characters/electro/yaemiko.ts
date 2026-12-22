import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 八重神子 (Yae Miko) ★5 雷 / 法器
 * KQMsim (yaemiko) 準拠:
 * - E (野干役呪・殺生櫻): 37F (E->E/N), D/J/Swap 20F, 3チャージ (E×3連打で自動で殺生櫻Lv3/C2 Lv4展開 + 14s追撃15発 + 雷粒子5)
 * - Q (大密法・天狐顕現): 101F (Swap), CD22s, 90族, 初撃468% + 天狐雷霆600.9%×3 (C1エネルギー+24)
 * - C (重撃): 94F (D 46F, J 47F), 257.2% 雷
 * - N(x) (通常3段): 16/36/79F
 * - A4: 熟知1毎殺生櫻+0.15%, C2: 殺生櫻Lv4(213.3%), C3: E Lv+3, C4: チーム雷ダメ+20%, C5: Q Lv+3, C6: 殺生櫻防御60%無視
 */
function buildYaeMikoCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;
  const totemMult = Number(((cons >= 2 ? 2.133 : 1.7064) * eMult).toFixed(4));
  const totemLabel = cons >= 2 ? "殺生櫻 Lv4 (C2)" : "殺生櫻 Lv3";

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "野干役呪・殺生櫻 (3チャージ: E×3でLv3/C2 Lv4展開・14s追撃15発)",
      kind: "skill",
      duration: 0.617,
      cancelDuration: { dash: 0.333, jump: 0.333 },
      cooldown: 0.5, // 3チャージ制(4s×3)
      cdGroup: "skill",
      hits: [],
    },
    {
      id: "se_full",
      hidden: true,
      shortLabel: "E(3本目)",
      name: `殺生櫻 3本展開 (${totemLabel} ×15発 + 雷粒子5 + C4雷ダメ+20%)`,
      kind: "skill",
      duration: 0.333,
      particles: [
        { offset: 1.6, element: "electro", count: 1 },
        { offset: 4.5, element: "electro", count: 1 },
        { offset: 7.5, element: "electro", count: 1 },
        { offset: 10.5, element: "electro", count: 1 },
        { offset: 13.5, element: "electro", count: 1 },
      ],
      buffs: [
        {
          id: "yae-c4-electro",
          label: "八重神子 チームバフ (C4雷ダメ+20%)",
          target: "party",
          startOffset: 0.4,
          duration: 14,
          dynamic: ({ sourceSlot }) => ({
            dmgBonus: sourceSlot.constellation >= 4 ? { electro: 20 } : {},
          }),
        },
      ],
      hits: [],
      offFields: [
        {
          id: "yae-totems",
          label: "殺生櫻",
          startOffset: 1.0,
          interval: 0.95,
          count: 15,
          hit: {
            label: totemLabel,
            category: "skill",
            element: "electro",
            scaleStat: "atk",
            multiplier: totemMult,
            gauge: 1,
            icdGroup: "yae-skill",
          },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "大密法・天狐顕現 (初撃468% + 天狐雷霆600.9%×3)",
      kind: "burst",
      duration: 1.683,
      cancelDuration: { dash: 1.717, jump: 1.733 },
      cooldown: 22,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.667, label: "爆発初撃", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((4.68 * qMult).toFixed(4)), gauge: 1, icdGroup: "none" },
        { offset: 2.567, label: "天狐雷霆", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((6.009 * qMult).toFixed(4)), gauge: 1, icdGroup: "none", hits: 3, hitInterval: 0.4 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (257.2% 雷)",
      kind: "charged",
      duration: 1.567,
      cancelDuration: { dash: 0.767, jump: 0.783 },
      hits: [
        { offset: 1.5, label: "重撃", category: "charged", element: "electro", scaleStat: "atk", multiplier: 2.5721, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜3段)",
      kind: "normal",
      duration: 0.267,
      hits: [
        { offset: 0.233, label: "通常1段", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.7139, gauge: 1, icdGroup: "yae-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.267,
          hits: [{ offset: 0.233, label: "通常1段", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.7139, gauge: 1, icdGroup: "yae-na" }],
        },
        {
          stepDuration: 0.6,
          hits: [{ offset: 0.367, label: "通常2段", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.6934, gauge: 1, icdGroup: "yae-na" }],
        },
        {
          stepDuration: 1.317,
          hits: [{ offset: 0.55, label: "通常3段", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.024, gauge: 1, icdGroup: "yae-na" }],
        },
      ],
    },
  ];
}

export const yaemiko: CharacterDef = {
  id: "yaemiko",
  name: "八重神子",
  enName: "Yae Miko",
  element: "electro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/yaemiko.webp",
  energyCost: 90,
  base: { hp: 10372.29, atk: 339.63, def: 568.73, em: 0 },
  ascension: { cr: 19.2 },
  defaultWeaponId: "kagurasverity",
  defaultArtifactId: "goldentroupe",
  defaultMains: { sands: "atkPct", goblet: "electroDmg", circlet: "cd" },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  constellationEnergy: (cons) => (cons >= 1 ? 24 : 0),
  passive: ({ stats, slot }) => ({
    dmgBonus: { skill: Number((stats.em * 0.15).toFixed(2)) },
    defShred: slot.constellation >= 6 ? 60 : 0,
  }),
  combos: buildYaeMikoCombos(0),
  getCombos: buildYaeMikoCombos,
};
