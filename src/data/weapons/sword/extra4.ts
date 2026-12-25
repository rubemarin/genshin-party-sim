import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, isSkillAction, rScale, SELF_SHIELD_CHAR_IDS } from "../utils";

export const EXTRA_SWORDS_4: WeaponDef[] = [
  {
    id: "sacrificialsword",
    name: "祭礼の剣",
    enName: "Sacrificial Sword",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/sacrificialsword.webp",
    baseAtk: 454,
    subStat: { type: "er", value: 61.3 },
    description:
      "★4 基礎攻撃力454 / 元チャ61.3% / スキル命中時40〜80%確率でスキルCTリセット(CT30〜16s)。",
  },
  {
    id: "xiphosmoonlight",
    name: "サイフォスの月明かり",
    enName: "Xiphos' Moonlight",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/xiphosmoonlight.webp",
    baseAtk: 510,
    subStat: { type: "em", value: 165 },
    onAction: ({ time, refinement, addBuff }) => {
      const ratio = rScale(refinement, 0.036, 0.072);
      addBuff({
        id: "xiphos-self-er",
        label: "サイフォスの月明かり (自身元チャアップ)",
        target: "self",
        start: time,
        duration: 12,
        dynamic: ({ sourceStats }) => ({ er: sourceStats.em * ratio }),
      });
      addBuff({
        id: "xiphos-party-er",
        label: "サイフォスの月明かり (チーム元チャアップ)",
        target: "party",
        start: time,
        duration: 12,
        dynamic: ({ sourceStats, sourceSlot, targetSlot }) =>
          targetSlot.charId === sourceSlot.charId
            ? {}
            : { er: sourceStats.em * ratio * 0.3 },
      });
    },
    description:
      "★4 基礎攻撃力510 / 熟知165 / 10秒毎に12s、熟知1につき自身の元チャ+0.036〜0.072%、他の味方はその30%獲得。",
  },
  {
    id: "fleuvecendreferryman",
    name: "サーンドルの渡し守",
    enName: "Fleuve Cendre Ferryman",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/fleuvecendreferryman.webp",
    baseAtk: 510,
    subStat: { type: "er", value: 45.9 },
    passiveStats: (r) => ({
      categoryCr: { skill: rScale(r, 8, 16) },
    }),
    onAction: ({ time, refinement, combo, addBuff }) => {
      if (!isSkillAction(combo)) return;
      addBuff({
        id: "fleuve-er",
        label: `サーンドルの渡し守 (元チャ+${rScale(refinement, 16, 32)}%)`,
        target: "self",
        start: time,
        duration: 5,
        stats: { er: rScale(refinement, 16, 32) },
      });
    },
    description:
      "★4 基礎攻撃力510 / 元チャ45.9% / スキル会心率+8〜16%、スキル発動後5s元チャ+16〜32%。",
  },
  {
    id: "theblacksword",
    name: "黒剣",
    enName: "The Black Sword",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/theblacksword.webp",
    baseAtk: 510,
    subStat: { type: "cr", value: 27.6 },
    passiveStats: (r) => ({
      dmgBonus: { normal: rScale(r, 20, 40), charged: rScale(r, 20, 40) },
    }),
    description:
      "★4 基礎攻撃力510 / 会心率27.6% / 通常・重撃ダメ+20〜40%、会心時HP回復。",
  },
  {
    id: "ironsting",
    name: "鉄蜂の刺し",
    enName: "Iron Sting",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/ironsting.webp",
    baseAtk: 510,
    subStat: { type: "em", value: 165 },
    passiveStats: (r) => ({
      dmgBonus: { all: rScale(r, 12, 24) },
    }),
    description:
      "★4 基礎攻撃力510 / 熟知165 / 元素ダメ後6s与ダメ+6〜12%×最大2層（最大+12〜24%）。",
  },
  {
    id: "amenomakageuchi",
    name: "天目影打",
    enName: "Amenoma Kageuchi",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/amenomakageuchi.webp",
    baseAtk: 454,
    subStat: { type: "atkPct", value: 55.1 },
    onAction: ({ refinement, combo, addFlatEnergy }) => {
      if (!isBurstAction(combo)) return;
      // 継承の印2層想定
      addFlatEnergy(rScale(refinement, 12, 24), 2.0, "天目影打エネ回復");
    },
    description:
      "★4 基礎攻撃力454 / 攻撃力55.1% / スキルで印獲得(最大3)、爆発後2sで印1つにつきエネ6〜12回復。",
  },
  {
    id: "fluteofezpitzal",
    name: "エズピツァルの笛",
    enName: "Flute of Ezpitzal",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/fluteofezpitzal.webp",
    baseAtk: 454,
    subStat: { type: "defPct", value: 69.0 },
    onAction: ({ time, refinement, combo, addBuff }) => {
      if (!isSkillAction(combo)) return;
      addBuff({
        id: "ezpitzal-def",
        label: `エズピツァルの笛 (防御+${rScale(refinement, 16, 32)}%)`,
        target: "self",
        start: time,
        duration: 15,
        stats: { defPct: rScale(refinement, 16, 32) },
      });
    },
    description:
      "★4 基礎攻撃力454 / 防御力69.0% / スキル発動後15s防御力+16〜32%。",
  },
  {
    id: "calamityofeshu",
    name: "厄水の災い",
    enName: "Calamity of Eshu",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/calamityofeshu.webp",
    baseAtk: 565,
    subStat: { type: "atkPct", value: 27.6 },
    onHit: ({ refinement, hasSelfShield, partyChars }) => {
      const shielded = hasSelfShield || partyChars.some((c) => SELF_SHIELD_CHAR_IDS.has(c.id));
      if (!shielded) return;
      return {
        bonusStats: {
          dmgBonus: { normal: rScale(refinement, 20, 40), charged: rScale(refinement, 20, 40) },
          categoryCr: { normal: rScale(refinement, 8, 16), charged: rScale(refinement, 8, 16) },
        },
      };
    },
    description:
      "★4 基礎攻撃力565 / 攻撃力27.6% / シールド庇護下、通常・重撃ダメ+20〜40%＆通常・重撃会心率+8〜16%。",
  },
  {
    id: "moonweaversdawn",
    name: "月紡ぎの曙光",
    enName: "Moonweaver's Dawn",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/moonweaversdawn.webp",
    baseAtk: 565,
    subStat: { type: "atkPct", value: 27.6 },
    onHit: ({ refinement, char }) => {
      const cost = char.energyCost ?? 60;
      const base = rScale(refinement, 20, 40);
      const extra = cost <= 40 ? rScale(refinement, 28, 56) : cost <= 60 ? rScale(refinement, 16, 32) : 0;
      return { bonusStats: { dmgBonus: { burst: base + extra } } };
    },
    description:
      "★4 基礎攻撃力565 / 攻撃力27.6% / 爆発ダメ+20〜40%、最大エネ60/40以下でさらに+16〜32%/+28〜56%。",
  },
  {
    id: "serenityscall",
    name: "静謐の笛",
    enName: "Serenity's Call",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/serenityscall.webp",
    baseAtk: 454,
    subStat: { type: "er", value: 61.3 },
    passiveStats: (r, ctx) => {
      const m = (ctx?.moonsignCount ?? 0) >= 2 ? 2 : 1;
      return { hpPct: rScale(r, 16, 32) * m };
    },
    description:
      "★4 基礎攻撃力454 / 元チャ61.3% / 元素反応後12s HP+16〜32%（月兆・満照時はさらに+16〜32%・待機中発動可）。",
  },
  {
    id: "silverlight",
    name: "銀灯",
    enName: "Silverlight",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/silverlight.webp",
    baseAtk: 510,
    subStat: { type: "atkPct", value: 41.3 },
    onAction: ({ time, refinement, combo, addBuff }) => {
      if (!isSkillAction(combo)) return;
      addBuff({
        id: "silverlight-em",
        label: `銀灯 (熟知+${rScale(refinement, 52, 104)})`,
        target: "self",
        start: time,
        duration: 12,
        stats: { em: rScale(refinement, 52, 104) },
      });
    },
    description:
      "★4 基礎攻撃力510 / 攻撃力41.3% / 元素スキル発動後12s熟知+52〜104（最大2層・独立継続）。",
  },
  {
    id: "hereticsmoltenblade",
    name: "異端を狩る熔刃",
    enName: "Heretic's Molten Blade",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/hereticsmoltenblade.webp",
    baseAtk: 510,
    subStat: { type: "cr", value: 27.6 },
    onAction: ({ time, refinement, combo, addBuff }) => {
      if (!isSkillAction(combo)) return;
      // 移動距離に応じて18〜36% (R5:36〜72%) → 実戦平均27〜54%
      addBuff({
        id: "heretic-atk",
        label: `異端を狩る熔刃 (ATK+${rScale(refinement, 27, 54)}%)`,
        target: "self",
        start: time,
        duration: 14,
        stats: { atkPct: rScale(refinement, 27, 54) },
      });
    },
    description:
      "★4 基礎攻撃力510 / 会心率27.6% / スキル後14s、移動距離に応じATK+18〜36%（R5:+36〜72%、退場解除）。",
  },
  {
    id: "sturdybone",
    name: "ストロング・ボーン",
    enName: "Sturdy Bone",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/sturdybone.webp",
    baseAtk: 565,
    subStat: { type: "atkPct", value: 27.6 },
    onHit: ({ refinement, hit, stats }) => {
      if (hit.category !== "normal") return;
      return { bonusStats: { flatDmg: { normal: stats.atk * (rScale(refinement, 16, 32) / 100) } } };
    },
    description:
      "★4 基礎攻撃力565 / 攻撃力27.6% / ダッシュ後7s、通常攻撃に攻撃力16〜32%分実数加算(最大18回)。",
  },
  {
    id: "swordofnarzissenkreuz",
    name: "水仙十字の剣",
    enName: "Sword of Narzissenkreuz",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/swordofnarzissenkreuz.webp",
    baseAtk: 510,
    subStat: { type: "atkPct", value: 41.3 },
    description: "★4 基礎攻撃力510 / 攻撃力41.3% / 通常/重撃/落下命中でアルケー衝撃波(160〜320%ATK、CT12s)。",
  },
  {
    id: "toukaboushigure",
    name: "東花坊時雨",
    enName: "Toukabou Shigure",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/toukaboushigure.webp",
    baseAtk: 510,
    subStat: { type: "em", value: 165 },
    passiveStats: (r) => ({ dmgBonus: { all: rScale(r, 16, 32) } }),
    description: "★4 基礎攻撃力510 / 熟知165 / 敵1体に10s呪い付与し、その敵への与ダメ+16〜32%(CT15s)。",
  },
  {
    id: "kagotsurubeisshin",
    name: "籠釣瓶一心",
    enName: "Kagotsurube Isshin",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/kagotsurubeisshin.webp",
    baseAtk: 510,
    subStat: { type: "atkPct", value: 41.3 },
    passiveStats: () => ({ atkPct: 15 }),
    description: "★4 基礎攻撃力510 / 攻撃力41.3% / 通常/重撃/落下命中で180%ATK範囲ダメ＆8s攻撃力+15%(CT8s)。",
  },
  {
    id: "cinnabarspindle",
    name: "シナバースピンドル",
    enName: "Cinnabar Spindle",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/cinnabarspindle.webp",
    baseAtk: 454,
    subStat: { type: "defPct", value: 69.0 },
    onHit: ({ refinement, hit, stats }) => {
      if (hit.category !== "skill") return;
      return { bonusStats: { flatDmg: { skill: stats.def * (rScale(refinement, 40, 80) / 100) } } };
    },
    description: "★4 基礎攻撃力454 / 防御力69.0% / 元素スキルに防御力の40〜80%分実数加算(CT1.5s)。",
  },
  {
    id: "festeringdesire",
    name: "腐植の剣",
    enName: "Festering Desire",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/festeringdesire.webp",
    baseAtk: 510,
    subStat: { type: "er", value: 45.9 },
    passiveStats: (r) => ({
      dmgBonus: { skill: rScale(r, 16, 32) },
      categoryCr: { skill: rScale(r, 6, 12) },
    }),
    description: "★4 基礎攻撃力510 / 元チャ45.9% / 元素スキルダメ+16〜32%、スキル会心率+6〜12%。",
  },
  {
    id: "swordofdescension",
    name: "降臨の剣",
    enName: "Sword of Descension",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/swordofdescension.webp",
    baseAtk: 440,
    subStat: { type: "atkPct", value: 35.2 },
    description: "★4 基礎攻撃力440 / 攻撃力35.2% / 旅人装備時ATK+66、命中時確率で200%ATK範囲ダメ。",
  },
  {
    id: "thealleyflash",
    name: "ダークアレイの閃光",
    enName: "The Alley Flash",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/thealleyflash.webp",
    baseAtk: 620,
    subStat: { type: "em", value: 55 },
    passiveStats: (r) => ({ dmgBonus: { all: rScale(r, 12, 24) } }),
    description: "★4 基礎攻撃力620 / 熟知55 / 与ダメ+12〜24%（被弾時5s無効）。",
  },
  {
    id: "blackclifflongsword",
    name: "黒岩の長剣",
    enName: "Blackcliff Longsword",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/blackclifflongsword.webp",
    baseAtk: 565,
    subStat: { type: "cd", value: 36.8 },
    description: "★4 基礎攻撃力565 / 会心ダメ36.8% / 敵撃破後30s攻撃力+12〜24%×最大3層（単体ボスでは0層）。",
  },
  {
    id: "prototyperancour",
    name: "斬岩・試作",
    enName: "Prototype Rancour",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/prototyperancour.webp",
    baseAtk: 565,
    subStat: { type: "physDmg", value: 34.5 },
    passiveStats: (r) => ({ atkPct: rScale(r, 16, 32), defPct: rScale(r, 16, 32) }),
    description: "★4 基礎攻撃力565 / 物理ダメ34.5% / 通常・重撃命中毎6s ATK＆防御+4〜8%×最大4層。",
  },
  {
    id: "royallongsword",
    name: "旧貴族長剣",
    enName: "Royal Longsword",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/royallongsword.webp",
    baseAtk: 510,
    subStat: { type: "atkPct", value: 41.3 },
    passiveStats: (r) => ({ cr: rScale(r, 6, 12) }),
    description: "★4 基礎攻撃力510 / 攻撃力41.3% / 命中毎会心率+8〜16%(最大5層、会心発生でリセット)。",
  },
  {
    id: "theflute",
    name: "笛の剣",
    enName: "The Flute",
    category: "sword",
    rarity: 4,
    icon: "assets/weapons/theflute.webp",
    baseAtk: 510,
    subStat: { type: "atkPct", value: 41.3 },
    description: "★4 基礎攻撃力510 / 攻撃力41.3% / 通常・重撃5回命中で周囲に100〜200%ATK物理範囲ダメ。",
  },
];
