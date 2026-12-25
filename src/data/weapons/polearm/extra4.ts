import type { WeaponDef } from "../../../types/sim";
import { isSkillAction, rScale } from "../utils";

export const EXTRA_POLEARMS_4: WeaponDef[] = [
  {
    id: "dragonsbane",
    name: "匣中滅龍",
    enName: "Dragon's Bane",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/dragonsbane.webp",
    baseAtk: 454,
    subStat: { type: "em", value: 221 },
    onHit: ({ refinement, hasAura }) => {
      if (!hasAura("hydro") && !hasAura("pyro")) return;
      return { bonusStats: { dmgBonus: { all: rScale(refinement, 20, 36) } } };
    },
    description: "★4 基礎攻撃力454 / 熟知221 / 水または炎元素の影響を受けた敵への与ダメ+20〜36%。",
  },
  {
    id: "kitaincrossspear",
    name: "喜多院十文字槍",
    enName: "Kitain Cross Spear",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/kitaincrossspear.webp",
    baseAtk: 565,
    subStat: { type: "em", value: 110 },
    passiveStats: (r) => ({ dmgBonus: { skill: rScale(r, 6, 12) } }),
    onAction: ({ refinement, combo, addFlatEnergy }) => {
      if (!isSkillAction(combo)) return;
      addFlatEnergy(rScale(refinement, 6, 12), 2.0, "喜多院十文字槍エネ回復");
    },
    description: "★4 基礎攻撃力565 / 熟知110 / スキルダメ+6〜12%、スキル命中時エネ3消費し6sでエネ9〜15回復。",
  },
  {
    id: "wavebreakersfin",
    name: "斬波のひれ長",
    enName: "Wavebreaker's Fin",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/wavebreakersfin.webp",
    baseAtk: 620,
    subStat: { type: "atkPct", value: 13.8 },
    passiveStats: (r) => ({ dmgBonus: { burst: rScale(r, 31.2, 62.4) } }),
    description: "★4 基礎攻撃力620 / 攻撃力13.8% / チーム合計最大エネ×0.12〜0.24%分爆発ダメアップ(最大+40〜80%)。",
  },
  {
    id: "lithicspear",
    name: "千岩長槍",
    enName: "Lithic Spear",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/lithicspear.webp",
    baseAtk: 565,
    subStat: { type: "atkPct", value: 27.6 },
    passiveStats: (r) => ({ atkPct: rScale(r, 14, 22), cr: rScale(r, 6, 14) }),
    description: "★4 基礎攻撃力565 / 攻撃力27.6% / チーム内璃月キャラ1名毎ATK+7〜11%＆会心率+3〜7%(最大4層)。",
  },
  {
    id: "moonpiercer",
    name: "ムーンピアサー",
    enName: "Moonpiercer",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/moonpiercer.webp",
    baseAtk: 565,
    subStat: { type: "em", value: 110 },
    onAction: ({ time, refinement, combo, addBuff }) => {
      if (!isSkillAction(combo)) return;
      addBuff({
        id: "moonpiercer-atk",
        label: `ムーンピアサー (出場キャラATK+${rScale(refinement, 16, 32)}%)`,
        target: "active",
        start: time + 0.5,
        duration: 12,
        stats: { atkPct: rScale(refinement, 16, 32) },
      });
    },
    description: "★4 基礎攻撃力565 / 熟知110 / 草関連反応で蘇生の葉生成、拾うと12s攻撃力+16〜32%。",
  },
  {
    id: "sacrificersstaff",
    name: "聖祭者の輝杖",
    enName: "Sacrificer's Staff",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/sacrificersstaff.webp",
    baseAtk: 620,
    subStat: { type: "cr", value: 9.2 },
    passiveStats: (r) => ({
      // スキル命中6s ATK+8〜16% & ER+6〜12% × 最大3層 (平均2層)
      atkPct: rScale(r, 16, 32),
      er: rScale(r, 12, 24),
    }),
    description: "★4 基礎攻撃力620 / 会心率9.2% / スキル命中後6s ATK+8〜16%＆元チャ+6〜12%×最大3層(待機中発動可)。",
  },
  {
    id: "songofthevigil",
    name: "遠望の歌",
    enName: "Song of the Vigil",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/songofthevigil.webp",
    baseAtk: 565,
    subStat: { type: "em", value: 110 },
    passiveStats: (r, ctx) => (ctx?.hasStellar ? { atkPct: rScale(r, 20, 40) } : {}),
    onAction: ({ refinement, combo, addFlatEnergy }) => {
      if (!isSkillAction(combo)) return;
      addFlatEnergy(rScale(refinement, 4, 8), 1.0, "遠望の歌エネ回復");
    },
    description: "★4 基礎攻撃力565 / 熟知110 / 元素反応でエネ4〜8回復(CT9s)、星反応で12s ATK+20〜40%(待機中発動可)。",
  },
  {
    id: "frostbreath",
    name: "氷の吐息",
    enName: "Frostbreath",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/frostbreath.webp",
    baseAtk: 510,
    subStat: { type: "er", value: 45.9 },
    passiveStats: (r, ctx) =>
      ctx?.partyElements?.includes("cryo") || ctx?.partyElements?.includes("hydro")
        ? { atkPct: rScale(r, 20, 40) }
        : {},
    description: "★4 基礎攻撃力510 / 元チャ45.9% / 氷・水関連反応で15s ATK+20〜40%＆他味方エネ6〜12回復(CT16s)。",
  },
  {
    id: "footprintoftherainbow",
    name: "虹の行方",
    enName: "Footprint of the Rainbow",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/footprintoftherainbow.webp",
    baseAtk: 510,
    subStat: { type: "defPct", value: 51.7 },
    onAction: ({ time, refinement, combo, addBuff }) => {
      if (!isSkillAction(combo)) return;
      addBuff({
        id: "rainbow-def",
        label: `虹の行方 (防御+${rScale(refinement, 16, 32)}%)`,
        target: "self",
        start: time,
        duration: 15,
        stats: { defPct: rScale(refinement, 16, 32) },
      });
    },
    description: "★4 基礎攻撃力510 / 防御力51.7% / スキル発動後15s防御力+16〜32%。",
  },
  {
    id: "mountainbracingbolt",
    name: "鎮山の釘",
    enName: "Mountain-Bracing Bolt",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/mountainbracingbolt.webp",
    baseAtk: 565,
    subStat: { type: "er", value: 30.6 },
    passiveStats: (r) => ({ dmgBonus: { skill: rScale(r, 24, 48) } }),
    description: "★4 基礎攻撃力565 / 元チャ30.6% / スキルダメ+12〜24%、他味方スキル発動後8sさらに+12〜24%(計+24〜48%)。",
  },
  {
    id: "prospectorsdrill",
    name: "プロスペクタードリル",
    enName: "Prospector's Drill",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/prospectorsdrill.webp",
    baseAtk: 565,
    subStat: { type: "atkPct", value: 27.6 },
    passiveStats: (r, ctx) =>
      ctx?.hasHealer
        ? {
            atkPct: rScale(r, 9, 21),
            dmgBonus: {
              pyro: rScale(r, 12, 24),
              hydro: rScale(r, 12, 24),
              electro: rScale(r, 12, 24),
              cryo: rScale(r, 12, 24),
              anemo: rScale(r, 12, 24),
              geo: rScale(r, 12, 24),
              dendro: rScale(r, 12, 24),
            },
          }
        : {},
    description: "★4 基礎攻撃力565 / 攻撃力27.6% / 治療時団結マーク最大3層、スキル/爆発時消費し10s ATK+3〜7%/層＆全元素ダメ+7〜13%/層。",
  },
  {
    id: "dialoguesofthedesertsages",
    name: "砂中の賢者達の問答",
    enName: "Dialogues of the Desert Sages",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/dialoguesofthedesertsages.webp",
    baseAtk: 510,
    subStat: { type: "hpPct", value: 41.3 },
    onAction: ({ refinement, hasHealer, combo, addFlatEnergy }) => {
      if (!hasHealer || !isSkillAction(combo)) return;
      addFlatEnergy(rScale(refinement, 8, 16), 1.0, "砂中の賢者達エネ回復");
    },
    description: "★4 基礎攻撃力510 / HP41.3% / 治療発動時エネ8〜16回復(CT10s、待機中発動可)。",
  },
  {
    id: "rightfulreward",
    name: "正義の報酬",
    enName: "Rightful Reward",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/rightfulreward.webp",
    baseAtk: 565,
    subStat: { type: "hpPct", value: 27.6 },
    onAction: ({ refinement, hasHealer, combo, addFlatEnergy }) => {
      if (!hasHealer || !isSkillAction(combo)) return;
      addFlatEnergy(rScale(refinement, 8, 16), 1.0, "正義の報酬エネ回復");
    },
    description: "★4 基礎攻撃力565 / HP27.6% / 治療を受けた時エネ8〜16回復(CT10s、待機中発動可)。",
  },
  {
    id: "missivewindspear",
    name: "風信の矛",
    enName: "Missive Windspear",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/missivewindspear.webp",
    baseAtk: 510,
    subStat: { type: "atkPct", value: 41.3 },
    passiveStats: (r) => ({ atkPct: rScale(r, 12, 24), em: rScale(r, 48, 96) }),
    description: "★4 基礎攻撃力510 / 攻撃力41.3% / 元素反応後10s ATK+12〜24%＆熟知+48〜96。",
  },
  {
    id: "dragonspinespear",
    name: "ドラゴンスピア",
    enName: "Dragonspine Spear",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/dragonspinespear.webp",
    baseAtk: 454,
    subStat: { type: "physDmg", value: 69.0 },
    description: "★4 基礎攻撃力454 / 物理ダメ69.0% / 通常・重撃命中で氷柱落下(80〜140%ATK物理、氷敵には200〜360%)。",
  },
  {
    id: "royalspear",
    name: "旧貴族猟槍",
    enName: "Royal Spear",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/royalspear.webp",
    baseAtk: 565,
    subStat: { type: "atkPct", value: 27.6 },
    passiveStats: (r) => ({ cr: rScale(r, 6, 12) }),
    description: "★4 基礎攻撃力565 / 攻撃力27.6% / 命中毎会心率+8〜16%(最大5層、会心発生でリセット)。",
  },
  {
    id: "blackcliffpole",
    name: "黒岩の突槍",
    enName: "Blackcliff Pole",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/blackcliffpole.webp",
    baseAtk: 510,
    subStat: { type: "cd", value: 55.1 },
    description: "★4 基礎攻撃力510 / 会心ダメ55.1% / 敵撃破後30s攻撃力+12〜24%×最大3層（単体ボスでは0層）。",
  },
  {
    id: "crescentpike",
    name: "流月の針",
    enName: "Crescent Pike",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/crescentpike.webp",
    baseAtk: 565,
    subStat: { type: "physDmg", value: 34.5 },
    onHit: ({ refinement, hit, stats }) => {
      if (hit.category !== "normal" && hit.category !== "charged") return;
      return { bonusStats: { flatDmg: { [hit.category]: stats.atk * (rScale(refinement, 20, 40) / 100) } } };
    },
    description: "★4 基礎攻撃力565 / 物理ダメ34.5% / 粒子獲得後5s、通常・重撃に攻撃力20〜40%分の追加物理ダメ。",
  },
  {
    id: "prototypestarglitter",
    name: "星鎌・試作",
    enName: "Prototype Starglitter",
    category: "polearm",
    rarity: 4,
    icon: "assets/weapons/prototypestarglitter.webp",
    baseAtk: 510,
    subStat: { type: "er", value: 45.9 },
    passiveStats: (r) => ({ dmgBonus: { normal: rScale(r, 16, 32), charged: rScale(r, 16, 32) } }),
    description: "★4 基礎攻撃力510 / 元チャ45.9% / スキル発動後12s通常・重撃ダメ+8〜16%×最大2層。",
  },
];
