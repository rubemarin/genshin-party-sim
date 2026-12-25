import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, isSkillAction, rScale, SELF_SHIELD_CHAR_IDS } from "../utils";

export const EXTRA_CLAYMORES_5: WeaponDef[] = [
  {
    id: "redhornstonethresher",
    name: "赤角石塵滅砕",
    enName: "Redhorn Stonethresher",
    category: "claymore",
    rarity: 5,
    icon: "assets/weapons/redhornstonethresher.webp",
    baseAtk: 542,
    subStat: { type: "cd", value: 88.2 },
    passiveStats: (r) => ({
      defPct: rScale(r, 28, 56),
    }),
    onHit: ({ refinement, hit, stats }) => {
      if (hit.category !== "normal" && hit.category !== "charged") return;
      const ratio = rScale(refinement, 40, 80) / 100;
      return {
        bonusStats: {
          flatDmg: {
            [hit.category]: stats.def * ratio,
          },
        },
      };
    },
    description:
      "★5 基礎攻撃力542 / 会心ダメ88.2% / 防御+28〜56%、通常・重撃に防御力の40〜80%分実数加算。",
  },
  {
    id: "beaconoftheReedSea",
    name: "葦海の標",
    enName: "Beacon of the Reed Sea",
    category: "claymore",
    rarity: 5,
    icon: "assets/weapons/beaconoftheReedSea.webp",
    baseAtk: 608,
    subStat: { type: "cr", value: 33.1 },
    passiveStats: (r, ctx) => ({
      hpPct: ctx?.hasSelfShield ? 0 : rScale(r, 32, 64),
    }),
    onAction: ({ time, refinement, combo, addBuff }) => {
      if (!isSkillAction(combo)) return;
      addBuff({
        id: "beacon-atk",
        label: `葦海の標 (ATK+${rScale(refinement, 20, 40)}%)`,
        target: "self",
        start: time,
        duration: 8,
        stats: { atkPct: rScale(refinement, 20, 40) },
      });
    },
    description:
      "★5 基礎攻撃力608 / 会心率33.1% / スキル命中8s ATK+20〜40%（被弾時さらに+20〜40%）、シールド非庇護時HP+32〜64%。",
  },
  {
    id: "wolfsgravestone",
    name: "狼の末路",
    enName: "Wolf's Gravestone",
    category: "claymore",
    rarity: 5,
    icon: "assets/weapons/wolfsgravestone.webp",
    baseAtk: 608,
    subStat: { type: "atkPct", value: 49.6 },
    passiveStats: (r) => ({
      atkPct: rScale(r, 20, 40),
    }),
    description:
      "★5 基礎攻撃力608 / 攻撃力49.6% / 常時ATK+20〜40%、HP30%未満の敵命中で12sチームATK+40〜80%(CT30s)。",
  },
  {
    id: "theunforged",
    name: "無工の剣",
    enName: "The Unforged",
    category: "claymore",
    rarity: 5,
    icon: "assets/weapons/theunforged.webp",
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
    id: "songofbrokenpines",
    name: "松韻の響く頃",
    enName: "Song of Broken Pines",
    category: "claymore",
    rarity: 5,
    icon: "assets/weapons/songofbrokenpines.webp",
    baseAtk: 741,
    subStat: { type: "physDmg", value: 20.7 },
    passiveStats: (r) => ({
      atkPct: rScale(r, 16, 32),
    }),
    onAction: ({ time, refinement, combo, addBuff }) => {
      if (!isBurstAction(combo)) return;
      addBuff({
        id: "sobp-team",
        label: `松韻の響く頃 (チームATK+${rScale(refinement, 20, 40)}%)`,
        target: "party",
        start: time + 1.5,
        duration: 12,
        stats: { atkPct: rScale(refinement, 20, 40) },
      });
    },
    description:
      "★5 基礎攻撃力741 / 物理ダメ20.7% / 常時ATK+16〜32%、通常/重撃4回で12sチームATK+20〜40%・攻速+12〜24%。",
  },
  {
    id: "skywardpride",
    name: "天空の傲",
    enName: "Skyward Pride",
    category: "claymore",
    rarity: 5,
    icon: "assets/weapons/skywardpride.webp",
    baseAtk: 674,
    subStat: { type: "er", value: 36.8 },
    passiveStats: (r) => ({
      dmgBonus: { all: rScale(r, 8, 16) },
    }),
    description:
      "★5 基礎攻撃力674 / 元素チャージ効率36.8% / 与ダメ+8〜16%、爆発後通常/重撃で真空刃(80〜160%ATK物理×最大8回)。",
  },
];
