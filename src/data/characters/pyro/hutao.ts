import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 胡桃 (Hu Tao) ★5 炎 / 長柄武器
 * KQMsim (hutao) 準拠:
 * - E (蝶引来生): 29F (E->N), CD16s, 彼岸蝶舞9s(HP→ATK変換) + 血梅香115.2%×2 + 炎粒子3
 * - Q (安神秘法): 95F (Swap), CD15s, 60族, 617.44% (HP50%以下)
 * - C (重撃): 42F (彼岸蝶舞中は D/J で 5F=0.083s 即キャンセル可能!), 242.57% 炎 (ICDなし毎回蒸発!)
 * - N(x) (通常6段): 14/12/26/31/36/72F
 * - D (ダッシュキャンセル・個別ボタン): 20F (0.333s) ※N2CD/N1CD多用キャラのため個別配置
 * - A4: HP50%以下炎ダメ+33%, C1: 重撃スタミナ0, C2: 血梅香+HP10%, C3: E Lv+3(HP7.15%), C5: Q Lv+3, C6: HP25%以下CR+100%
 */
function buildHuTaoCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1434 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "蝶引来生 (9s彼岸蝶舞 + 血梅香×2 + 炎粒子3)",
      kind: "skill",
      duration: 0.483,
      cancelDuration: { dash: 0.617, jump: 0.617 },
      cooldown: 16,
      cdGroup: "skill",
      particles: [{ offset: 1.5, element: "pyro", count: 3 }],
      hits: [],
      offFields: [
        {
          id: "hutao-bloodblossom",
          label: "血梅香",
          startOffset: 4.0,
          interval: 4.0,
          count: 2,
          hit: { label: "血梅香", category: "skill", element: "pyro", scaleStat: "atk", multiplier: Number((1.152 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "安神秘法 (HP50%以下 617.4%)",
      kind: "burst",
      duration: 1.583,
      cancelDuration: { dash: 1.633, jump: 1.633 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.1, label: "安神秘法", category: "burst", element: "pyro", scaleStat: "atk", multiplier: Number((6.1744 * qMult).toFixed(4)), gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (242.6% 炎・ICDなし毎回蒸発 / D・J即キャンセル対応)",
      kind: "charged",
      duration: 0.7,
      cancelDuration: { dash: 0.15, jump: 0.15 },
      hits: [
        { offset: 0.12, label: "胡桃 重撃 (蒸発)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.4257, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n2cd",
      shortLabel: "N2Cd",
      name: "N2→重撃→ダッシュ (0.92s / 重撃ICDなし毎回蒸発)",
      kind: "charged",
      duration: 0.916,
      hits: [
        { offset: 0.2, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8365, gauge: 1, icdGroup: "hutao-na" },
        { offset: 0.383, label: "胡桃 N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8609, gauge: 1, icdGroup: "hutao-na" },
        { offset: 0.553, label: "胡桃 重撃 (蒸発)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.4257, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n2jn2cd",
      shortLabel: "N2jN2Cd",
      name: "N2ジャンプ→N2→重撃→ダッシュ (1.85s / ダッシュCT調整コンボ)",
      kind: "charged",
      duration: 1.85,
      hits: [
        { offset: 0.2, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8365, gauge: 1, icdGroup: "hutao-na" },
        { offset: 0.383, label: "胡桃 N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8609, gauge: 1, icdGroup: "hutao-na" },
        { offset: 1.133, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8365, gauge: 1, icdGroup: "hutao-na" },
        { offset: 1.316, label: "胡桃 N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8609, gauge: 1, icdGroup: "hutao-na" },
        { offset: 1.486, label: "胡桃 重撃 (蒸発)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.4257, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n4cd",
      shortLabel: "N4Cd",
      name: "N4→重撃→ダッシュ (1.87s / N1〜N4 + 蒸発重撃 + ダッシュ)",
      kind: "charged",
      duration: 1.866,
      hits: [
        { offset: 0.2, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8365, gauge: 1, icdGroup: "hutao-na" },
        { offset: 0.383, label: "胡桃 N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8609, gauge: 1, icdGroup: "hutao-na" },
        { offset: 0.716, label: "胡桃 N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.0892, gauge: 1, icdGroup: "hutao-na" },
        { offset: 1.233, label: "胡桃 N4", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.1711, gauge: 1, icdGroup: "hutao-na" },
        { offset: 1.503, label: "胡桃 重撃 (蒸発)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.4257, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜6段・彼岸蝶舞炎付与)",
      kind: "normal",
      duration: 0.233,
      hits: [
        { offset: 0.2, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8365, gauge: 1, icdGroup: "hutao-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.233,
          hits: [{ offset: 0.2, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8365, gauge: 1, icdGroup: "hutao-na" }],
        },
        {
          stepDuration: 0.2,
          hits: [{ offset: 0.15, label: "胡桃 N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8609, gauge: 1, icdGroup: "hutao-na" }],
        },
        {
          stepDuration: 0.433,
          hits: [{ offset: 0.283, label: "胡桃 N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.0892, gauge: 1, icdGroup: "hutao-na" }],
        },
        {
          stepDuration: 0.517,
          hits: [{ offset: 0.367, label: "胡桃 N4", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.1711, gauge: 1, icdGroup: "hutao-na" }],
        },
        {
          stepDuration: 0.6,
          hits: [
            { offset: 0.25, label: "胡桃 N5-1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.5936, gauge: 1, icdGroup: "hutao-na" },
            { offset: 0.433, label: "胡桃 N5-2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.628, gauge: 1, icdGroup: "hutao-na" },
          ],
        },
        {
          stepDuration: 1.2,
          hits: [{ offset: 0.45, label: "胡桃 N6", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.534, gauge: 1, icdGroup: "hutao-na" }],
        },
      ],
    },
    {
      id: "d",
      shortLabel: "D",
      name: "ダッシュキャンセル (20F / N2CD・N1CD用)",
      kind: "special",
      duration: 0.333,
      hits: [],
    },
  ];
}

export const hutao: CharacterDef = {
  id: "hutao",
  name: "胡桃",
  enName: "Hu Tao",
  element: "pyro",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/hutao.png",
  energyCost: 60,
  base: {
    hp: 15552.31,
    atk: 106.43,
    def: 876.15,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "staffofhoma",
  defaultArtifactId: "shimenawasreminiscence",
  defaultMains: { sands: "hpPct", goblet: "pyroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "em", "hpPct"],
  passive: ({ stats, slot }) => {
    const rate = slot.constellation >= 3 ? 0.0715 : 0.0626;
    return {
      atkFlat: Math.min(stats.baseAtk * 4, stats.hp * rate),
      ...(slot.constellation >= 2 ? { flatDmg: { skill: stats.hp * 0.1 } } : {}),
    };
  },
  combos: buildHuTaoCombos(0),
  getCombos: buildHuTaoCombos,
};
