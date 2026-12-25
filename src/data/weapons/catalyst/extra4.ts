import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, isSkillAction, rScale } from "../utils";

export const EXTRA_CATALYSTS_4: WeaponDef[] = [
  {
    id: "hakushinring",
    name: "白辰の輪",
    enName: "Hakushin Ring",
    category: "catalyst",
    rarity: 4,
    icon: "assets/weapons/hakushinring.webp",
    baseAtk: 565,
    subStat: { type: "er", value: 30.6 },
    onAction: ({ time, refinement, combo, partyElements, addBuff }) => {
      if (!isSkillAction(combo) && !isBurstAction(combo)) return;
      if (!partyElements.includes("electro")) return;
      const dmg = rScale(refinement, 10, 20);
      addBuff({
        id: "hakushin-ring",
        label: `白辰の輪 (関連元素ダメ+${dmg}%)`,
        target: "party",
        start: time,
        duration: 6,
        stats: {
          dmgBonus: {
            electro: dmg,
            hydro: dmg,
            pyro: dmg,
            cryo: dmg,
            anemo: dmg,
            geo: dmg,
            dendro: dmg,
          },
        },
      });
    },
    description: "★4 基礎攻撃力565 / 元チャ30.6% / 雷関連反応後6s、反応に関わった元素のダメ+10〜20%。",
  },
  {
    id: "solarpearl",
    name: "匣中日月",
    enName: "Solar Pearl",
    category: "catalyst",
    rarity: 4,
    icon: "assets/weapons/solarpearl.webp",
    baseAtk: 510,
    subStat: { type: "cr", value: 27.6 },
    passiveStats: (r) => ({
      dmgBonus: {
        normal: rScale(r, 20, 40),
        skill: rScale(r, 20, 40),
        burst: rScale(r, 20, 40),
      },
    }),
    description: "★4 基礎攻撃力510 / 会心率27.6% / 通常命中で6sスキル・爆発+20〜40%、スキル・爆発命中で6s通常+20〜40%。",
  },
  {
    id: "dawningfrost",
    name: "霜辰",
    enName: "Dawning Frost",
    category: "catalyst",
    rarity: 4,
    icon: "assets/weapons/dawningfrost.webp",
    baseAtk: 510,
    subStat: { type: "cd", value: 55.1 },
    onHit: ({ time, refinement, hit, state }) => {
      if (hit.category === "charged") state.data.caEnd = time + 10.0;
      if (hit.category === "skill") state.data.skEnd = time + 10.0;
      let em = 0;
      if (time <= ((state.data.caEnd as number | undefined) ?? -99) + 1e-6) {
        em += rScale(refinement, 72, 144);
      }
      if (time <= ((state.data.skEnd as number | undefined) ?? -99) + 1e-6) {
        em += rScale(refinement, 48, 96);
      }
      if (em > 0) return { bonusStats: { em } };
    },
    description: "★4 基礎攻撃力510 / 会心ダメ55.1% / 重撃命中後10s熟知+72〜144、スキル命中後10s熟知+48〜96。",
  },
  {
    id: "ringofyaxche",
    name: "ヤシュチェの環",
    enName: "Ring of Yaxche",
    category: "catalyst",
    rarity: 4,
    icon: "assets/weapons/ringofyaxche.webp",
    baseAtk: 510,
    subStat: { type: "hpPct", value: 41.3 },
    onAction: ({ time, refinement, combo, addBuff }) => {
      if (!isSkillAction(combo)) return;
      const per1000 = rScale(refinement, 0.6, 1.0);
      const cap = rScale(refinement, 16, 32);
      addBuff({
        id: "yaxche-na",
        label: "ヤシュチェの環 (通常攻撃ダメアップ)",
        target: "self",
        start: time,
        duration: 10,
        dynamic: ({ sourceStats }) => ({
          dmgBonus: { normal: Math.min(cap, Math.floor(sourceStats.hp / 1000) * per1000) },
        }),
      });
    },
    description: "★4 基礎攻撃力510 / HP41.3% / スキル発動後10s、HP上限1000毎通常ダメ+0.6〜1.0%(最大+16〜32%)。",
  },
  {
    id: "waveridingwhirl",
    name: "波乗りの旋回",
    enName: "Waveriding Whirl",
    category: "catalyst",
    rarity: 4,
    icon: "assets/weapons/waveridingwhirl.webp",
    baseAtk: 454,
    subStat: { type: "er", value: 61.3 },
    onAction: ({ time, refinement, combo, partyElements, addBuff }) => {
      if (!isSkillAction(combo)) return;
      const hydroCnt = Math.min(2, partyElements.filter((e) => e === "hydro").length);
      const hpPct = rScale(refinement, 20, 40) + hydroCnt * rScale(refinement, 12, 24);
      addBuff({
        id: "waveriding-hp",
        label: `波乗りの旋回 (HP+${hpPct}%)`,
        target: "self",
        start: time,
        duration: 10,
        stats: { hpPct },
      });
    },
    description: "★4 基礎攻撃力454 / 元チャ61.3% / スキル後10s HP+20〜40%（水味方1名毎さらに+12〜24%・最大2名）。",
  },
  {
    id: "ashgravendrinkinghorn",
    name: "蒼紋の角杯",
    enName: "Ash-Graven Drinking Horn",
    category: "catalyst",
    rarity: 4,
    icon: "assets/weapons/ashgravendrinkinghorn.webp",
    baseAtk: 510,
    subStat: { type: "hpPct", value: 41.3 },
    description: "★4 基礎攻撃力510 / HP41.3% / 命中時HP上限40〜80%の範囲ダメージ(CT15s)。",
  },
  {
    id: "balladoftheboundlessblue",
    name: "果てなき紺碧の唄",
    enName: "Ballad of the Boundless Blue",
    category: "catalyst",
    rarity: 4,
    icon: "assets/weapons/balladoftheboundlessblue.webp",
    baseAtk: 565,
    subStat: { type: "er", value: 30.6 },
    passiveStats: (r) => ({
      dmgBonus: { normal: rScale(r, 24, 48), charged: rScale(r, 18, 36) },
    }),
    description: "★4 基礎攻撃力565 / 元チャ30.6% / 通常・重撃命中毎6s通常+8〜16%＆重撃+6〜12%×最大3層。",
  },
  {
    id: "fruitoffulfillment",
    name: "満悦の実",
    enName: "Fruit of Fulfillment",
    category: "catalyst",
    rarity: 4,
    icon: "assets/weapons/fruitoffulfillment.webp",
    baseAtk: 510,
    subStat: { type: "er", value: 45.9 },
    passiveStats: (r) => ({ em: rScale(r, 120, 180), atkPct: -25 }),
    description: "★4 基礎攻撃力510 / 元チャ45.9% / 元素反応毎熟知+24〜36＆ATK-5%×最大5層。",
  },
  {
    id: "dodocotales",
    name: "ドドコの物語",
    enName: "Dodoco Tales",
    category: "catalyst",
    rarity: 4,
    icon: "assets/weapons/dodocotales.webp",
    baseAtk: 454,
    subStat: { type: "atkPct", value: 55.1 },
    passiveStats: (r) => ({
      dmgBonus: { charged: rScale(r, 16, 32) },
      atkPct: rScale(r, 8, 16),
    }),
    description: "★4 基礎攻撃力454 / 攻撃力55.1% / 通常命中で6s重撃+16〜32%、重撃命中で6s ATK+8〜16%。",
  },
  {
    id: "frostbearer",
    name: "冬忍びの実",
    enName: "Frostbearer",
    category: "catalyst",
    rarity: 4,
    icon: "assets/weapons/frostbearer.webp",
    baseAtk: 510,
    subStat: { type: "atkPct", value: 41.3 },
    description: "★4 基礎攻撃力510 / 攻撃力41.3% / 通常・重撃命中で氷柱落下(80〜140%ATK物理、氷敵には200〜360%)。",
  },
  {
    id: "wineandsong",
    name: "ダークアレイの酒と詩",
    enName: "Wine and Song",
    category: "catalyst",
    rarity: 4,
    icon: "assets/weapons/wineandsong.webp",
    baseAtk: 565,
    subStat: { type: "er", value: 30.6 },
    passiveStats: (r) => ({ atkPct: rScale(r, 20, 40) }),
    description: "★4 基礎攻撃力565 / 元チャ30.6% / ダッシュ後5s攻撃力+20〜40%。",
  },
  {
    id: "eyeofperception",
    name: "昭心",
    enName: "Eye of Perception",
    category: "catalyst",
    rarity: 4,
    icon: "assets/weapons/eyeofperception.webp",
    baseAtk: 454,
    subStat: { type: "atkPct", value: 55.1 },
    description: "★4 基礎攻撃力454 / 攻撃力55.1% / 通常・重撃命中時50%確率で240〜360%ATK物理弾発射。",
  },
  {
    id: "blackcliffagate",
    name: "黒岩の緋玉",
    enName: "Blackcliff Agate",
    category: "catalyst",
    rarity: 4,
    icon: "assets/weapons/blackcliffagate.webp",
    baseAtk: 510,
    subStat: { type: "cd", value: 55.1 },
    description: "★4 基礎攻撃力510 / 会心ダメ55.1% / 敵撃破後30s攻撃力+12〜24%×最大3層（単体ボスでは0層）。",
  },
  {
    id: "mappamare",
    name: "万国諸海の図譜",
    enName: "Mappa Mare",
    category: "catalyst",
    rarity: 4,
    icon: "assets/weapons/mappamare.webp",
    baseAtk: 565,
    subStat: { type: "em", value: 110 },
    passiveStats: (r) => ({
      dmgBonus: {
        pyro: rScale(r, 16, 32),
        hydro: rScale(r, 16, 32),
        electro: rScale(r, 16, 32),
        cryo: rScale(r, 16, 32),
        anemo: rScale(r, 16, 32),
        geo: rScale(r, 16, 32),
        dendro: rScale(r, 16, 32),
      },
    }),
    description: "★4 基礎攻撃力565 / 熟知110 / 元素反応後10s全元素ダメ+8〜16%×最大2層。",
  },
  {
    id: "royalgrimoire",
    name: "旧貴族秘法録",
    enName: "Royal Grimoire",
    category: "catalyst",
    rarity: 4,
    icon: "assets/weapons/royalgrimoire.webp",
    baseAtk: 565,
    subStat: { type: "atkPct", value: 27.6 },
    passiveStats: (r) => ({ cr: rScale(r, 6, 12) }),
    description: "★4 基礎攻撃力565 / 攻撃力27.6% / 命中毎会心率+8〜16%(最大5層、会心発生でリセット)。",
  },
];
