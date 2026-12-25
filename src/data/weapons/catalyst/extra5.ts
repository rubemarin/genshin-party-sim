import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, rScale, SELF_SHIELD_CHAR_IDS } from "../utils";

export const EXTRA_CATALYSTS_5: WeaponDef[] = [
  {
    id: "jadefallssplendor",
    name: "碧落の瓏",
    enName: "Jadefall's Splendor",
    category: "catalyst",
    rarity: 5,
    icon: "assets/weapons/prototypeamber.png",
    baseAtk: 608,
    subStat: { type: "hpPct", value: 49.6 },
    onAction: ({ time, refinement, combo, addBuff, addFlatEnergy }) => {
      if (!isBurstAction(combo)) return;
      addFlatEnergy(rScale(refinement, 4.5, 6.5), 2.5, "碧落の瓏エネ回復");
      addBuff({
        id: "jadefall-dmg",
        label: "碧落の瓏 (HP基準元素ダメアップ)",
        target: "self",
        start: time,
        duration: 6,
        dynamic: ({ sourceStats, sourceChar }) => {
          const per1000 = rScale(refinement, 0.3, 1.1);
          const cap = rScale(refinement, 12, 44);
          const val = Math.min(cap, Math.floor(sourceStats.hp / 1000) * per1000);
          return { dmgBonus: { [sourceChar.element]: val } };
        },
      });
    },
    description:
      "★5 基礎攻撃力608 / HP49.6% / 爆発・シールド生成後3s間、2.5s毎エネ4.5〜6.5回復＆HP1000毎対応元素ダメ+0.3〜1.1%(最大+12〜44%)。",
  },
  {
    id: "everlastingmoonglow",
    name: "不滅の月華",
    enName: "Everlasting Moonglow",
    category: "catalyst",
    rarity: 5,
    icon: "assets/weapons/prototypeamber.png",
    baseAtk: 608,
    subStat: { type: "hpPct", value: 49.6 },
    onHit: ({ refinement, hit, stats }) => {
      if (hit.category !== "normal") return;
      return {
        bonusStats: {
          flatDmg: {
            normal: stats.hp * (rScale(refinement, 1, 3) / 100),
          },
        },
      };
    },
    onAction: ({ combo, addFlatEnergy }) => {
      if (!isBurstAction(combo)) return;
      addFlatEnergy(6, 3.0, "不滅の月華エネ回復");
    },
    description:
      "★5 基礎攻撃力608 / HP49.6% / 治療効果+10〜20%、通常攻撃にHP上限の1〜3%分実数加算、爆発後12s通常命中でエネ0.6回復。",
  },
  {
    id: "memoryofdust",
    name: "浮世の錠",
    enName: "Memory of Dust",
    category: "catalyst",
    rarity: 5,
    icon: "assets/weapons/lostprayertothesacredwinds.png",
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
    id: "skywardatlas",
    name: "天空の巻",
    enName: "Skyward Atlas",
    category: "catalyst",
    rarity: 5,
    icon: "assets/weapons/lostprayertothesacredwinds.png",
    baseAtk: 674,
    subStat: { type: "atkPct", value: 33.1 },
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
    }),
    description:
      "★5 基礎攻撃力674 / 攻撃力33.1% / 全元素ダメ+12〜24%、通常命中時50%確率で高天流雲の好意(160〜320%ATK物理)。",
  },
];
