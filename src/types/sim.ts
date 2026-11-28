export type ElementType =
  | "pyro"
  | "hydro"
  | "electro"
  | "cryo"
  | "dendro"
  | "anemo"
  | "geo"
  | "physical";

export type WeaponCategory = "sword" | "claymore" | "polearm" | "bow" | "catalyst";

export type MainStatType =
  | "atkPct"
  | "hpPct"
  | "defPct"
  | "em"
  | "er"
  | "cr"
  | "cd"
  | "pyroDmg"
  | "hydroDmg"
  | "electroDmg"
  | "cryoDmg"
  | "dendroDmg"
  | "anemoDmg"
  | "geoDmg"
  | "physDmg"
  | "heal";

export type SubStatKey =
  | "atkPct"
  | "hpPct"
  | "defPct"
  | "atkFlat"
  | "hpFlat"
  | "defFlat"
  | "em"
  | "er"
  | "cr"
  | "cd";

export type CalcStandard = "kqm" | "lbs";

export type RotationMode = "spiral" | "yukai";

export type AttackCategory =
  | "normal"
  | "charged"
  | "plunge"
  | "skill"
  | "burst"
  | "stellarConduct"
  | "stellarSwirl"
  | "lunar"
  | "reaction";

export type ScaleStat = "atk" | "hp" | "def" | "em";

export type ReactionType =
  | "vaporize"
  | "melt"
  | "overload"
  | "electroCharged"
  | "superconduct"
  | "swirl"
  | "bloom"
  | "hyperbloom"
  | "burgeon"
  | "quicken"
  | "aggravate"
  | "spread"
  | "freeze"
  | "crystallize"
  | "burning"
  | "stellarConduct"
  | "stellarSwirl"
  | "lunarBloom"
  | "lunarCharged"
  | "lunarCrystallize";

export interface BaseStats {
  hp: number;
  atk: number;
  def: number;
  em: number;
}

export interface StatBlock {
  hpPct: number;
  hpFlat: number;
  atkPct: number;
  atkFlat: number;
  defPct: number;
  defFlat: number;
  em: number;
  er: number; // % (e.g. 100 = 100%)
  cr: number; // % (e.g. 5 = 5%)
  cd: number; // % (e.g. 50 = 50%)
  dmgBonus: Partial<Record<ElementType | "all" | AttackCategory, number>>;
  flatDmg?: Partial<Record<ElementType | "all" | AttackCategory | ReactionType, number>>; // 実数ダメージ加算 (閑雲・ヴォジャニーツァ・申鶴・ラウマ・イルーガ等)
  independentMult?: Partial<Record<ElementType | "all" | AttackCategory, number>>; // 独立乗算 (スカーク1.7x・ヌヴィレット1.6x・ファルカ2.2x等)
  talentAdd?: Partial<Record<AttackCategory | "all", number>>; // 天賦倍率加算 (アルレッキーノ命の契約等)
  stellarDmgBonus: number; // 星反応ダメ+%
  stellarConductDmgBonus: number; // 星電導ダメ+%
  stellarSwirlDmgBonus: number; // 星拡散ダメ+%
  stellarBaseDmgBonus: number; // 星反応 基礎ダメージボーナス+%
  stellarCdBonus: number; // 星反応 会心ダメ+%
  reactionDmgBonus: Partial<Record<ReactionType, number>>;
  defShred: number; // 防御ダウン%
  resShred: Partial<Record<ElementType | "all", number>>;
}

export interface HitSpec {
  offset: number; // コンボ開始からの秒数
  label: string;
  category: AttackCategory;
  element: ElementType;
  scaleStat: ScaleStat;
  multiplier: number; // 天賦倍率 (1.0 = 100%)
  emMultiplier?: number; // 熟知参照の追加倍率 (例: ナヒーダE)
  gauge: number; // 付着元素量 (0, 1, 1.5, 2)
  icdGroup?: string; // 省略時はデフォルトICD、'none'なら毎回付着
  specialMult?: number; // 特殊乗算 (例: 4.0 = 400%, 2.0 = 200%)
  hits?: number; // 連続ヒット数
  hitInterval?: number; // 連続ヒット間隔(秒)
  stellarType?: "conduct" | "swirl"; // 星電導扱い / 星拡散扱い
  lunarType?: "bloom" | "charged" | "crystallize"; // 月反応扱い
  snapshot?: boolean; // スナップショットするか
  onHitBuffIds?: string[]; // 命中時バフ発動キー
  customBonus?: {
    dmgPct?: number;
    cr?: number;
    cd?: number;
    stellarDmgPct?: number;
    stellarCd?: number;
    baseDmgPct?: number;
    flatDmg?: number;
  };
}

export interface ParticleSpec {
  offset: number;
  element: ElementType | "clear";
  count: number;
  target?: "active" | "all"; // デフォルトは active がオンフィールド受取
}

export interface FlatEnergySpec {
  offset: number;
  amount: number;
  target: "self" | "party";
}

export interface BuffSpec {
  id: string;
  label: string;
  target: "self" | "party" | "active";
  startOffset: number;
  duration: number; // 秒
  stats?: Partial<StatBlock>;
  /** 動的計算（例: ベネット基礎攻撃力参照、万葉熟知参照、オデット基礎ダメなど） */
  dynamic?: (ctx: DynamicBuffContext) => Partial<StatBlock>;
}

export interface OffFieldSpec {
  id: string;
  label: string;
  startOffset: number;
  interval: number;
  count: number;
  hit: Omit<HitSpec, "offset">;
  particlePerTick?: { element: ElementType; count: number; chance?: number };
  requiresNormalAttack?: boolean; // 行秋・夜蘭の通常連動追撃
}

export interface ComboActionDef {
  id: string;
  shortLabel: string; // ボタン表示: E, Q, 3CA, sE, N3D 等
  name: string; // 日本語説明
  kind: "normal" | "charged" | "skill" | "burst" | "special" | "wait";
  duration: number; // アクション所要時間(秒)
  cooldown?: number; // クールタイム(秒)
  cdGroup?: string; // 共有CTキー (例: 'skill', 'burst')
  reducesCd?: { cdGroup: string; amount: number }; // 攻撃によるCT短縮 (例: アルレッキーノ)
  usesBurstEnergy?: boolean;
  hits: HitSpec[];
  particles?: ParticleSpec[];
  flatEnergy?: FlatEnergySpec[];
  buffs?: BuffSpec[];
  offFields?: OffFieldSpec[];
  minCons?: number;
}

export interface DynamicBuffContext {
  sourceChar: CharacterDef;
  sourceSlot: PartySlotConfig;
  sourceStats: ComputedCharStats;
  targetSlot: PartySlotConfig;
  partySlots: PartySlotConfig[];
  partyElements?: ElementType[];
  stellarConductStacks: number;
  stellarSwirlStacks: number;
}

export interface CharacterDef {
  id: string;
  name: string;
  enName: string;
  element: ElementType;
  weaponType: WeaponCategory;
  rarity: 4 | 5;
  icon: string; // public/assets/characters/...
  energyCost: number;
  base: BaseStats; // Lv90 基礎ステ
  ascension: Partial<Record<SubStatKey | `${ElementType}Dmg` | "heal", number>>;
  enablesStellarConduct?: boolean; // 星電導反応を有効化
  enablesStellarSwirl?: boolean; // 星拡散反応を有効化
  defaultWeaponId: string;
  defaultArtifactId: string;
  defaultMains: {
    sands: MainStatType;
    goblet: MainStatType;
    circlet: MainStatType;
  };
  subStatPriority: SubStatKey[]; // 最適化対象のサブステ
  combos: ComboActionDef[];
  /** 常時パッシブ（固有天賦・凸効果） */
  passive?: (ctx: {
    slot: PartySlotConfig;
    partySlots: PartySlotConfig[];
    partyElements?: ElementType[];
    stats: ComputedCharStats;
    stellarConductStacks: number;
  }) => Partial<StatBlock>;
  /** 凸数ごとの追加フラットエネルギー等 */
  constellationEnergy?: (cons: number, rotationDuration: number) => number;
  /** 凸数によるコンボ倍率や挙動調整フック */
  getCombos?: (cons: number) => ComboActionDef[];
  notes?: string;
}

export interface WeaponDef {
  id: string;
  name: string;
  enName: string;
  category: WeaponCategory;
  rarity: 3 | 4 | 5;
  icon: string;
  baseAtk: number; // Lv90
  subStat?: {
    type: SubStatKey | "physDmg";
    value: number; // % or flat EM
  };
  /** 精錬 R1〜R5 のパッシブステータス（index 0 = R1, 4 = R5） */
  passiveStats?: (refinement: number, ctx: { element: ElementType; hasStellar: boolean }) => Partial<StatBlock>;
  /** 精錬 R1〜R5 のチームバフ（サポート餅武器・龍殺し・終焉・蒼古・祭星者・岩峰・鶴鳴・シンフォニスト等） */
  teamBuff?: (refinement: number, ctx: { element: ElementType; hasStellar: boolean }) => Partial<StatBlock>;
  favonius?: boolean; // 西風シリーズ（無色粒子3個生成）
  description: string;
}

export interface ArtifactSetDef {
  id: string;
  name: string;
  enName: string;
  icon: string;
  twoPiece: Partial<StatBlock>;
  fourPiece?: Partial<StatBlock>;
  fourPieceTeamBuff?: {
    label: string;
    duration: number;
    trigger: "burst" | "skill" | "swirl" | "stellar";
    stats: Partial<StatBlock>;
  };
  description: string;
}

export interface PartySlotConfig {
  charId: string;
  constellation: number; // 0-6
  level: number; // 90
  weaponId: string;
  refinement: number; // 1-5
  artifactSetId: string;
  mains: {
    sands: MainStatType;
    goblet: MainStatType;
    circlet: MainStatType;
  };
}

export const WAIT_COMBO_ID = "__wait__";

export interface RotationStep {
  uid: string;
  slotIndex: number; // 0-3 (waitステップ時は -1 = 出場中キャラのまま待機、0-3 = 指定キャラで待機)
  comboId: string;
  waitSec?: number; // comboId === "__wait__" 時の待機時間(秒)
  waitFrames?: number; // comboId === "__wait__" 時のフレーム指定(60fps)
}

export interface SimSettings {
  standard: CalcStandard; // kqm | lbs
  freeRolls?: number; // 自由ロール総数（初期値 20）
  rotationMode: RotationMode; // spiral | yukai
  rotationCount: number; // 1-4 (spiral) or 1-6 (yukai)
  enemyLevel: number; // 90 or 100
  enemyBaseRes: number; // 10 (%)
  enemyParticlesEnabled: boolean;
  bossMode: boolean; // 凍結無効
  compareSecondHalfOnly: boolean;
}

export interface SavedTeam {
  id: string;
  name: string;
  category?: "mutotsu-mochi" | "mutotsu-nonmochi" | "custom";
  sheetRefDps?: number;
  updatedAt: string;
  slots: PartySlotConfig[];
  rotations: RotationStep[][]; // ローテごとのステップ配列
  mode: RotationMode;
}

export interface ComputedCharStats {
  baseAtk: number;
  baseHp: number;
  baseDef: number;
  atk: number;
  hp: number;
  def: number;
  em: number;
  er: number;
  cr: number;
  cd: number;
  subRolls: Record<SubStatKey, number>;
  dmgBonus: Partial<Record<ElementType | "all" | AttackCategory, number>>;
  flatDmg: Partial<Record<ElementType | "all" | AttackCategory | ReactionType, number>>;
  independentMult: Partial<Record<ElementType | "all" | AttackCategory, number>>;
  talentAdd: Partial<Record<AttackCategory | "all", number>>;
  stellarDmgBonus: number;
  stellarConductDmgBonus: number;
  stellarSwirlDmgBonus: number;
  stellarBaseDmgBonus: number;
  stellarCdBonus: number;
  reactionDmgBonus: Partial<Record<ReactionType, number>>;
  defShred: number;
  resShred: Partial<Record<ElementType | "all", number>>;
}

export interface DamageEventLog {
  time: number;
  rotationIndex: number;
  slotIndex: number;
  charId: string;
  charName: string;
  actionLabel: string;
  hitLabel: string;
  element: ElementType;
  category: AttackCategory;
  reaction?: ReactionType;
  expectedDmg: number;
  minDmg: number;
  maxDmg: number;
  critRate: number;
  critDmg: number;
  atk: number;
  hp: number;
  def: number;
  em: number;
  dmgBonusPct: number;
  resMult: number;
  defMult: number;
  stellarStacks?: number;
  formulaNote: string;
}

export interface AuraSample {
  time: number;
  auras: Partial<Record<ElementType, number>>; // 0 ~ 2.0 U
  stellarConductStacks: number;
  stellarSwirlStacks: number;
}

export interface ReactionEventLog {
  time: number;
  type: ReactionType;
  triggerSlot: number;
  triggerElement: ElementType;
  consumedAura: ElementType;
  detail: string;
}

export interface EnergyPoint {
  time: number;
  energy: number;
  pct: number;
  event?: string;
}

export interface CharEnergySummary {
  slotIndex: number;
  charId: string;
  charName: string;
  energyCost: number;
  requiredEr: number; // %
  particlesGenerated: number;
  flatEnergyGained: number;
  timeline: EnergyPoint[];
}

export interface CharResultSummary {
  slotIndex: number;
  charId: string;
  charName: string;
  element: ElementType;
  totalDpr: number;
  dps: number;
  sharePct: number;
  perRotationDpr: number[];
  perRotationDps: number[];
  requiredEr: number;
  stats: ComputedCharStats;
  damageByCategory: Partial<Record<AttackCategory, number>>;
}

export interface TimelineWarning {
  time: number;
  slotIndex: number;
  message: string;
}

export interface SimulationResult {
  totalDpr: number;
  teamDps: number;
  totalDuration: number;
  perRotationDuration: number[];
  perRotationDpr: number[];
  perRotationDps: number[];
  elementalShare: Partial<Record<ElementType, number>>;
  charSummaries: CharResultSummary[];
  energySummaries: CharEnergySummary[];
  damageLogs: DamageEventLog[];
  auraTimeline: AuraSample[];
  reactionLogs: ReactionEventLog[];
  warnings: TimelineWarning[];
  rotationText: string;
  hasStellarConduct: boolean;
  hasStellarSwirl: boolean;
}
