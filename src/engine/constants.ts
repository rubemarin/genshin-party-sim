import type {
  CalcStandard,
  ElementType,
  MainStatType,
  SubStatKey,
} from "../types/sim";

export const ELEMENT_LABELS: Record<ElementType, string> = {
  pyro: "炎",
  hydro: "水",
  electro: "雷",
  cryo: "氷",
  dendro: "草",
  anemo: "風",
  geo: "岩",
  physical: "物理",
};

export const ELEMENT_COLORS: Record<ElementType, string> = {
  pyro: "#f97316",
  hydro: "#38bdf8",
  electro: "#c084fc",
  cryo: "#67e8f9",
  dendro: "#4ade80",
  anemo: "#2dd4bf",
  geo: "#facc15",
  physical: "#cbd5e1",
};

export const CHAR_SLOT_COLORS = ["#38bdf8", "#f472b6", "#facc15", "#4ade80"];

export const MAIN_STAT_LABELS: Record<MainStatType, string> = {
  atkPct: "攻撃力%",
  hpPct: "HP%",
  defPct: "防御力%",
  em: "元素熟知",
  er: "元素チャージ効率",
  cr: "会心率",
  cd: "会心ダメージ",
  pyroDmg: "炎元素ダメージ",
  hydroDmg: "水元素ダメージ",
  electroDmg: "雷元素ダメージ",
  cryoDmg: "氷元素ダメージ",
  dendroDmg: "草元素ダメージ",
  anemoDmg: "風元素ダメージ",
  geoDmg: "岩元素ダメージ",
  physDmg: "物理ダメージ",
  heal: "与える治療効果",
};

export const MAIN_STAT_VALUES: Record<MainStatType, number> = {
  atkPct: 46.6,
  hpPct: 46.6,
  defPct: 58.3,
  em: 186.5,
  er: 51.8,
  cr: 31.1,
  cd: 62.2,
  pyroDmg: 46.6,
  hydroDmg: 46.6,
  electroDmg: 46.6,
  cryoDmg: 46.6,
  dendroDmg: 46.6,
  anemoDmg: 46.6,
  geoDmg: 46.6,
  physDmg: 58.3,
  heal: 35.9,
};

export const SANDS_OPTIONS: MainStatType[] = [
  "atkPct",
  "hpPct",
  "defPct",
  "em",
  "er",
];

export const GOBLET_OPTIONS: MainStatType[] = [
  "atkPct",
  "hpPct",
  "defPct",
  "em",
  "pyroDmg",
  "hydroDmg",
  "electroDmg",
  "cryoDmg",
  "dendroDmg",
  "anemoDmg",
  "geoDmg",
  "physDmg",
];

export const CIRCLET_OPTIONS: MainStatType[] = [
  "cr",
  "cd",
  "atkPct",
  "hpPct",
  "defPct",
  "em",
  "heal",
];

/** KQM / LBS 共通 1ロール平均値 (5★聖遺物 avg = 0.85 × max、実数値3種含む全10種) */
export const SUB_ROLL_VALUE: Record<SubStatKey, number> = {
  atkPct: 4.96,
  hpPct: 4.96,
  defPct: 6.2,
  atkFlat: 16.54,
  hpFlat: 253.94,
  defFlat: 19.68,
  em: 19.82,
  er: 5.51,
  cr: 3.31,
  cd: 6.62,
};

export const SUB_STAT_LABELS: Record<SubStatKey, string> = {
  atkPct: "攻撃%",
  hpPct: "HP%",
  defPct: "防御%",
  atkFlat: "攻撃実数",
  hpFlat: "HP実数",
  defFlat: "防御実数",
  em: "熟知",
  er: "チャージ",
  cr: "会心率",
  cd: "会心ダメ",
};

/** 花HP4780 / 羽ATK311 (サブステ実数値の固定2ロールは subRolls 経由で加算) */
export const FIXED_FLOWER_HP = 4780;
export const FIXED_PLUME_ATK = 311;
export const FIXED_FLAT_SUBS = {
  hpFlat: 253.94 * 2,
  atkFlat: 16.54 * 2,
  defFlat: 19.68 * 2,
};

export interface StandardRule {
  label: string;
  fixedPerSub: number; // 各サブステの固定ロール数 (実数値含む全10種)
  freeRolls: number; // 自由配分ロール総数 (初期設定: 20)
  maxFreePerStat: number; // 1つのサブステに振れる自由ロール上限（メイン重複なし時）
  maxFreePerPiece: number; // 1部位あたりの最大追加ロール
}

export const CALC_STANDARDS: Record<CalcStandard, StandardRule> = {
  kqm: {
    label: "KQM基準 (固定2×10 + 自由20)",
    fixedPerSub: 2,
    freeRolls: 20,
    maxFreePerStat: 10,
    maxFreePerPiece: 2,
  },
  lbs: {
    label: "LBS基準 (固定2×10 + 自由20 / 1部位最大4ロール)",
    fixedPerSub: 2,
    freeRolls: 20,
    maxFreePerStat: 18,
    maxFreePerPiece: 4,
  },
};

/** Lv90 固定値反応の基礎係数 */
export const LEVEL_MULTIPLIER_90 = 1446.853458;

/** KQMsim stellarconduct.go 準拠: 星電導の反応係数 (index = 0..12層) */
export const STELLAR_CONDUCT_COEF = [
  1.0, 1.45, 1.5, 1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.85, 1.9, 1.95, 2.0,
];

/** KQMsim stellarconduct_gadget.go 準拠: 輝映・星電導 氷雷ダメバフ% (index = 0..12層) */
export const STELLAR_CONDUCT_ELEM_BUFF = [
  20, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
];

export const REACTION_LABELS: Record<string, string> = {
  vaporize: "蒸発",
  melt: "溶解",
  overload: "過負荷",
  electroCharged: "感電",
  superconduct: "超電導",
  swirl: "拡散",
  bloom: "開花",
  hyperbloom: "超開花",
  burgeon: "烈開花",
  quicken: "原激化",
  aggravate: "超激化",
  spread: "草激化",
  freeze: "凍結",
  crystallize: "結晶",
  stellarConduct: "星電導",
  stellarSwirl: "星拡散",
  lunarBloom: "月開花",
  lunarCharged: "月感電",
  lunarCrystallize: "月結晶",
};

export function assetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || "/";
  return `${base.endsWith("/") ? base : base + "/"}${relativePath.replace(/^\//, "")}`;
}
