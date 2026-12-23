import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * ナヴィア (Navia) ★5 岩 / 両手剣
 * KQMsim (navia) 準拠:
 * - E (セレモニアル・クリスタルショット): 40F (Swap/N, D 26F, J 24F), CD9s×2チャージ, 710.64% (裂晶0〜6層で動的変動) + ウーシア64.8% + 岩粒子3.5
 * - Q (晴天を衝く霰弾のサルート): 93F (Swap), CD15s, 60族, 135.36% + 12秒砲撃(73.36%×16) + C4岩耐性-20%
 * - C (重撃): 1.0s, 112.5%×2
 * - N(x) (通常4段): 28/42/48/65F (Lv10: 184.9% / 171.0% / 69.0%×3 / 263.8%, E後4s間A1岩付与＆ダメ+40%)
 * - C1: 裂晶消費でエネルギー回復, C2: 裂晶消費CR+12%/層(最大36%), C3: E Lv+3, C4: 敵岩耐性-20%, C5: Q Lv+3, C6: 超過裂晶CD+45%/層
 */
function buildNaviaCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "セレモニアル・クリスタルショット (裂晶0〜6層で倍率動的変動 + 4s岩付与 + 岩粒子3.5)",
      kind: "skill",
      duration: 0.667,
      cancelDuration: { dash: 0.433, jump: 0.4, walk: 0.65 },
      cooldown: 4.5, // 本家2チャージ(9s×2)相当
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "geo", count: 3.5 }],
      hits: [
        {
          offset: 0.35,
          label: "セレモニアル・クリスタルショット",
          category: "skill",
          element: "geo",
          scaleStat: "atk",
          multiplier: Number((7.1064 * eMult).toFixed(4)),
          gauge: 1,
          icdGroup: "none",
        },
        {
          offset: 0.55,
          label: "霊息の棘",
          category: "skill",
          element: "geo",
          scaleStat: "atk",
          multiplier: Number((0.648 * eMult).toFixed(4)),
          gauge: 0,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "晴天を衝く霰弾のサルート (12s砲撃支援・2.4s毎裂晶+1 + C4岩耐性-20%)",
      kind: "burst",
      duration: 1.55,
      cancelDuration: { dash: 1.717, jump: 1.717 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "navia-c4-shred",
          label: "ナヴィアC4: 敵岩耐性-20%",
          target: "party",
          startOffset: 0.85,
          duration: 12,
          dynamic: ({ sourceSlot }) =>
            sourceSlot.constellation >= 4 ? { resShred: { geo: 20 } } : {},
        },
      ],
      hits: [
        {
          offset: 1.733,
          label: "元素爆発",
          category: "burst",
          element: "geo",
          scaleStat: "atk",
          multiplier: Number((1.3536 * qMult).toFixed(4)),
          gauge: 2,
          icdGroup: "none",
        },
      ],
      offFields: [
        {
          id: "navia-q-off",
          label: "ナヴィア 爆発追撃",
          startOffset: 2.56,
          interval: 0.75,
          count: 16,
          hit: {
            label: "ナヴィア 爆発追撃",
            category: "burst",
            element: "geo",
            scaleStat: "atk",
            multiplier: Number((0.7336 * qMult).toFixed(4)),
            gauge: 1,
            icdGroup: "navia-qoff",
          },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (112.5%×2)",
      kind: "charged",
      duration: 1.0,
      hits: [
        { offset: 0.45, label: "重撃-1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.1246, gauge: 0, icdGroup: "navia-ca" },
        { offset: 0.85, label: "重撃-2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.1246, gauge: 0, icdGroup: "navia-ca" },
      ],
    },
    {
      id: "n2d",
      shortLabel: "N2d",
      name: "通常2段+ダッシュキャンセル (1.17s / E後4秒間はA1で岩付与＆ダメ+40%)",
      kind: "normal",
      duration: 1.167,
      hits: [
        { offset: 0.383, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.8487, gauge: 0, icdGroup: "normal" },
        { offset: 0.834, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.7101, gauge: 0, icdGroup: "normal" },
      ],
    },
    {
      id: "nx",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段・E後4秒間はA1で岩元素付与＆ダメ+40%)",
      kind: "normal",
      duration: 0.467,
      hits: [
        { offset: 0.383, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.8487, gauge: 0, icdGroup: "normal" },
      ],
      normalSequence: [
        {
          stepDuration: 0.467,
          hits: [{ offset: 0.383, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.8487, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.7,
          hits: [{ offset: 0.367, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.7101, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.8,
          hits: [
            { offset: 0.517, label: "通常3段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6896, gauge: 0, icdGroup: "normal" },
            { offset: 0.65, label: "通常3段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6896, gauge: 0, icdGroup: "normal" },
            { offset: 0.8, label: "通常3段-3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6896, gauge: 0, icdGroup: "normal" },
          ],
        },
        {
          stepDuration: 1.083,
          hits: [{ offset: 0.683, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.6376, gauge: 0, icdGroup: "normal" }],
        },
      ],
    },
  ];
}

export const navia: CharacterDef = {
  id: "navia",
  name: "ナヴィア",
  enName: "Navia",
  element: "geo",
  weaponType: "claymore",
  rarity: 5,
  icon: "assets/characters/navia.png",
  energyCost: 60,
  base: {
    hp: 12650.03,
    atk: 351.59,
    def: 793.15,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "verdict",
  defaultArtifactId: "nighttimewhispersintheechoingwoods",
  defaultMains: {
    sands: "atkPct",
    goblet: "geoDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: ({ partyElements }) => {
    const phecCount = Math.min(
      2,
      (partyElements ?? []).filter(
        (e) => e === "pyro" || e === "hydro" || e === "cryo" || e === "electro",
      ).length,
    );
    return {
      atkPct: phecCount * 20, // A4: 炎水氷雷1名毎に攻撃+20%(最大40%)
    };
  },
  constellationEnergy: (cons) => (cons >= 1 ? 18 : 0), // C1: 裂晶消費でエネルギー回復
  combos: buildNaviaCombos(0),
  getCombos: buildNaviaCombos,
};
