import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * シュヴルーズ (Chevreuse) ★4 炎 / 長柄武器
 * 公式仕様 (kqmsim chevreuse, Lv10):
 * - E (一回押し): 24F(0.40s), CD15s (207.36% + 炎粒子4)
 * - hE (長押しマグナムブレット): 0.55s, CD15s (508.32% + A1炎雷耐性-40% + A4攻撃最大+40% + C2連鎖 + C6炎雷+60% + 炎粒子4)
 *   - C4以上は Q 後 6.5s 間、hE を最大2回CT消費なしで連続発動可能（自動切替）！
 * - Q (円形爆撃戦術): 56F(0.93s), CD15s (662.69% + 二重榴弾88.36%×8)
 * - C (重撃): 57F(0.95s) / D・J27F (240.55%)
 * - N1〜N4: 23/26/33/64F
 */
function buildChevreuseCombos(cons: number): ComboActionDef[] {
  const chevBuff = {
    id: "chevreuse-overload",
    label: "シュヴルーズ A1耐性-40% & A4攻撃(HP連動最大+40%) & C6炎雷+60%",
    target: "party" as const,
    startOffset: 0.2,
    duration: 20,
    dynamic: ({ sourceSlot, sourceStats, partyElements }: Parameters<NonNullable<NonNullable<ComboActionDef["buffs"]>[number]["dynamic"]>>[0]) => {
      const els = partyElements ?? [];
      const hasPyro = els.includes("pyro");
      const hasElectro = els.includes("electro");
      const onlyPyroElectro = hasPyro && hasElectro && els.every((e) => e === "pyro" || e === "electro");
      const res = onlyPyroElectro ? { pyro: 40, electro: 40 } : {};
      const a4Atk = Math.min(40, (sourceStats.hp / 1000) * 1);
      const c6 = sourceSlot.constellation >= 6 ? { pyro: 60, electro: 60 } : {};
      return { resShred: res, atkPct: a4Atk, dmgBonus: c6 };
    },
  };

  const c2Hits =
    cons >= 2
      ? [
          { offset: 1.25, label: "C2 連鎖爆発(1)", category: "skill" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: 1.2, gauge: 1, icdGroup: "chev-c2" },
          { offset: 1.45, label: "C2 連鎖爆発(2)", category: "skill" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: 1.2, gauge: 1, icdGroup: "chev-c2" },
        ]
      : [];

  return [
    {
      id: "he",
      shortLabel: "hE",
      name: "近迫阻止射撃・速 (508.3% + 炎雷耐性-40% + A4攻撃+40% + C6炎雷+60% / C4はQ後3連射)",
      kind: "skill",
      duration: 0.55,
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "pyro", count: 4 }],
      buffs: [chevBuff],
      hits: [
        { offset: 0.35, label: "マグナムブレット", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 5.0832, gauge: 1, icdGroup: "none" },
        ...c2Hits,
      ],
    },
    {
      id: "she_free",
      shortLabel: "hE(C4)",
      name: "近迫阻止射撃・速 (C4 Q後CT消費なし連射)",
      kind: "skill",
      hidden: true,
      duration: 0.48,
      buffs: [chevBuff],
      hits: [
        { offset: 0.32, label: "近迫阻止射撃 (C4)", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 3.1104, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "e",
      shortLabel: "E",
      name: "近迫阻止射撃・一回押し (207.4% + 炎粒子4)",
      kind: "skill",
      duration: 0.4,
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "pyro", count: 4 }],
      buffs: [chevBuff],
      hits: [
        { offset: 0.42, label: "近迫阻止射撃", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.0736, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "円形爆撃戦術 (初撃662.7% + 二重榴弾88.4%×8)",
      kind: "burst",
      duration: 0.93,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.85, label: "爆裂榴弾 初撃", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 6.6269, gauge: 2, icdGroup: "none" },
        { offset: 1.25, label: "二重榴弾", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 0.8836, gauge: 1, icdGroup: "chev-q-mines", hits: 8, hitInterval: 0.1 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (240.6%)",
      kind: "charged",
      duration: 0.95,
      cancelDuration: { dash: 0.45, jump: 0.45 },
      hits: [
        { offset: 0.45, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.4055, gauge: 0, icdGroup: "chev-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.38,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.38,
          hits: [{ offset: 0.18, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0502, gauge: 0, icdGroup: "chev-n" }],
        },
        {
          stepDuration: 0.43,
          hits: [{ offset: 0.2, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9748, gauge: 0, icdGroup: "chev-n" }],
        },
        {
          stepDuration: 0.55,
          hits: [
            { offset: 0.25, label: "通常3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5465, gauge: 0, icdGroup: "chev-n" },
            { offset: 0.42, label: "通常3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6415, gauge: 0, icdGroup: "chev-n" },
          ],
        },
        {
          stepDuration: 1.07,
          hits: [{ offset: 0.55, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.5273, gauge: 0, icdGroup: "chev-n" }],
        },
      ],
    },
  ];
}

export const chevreuse: CharacterDef = {
  id: "chevreuse",
  name: "シュヴルーズ",
  enName: "Chevreuse",
  element: "pyro",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/chevreuse.png",
  energyCost: 60,
  base: { hp: 11962.41, atk: 193.28, def: 604.71, em: 0 },
  ascension: { hpPct: 24 },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "hpPct", goblet: "hpPct", circlet: "hpPct" },
  subStatPriority: ["hpPct", "er", "cr", "cd"],
  combos: buildChevreuseCombos(0),
  getCombos: buildChevreuseCombos,
};
