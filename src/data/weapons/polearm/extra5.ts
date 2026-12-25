import type { WeaponDef } from "../../../types/sim";
import { isSkillAction, rScale, SELF_SHIELD_CHAR_IDS } from "../utils";

export const EXTRA_POLEARMS_5: WeaponDef[] = [
  {
    id: "calamityqueller",
    name: "息災",
    enName: "Calamity Queller",
    category: "polearm",
    rarity: 5,
    icon: "assets/weapons/primordialjadewingedspear.png",
    baseAtk: 741,
    subStat: { type: "atkPct", value: 16.5 },
    passiveStats: (r) => ({
      dmgBonus: {
        pyro: rScale(r, 12, 24),
        hydro: rScale(r, 12, 24),
        electro: rScale(r, 12, 24),
        cryo: rScale(r, 12, 24),
        anemo: rScale(r, 12, 24),
        geo: rScale(r, 12, 24),
        dendro: rScale(r, 12, 24),
      },
      // E後6秒で最大6層、待機中2倍 → 控えサポート想定で最大層平均(ATK+38.4%〜76.8%)
      atkPct: rScale(r, 38.4, 76.8),
    }),
    onAction: ({ time, refinement, combo, addBuff }) => {
      if (!isSkillAction(combo)) return;
      addBuff({
        id: "calamityqueller-e",
        label: `息災 (スキル後段階ATK上昇)`,
        target: "self",
        start: time,
        duration: 20,
        stats: {},
      });
    },
    description:
      "★5 基礎攻撃力741 / 攻撃力16.5% / 全元素ダメ+12〜24%、スキル後20s毎秒ATK+3.2〜6.4%(最大6層)、待機中効果2倍（最大ATK+38.4〜76.8%）。",
  },
  {
    id: "vortexvanquisher",
    name: "破天の槍",
    enName: "Vortex Vanquisher",
    category: "polearm",
    rarity: 5,
    icon: "assets/weapons/primordialjadewingedspear.png",
    baseAtk: 608,
    subStat: { type: "atkPct", value: 49.6 },
    onHit: ({ refinement, hasSelfShield, partyChars }) => {
      const shielded = hasSelfShield || partyChars.some((c) => SELF_SHIELD_CHAR_IDS.has(c.id));
      const atkPct = rScale(refinement, 20, 40) * (shielded ? 2 : 1);
      return { bonusStats: { atkPct } };
    },
    description:
      "★5 基礎攻撃力608 / 攻撃力49.6% / シールド強化+20〜40%、命中毎ATK+4〜8%×最大5層（シールド中2倍→最大+40〜80%）。",
  },
  {
    id: "skywardspine",
    name: "天空の脊",
    enName: "Skyward Spine",
    category: "polearm",
    rarity: 5,
    icon: "assets/weapons/primordialjadewingedspear.png",
    baseAtk: 674,
    subStat: { type: "er", value: 36.8 },
    passiveStats: (r) => ({
      cr: rScale(r, 8, 16),
    }),
    description:
      "★5 基礎攻撃力674 / 元素チャージ効率36.8% / 会心率+8〜16%、通常攻撃速度+12%、50%確率で真空刃。",
  },
];
