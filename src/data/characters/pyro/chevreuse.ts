import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * シュヴルーズ (Chevreuse) ★4 炎 / 長柄武器
 * 公式仕様 (kqmsim chevreuse/asc.go, cons.go, skill.go, burst.go):
 * - A1: チームが炎・雷のみかつ各1名以上の時、過負荷で敵の炎・雷耐性-40%(6s)
 * - A4: マグナムブレット発射後30s、炎・雷味方の攻撃力+(HP1000毎に1%、最大40%)
 * - C1: 過負荷で出場味方エネルギー+6(CD10s)
 * - C2: 長押しE命中時、120%ATK×2の連鎖爆発(スキルダメ, CD10s)
 * - C6: 治療を受けた味方に炎・雷ダメ+20%×最大3層(+60%)
 * - Q: 攻撃力参照！初撃662.8% + 二重榴弾88.4%×8発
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
      name: "近迫阻止射撃・速 (炎雷耐性-40% + A4攻撃最大+40% + C6炎雷+60%)",
      kind: "skill",
      duration: 0.95,
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.5, element: "pyro", count: 4 }],
      buffs: [chevBuff],
      hits: [
        { offset: 0.55, label: "マグナムブレット", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 5.08, gauge: 1, icdGroup: "none" },
        ...c2Hits,
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "円形爆撃戦術 (初撃662.8% + 二重榴弾88.4%×8)",
      kind: "burst",
      duration: 0.93,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.85, label: "爆裂榴弾 初撃", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 6.6276, gauge: 2, icdGroup: "none" },
        { offset: 1.25, label: "二重榴弾", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 0.8836, gauge: 1, icdGroup: "chev-q-mines", hits: 8, hitInterval: 0.1 },
      ],
    },
    {
      id: "3he",
      shortLabel: "3hE",
      name: "C4 近迫阻止射撃・速 ×3 (マグナム1発 + 長押し2発 + 炎雷バフ)",
      kind: "skill",
      duration: 1.5,
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "pyro", count: 4 }],
      buffs: [chevBuff],
      hits: [
        { offset: 0.35, label: "マグナムブレット", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 5.08, gauge: 1, icdGroup: "none" },
        { offset: 0.85, label: "近迫阻止射撃 (2発目)", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.398, gauge: 1, icdGroup: "none" },
        { offset: 1.32, label: "近迫阻止射撃 (3発目)", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.398, gauge: 1, icdGroup: "none" },
        ...c2Hits,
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
  base: {
    hp: 11962.41,
    atk: 193.28,
    def: 604.71,
    em: 0,
  },
  ascension: {
    hpPct: 24,
  },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "noblesseoblige",
  defaultMains: {
    sands: "hpPct",
    goblet: "hpPct",
    circlet: "hpPct",
  },
  subStatPriority: ["hpPct", "er", "cr", "cd"],
  combos: buildChevreuseCombos(0),
  getCombos: buildChevreuseCombos,
};
