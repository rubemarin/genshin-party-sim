import {
  CALC_STANDARDS,
  FIXED_FLOWER_HP,
  FIXED_PLUME_ATK,
  MAIN_STAT_VALUES,
  SUB_ROLL_VALUE,
} from "./constants";
import {
  analyzePartyWeaponFlags,
  HEXEREI_CHAR_IDS,
  isNatlanCharId,
} from "../data/weapons/utils";
import type {
  ArtifactSetDef,
  CalcStandard,
  CharacterDef,
  ComputedCharStats,
  ElementType,
  MainStatType,
  PartySlotConfig,
  StatBlock,
  SubStatKey,
  WeaponDef,
} from "../types/sim";

export function createEmptyStatBlock(): StatBlock {
  return {
    hpPct: 0,
    hpFlat: 0,
    atkPct: 0,
    atkFlat: 0,
    defPct: 0,
    defFlat: 0,
    em: 0,
    er: 0,
    cr: 0,
    cd: 0,
    categoryCr: {},
    categoryCd: {},
    dmgBonus: {},
    flatDmg: {},
    independentMult: {},
    talentAdd: {},
    stellarDmgBonus: 0,
    stellarConductDmgBonus: 0,
    stellarSwirlDmgBonus: 0,
    stellarBaseDmgBonus: 0,
    stellarCdBonus: 0,
    elevation: 0,
    reactionDmgBonus: {},
    defShred: 0,
    resShred: {},
  };
}

export function mergeStatBlock(target: StatBlock, src?: Partial<StatBlock>): StatBlock {
  if (!src) return target;
  target.hpPct += src.hpPct ?? 0;
  target.hpFlat += src.hpFlat ?? 0;
  target.atkPct += src.atkPct ?? 0;
  target.atkFlat += src.atkFlat ?? 0;
  target.defPct += src.defPct ?? 0;
  target.defFlat += src.defFlat ?? 0;
  target.em += src.em ?? 0;
  target.er += src.er ?? 0;
  target.cr += src.cr ?? 0;
  target.cd += src.cd ?? 0;
  target.stellarDmgBonus += src.stellarDmgBonus ?? 0;
  target.stellarConductDmgBonus += src.stellarConductDmgBonus ?? 0;
  target.stellarSwirlDmgBonus += src.stellarSwirlDmgBonus ?? 0;
  target.stellarBaseDmgBonus += src.stellarBaseDmgBonus ?? 0;
  target.stellarCdBonus += src.stellarCdBonus ?? 0;
  target.elevation = (target.elevation ?? 0) + (src.elevation ?? 0);
  target.defShred += src.defShred ?? 0;

  if (src.categoryCr) {
    target.categoryCr = target.categoryCr ?? {};
    for (const [k, v] of Object.entries(src.categoryCr)) {
      if (v != null) {
        const key = k as keyof NonNullable<StatBlock["categoryCr"]>;
        target.categoryCr[key] = (target.categoryCr[key] ?? 0) + v;
      }
    }
  }
  if (src.categoryCd) {
    target.categoryCd = target.categoryCd ?? {};
    for (const [k, v] of Object.entries(src.categoryCd)) {
      if (v != null) {
        const key = k as keyof NonNullable<StatBlock["categoryCd"]>;
        target.categoryCd[key] = (target.categoryCd[key] ?? 0) + v;
      }
    }
  }
  if (src.dmgBonus) {
    for (const [k, v] of Object.entries(src.dmgBonus)) {
      if (v != null) {
        const key = k as keyof StatBlock["dmgBonus"];
        target.dmgBonus[key] = (target.dmgBonus[key] ?? 0) + v;
      }
    }
  }
  if (src.flatDmg) {
    target.flatDmg = target.flatDmg ?? {};
    for (const [k, v] of Object.entries(src.flatDmg)) {
      if (v != null) {
        const key = k as keyof NonNullable<StatBlock["flatDmg"]>;
        target.flatDmg[key] = (target.flatDmg[key] ?? 0) + v;
      }
    }
  }
  if (src.independentMult) {
    target.independentMult = target.independentMult ?? {};
    for (const [k, v] of Object.entries(src.independentMult)) {
      if (v != null && v > 0) {
        const key = k as keyof NonNullable<StatBlock["independentMult"]>;
        target.independentMult[key] = (target.independentMult[key] ?? 1) * v;
      }
    }
  }
  if (src.talentAdd) {
    target.talentAdd = target.talentAdd ?? {};
    for (const [k, v] of Object.entries(src.talentAdd)) {
      if (v != null) {
        const key = k as keyof NonNullable<StatBlock["talentAdd"]>;
        target.talentAdd[key] = (target.talentAdd[key] ?? 0) + v;
      }
    }
  }
  if (src.reactionDmgBonus) {
    for (const [k, v] of Object.entries(src.reactionDmgBonus)) {
      if (v != null) {
        const key = k as keyof StatBlock["reactionDmgBonus"];
        target.reactionDmgBonus[key] = (target.reactionDmgBonus[key] ?? 0) + v;
      }
    }
  }
  if (src.resShred) {
    for (const [k, v] of Object.entries(src.resShred)) {
      if (v != null) {
        const key = k as keyof StatBlock["resShred"];
        target.resShred[key] = (target.resShred[key] ?? 0) + v;
      }
    }
  }
  return target;
}

function applyMainStat(block: StatBlock, main: MainStatType): void {
  const val = MAIN_STAT_VALUES[main] ?? 0;
  switch (main) {
    case "atkPct":
      block.atkPct += val;
      break;
    case "hpPct":
      block.hpPct += val;
      break;
    case "defPct":
      block.defPct += val;
      break;
    case "em":
      block.em += val;
      break;
    case "er":
      block.er += val;
      break;
    case "cr":
      block.cr += val;
      break;
    case "cd":
      block.cd += val;
      break;
    case "pyroDmg":
      block.dmgBonus.pyro = (block.dmgBonus.pyro ?? 0) + val;
      break;
    case "hydroDmg":
      block.dmgBonus.hydro = (block.dmgBonus.hydro ?? 0) + val;
      break;
    case "electroDmg":
      block.dmgBonus.electro = (block.dmgBonus.electro ?? 0) + val;
      break;
    case "cryoDmg":
      block.dmgBonus.cryo = (block.dmgBonus.cryo ?? 0) + val;
      break;
    case "dendroDmg":
      block.dmgBonus.dendro = (block.dmgBonus.dendro ?? 0) + val;
      break;
    case "anemoDmg":
      block.dmgBonus.anemo = (block.dmgBonus.anemo ?? 0) + val;
      break;
    case "geoDmg":
      block.dmgBonus.geo = (block.dmgBonus.geo ?? 0) + val;
      break;
    case "physDmg":
      block.dmgBonus.physical = (block.dmgBonus.physical ?? 0) + val;
      break;
    case "heal":
      break;
  }
}

export function getTeamResonanceBuffs(elements: ElementType[]): Partial<StatBlock> {
  const counts: Partial<Record<ElementType, number>> = {};
  for (const el of elements) {
    counts[el] = (counts[el] ?? 0) + 1;
  }
  const buff = createEmptyStatBlock();
  if ((counts.pyro ?? 0) >= 2) buff.atkPct += 25;
  if ((counts.hydro ?? 0) >= 2) buff.hpPct += 25;
  if ((counts.cryo ?? 0) >= 2) buff.cr += 15; // 氷付着敵想定
  if ((counts.dendro ?? 0) >= 2) buff.em += 80; // 基礎50 + 反応30
  if ((counts.geo ?? 0) >= 2) {
    buff.dmgBonus.all = (buff.dmgBonus.all ?? 0) + 15;
    buff.resShred.geo = (buff.resShred.geo ?? 0) + 20;
  }
  return buff;
}

/**
 * メインステ重複数を数え、KQM / LBS 基準でのサブステ自由ロール上限を返す
 */
export function getMaxFreeRollsForStat(
  stat: SubStatKey,
  mains: PartySlotConfig["mains"],
  standard: CalcStandard,
  isErRelaxed = false,
): number {
  const rule = CALC_STANDARDS[standard];
  let mainDupes = 0;
  // 花(HP実数)・羽(攻撃実数)の固定メインステ重複を考慮
  if (stat === "hpFlat") mainDupes++;
  if (stat === "atkFlat") mainDupes++;
  if (mains.sands === stat) mainDupes++;
  if (mains.goblet === stat) mainDupes++;
  if (mains.circlet === stat) mainDupes++;
  const eligiblePieces = Math.max(0, 5 - mainDupes);

  if (standard === "lbs") {
    if (stat === "er" && isErRelaxed) {
      // LBS特例: 必要ER到達のためだけ1部位最大5ロールまで緩和
      return eligiblePieces * 5;
    }
    // LBS基準: 1部位あたり固定込み最大4ロール (重複0:自由18/計20, 重複1:自由14/計16, 重複2:自由10/計12, 重複3:自由6/計8)
    return Math.max(0, eligiblePieces * 4 - rule.fixedPerSub);
  }
  return Math.min(rule.maxFreePerStat, eligiblePieces * rule.maxFreePerPiece);
}

/**
 * 指定のサブステロール配分からキャラクターの最終基礎ステータスを計算する
 */
export function buildCharStats(params: {
  char: CharacterDef;
  weapon: WeaponDef;
  artifact: ArtifactSetDef;
  slot: PartySlotConfig;
  partySlots: PartySlotConfig[];
  partyElements: ElementType[];
  subRolls: Record<SubStatKey, number>;
  hasStellar: boolean;
  extraTeamBuff?: Partial<StatBlock>;
  stellarConductStacks?: number;
}): ComputedCharStats {
  const {
    char,
    weapon,
    artifact,
    slot,
    partySlots,
    partyElements,
    subRolls,
    hasStellar,
    extraTeamBuff,
    stellarConductStacks = 0,
  } = params;

  const block = createEmptyStatBlock();
  block.er = 100;
  block.cr = 5;
  block.cd = 50;
  block.em = char.base.em;
  block.hpFlat = FIXED_FLOWER_HP;
  block.atkFlat = FIXED_PLUME_ATK;
  block.defFlat = 0;

  // 突破ボーナス
  for (const [k, v] of Object.entries(char.ascension)) {
    if (v == null) continue;
    if (k === "atkPct") block.atkPct += v;
    else if (k === "hpPct") block.hpPct += v;
    else if (k === "defPct") block.defPct += v;
    else if (k === "em") block.em += v;
    else if (k === "er") block.er += v;
    else if (k === "cr") block.cr += v;
    else if (k === "cd") block.cd += v;
    else if (k.endsWith("Dmg")) {
      const el = k.replace("Dmg", "") as ElementType;
      block.dmgBonus[el] = (block.dmgBonus[el] ?? 0) + v;
    }
  }

  // 武器サブステ & パッシブ
  if (weapon.subStat) {
    const { type, value } = weapon.subStat;
    if (type === "physDmg") {
      block.dmgBonus.physical = (block.dmgBonus.physical ?? 0) + value;
    } else if (type === "atkPct") block.atkPct += value;
    else if (type === "hpPct") block.hpPct += value;
    else if (type === "defPct") block.defPct += value;
    else if (type === "em") block.em += value;
    else if (type === "er") block.er += value;
    else if (type === "cr") block.cr += value;
    else if (type === "cd") block.cd += value;
  }
  const partyFlags = analyzePartyWeaponFlags(partySlots, char.id);
  if (weapon.passiveStats) {
    mergeStatBlock(
      block,
      weapon.passiveStats(slot.refinement, {
        element: char.element,
        hasStellar,
        charId: char.id,
        partyElements,
        ...partyFlags,
      }),
    );
  }

  // 聖遺物2セット・4セット（＋条件付きパッシブ）
  mergeStatBlock(block, artifact.twoPiece);
  mergeStatBlock(block, artifact.fourPiece);
  if (artifact.passiveStats) {
    mergeStatBlock(
      block,
      artifact.passiveStats({
        element: char.element,
        weaponType: char.weaponType,
        hasStellar,
        charId: char.id,
        partyElements,
        isHexereiChar: HEXEREI_CHAR_IDS.has(char.id),
        hasNightsoul: isNatlanCharId(char.id),
        ...partyFlags,
      }),
    );
  }

  // メインステ
  applyMainStat(block, slot.mains.sands);
  applyMainStat(block, slot.mains.goblet);
  applyMainStat(block, slot.mains.circlet);

  // サブステロール (実数値3種含む全10種: 固定2×10 + 自由ロール)
  block.atkPct += subRolls.atkPct * SUB_ROLL_VALUE.atkPct;
  block.hpPct += subRolls.hpPct * SUB_ROLL_VALUE.hpPct;
  block.defPct += subRolls.defPct * SUB_ROLL_VALUE.defPct;
  block.atkFlat += subRolls.atkFlat * SUB_ROLL_VALUE.atkFlat;
  block.hpFlat += subRolls.hpFlat * SUB_ROLL_VALUE.hpFlat;
  block.defFlat += subRolls.defFlat * SUB_ROLL_VALUE.defFlat;
  block.em += subRolls.em * SUB_ROLL_VALUE.em;
  block.er += subRolls.er * SUB_ROLL_VALUE.er;
  block.cr += subRolls.cr * SUB_ROLL_VALUE.cr;
  block.cd += subRolls.cd * SUB_ROLL_VALUE.cd;

  // 元素共鳴
  mergeStatBlock(block, getTeamResonanceBuffs(partyElements));

  // 味方バフ (外部渡し)
  mergeStatBlock(block, extraTeamBuff);

  const baseAtk = char.base.atk + weapon.baseAtk;
  const baseHp = char.base.hp;
  const baseDef = char.base.def;

  // 1回目の仮ステータス作成（固有天賦が攻撃力やERを参照するため）
  const provisional: ComputedCharStats = {
    baseAtk,
    baseHp,
    baseDef,
    atk: baseAtk * (1 + block.atkPct / 100) + block.atkFlat,
    hp: baseHp * (1 + block.hpPct / 100) + block.hpFlat,
    def: baseDef * (1 + block.defPct / 100) + block.defFlat,
    em: block.em,
    er: block.er,
    cr: block.cr,
    cd: block.cd,
    categoryCr: { ...(block.categoryCr ?? {}) },
    categoryCd: { ...(block.categoryCd ?? {}) },
    subRolls: { ...subRolls },
    resolvedMains: { ...slot.mains },
    dmgBonus: { ...block.dmgBonus },
    flatDmg: { ...(block.flatDmg ?? {}) },
    independentMult: { ...(block.independentMult ?? {}) },
    talentAdd: { ...(block.talentAdd ?? {}) },
    stellarDmgBonus: block.stellarDmgBonus,
    stellarConductDmgBonus: block.stellarConductDmgBonus,
    stellarSwirlDmgBonus: block.stellarSwirlDmgBonus,
    stellarBaseDmgBonus: block.stellarBaseDmgBonus,
    stellarCdBonus: block.stellarCdBonus,
    elevation: block.elevation ?? 0,
    reactionDmgBonus: { ...block.reactionDmgBonus },
    defShred: block.defShred,
    resShred: { ...block.resShred },
  };

  // 聖遺物ステータス変換パッシブ（絶縁の旗印4セット: ER×25% 最大75% 爆発ダメ等）
  if (artifact.convertStats) {
    const artConv = artifact.convertStats(
      {
        baseAtk,
        baseHp,
        baseDef,
        maxHp: provisional.hp,
        em: provisional.em,
        er: provisional.er,
        def: provisional.def,
      },
      {
        element: char.element,
        weaponType: char.weaponType,
        hasStellar,
        charId: char.id,
        partyElements,
        isHexereiChar: HEXEREI_CHAR_IDS.has(char.id),
        hasNightsoul: isNatlanCharId(char.id),
        ...partyFlags,
      },
    );
    mergeStatBlock(block, artConv);
  } else if (
    artifact.id === "emblem_of_severed_fate" ||
    artifact.id === "emblemofseveredfate"
  ) {
    const bonus = Math.min(75, provisional.er * 0.25);
    block.dmgBonus.burst = (block.dmgBonus.burst ?? 0) + bonus;
  }

  // キャラ固有パッシブ（例: サンドローネ攻撃力→熟知・基礎ダメ、スカークA4、ヌヴィレットA1など）
  if (char.passive) {
    const pBuff = char.passive({
      slot,
      partySlots,
      partyElements,
      stats: provisional,
      stellarConductStacks,
    });
    mergeStatBlock(block, pBuff);
  }

  // 武器ステータス変換パッシブ（護摩HP→ATK・草薙ER→ATK%・赤砂EM→ATK等、聖遺物＋固有天賦確定後に評価）
  if (weapon.convertStats) {
    const partyFlags = analyzePartyWeaponFlags(partySlots, char.id);
    const convBuff = weapon.convertStats(
      slot.refinement,
      {
        baseAtk,
        baseHp,
        baseDef,
        maxHp: baseHp * (1 + block.hpPct / 100) + block.hpFlat,
        em: block.em,
        er: block.er,
        def: baseDef * (1 + block.defPct / 100) + block.defFlat,
      },
      {
        element: char.element,
        hasStellar,
        charId: char.id,
        partyElements,
        ...partyFlags,
      },
    );
    mergeStatBlock(block, convBuff);
  }

  return {
    baseAtk,
    baseHp,
    baseDef,
    atk: baseAtk * (1 + block.atkPct / 100) + block.atkFlat,
    hp: baseHp * (1 + block.hpPct / 100) + block.hpFlat,
    def: baseDef * (1 + block.defPct / 100) + block.defFlat,
    em: block.em,
    er: block.er,
    cr: block.cr,
    cd: block.cd,
    categoryCr: { ...(block.categoryCr ?? {}) },
    categoryCd: { ...(block.categoryCd ?? {}) },
    subRolls: { ...subRolls },
    resolvedMains: { ...slot.mains },
    dmgBonus: { ...block.dmgBonus },
    flatDmg: { ...(block.flatDmg ?? {}) },
    independentMult: { ...(block.independentMult ?? {}) },
    talentAdd: { ...(block.talentAdd ?? {}) },
    stellarDmgBonus: block.stellarDmgBonus,
    stellarConductDmgBonus: block.stellarConductDmgBonus,
    stellarSwirlDmgBonus: block.stellarSwirlDmgBonus,
    stellarBaseDmgBonus: block.stellarBaseDmgBonus,
    stellarCdBonus: block.stellarCdBonus,
    elevation: block.elevation ?? 0,
    reactionDmgBonus: { ...block.reactionDmgBonus },
    defShred: block.defShred,
    resShred: { ...block.resShred },
  };
}

/**
 * KQM / LBS 基準で、必要ERを満たした上で期待値スコアを最大化するサブステ配分を自動計算する
 */
export function optimizeSubstats(params: {
  char: CharacterDef;
  weapon: WeaponDef;
  artifact: ArtifactSetDef;
  slot: PartySlotConfig;
  partySlots: PartySlotConfig[];
  partyElements: ElementType[];
  standard: CalcStandard;
  freeRolls?: number;
  requiredEr: number;
  hasStellar: boolean;
  evaluateScore: (stats: ComputedCharStats) => number;
}): ComputedCharStats {
  const {
    char,
    weapon,
    artifact,
    slot,
    partySlots,
    partyElements,
    standard,
    freeRolls,
    requiredEr,
    hasStellar,
    evaluateScore,
  } = params;

  const rule = CALC_STANDARDS[standard];
  const fixed = rule.fixedPerSub;

  // 固定ロール: 実数値(攻撃実数/HP実数/防御実数)を含む全10種 × 2 = 20ロール
  const rolls: Record<SubStatKey, number> = {
    atkPct: fixed,
    hpPct: fixed,
    defPct: fixed,
    atkFlat: fixed,
    hpFlat: fixed,
    defFlat: fixed,
    em: fixed,
    er: fixed,
    cr: fixed,
    cd: fixed,
  };

  let remaining = Math.max(0, Math.round(freeRolls ?? rule.freeRolls));

  // 1. まず必要 ER に達するまで ER ロールを優先配分
  const baseCheck = buildCharStats({
    char,
    weapon,
    artifact,
    slot,
    partySlots,
    partyElements,
    subRolls: rolls,
    hasStellar,
  });

  if (requiredEr > baseCheck.er && remaining > 0) {
    const neededEr = requiredEr - baseCheck.er;
    const neededRolls = Math.ceil(neededEr / SUB_ROLL_VALUE.er);
    const maxErFree = getMaxFreeRollsForStat(
      "er",
      slot.mains,
      standard,
      standard === "lbs",
    );
    const allocEr = Math.min(remaining, neededRolls, maxErFree);
    rolls.er += allocEr;
    remaining -= allocEr;
  }

  // 2. 残りの自由ロールを火力最大化の貪欲法で1ロールずつ割り振り
  // HP%/攻撃%/防御% が候補のキャラは上限到達後の余剰分を実数値へも振れるようにする
  const baseCandidates: SubStatKey[] =
    char.subStatPriority.length > 0
      ? [...char.subStatPriority]
      : ["cr", "cd", "atkPct", "em"];
  const candidates: SubStatKey[] = [...baseCandidates];
  if (baseCandidates.includes("hpPct") && !candidates.includes("hpFlat")) {
    candidates.push("hpFlat");
  }
  if (baseCandidates.includes("atkPct") && !candidates.includes("atkFlat")) {
    candidates.push("atkFlat");
  }
  if (baseCandidates.includes("defPct") && !candidates.includes("defFlat")) {
    candidates.push("defFlat");
  }

  const freeUsed: Record<SubStatKey, number> = {
    atkPct: 0,
    hpPct: 0,
    defPct: 0,
    atkFlat: 0,
    hpFlat: 0,
    defFlat: 0,
    em: 0,
    er: rolls.er - fixed,
    cr: 0,
    cd: 0,
  };

  while (remaining > 0) {
    let bestStat: SubStatKey | null = null;
    let bestScore = -1;

    for (const stat of candidates) {
      if (stat === "er") continue; // 必要ER到達後はERへ振らない
      const maxFree = getMaxFreeRollsForStat(stat, slot.mains, standard, false);
      if (freeUsed[stat] >= maxFree) continue;

      rolls[stat] += 1;
      const stats = buildCharStats({
        char,
        weapon,
        artifact,
        slot,
        partySlots,
        partyElements,
        subRolls: rolls,
        hasStellar,
      });
      const score = evaluateScore(stats);
      rolls[stat] -= 1;

      if (score > bestScore) {
        bestScore = score;
        bestStat = stat;
      }
    }

    if (!bestStat) break;
    rolls[bestStat] += 1;
    freeUsed[bestStat] += 1;
    remaining -= 1;
  }

  return buildCharStats({
    char,
    weapon,
    artifact,
    slot,
    partySlots,
    partyElements,
    subRolls: rolls,
    hasStellar,
  });
}

const ELEMENT_TO_GOBLET: Record<ElementType, MainStatType> = {
  pyro: "pyroDmg",
  hydro: "hydroDmg",
  electro: "electroDmg",
  cryo: "cryoDmg",
  dendro: "dendroDmg",
  anemo: "anemoDmg",
  geo: "geoDmg",
  physical: "physDmg",
};

/**
 * 時計・杯・冠のメインステータスとサブステータスを必要ER・実戦バフ込みで同時最適化する
 */
export function optimizeMainsAndSubstats(params: {
  char: CharacterDef;
  weapon: WeaponDef;
  artifact: ArtifactSetDef;
  slot: PartySlotConfig;
  partySlots: PartySlotConfig[];
  partyElements: ElementType[];
  standard: CalcStandard;
  freeRolls?: number;
  requiredEr: number;
  hasStellar: boolean;
  evaluateScore: (stats: ComputedCharStats) => number;
}): ComputedCharStats {
  const { char, slot, requiredEr, evaluateScore } = params;
  const prio = char.subStatPriority ?? [];
  const hasHp = prio.includes("hpPct") || char.defaultMains.sands === "hpPct" || char.defaultMains.goblet === "hpPct" || slot.mains.sands === "hpPct";
  const hasDef = prio.includes("defPct") || char.defaultMains.sands === "defPct" || char.defaultMains.goblet === "defPct" || slot.mains.sands === "defPct";
  const hasAtk = prio.includes("atkPct") || char.defaultMains.sands === "atkPct" || char.defaultMains.goblet === "atkPct" || (!hasHp && !hasDef);
  const hasEm = prio.includes("em") || char.defaultMains.sands === "em" || char.defaultMains.goblet === "em" || char.defaultMains.circlet === "em";

  // 時計候補
  const sandsSet = new Set<MainStatType>([slot.mains.sands, char.defaultMains.sands]);
  if (hasAtk) sandsSet.add("atkPct");
  if (hasHp) sandsSet.add("hpPct");
  if (hasDef) sandsSet.add("defPct");
  if (hasEm) sandsSet.add("em");
  if (requiredEr > 110) sandsSet.add("er");

  // 杯候補
  const gobletSet = new Set<MainStatType>([
    slot.mains.goblet,
    char.defaultMains.goblet,
    ELEMENT_TO_GOBLET[char.element],
  ]);
  if (char.id === "eula") gobletSet.add("physDmg");
  if (hasAtk) gobletSet.add("atkPct");
  if (hasHp) gobletSet.add("hpPct");
  if (hasDef) gobletSet.add("defPct");
  if (hasEm) gobletSet.add("em");

  // 冠候補
  const circletSet = new Set<MainStatType>([
    slot.mains.circlet,
    char.defaultMains.circlet,
    "cr",
    "cd",
  ]);
  if (hasAtk) circletSet.add("atkPct");
  if (hasHp) circletSet.add("hpPct");
  if (hasDef) circletSet.add("defPct");
  if (hasEm) circletSet.add("em");

  // ステージ1: 粗スクリーニング（各候補を1回の軽量評価でスコアリングし、上位候補のみフル最適化へ送る）
  const rule = CALC_STANDARDS[params.standard];
  const fixed = rule.fixedPerSub;
  const totalFree = Math.max(0, Math.round(params.freeRolls ?? rule.freeRolls));
  const prioStats: SubStatKey[] =
    prio.length > 0 ? [...prio] : ["cr", "cd", "atkPct", "em"];

  interface CandidateScored {
    mains: { sands: MainStatType; goblet: MainStatType; circlet: MainStatType };
    erMet: boolean;
    er: number;
    roughScore: number;
    isCurrent: boolean;
  }
  const scored: CandidateScored[] = [];

  for (const sands of sandsSet) {
    for (const goblet of gobletSet) {
      for (const circlet of circletSet) {
        const candMains = { sands, goblet, circlet };
        const candSlot: PartySlotConfig = { ...slot, mains: candMains };
        const rolls: Record<SubStatKey, number> = {
          atkPct: fixed,
          hpPct: fixed,
          defPct: fixed,
          atkFlat: fixed,
          hpFlat: fixed,
          defFlat: fixed,
          em: fixed,
          er: fixed,
          cr: fixed,
          cd: fixed,
        };
        let rem = totalFree;
        const baseCheck = buildCharStats({
          char,
          weapon: params.weapon,
          artifact: params.artifact,
          slot: candSlot,
          partySlots: params.partySlots,
          partyElements: params.partyElements,
          subRolls: rolls,
          hasStellar: params.hasStellar,
        });
        if (requiredEr > baseCheck.er && rem > 0) {
          const needed = Math.ceil((requiredEr - baseCheck.er) / SUB_ROLL_VALUE.er);
          const maxEr = getMaxFreeRollsForStat("er", candMains, params.standard, params.standard === "lbs");
          const alloc = Math.min(rem, needed, maxEr);
          rolls.er += alloc;
          rem -= alloc;
        }
        // 残余ロールを優先ステ上位へ一括概算配分（会心系は1:2比率に近づくよう配分）
        const nonErPrio = prioStats.filter((s) => s !== "er");
        if (rem > 0 && nonErPrio.includes("cr") && nonErPrio.includes("cd")) {
          const maxCr = getMaxFreeRollsForStat("cr", candMains, params.standard, false);
          const maxCd = getMaxFreeRollsForStat("cd", candMains, params.standard, false);
          const curCr = baseCheck.cr;
          const curCd = baseCheck.cd;
          // 理想CR = min(92, (curCr*2 + curCd + rem*6.62)/4) に近づける
          const targetCr = Math.min(92, (curCr * 2 + curCd + rem * SUB_ROLL_VALUE.cd) / 4);
          const wantCrRolls = Math.max(0, Math.round((targetCr - curCr) / SUB_ROLL_VALUE.cr));
          const addCr = Math.min(rem, maxCr, wantCrRolls);
          rolls.cr += addCr;
          rem -= addCr;
          const addCd = Math.min(rem, maxCd);
          rolls.cd += addCd;
          rem -= addCd;
        }
        for (const s of nonErPrio) {
          if (rem <= 0) break;
          const already = rolls[s] - fixed;
          const maxF = getMaxFreeRollsForStat(s, candMains, params.standard, false);
          const add = Math.min(rem, Math.max(0, maxF - already));
          rolls[s] += add;
          rem -= add;
        }
        const roughStats = buildCharStats({
          char,
          weapon: params.weapon,
          artifact: params.artifact,
          slot: candSlot,
          partySlots: params.partySlots,
          partyElements: params.partyElements,
          subRolls: rolls,
          hasStellar: params.hasStellar,
        });
        const isCurrent =
          sands === slot.mains.sands &&
          goblet === slot.mains.goblet &&
          circlet === slot.mains.circlet;
        scored.push({
          mains: candMains,
          erMet: roughStats.er >= requiredEr - 0.5,
          er: roughStats.er,
          roughScore: evaluateScore(roughStats),
          isCurrent,
        });
      }
    }
  }

  // 粗評価でソートして上位8件＋現在の設定のみフル最適化を実行
  scored.sort((a, b) => {
    if (a.erMet !== b.erMet) return a.erMet ? -1 : 1;
    if (!a.erMet && Math.abs(a.er - b.er) > 0.5) return b.er - a.er;
    return b.roughScore - a.roughScore;
  });
  const finalists: CandidateScored[] = scored.slice(0, 8);
  const currentEntry = scored.find((c) => c.isCurrent);
  if (currentEntry && !finalists.includes(currentEntry)) {
    finalists.push(currentEntry);
  }

  // ステージ2: 上位候補に対してのみフルのサブステ貪欲最適化を実行
  let bestStats: ComputedCharStats | null = null;
  let bestErMet = false;
  let bestEr = -1;
  let bestScore = -Infinity;

  for (const cand of finalists) {
    const candSlot: PartySlotConfig = { ...slot, mains: cand.mains };
    const stats = optimizeSubstats({ ...params, slot: candSlot });
    const erMet = stats.er >= requiredEr - 0.5;
    const score = evaluateScore(stats) * (cand.isCurrent ? 1 + 1e-6 : 1);

    let better = false;
    if (!bestStats) {
      better = true;
    } else if (erMet && !bestErMet) {
      better = true;
    } else if (erMet === bestErMet) {
      if (!erMet) {
        if (stats.er > bestEr + 0.5 || (Math.abs(stats.er - bestEr) <= 0.5 && score > bestScore)) {
          better = true;
        }
      } else if (score > bestScore) {
        better = true;
      }
    }

    if (better) {
      bestStats = { ...stats, resolvedMains: cand.mains };
      bestErMet = erMet;
      bestEr = stats.er;
      bestScore = score;
    }
  }

  return bestStats ?? optimizeSubstats(params);
}
