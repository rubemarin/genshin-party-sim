import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, isSkillAction, rScale, SELF_SHIELD_CHAR_IDS } from "../utils";

export const EXTRA_SWORDS_5: WeaponDef[] = [
  {
    id: "urakumisugiri",
    name: "有楽御簾切",
    enName: "Uraku Misugiri",
    category: "sword",
    rarity: 5,
    icon: "assets/weapons/mistsplitterreforged.png",
    baseAtk: 542,
    subStat: { type: "cd", value: 88.2 },
    passiveStats: (r, ctx) => {
      const hasGeo = ctx?.partyElements?.includes("geo") ?? false;
      const mult = hasGeo ? 2 : 1;
      return {
        defPct: rScale(r, 20, 40),
        dmgBonus: {
          normal: rScale(r, 16, 32) * mult,
          skill: rScale(r, 24, 48) * mult,
        },
      };
    },
    description:
      "★5 基礎攻撃力542 / 会心ダメ88.2% / 防御+20〜40%、通常+16〜32%・スキル+24〜48%（チームに岩ダメ発動で15s間2倍）。",
  },
  {
    id: "freedomsworn",
    name: "蒼古なる自由への誓い",
    enName: "Freedom-Sworn",
    category: "sword",
    rarity: 5,
    icon: "assets/weapons/skywardblade.png",
    baseAtk: 608,
    subStat: { type: "em", value: 198 },
    passiveStats: (r) => ({
      dmgBonus: { all: rScale(r, 10, 20) },
    }),
    onAction: ({ time, refinement, combo, addBuff }) => {
      if (!isSkillAction(combo) && !isBurstAction(combo)) return;
      const atkPct = rScale(refinement, 20, 40);
      const dmg = rScale(refinement, 16, 32);
      addBuff({
        id: "freedomsworn-millennial",
        label: `蒼古なる自由への誓い (チームATK+${atkPct}%・通常/重撃/落下+${dmg}%)`,
        target: "party",
        start: time + 0.5,
        duration: 12,
        stats: {
          atkPct,
          dmgBonus: { normal: dmg, charged: dmg, plunge: dmg },
        },
      });
    },
    description:
      "★5 基礎攻撃力608 / 熟知198 / 与ダメ+10〜20%、元素反応2回で12sチーム全員ATK+20〜40%＆通常/重撃/落下+16〜32%。",
  },
  {
    id: "primordialjadecutter",
    name: "磐岩結緑",
    enName: "Primordial Jade Cutter",
    category: "sword",
    rarity: 5,
    icon: "assets/weapons/mistsplitterreforged.png",
    baseAtk: 542,
    subStat: { type: "cr", value: 44.1 },
    passiveStats: (r) => ({
      hpPct: rScale(r, 20, 40),
    }),
    onHit: ({ refinement, stats }) => ({
      bonusStats: {
        atkFlat: stats.hp * (rScale(refinement, 1.2, 2.4) / 100),
      },
    }),
    description:
      "★5 基礎攻撃力542 / 会心率44.1% / HP+20〜40%、HP上限の1.2〜2.4%分攻撃力アップ。",
  },
  {
    id: "lightoffoliarincision",
    name: "萃光の裁葉",
    enName: "Light of Foliar Incision",
    category: "sword",
    rarity: 5,
    icon: "assets/weapons/mistsplitterreforged.png",
    baseAtk: 542,
    subStat: { type: "cd", value: 88.2 },
    passiveStats: (r) => ({
      cr: rScale(r, 4, 8),
    }),
    onHit: ({ refinement, hit, stats }) => {
      if (hit.category !== "normal" && hit.category !== "skill") return;
      const ratio = rScale(refinement, 120, 240) / 100;
      return {
        bonusStats: {
          flatDmg: {
            [hit.category]: stats.em * ratio,
          },
        },
      };
    },
    description:
      "★5 基礎攻撃力542 / 会心ダメ88.2% / 会心率+4〜8%、通常元素ダメ後12s通常/スキルに熟知の120〜240%分実数加算。",
  },
  {
    id: "harangeppaku",
    name: "波乱月白経津",
    enName: "Haran Geppaku Futsu",
    category: "sword",
    rarity: 5,
    icon: "assets/weapons/mistsplitterreforged.png",
    baseAtk: 608,
    subStat: { type: "cr", value: 33.1 },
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
    onAction: ({ time, refinement, combo, addBuff }) => {
      if (!isSkillAction(combo)) return;
      // 味方スキル2回想定で波穂2層 (通常+40〜80%)
      addBuff({
        id: "haran-na",
        label: `波乱月白経津 (通常ダメ+${rScale(refinement, 40, 80)}%)`,
        target: "self",
        start: time,
        duration: 8,
        stats: { dmgBonus: { normal: rScale(refinement, 40, 80) } },
      });
    },
    description:
      "★5 基礎攻撃力608 / 会心率33.1% / 全元素ダメ+12〜24%、味方スキルで最大2層獲得し装備者スキル後8s通常ダメ+40〜80%。",
  },
  {
    id: "summitshaper",
    name: "斬山の刃",
    enName: "Summit Shaper",
    category: "sword",
    rarity: 5,
    icon: "assets/weapons/skywardblade.png",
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
    id: "aquilafavonia",
    name: "風鷹剣",
    enName: "Aquila Favonia",
    category: "sword",
    rarity: 5,
    icon: "assets/weapons/skywardblade.png",
    baseAtk: 674,
    subStat: { type: "physDmg", value: 41.3 },
    passiveStats: (r) => ({
      atkPct: rScale(r, 20, 40),
    }),
    description:
      "★5 基礎攻撃力674 / 物理ダメ41.3% / 攻撃力+20〜40%、被弾時HP回復＆周囲物理範囲ダメージ。",
  },
];
