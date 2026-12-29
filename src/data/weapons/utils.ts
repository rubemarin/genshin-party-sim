import type { ComboActionDef, PartySlotConfig } from "../../types/sim";

/** 複合コンボ (E 3N5, E 6(N3E), sE 等) を含めて元素スキル発動を含むアクションか判定 */
export function isSkillAction(combo: ComboActionDef): boolean {
  if (combo.kind === "wait") return false;
  return (
    combo.kind === "skill" ||
    combo.cdGroup === "skill" ||
    /(^|_)s?h?e($|_)/i.test(combo.id)
  );
}

/** 複合コンボ (E 3CA Q, hE Q ... 等) を含めて元素爆発発動を含むアクションか判定 */
export function isBurstAction(combo: ComboActionDef): boolean {
  if (combo.kind === "wait") return false;
  return (
    combo.kind === "burst" ||
    combo.cdGroup === "burst" ||
    Boolean(combo.usesBurstEnergy)
  );
}

export function rScale(r: number, r1: number, r5: number): number {
  const clamped = Math.max(1, Math.min(5, r));
  return r1 + ((r5 - r1) * (clamped - 1)) / 4;
}

export function rPick(r: number, values: [number, number, number, number, number]): number {
  const idx = Math.max(0, Math.min(4, Math.round(r) - 1));
  return values[idx];
}

export type TimeWindow = [number, number];

export function pushWindow(data: Record<string, unknown>, key: string, start: number, duration: number): void {
  const list = (data[key] as TimeWindow[] | undefined) ?? [];
  list.push([start, start + duration]);
  data[key] = list;
}

export function isInWindows(data: Record<string, unknown>, key: string, time: number): boolean {
  const list = data[key] as TimeWindow[] | undefined;
  if (!list) return false;
  return list.some(([s, e]) => time >= s && time <= e);
}

/** 独立継続スタックを追加し、現在有効な層数を返す */
export function addIndependentStack(
  data: Record<string, unknown>,
  key: string,
  time: number,
  duration: number,
  maxStacks: number,
): number {
  const prev = ((data[key] as number[] | undefined) ?? []).filter((exp) => exp >= time);
  prev.push(time + duration);
  prev.sort((a, b) => a - b);
  while (prev.length > maxStacks) prev.shift();
  data[key] = prev;
  return prev.length;
}

export function countActiveStacks(data: Record<string, unknown>, key: string, time: number): number {
  const prev = ((data[key] as number[] | undefined) ?? []).filter((exp) => exp >= time);
  data[key] = prev;
  return prev.length;
}

/** 旅人判定（星鋒の剣など旅人専用効果用） */
export function isTravelerId(charId?: string): boolean {
  if (!charId) return false;
  const k = charId.toLowerCase();
  return k.startsWith("aether") || k.startsWith("lumine") || k.startsWith("traveler");
}

/** 魔導秘儀対象キャラ（黒蝕・天からの贈り物等） */
export const HEXEREI_CHAR_IDS = new Set([
  "durin",
  "nicole",
  "lohen",
  "varka",
  "prune",
  "albedo",
  "klee",
  "mona",
  "fischl",
  "sucrose",
  "venti",
  "razor",
]);

/** 啓導（璃月強化 v7.3.51）顕陽キャラクター */
export const KEIDOU_YANG_CHAR_IDS = new Set<string>([
  "hutao_new",
  "hutao_v3",
  "keqing_new",
  "keqing_v3",
  "ganyu_new",
  "ganyu_v3",
  "xiao_new",
  "xiao_v3",
  "yanfei_new",
  "zhongli_new",
  "zhongli_v3",
  "chongyun_new",
  "pingmo",
  "pingmo_v3",
]);

/** 啓導（璃月強化 v7.3.51）洞陰キャラクター */
export const KEIDOU_YIN_CHAR_IDS = new Set<string>([
  "shenhe_new",
  "shenhe_v3",
  "yelan_new",
  "zhongli_new",
  "zhongli_v3",
  "xianyun_new",
  "pingmo",
  "pingmo_v3",
  "qingping",
  "qingping_v3",
]);

/** 璃月キャラクターID（萍末A1の元虚短縮判定用） */
export const LIYUE_CHAR_IDS = new Set<string>([
  "hutao", "hutao_new", "hutao_v3",
  "keqing", "keqing_new", "keqing_v3",
  "ganyu", "ganyu_new", "ganyu_v3",
  "xiao", "xiao_new", "xiao_v3",
  "shenhe", "shenhe_new", "shenhe_v3",
  "yelan", "yelan_new",
  "yanfei", "yanfei_new",
  "zhongli", "zhongli_new", "zhongli_v3",
  "chongyun", "chongyun_new",
  "xianyun", "xianyun_new",
  "pingmo", "pingmo_v3", "qingping", "qingping_v3",
  "xiangling", "xingqiu", "beidou", "ningguang", "qiqi", "xinyan", "yunjin", "yaoyao", "baizhu", "gaming", "lanyan", "zibai",
]);

export function isKeidouCharId(charId?: string): boolean {
  if (!charId) return false;
  return KEIDOU_YANG_CHAR_IDS.has(charId) || KEIDOU_YIN_CHAR_IDS.has(charId);
}

/** 小合儀（チームに顕陽1名以上かつ洞陰1名以上、鍾離など両立キャラ単独は不可で2名以上必須） */
export function hasShogogi(partySlots?: PartySlotConfig[]): boolean {
  if (!partySlots || partySlots.length < 2) return false;
  for (let i = 0; i < partySlots.length; i++) {
    if (!KEIDOU_YANG_CHAR_IDS.has(partySlots[i].charId)) continue;
    for (let j = 0; j < partySlots.length; j++) {
      if (i !== j && KEIDOU_YIN_CHAR_IDS.has(partySlots[j].charId)) {
        return true;
      }
    }
  }
  return false;
}

/** 回復スキル・爆発を持つヒーラー（海淵のフィナーレ契約解除・船渠剣の強靭マーク・黎明の神剣HP維持等） */
export const HEALER_CHAR_IDS = new Set([
  "bennett",
  "kokomi",
  "baizhu",
  "jean",
  "qiqi",
  "barbara",
  "diona",
  "sayu",
  "kuki",
  "yaoyao",
  "mika",
  "charlotte",
  "chevreuse",
  "xianyun",
  "xianyun_new",
  "sigewinne",
  "xilonen",
  "escoffier",
  "ifa",
  "dori",
  "noelle",
  "furina", // 回復モード切替可能だが通常はウーシア前提のため別判定でも扱う
  "vodyanitsa",
  "linnea",
  "danika",
  "valeriy",
  "alyosha",
  "iansan",
]);

/** 夜魂の加護状態に入れるナタキャラ（千烈の日輪の1.75倍強化など） */
export const NATLAN_CHAR_IDS = new Set([
  "mavuika",
  "kinich",
  "mualani",
  "xilonen",
  "chasca",
  "citlali",
  "ororon",
  "kachina",
  "iansan",
  "varesa",
  "ifa",
  "aetherpyro",
  "luminepyro",
]);

export function isNatlanCharId(charId?: string): boolean {
  return Boolean(charId && NATLAN_CHAR_IDS.has(charId));
}

/**
 * ヒーラーのスキル/爆発アクションで発生する継続治療の持続秒数を返す。
 * 治療が発生しないキャラ・アクションの場合は null を返す。
 */
export function getHealActionSpanSec(charId: string, combo: ComboActionDef): number | null {
  if (!HEALER_CHAR_IDS.has(charId) || charId === "furina") return null;
  const isE = isSkillAction(combo);
  const isQ = isBurstAction(combo);
  if (!isE && !isQ) return null;

  // 爆発のみで治療するヒーラー（エスコフィエA1:9s、ベネットQ:12s、ディオナQ:12s、閑雲Q:16s、シロネンQ:12s、ミカQ:15s、イアンサQ:12s、ジンQ:10s、シャルロットQ:4s、早柚Q:12s、ドリーQ:12s）
  const burstOnlySpan: Record<string, number> = {
    escoffier: 9,
    bennett: 12,
    diona: 12,
    xianyun: 16,
    xianyun_new: 16,
    xilonen: 12,
    mika: 15,
    iansan: 12,
    jean: 10,
    charlotte: 4,
    sayu: 12,
    dori: 12,
  };
  if (charId in burstOnlySpan) {
    // テスト用の単体スキル検証コンボ (e_dot 等) で明示的に offFields がある場合はそのスパンを許容
    if (!isQ) {
      if (combo.id === "e_dot" && combo.offFields && combo.offFields.length > 0) {
        return Math.max(
          ...combo.offFields.map((of) => of.startOffset + of.interval * Math.max(0, of.count - 1)),
        );
      }
      return null;
    }
    return burstOnlySpan[charId];
  }

  // スキル・爆発の双方またはスキル主体で継続回復するヒーラー
  const generalSpan: Record<string, number> = {
    kokomi: 12,
    kuki: 12,
    baizhu: 14,
    chevreuse: 12,
    sigewinne: 10,
    yaoyao: 10,
    barbara: 15,
    qiqi: 15,
    noelle: 12,
    ifa: 10,
    alyosha: 12,
    danika: 12,
    valeriy: 12,
    vodyanitsa: 12,
    linnea: 12,
  };
  if (combo.offFields && combo.offFields.length > 0) {
    return Math.max(
      ...combo.offFields.map((of) => of.startOffset + of.interval * Math.max(0, of.count - 1)),
    );
  }
  return generalSpan[charId] ?? 0;
}

/** 自身の現在HPを能動的に増減できるキャラ（ファントムハンター4・久遠流転の大典・静水流転の輝き用） */
export const HP_CHANGE_CHAR_IDS = new Set([
  "furina",
  "neuvillette",
  "wriothesley",
  "clorinde",
  "arlecchino",
  "lyney",
  "sigewinne",
  "xiao",
  "xiao_new",
  "xiao_v3",
  "hutao",
  "hutao_new",
  "hutao_v3",
  "gaming",
  "kuki",
  "dehya",
]);

/** 命の契約を自前で獲得するキャラ（赦罪） */
export const BOND_OF_LIFE_CHAR_IDS = new Set([
  "clorinde",
  "arlecchino",
  "sigewinne",
]);

/** 常時自傷によりHP90%未満になりやすいキャラ（黎明の神剣のHP90%以上条件判定用） */
export const SELF_HP_DRAIN_CHAR_IDS = new Set([
  "furina",
  "hutao",
  "hutao_new",
  "hutao_v3",
  "xiao",
  "xiao_new",
  "xiao_v3",
  "kuki",
]);

/** 自傷により能動的にHP50%以下へ到達できるキャラ（護摩の杖のHP50%未満追加効果用） */
export const LOW_HP_SELF_DRAIN_IDS = new Set([
  "hutao",
  "hutao_new",
  "hutao_v3",
  "xiao",
  "xiao_new",
  "xiao_v3",
  "kuki",
]);

/** ナド・クライ月兆（Moonsign）対象キャラ（金掘りのシャベル等の月兆・満照 >= 2人判定用） */
export const MOONSIGN_CHAR_IDS = new Set([
  "aino",
  "alyosha",
  "columbina",
  "flins",
  "illuga",
  "ineffa",
  "jahoda",
  "lauma",
  "linnea",
  "nefer",
  "vesna",
  "zibai",
]);

/** 自前でシールドを生成できるキャラ（砕け散る光輪の装備者シールド生成条件用） */
export const SELF_SHIELD_CHAR_IDS = new Set([
  "baizhu",
  "beidou",
  "candace",
  "citlali",
  "columbina",
  "dahlia",
  "danika",
  "diona",
  "ineffa",
  "kaeya",
  "kirara",
  "lanyan",
  "layla",
  "nicole",
  "noelle",
  "sigewinne",
  "thoma",
  "valeriy",
  "xinyan",
  "yanfei",
  "yanfei_new",
  "yunjin",
  "zhongli",
  "zhongli_new",
  "zhongli_v3",
]);

export function analyzePartyWeaponFlags(
  partySlots: PartySlotConfig[],
  selfCharId?: string,
): {
  partyCharIds: string[];
  hasHexerei: boolean;
  hasHealer: boolean;
  hasHpChange: boolean;
  hasBondOfLife: boolean;
  hasSelfShield: boolean;
  isLowHp: boolean;
  moonsignCount: number;
} {
  const partyCharIds = partySlots.map((s) => s.charId);
  const hexCount = partyCharIds.filter((id) => HEXEREI_CHAR_IDS.has(id)).length;
  const moonsignCount = partyCharIds.filter((id) => MOONSIGN_CHAR_IDS.has(id)).length;
  const hasHealer =
    partyCharIds.some((id) => HEALER_CHAR_IDS.has(id) && id !== "furina") ||
    partySlots.some((s) => s.weaponId === "prototypeamber" || s.weaponId === "prototype_amber");
  const hasHpChange =
    partyCharIds.includes("furina") ||
    Boolean(selfCharId && HP_CHANGE_CHAR_IDS.has(selfCharId));
  const hasBondOfLife = Boolean(selfCharId && BOND_OF_LIFE_CHAR_IDS.has(selfCharId));
  const hasSelfShield = Boolean(selfCharId && SELF_SHIELD_CHAR_IDS.has(selfCharId));
  const isLowHp =
    !hasHealer &&
    (Boolean(selfCharId && LOW_HP_SELF_DRAIN_IDS.has(selfCharId)) ||
      partyCharIds.includes("furina"));
  return {
    partyCharIds,
    hasHexerei: hexCount >= 2,
    hasHealer,
    hasHpChange,
    hasBondOfLife,
    hasSelfShield,
    isLowHp,
    moonsignCount,
  };
}
