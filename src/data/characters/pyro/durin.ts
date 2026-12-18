import type { CharacterDef, ElementType } from "../../../types/sim";
import { HEXEREI_CHAR_IDS } from "../../weapons/utils";

/**
 * ドゥリン (Durin) ★5 炎 / 片手剣
 * 公式仕様 (kqmsim durin/asc.go, cons.go, skill.go, burst.go):
 * - A1 白龍モード(水/氷不在時): 過負荷/炎拡散/炎結晶/燃焼で該当元素+炎耐性-20%（魔導2名以上で-35%）
 * - A1 黒龍モード(水/氷編成時): ドゥリンの蒸発・溶解ダメ+40%（魔導2名以上で+70%）
 * - A4: 爆発後10ヒットに 1 + min(ATK/100 * 0.03, 0.75) の独立乗算
 * - C1: 白龍時は味方出場攻撃(最大20回)に +60%ATK 実数加算 / 黒龍時は自身爆発(10回)に +150%ATK 実数加算
 * - C2: 爆発後、反応関連元素+炎ダメ+50%(チーム全員)
 * - C4: 自身爆発ダメ+40%
 * - C6: 白龍時は敵防御-30%(チーム全員)+自身防御無視30% / 黒龍時は自身爆発防御無視70%
 */
export const durin: CharacterDef = {
  id: "durin",
  name: "ドゥリン",
  enName: "Durin",
  element: "pyro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/durin.webp",
  energyCost: 70,
  base: {
    hp: 12429.6,
    atk: 346.81,
    def: 822.35,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "athameartis",
  defaultArtifactId: "adaycarvedfromrisingwinds",
  defaultMains: {
    sands: "atkPct",
    goblet: "pyroDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: ({ partySlots, partyElements, slot, stats }) => {
    const hexCnt = partySlots.filter((s) => HEXEREI_CHAR_IDS.has(s.charId)).length;
    const els = partyElements ?? [];
    const isBlackMode = els.includes("cryo") || els.includes("hydro");
    const ampBonus = isBlackMode ? (hexCnt >= 2 ? 70 : 40) : 0;
    const c4BurstDmg = slot.constellation >= 4 ? 40 : 0;
    const c6Def = slot.constellation >= 6 ? (isBlackMode ? 70 : 30) : 0;
    // 黒龍C1: ドゥリン自身の爆発ヒットに +150%ATK 実数加算（20ヒット中10ヒット相当→平均+75%ATK）
    const c1BlackFlat = isBlackMode && slot.constellation >= 1 ? stats.atk * 0.75 : 0;
    return {
      reactionDmgBonus: ampBonus > 0 ? { melt: ampBonus, vaporize: ampBonus } : {},
      ...(c4BurstDmg > 0 ? { dmgBonus: { burst: c4BurstDmg } } : {}),
      ...(c6Def > 0 ? { defShred: c6Def } : {}),
      ...(c1BlackFlat > 0 ? { flatDmg: { burst: c1BlackFlat } } : {}),
    };
  },
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "元素スキル (エネルギー+33固定回復 + 炎粒子4)",
      kind: "skill",
      duration: 0.65,
      cooldown: 12,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "pyro", count: 4 }],
      flatEnergy: [{ offset: 0.4, amount: 33, target: "self" }],
      hits: [
        { offset: 0.35, label: "白炎スキル", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.9008, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "白龍/黒龍顕現 (20連炎追撃 + A4最大1.75x + A1/C1/C2/C6)",
      kind: "burst",
      duration: 1.7,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "durin-a1-c2-c6",
          label: "ドゥリン A1耐性ダウン / C1実数加算 / C2ダメ+50% / C6防御-30%",
          target: "party",
          startOffset: 1.0,
          duration: 20,
          dynamic: ({ sourceSlot, sourceStats, targetSlot, partySlots, partyElements }) => {
            const hexCnt = partySlots.filter((s) => HEXEREI_CHAR_IDS.has(s.charId)).length;
            const els = partyElements ?? [];
            const isBlackMode = els.includes("cryo") || els.includes("hydro");
            const isSelf = sourceSlot.charId === targetSlot.charId;

            // A1 白龍モード耐性ダウン（黒龍＝水/氷編成時は付与されない）
            const resShred: Partial<Record<ElementType | "all", number>> = {};
            if (!isBlackMode) {
              const shred = hexCnt >= 2 ? 35 : 20;
              resShred.pyro = shred;
              if (els.includes("electro")) resShred.electro = shred;
              if (els.includes("anemo")) resShred.anemo = shred;
              if (els.includes("geo")) resShred.geo = shred;
              if (els.includes("dendro")) resShred.dendro = shred;
            }

            // C2: 炎関連反応を起こした元素+炎ダメ+50%
            const dmgBonus: Partial<Record<ElementType | "all", number>> = {};
            if (sourceSlot.constellation >= 2) {
              dmgBonus.pyro = 50;
              for (const el of els) {
                if (el !== "physical") dmgBonus[el] = 50;
              }
            }

            // C1 白龍モード: 装備者以外の味方の攻撃へ +60%ATK 実数加算
            const flatDmg =
              !isBlackMode && !isSelf && sourceSlot.constellation >= 1
                ? { all: sourceStats.atk * 0.6 }
                : undefined;

            // C6 白龍モード: 敵防御-30%（チーム全員）
            const defShred = !isBlackMode && sourceSlot.constellation >= 6 && !isSelf ? 30 : 0;

            return {
              resShred,
              dmgBonus,
              ...(flatDmg ? { flatDmg } : {}),
              ...(defShred > 0 ? { defShred } : {}),
            };
          },
        },
      ],
      hits: [
        { offset: 1.5, label: "白龍初撃", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 2.2, gauge: 1, icdGroup: "durin-q", hits: 3, hitInterval: 0.2 },
      ],
      offFields: [
        {
          id: "durin-white-dot-a4",
          label: "白龍追撃 (A4強化)",
          startOffset: 2.6,
          interval: 0.98,
          count: 10,
          hit: { label: "白龍の炎 (A4 1.75x)", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.7035, specialMult: 1.75, gauge: 1, icdGroup: "durin-white" },
        },
        {
          id: "durin-white-dot",
          label: "白龍追撃",
          startOffset: 12.4,
          interval: 0.98,
          count: 10,
          hit: { label: "白龍の炎", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.7035, gauge: 1, icdGroup: "durin-white" },
        },
      ],
    },
    {
      id: "2e",
      shortLabel: "2E",
      name: "元素スキル×2 (白龍モード転換 + エネ+33 + 炎粒子4)",
      kind: "skill",
      duration: 1.3,
      cooldown: 12,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "pyro", count: 4 }],
      flatEnergy: [{ offset: 0.4, amount: 33, target: "self" }],
      hits: [
        { offset: 0.35, label: "白炎スキル 1段", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.9008, gauge: 1, icdGroup: "none" },
        { offset: 0.95, label: "白炎スキル 2段", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.9008, gauge: 1, icdGroup: "durin-e" },
      ],
    },
  ],
};
