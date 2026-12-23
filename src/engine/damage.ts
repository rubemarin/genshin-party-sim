import {
  LEVEL_MULTIPLIER_90,
  STELLAR_CONDUCT_COEF,
  STELLAR_CONDUCT_ELEM_BUFF,
} from "./constants";
import type { AuraApplicationResult } from "./aura";
import type {
  ComputedCharStats,
  ElementType,
  HitSpec,
  ReactionType,
  StatBlock,
} from "../types/sim";

export function calcResistanceMult(resPct: number): number {
  const r = resPct / 100;
  if (r < 0) return 1 - r / 2;
  if (r >= 0.75) return 1 / (4 * r + 1);
  return 1 - r;
}

export function calcDefenseMult(
  charLevel: number,
  enemyLevel: number,
  defShredPct: number,
): number {
  const shred = Math.min(0.9, Math.max(0, defShredPct / 100));
  return (charLevel + 100) / ((enemyLevel + 100) * (1 - shred) + (charLevel + 100));
}

export interface HitDamageOutput {
  expectedDmg: number;
  minDmg: number;
  maxDmg: number;
  critRate: number;
  critDmg: number;
  dmgBonusPct: number;
  resMult: number;
  defMult: number;
  reactionDmg?: number;
  reactionType?: ReactionType;
  formulaNote: string;
}

/**
 * 1ヒット分のダメージ計算（通常・増幅・激化・星電導扱い・星拡散扱い + 付随する固定値反応）
 */
export function computeHitDamage(params: {
  hit: HitSpec;
  stats: ComputedCharStats;
  activeBuff: StatBlock;
  auraRes: AuraApplicationResult;
  charLevel: number;
  enemyLevel: number;
  enemyBaseRes: number;
  superconductActive: boolean;
  polestarActive: boolean;
  stellarConductStacks: number;
  stellarSwirlStacks: number;
  lunarChargedCloudMult?: number;
  skipLunarChargedInline?: boolean;
}): HitDamageOutput {
  const {
    hit,
    stats,
    activeBuff,
    auraRes,
    charLevel,
    enemyLevel,
    enemyBaseRes,
    superconductActive,
    polestarActive,
    stellarConductStacks,
    stellarSwirlStacks,
    lunarChargedCloudMult = 1.0,
    skipLunarChargedInline = false,
  } = params;

  // 実効ステータス（基礎ステータス + タイムライン動的バフ）
  const atk =
    stats.atk +
    stats.baseAtk * (activeBuff.atkPct / 100) +
    activeBuff.atkFlat;
  const hp =
    stats.hp + stats.baseHp * (activeBuff.hpPct / 100) + activeBuff.hpFlat;
  const def =
    stats.def + stats.baseDef * (activeBuff.defPct / 100) + activeBuff.defFlat;
  const em = stats.em + activeBuff.em;

  const crRaw =
    stats.cr +
    activeBuff.cr +
    (stats.categoryCr?.[hit.category] ?? 0) +
    (activeBuff.categoryCr?.[hit.category] ?? 0) +
    (hit.customBonus?.cr ?? 0);
  const cr = Math.max(0, Math.min(100, crRaw));
  const cdBase =
    stats.cd +
    activeBuff.cd +
    (stats.categoryCd?.[hit.category] ?? 0) +
    (activeBuff.categoryCd?.[hit.category] ?? 0) +
    (hit.customBonus?.cd ?? 0);

  // 耐性計算（常時パッシブ/共鳴の耐性ダウン + タイムラインバフ）
  let resPct = enemyBaseRes;
  resPct -= (stats.resShred?.all ?? 0) + (activeBuff.resShred.all ?? 0);
  resPct -= (stats.resShred?.[hit.element] ?? 0) + (activeBuff.resShred[hit.element] ?? 0);
  if (hit.element === "physical" && superconductActive) {
    resPct -= 40;
  }
  const resMult = calcResistanceMult(resPct);

  // 参照ステータス値
  const refVal =
    hit.scaleStat === "hp"
      ? hp
      : hit.scaleStat === "def"
        ? def
        : hit.scaleStat === "em"
          ? em
          : atk;

  const specialMult = hit.specialMult ?? 1.0;

  // =========================================================
  // 1. 星電導扱い / 星拡散扱いダメージ（防御・与ダメバフなし）
  // =========================================================
  if (hit.stellarType) {
    const isConduct = hit.stellarType === "conduct";
    const stacks = isConduct
      ? Math.max(0, Math.min(12, stellarConductStacks))
      : Math.max(0, Math.min(6, stellarSwirlStacks));

    // KQMsim 準拠反応係数（星電導: 1.0 or 1.45~2.0, 星拡散: 1.0）
    const coef = isConduct ? STELLAR_CONDUCT_COEF[stacks] ?? 1.8 : 1.0;

    const baseDmgBonusPct =
      stats.stellarBaseDmgBonus +
      activeBuff.stellarBaseDmgBonus +
      (hit.customBonus?.baseDmgPct ?? 0);

    const stellarDmgBonusPct =
      stats.stellarDmgBonus +
      activeBuff.stellarDmgBonus +
      (isConduct
        ? stats.stellarConductDmgBonus + activeBuff.stellarConductDmgBonus
        : stats.stellarSwirlDmgBonus + activeBuff.stellarSwirlDmgBonus) +
      (hit.customBonus?.stellarDmgPct ?? 0);

    const emBonus = (6 * em) / (em + 2000);
    const cd =
      cdBase +
      stats.stellarCdBonus +
      activeBuff.stellarCdBonus +
      (hit.customBonus?.stellarCd ?? 0);

    const critExp = 1 + (cr / 100) * (cd / 100);
    const critMax = 1 + cd / 100;

    const stellarKey = isConduct ? "stellarConduct" : "stellarSwirl";
    const stellarFlat =
      (stats.flatDmg?.all ?? 0) +
      (stats.flatDmg?.[stellarKey] ?? 0) +
      (activeBuff.flatDmg?.all ?? 0) +
      (activeBuff.flatDmg?.[stellarKey] ?? 0) +
      (hit.customBonus?.flatDmg ?? 0);

    const basePart =
      coef *
        refVal *
        hit.multiplier *
        specialMult *
        (1 + baseDmgBonusPct / 100) *
        (1 + emBonus + stellarDmgBonusPct / 100) +
      stellarFlat;

    const elevationPct = (stats.elevation ?? 0) + (activeBuff.elevation ?? 0);
    const elevMult = 1 + elevationPct / 100;

    const minDmg = basePart * elevMult * resMult;
    const expectedDmg = basePart * elevMult * critExp * resMult;
    const maxDmg = basePart * elevMult * critMax * resMult;

    const label = isConduct ? `星電導(${stacks}層 係数${coef})` : `星拡散(${stacks}層)`;
    const flatStr = stellarFlat > 0 ? ` + 実数加算(${Math.round(stellarFlat)})` : "";
    const elevStr = elevationPct !== 0 ? ` × 向上${elevMult.toFixed(2)}x` : "";
    const formulaNote = `${label} × ${Math.round(refVal)} × ${(hit.multiplier * 100).toFixed(1)}%${
      specialMult !== 1 ? ` × 特殊${specialMult}x` : ""
    } × (1 + 基礎${baseDmgBonusPct.toFixed(1)}%) × (1 + 熟知${(emBonus * 100).toFixed(1)}% + 星+${stellarDmgBonusPct.toFixed(1)}%)${flatStr}${elevStr} × 会心${critExp.toFixed(3)} × 耐性${resMult.toFixed(3)}`;

    return {
      expectedDmg,
      minDmg,
      maxDmg,
      critRate: cr,
      critDmg: cd,
      dmgBonusPct: stellarDmgBonusPct,
      resMult,
      defMult: 1,
      reactionType: isConduct ? "stellarConduct" : "stellarSwirl",
      formulaNote,
    };
  }

  // =========================================================
  // 1.5. 月反応扱いダメージ（月開花・月感電・月結晶：防御・与ダメバフなし）
  // =========================================================
  if (hit.lunarType) {
    const rType: ReactionType =
      hit.lunarType === "bloom"
        ? "lunarBloom"
        : hit.lunarType === "charged"
          ? "lunarCharged"
          : "lunarCrystallize";
    const coef =
      hit.lunarType === "bloom" ? 1.0 : hit.lunarType === "charged" ? 3.0 : 1.6;
    const baseDmgBonusPct =
      stats.stellarBaseDmgBonus +
      activeBuff.stellarBaseDmgBonus +
      (hit.customBonus?.baseDmgPct ?? 0);
    const lunarDmgBonusPct =
      (stats.reactionDmgBonus[rType] ?? 0) +
      (activeBuff.reactionDmgBonus[rType] ?? 0) +
      stats.stellarDmgBonus +
      activeBuff.stellarDmgBonus +
      (hit.customBonus?.stellarDmgPct ?? 0);
    const emBonus = (6 * em) / (em + 2000);
    const cd = cdBase + stats.stellarCdBonus + activeBuff.stellarCdBonus;
    const critExp = 1 + (cr / 100) * (cd / 100);
    const critMax = 1 + cd / 100;

    const lunarFlat =
      (stats.flatDmg?.all ?? 0) +
      (stats.flatDmg?.lunar ?? 0) +
      (stats.flatDmg?.[rType] ?? 0) +
      (activeBuff.flatDmg?.all ?? 0) +
      (activeBuff.flatDmg?.lunar ?? 0) +
      (activeBuff.flatDmg?.[rType] ?? 0) +
      (hit.customBonus?.flatDmg ?? 0);

    const lunarBase =
      refVal * hit.multiplier + (hit.emMultiplier ? em * hit.emMultiplier : 0);

    const basePart =
      coef *
        lunarBase *
        specialMult *
        (1 + baseDmgBonusPct / 100) *
        (1 + emBonus + lunarDmgBonusPct / 100) +
      lunarFlat;

    const elevationPct = (stats.elevation ?? 0) + (activeBuff.elevation ?? 0);
    const elevMult = 1 + elevationPct / 100;

    const minDmg = basePart * elevMult * resMult;
    const expectedDmg = basePart * elevMult * critExp * resMult;
    const maxDmg = basePart * elevMult * critMax * resMult;

    const label =
      hit.lunarType === "bloom"
        ? "月開花"
        : hit.lunarType === "charged"
          ? "月感電"
          : "月結晶";
    const flatStr = lunarFlat > 0 ? ` + 実数加算(${Math.round(lunarFlat)})` : "";
    const elevStr = elevationPct !== 0 ? ` × 向上${elevMult.toFixed(2)}x` : "";
    const formulaNote = `${label}(係数${coef}) × ${Math.round(lunarBase)} × (1 + 基礎${baseDmgBonusPct.toFixed(1)}%) × (1 + 熟知${(emBonus * 100).toFixed(1)}% + 月+${lunarDmgBonusPct.toFixed(1)}%)${flatStr}${elevStr} × 会心${critExp.toFixed(3)} × 耐性${resMult.toFixed(3)}`;

    return {
      expectedDmg,
      minDmg,
      maxDmg,
      critRate: cr,
      critDmg: cd,
      dmgBonusPct: lunarDmgBonusPct,
      resMult,
      defMult: 1,
      reactionType: rType,
      formulaNote,
    };
  }

  // =========================================================
  // 2. 通常・スキル・爆発ダメージ（増幅・激化含む）
  // =========================================================
  const defMult = calcDefenseMult(
    charLevel,
    enemyLevel,
    (stats.defShred ?? 0) + activeBuff.defShred,
  );

  let dmgBonusPct =
    (stats.dmgBonus.all ?? 0) +
    (activeBuff.dmgBonus.all ?? 0) +
    (stats.dmgBonus[hit.element] ?? 0) +
    (activeBuff.dmgBonus[hit.element] ?? 0) +
    (stats.dmgBonus[hit.category] ?? 0) +
    (activeBuff.dmgBonus[hit.category] ?? 0) +
    (hit.customBonus?.dmgPct ?? 0);

  // 輝映・星電導（極星領域展開中の氷/雷通常ダメバフ: 20% or 29%~40%）
  if (
    polestarActive &&
    (hit.element === "cryo" || hit.element === "electro")
  ) {
    const idx = Math.max(0, Math.min(12, stellarConductStacks));
    dmgBonusPct += STELLAR_CONDUCT_ELEM_BUFF[idx] ?? 36;
  }

  const talentAdd =
    (stats.talentAdd?.all ?? 0) +
    (stats.talentAdd?.[hit.category] ?? 0) +
    (activeBuff.talentAdd?.all ?? 0) +
    (activeBuff.talentAdd?.[hit.category] ?? 0);

  const indepMult =
    (stats.independentMult?.all ?? 1) *
    (stats.independentMult?.[hit.element] ?? 1) *
    (stats.independentMult?.[hit.category] ?? 1) *
    (activeBuff.independentMult?.all ?? 1) *
    (activeBuff.independentMult?.[hit.element] ?? 1) *
    (activeBuff.independentMult?.[hit.category] ?? 1);

  const flatDmgBonus =
    (stats.flatDmg?.all ?? 0) +
    (stats.flatDmg?.[hit.element] ?? 0) +
    (stats.flatDmg?.[hit.category] ?? 0) +
    (activeBuff.flatDmg?.all ?? 0) +
    (activeBuff.flatDmg?.[hit.element] ?? 0) +
    (activeBuff.flatDmg?.[hit.category] ?? 0) +
    (hit.customBonus?.flatDmg ?? 0);

  const effectiveMult = hit.multiplier + talentAdd;

  let baseDamage =
    refVal * effectiveMult * specialMult * indepMult +
    (hit.emMultiplier ? em * hit.emMultiplier * indepMult : 0) +
    flatDmgBonus;

  // 激化加算（超激化 1.15x / 草激化 1.25x）
  let quickenNote = "";
  if (auraRes.quickenType) {
    const qMult = auraRes.quickenType === "spread" ? 1.25 : 1.15;
    const emBonus = (5 * em) / (em + 1200);
    const reactBonus =
      (stats.reactionDmgBonus[auraRes.quickenType] ?? 0) / 100 +
      (activeBuff.reactionDmgBonus[auraRes.quickenType] ?? 0) / 100;
    const addDmg = LEVEL_MULTIPLIER_90 * qMult * (1 + emBonus + reactBonus);
    baseDamage += addDmg;
    quickenNote = ` + ${auraRes.quickenType === "spread" ? "草激化" : "超激化"}(+${Math.round(addDmg)})`;
  }

  // 増幅反応倍率（蒸発・溶解）
  let ampMult = 1;
  let ampNote = "";
  if (auraRes.ampMultiplier && auraRes.reaction) {
    const emBonus = (2.78 * em) / (em + 1400);
    const reactBonus =
      (stats.reactionDmgBonus[auraRes.reaction] ?? 0) / 100 +
      (activeBuff.reactionDmgBonus[auraRes.reaction] ?? 0) / 100;
    ampMult = auraRes.ampMultiplier * (1 + emBonus + reactBonus);
    ampNote = ` × 増幅${ampMult.toFixed(2)}x`;
  }

  const dmgMult = 1 + dmgBonusPct / 100;
  const critExp = 1 + (cr / 100) * (cdBase / 100);
  const critMax = 1 + cdBase / 100;

  const nonCrit = baseDamage * dmgMult * ampMult * defMult * resMult;
  let expectedDmg = nonCrit * critExp;
  let minDmg = nonCrit;
  let maxDmg = nonCrit * critMax;

  // 付随する固定値反応（超開花・過負荷・感電・月感電雷雲・拡散・超電導・開花・燃焼）
  let transNote = "";
  if (auraRes.transformative) {
    const tType = auraRes.transformative;
    if (tType === "lunarCharged") {
      if (!skipLunarChargedInline) {
        // Pass 2 最適化用の月感電近似（Pass 3 本番タイムラインでは関与キャラ合算 1/1+1/2+1/12+1/12 で厳密計上）
        const emBonus = (6 * em) / (em + 2000);
        const rBonus =
          ((stats.reactionDmgBonus.lunarCharged ?? 0) +
            (activeBuff.reactionDmgBonus.lunarCharged ?? 0) +
            stats.stellarDmgBonus +
            activeBuff.stellarDmgBonus) /
          100;
        const baseDmgB = (stats.stellarBaseDmgBonus + activeBuff.stellarBaseDmgBonus) / 100;
        const elevMult = 1 + ((stats.elevation ?? 0) + (activeBuff.elevation ?? 0)) / 100;
        const lcRes = calcResistanceMult(
          enemyBaseRes -
            (stats.resShred?.all ?? 0) -
            (activeBuff.resShred.all ?? 0) -
            (stats.resShred?.electro ?? 0) -
            (activeBuff.resShred.electro ?? 0),
        );
        const lcCd = cdBase + stats.stellarCdBonus + activeBuff.stellarCdBonus;
        const lcCrit = 1 + (cr / 100) * (lcCd / 100);
        const transDmg =
          LEVEL_MULTIPLIER_90 *
          1.8 *
          lunarChargedCloudMult *
          (1 + baseDmgB) *
          (1 + emBonus + rBonus) *
          elevMult *
          lcCrit *
          lcRes;
        expectedDmg += transDmg;
        minDmg += transDmg / Math.max(1, lcCrit);
        maxDmg += (transDmg / Math.max(1, lcCrit)) * (1 + lcCd / 100);
        transNote = ` + 月感電雷雲(${Math.round(transDmg)})`;
      }
    } else {
      // 原神 Ver.5.2以降 / 原神 Wiki* 準拠の最新反応係数
      const multMap: Partial<Record<ReactionType, number>> = {
        burning: 0.25,
        superconduct: 1.5,
        swirl: 0.6,
        electroCharged: 2.0,
        overload: 2.75,
        bloom: 2.0,
        hyperbloom: 3.0,
        burgeon: 3.0,
      };
      const rMult = multMap[tType] ?? 0;
      if (rMult > 0) {
        const emBonus = (16 * em) / (em + 2000);
        const rBonus =
          (stats.reactionDmgBonus[tType] ?? 0) / 100 +
          (activeBuff.reactionDmgBonus[tType] ?? 0) / 100;
        const transEl: ElementType =
          tType === "swirl"
            ? auraRes.swirlElement ?? "anemo"
            : tType === "hyperbloom" || tType === "burgeon" || tType === "bloom"
              ? "dendro"
              : tType === "overload" || tType === "burning"
                ? "pyro"
                : tType === "superconduct"
                  ? "cryo"
                  : "electro";
        const transRes = calcResistanceMult(
          enemyBaseRes -
            (stats.resShred?.all ?? 0) -
            (activeBuff.resShred.all ?? 0) -
            (stats.resShred?.[transEl] ?? 0) -
            (activeBuff.resShred[transEl] ?? 0),
        );
        const transFlat =
          (stats.flatDmg?.[tType] ?? 0) + (activeBuff.flatDmg?.[tType] ?? 0);
        // ラウマA1 (開花会心率+15%, 会心ダメ100% -> 期待値1.15x)
        const bloomCritMult = tType === "bloom" && transFlat > 0 ? 1.15 : 1.0;
        const transDmg =
          (LEVEL_MULTIPLIER_90 * rMult * (1 + emBonus + rBonus) + transFlat) *
          bloomCritMult *
          transRes;
        expectedDmg += transDmg;
        minDmg += transDmg;
        maxDmg += transDmg * (bloomCritMult > 1 ? 2.0 : 1.0);
        transNote = ` + 反応(${Math.round(transDmg)})`;
      }
    }
  }

  const flatNote = flatDmgBonus > 0 ? ` + 実数加算(${Math.round(flatDmgBonus)})` : "";
  const indepNote = indepMult !== 1 ? ` × 独立乗算${indepMult.toFixed(2)}x` : "";
  const formulaNote = `${Math.round(refVal)} × ${(effectiveMult * 100).toFixed(1)}%${indepNote}${flatNote}${quickenNote} × ダメバフ${dmgBonusPct.toFixed(1)}%${ampNote} × 会心${critExp.toFixed(3)} × 防御${defMult.toFixed(3)} × 耐性${resMult.toFixed(3)}${transNote}`;

  return {
    expectedDmg,
    minDmg,
    maxDmg,
    critRate: cr,
    critDmg: cdBase,
    dmgBonusPct,
    resMult,
    defMult,
    reactionType: auraRes.reaction,
    formulaNote,
  };
}

export type TeamReactionKind =
  | "lunarCharged"
  | "lunarCrystallize"
  | "stellarSwirlAnemo"
  | "stellarSwirlCryo";

export interface TeamReactionParticipant {
  slotIndex: number;
  stats: ComputedCharStats;
  activeBuff: StatBlock;
  extraElevationPct?: number; // コロンビーナ/フリンズ等の追加向上%
  extraMult?: number; // コロンビーナ爆発(1.33x)やアナスターシャ固有(+10%)等
}

export interface TeamReactionContribution {
  slotIndex: number;
  weight: number;
  expectedDmg: number;
  minDmg: number;
  maxDmg: number;
  critRate: number;
  critDmg: number;
  resMult: number;
  formulaNote: string;
}

const TEAM_REACTION_WEIGHTS = [1, 1 / 2, 1 / 12, 1 / 12];

/**
 * 原神 Wiki* 準拠の月反応・星反応ダメージ合算（関与キャラ全員分を降順で 1/1 + 1/2 + 1/12 + 1/12 合算）
 * - 月感電: 係数 1.8 (雷)
 * - 月結晶: 係数 0.96 (岩・実数加算あり)
 * - 星拡散(風): 係数 0.45 (風)
 * - 星拡散(氷): 係数 1.2 または 1.8 (氷)
 */
export function computeTeamReactionDamage(params: {
  kind: TeamReactionKind;
  coefOverride?: number;
  participants: TeamReactionParticipant[];
  enemyBaseRes: number;
}): {
  element: ElementType;
  reactionType: ReactionType;
  label: string;
  totalExpected: number;
  contributions: TeamReactionContribution[];
} {
  const { kind, coefOverride, participants, enemyBaseRes } = params;

  const meta: Record<
    TeamReactionKind,
    { coef: number; element: ElementType; reactionType: ReactionType; label: string; allowFlat: boolean }
  > = {
    lunarCharged: { coef: 1.8, element: "electro", reactionType: "lunarCharged", label: "月感電(合算)", allowFlat: false },
    lunarCrystallize: { coef: 0.96, element: "geo", reactionType: "lunarCrystallize", label: "月結晶・月籠(合算)", allowFlat: true },
    stellarSwirlAnemo: { coef: 0.45, element: "anemo", reactionType: "stellarSwirl", label: "星拡散(風・合算)", allowFlat: false },
    stellarSwirlCryo: { coef: 1.2, element: "cryo", reactionType: "stellarSwirl", label: "星拡散(氷・星の嵐)", allowFlat: false },
  };
  const m = meta[kind];
  const coef = coefOverride ?? m.coef;
  const isStellar = kind === "stellarSwirlAnemo" || kind === "stellarSwirlCryo";

  const indiv = participants.map((p) => {
    const em = p.stats.em + p.activeBuff.em;
    const emBonus = (6 * em) / (em + 2000);
    const cr = Math.max(0, Math.min(100, p.stats.cr + p.activeBuff.cr));
    const cd = p.stats.cd + p.activeBuff.cd + p.stats.stellarCdBonus + p.activeBuff.stellarCdBonus;
    const critExp = 1 + (cr / 100) * (cd / 100);
    const critMax = 1 + cd / 100;

    const baseDmgBonus = (p.stats.stellarBaseDmgBonus + p.activeBuff.stellarBaseDmgBonus) / 100;
    const reactDmgBonus = isStellar
      ? (p.stats.stellarDmgBonus +
          p.activeBuff.stellarDmgBonus +
          p.stats.stellarSwirlDmgBonus +
          p.activeBuff.stellarSwirlDmgBonus) /
        100
      : ((p.stats.reactionDmgBonus[m.reactionType] ?? 0) +
          (p.activeBuff.reactionDmgBonus[m.reactionType] ?? 0) +
          p.stats.stellarDmgBonus +
          p.activeBuff.stellarDmgBonus) /
        100;

    const flatDmg = m.allowFlat
      ? (p.stats.flatDmg?.all ?? 0) +
        (p.stats.flatDmg?.lunar ?? 0) +
        (p.stats.flatDmg?.[m.reactionType] ?? 0) +
        (p.activeBuff.flatDmg?.all ?? 0) +
        (p.activeBuff.flatDmg?.lunar ?? 0) +
        (p.activeBuff.flatDmg?.[m.reactionType] ?? 0)
      : 0;

    const elevPct = (p.stats.elevation ?? 0) + (p.activeBuff.elevation ?? 0) + (p.extraElevationPct ?? 0);
    const elevMult = 1 + elevPct / 100;
    const extraMult = p.extraMult ?? 1.0;

    const resPct =
      enemyBaseRes -
      (p.stats.resShred?.all ?? 0) -
      (p.activeBuff.resShred.all ?? 0) -
      (p.stats.resShred?.[m.element] ?? 0) -
      (p.activeBuff.resShred[m.element] ?? 0);
    const resMult = calcResistanceMult(resPct);

    const core =
      LEVEL_MULTIPLIER_90 *
        coef *
        extraMult *
        (1 + baseDmgBonus) *
        (1 + emBonus + reactDmgBonus) +
      flatDmg;
    const minDmg = core * elevMult * resMult;
    const expectedDmg = minDmg * critExp;
    const maxDmg = minDmg * critMax;

    return {
      slotIndex: p.slotIndex,
      expectedDmg,
      minDmg,
      maxDmg,
      critRate: cr,
      critDmg: cd,
      resMult,
      coef,
      emBonus,
      reactDmgBonus,
      baseDmgBonus,
      elevMult,
    };
  });

  // 個人期待ダメージの降順で 1/1, 1/2, 1/12, 1/12 の重みを適用
  indiv.sort((a, b) => b.expectedDmg - a.expectedDmg);

  const contributions: TeamReactionContribution[] = [];
  let totalExpected = 0;
  for (let i = 0; i < Math.min(indiv.length, TEAM_REACTION_WEIGHTS.length); i++) {
    const it = indiv[i];
    const w = TEAM_REACTION_WEIGHTS[i];
    const expW = it.expectedDmg * w;
    totalExpected += expW;
    contributions.push({
      slotIndex: it.slotIndex,
      weight: w,
      expectedDmg: expW,
      minDmg: it.minDmg * w,
      maxDmg: it.maxDmg * w,
      critRate: it.critRate,
      critDmg: it.critDmg,
      resMult: it.resMult,
      formulaNote: `${m.label} 係数${coef.toFixed(2)} × 重み${w === 1 ? "1" : w === 0.5 ? "1/2" : "1/12"} × (1+基礎${(it.baseDmgBonus * 100).toFixed(1)}%) × (1+熟知${(it.emBonus * 100).toFixed(1)}%+反応${(it.reactDmgBonus * 100).toFixed(1)}%) × 向上${it.elevMult.toFixed(2)}x × 耐性${it.resMult.toFixed(3)}`,
    });
  }

  return {
    element: m.element,
    reactionType: m.reactionType,
    label: m.label,
    totalExpected,
    contributions,
  };
}
