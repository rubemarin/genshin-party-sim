import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, isSkillAction, rScale } from "../utils";

export const EXTRA_BOWS_5: WeaponDef[] = [
  {
    id: "aquasimulacra",
    name: "若水",
    enName: "Aqua Simulacra",
    category: "bow",
    rarity: 5,
    icon: "assets/weapons/aquasimulacra.webp",
    baseAtk: 542,
    subStat: { type: "cd", value: 88.2 },
    passiveStats: (r) => ({
      hpPct: rScale(r, 16, 32),
      dmgBonus: { all: rScale(r, 20, 40) },
    }),
    description:
      "★5 基礎攻撃力542 / 会心ダメ88.2% / HP+16〜32%、周囲に敵がいる時与ダメ+20〜40%（待機中も発動）。",
  },
  {
    id: "elegyfortheend",
    name: "終焉を嘆く詩",
    enName: "Elegy for the End",
    category: "bow",
    rarity: 5,
    icon: "assets/weapons/elegyfortheend.webp",
    baseAtk: 608,
    subStat: { type: "er", value: 55.1 },
    passiveStats: (r) => ({
      em: rScale(r, 60, 120),
    }),
    onAction: ({ time, refinement, combo, addBuff }) => {
      if (!isSkillAction(combo) && !isBurstAction(combo)) return;
      const em = rScale(refinement, 100, 200);
      const atkPct = rScale(refinement, 20, 40);
      addBuff({
        id: "elegy-millennial",
        label: `終焉を嘆く詩 (チーム熟知+${em}・ATK+${atkPct}%)`,
        target: "party",
        start: time + 0.8,
        duration: 12,
        stats: { em, atkPct },
      });
    },
    description:
      "★5 基礎攻撃力608 / 元チャ55.1% / 熟知+60〜120、スキル/爆発4回命中で12sチーム全員熟知+100〜200＆ATK+20〜40%。",
  },
  {
    id: "polarstar",
    name: "冬極の白星",
    enName: "Polar Star",
    category: "bow",
    rarity: 5,
    icon: "assets/weapons/polarstar.webp",
    baseAtk: 608,
    subStat: { type: "cr", value: 33.1 },
    passiveStats: (r) => ({
      dmgBonus: {
        skill: rScale(r, 12, 24),
        burst: rScale(r, 12, 24),
      },
    }),
    onHit: ({ time, refinement, hit, state }) => {
      const cat = hit.category;
      if (cat === "normal" || cat === "charged" || cat === "skill" || cat === "burst") {
        const map = (state.data.ps as Record<string, number> | undefined) ?? {};
        map[cat] = time + 12.0;
        state.data.ps = map;
      }
      const map = (state.data.ps as Record<string, number> | undefined) ?? {};
      const stacks = Math.min(4, Object.values(map).filter((e) => e >= time - 1e-6).length);
      if (stacks <= 0) return;
      const tbl = [0, rScale(refinement, 10, 20), rScale(refinement, 20, 40), rScale(refinement, 30, 60), rScale(refinement, 48, 96)];
      return { bonusStats: { atkPct: tbl[stacks] } };
    },
    description:
      "★5 基礎攻撃力608 / 会心率33.1% / スキル・爆発ダメ+12〜24%、通常/重撃/スキル/爆発命中で12s最大4層ATK+10/20/30/48%（R5:最大+96%）。",
  },
  {
    id: "thedaybreakchronicles",
    name: "暁を告げる歴史",
    enName: "The Daybreak Chronicles",
    category: "bow",
    rarity: 5,
    icon: "assets/weapons/thedaybreakchronicles.webp",
    baseAtk: 674,
    subStat: { type: "cd", value: 44.1 },
    onHit: ({ refinement, hit, hasHexerei }) => {
      // 通常/スキル/爆発それぞれ最大6層(1層10〜20%, 魔導秘儀2名で+2層/命中→ほぼ最大6層維持)
      const cat = hit.category;
      if (cat !== "normal" && cat !== "skill" && cat !== "burst") return;
      const perStack = rScale(refinement, 10, 20);
      const stacks = hasHexerei ? 6 : 4;
      return {
        bonusStats: {
          dmgBonus: { [cat]: perStack * stacks },
        },
      };
    },
    description:
      "★5 基礎攻撃力674 / 会心ダメ44.1% / 通常・スキル・爆発命中毎に該当種別ダメ+10〜20%×最大6層（魔導秘儀2名で+2層/命中・最大+60〜120%）。",
  },
  {
    id: "silvershowerheartstrings",
    name: "白雨心弦",
    enName: "Silvershower Heartstrings",
    category: "bow",
    rarity: 5,
    icon: "assets/weapons/silvershowerheartstrings.webp",
    baseAtk: 542,
    subStat: { type: "hpPct", value: 66.2 },
    passiveStats: (r) => ({
      // 3層想定: HP+40〜80%, 爆発CR+28〜56%
      hpPct: rScale(r, 40, 80),
      categoryCr: { burst: rScale(r, 28, 56) },
    }),
    description:
      "★5 基礎攻撃力542 / HP66.2% / 療護1/2/3層でHP+12/24/40%（R5:最大+80%）、3層時さらに元素爆発の会心率+28〜56%。",
  },
  {
    id: "skywardharp",
    name: "天空の翼",
    enName: "Skyward Harp",
    category: "bow",
    rarity: 5,
    icon: "assets/weapons/skywardharp.webp",
    baseAtk: 674,
    subStat: { type: "cr", value: 22.1 },
    passiveStats: (r) => ({
      cd: rScale(r, 20, 40),
    }),
    description:
      "★5 基礎攻撃力674 / 会心率22.1% / 会心ダメ+20〜40%、命中時確率で125%ATK物理範囲ダメージ。",
  },
];
