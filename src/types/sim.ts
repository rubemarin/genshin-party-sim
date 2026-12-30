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
  categoryCr?: Partial<Record<AttackCategory, number>>; // 攻撃種別限定の会心率+% (狼牙など)
  categoryCd?: Partial<Record<AttackCategory, number>>; // 攻撃種別限定の会心ダメ+% (黒蝕など)
  dmgBonus: Partial<Record<ElementType | "all" | AttackCategory, number>>;
  flatDmg?: Partial<Record<ElementType | "all" | AttackCategory | ReactionType, number>>; // 実数ダメージ加算 (閑雲・ヴォジャニーツァ・申鶴・ラウマ・イルーガ等)
  independentMult?: Partial<Record<ElementType | "all" | AttackCategory, number>>; // 独立乗算 (スカーク1.7x・ヌヴィレット1.6x・ファルカ2.2x等)
  talentAdd?: Partial<Record<AttackCategory | "all", number>>; // 天賦倍率加算 (アルレッキーノ命の契約等)
  stellarDmgBonus: number; // 星反応ダメ+%
  stellarConductDmgBonus: number; // 星電導ダメ+%
  stellarSwirlDmgBonus: number; // 星拡散ダメ+%
  stellarBaseDmgBonus: number; // 星反応 基礎ダメージボーナス+%
  stellarCdBonus: number; // 星反応 会心ダメ+%
  elevation?: number; // 月反応・星反応 ダメージ向上+% (独立乗算枠: ×(1 + elevation/100))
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
  /** 可変回数通常攻撃 N(x) の各段定義（配列長 = 通常攻撃の最大段数） */
  normalSequence?: {
    stepDuration: number;
    hits: HitSpec[];
  }[];
  /** D/J/W キャンセル時の直前モーション打ち切り秒数（省略時は最終ヒット発生時刻で自動短縮） */
  cancelDuration?: {
    dash?: number;
    jump?: number;
    walk?: number;
  };
  /** 可変待機フレーム付きコンボ (例: 嘉明 E wait(x) P の x フレームをUIで自由編集) */
  customWaitMeta?: {
    prefix: string;
    suffix: string;
    defaultFrames: number;
    maxFrames?: number;
  };
  /** true の場合、UI のアクションボタン一覧には表示せず、状態自動切替や後方互換の内部定義として扱う */
  hidden?: boolean;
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

export interface WeaponPassiveContext {
  element: ElementType;
  hasStellar: boolean;
  charId?: string;
  partyCharIds?: string[];
  partyElements?: ElementType[];
  hasHexerei?: boolean;
  hasHealer?: boolean;
  hasHpChange?: boolean;
  hasBondOfLife?: boolean;
  hasSelfShield?: boolean;
  isLowHp?: boolean;
  moonsignCount?: number;
  enemyCount?: number;
}

export interface WeaponConvertStatsInput {
  baseAtk: number;
  baseHp: number;
  baseDef: number;
  maxHp: number;
  em: number;
  er: number;
  def: number;
}

export interface WeaponRuntimeState {
  /** 武器固有の任意状態（層数・クールダウン・順番カウンタなど） */
  data: Record<string, unknown>;
}

export interface WeaponActionContext {
  time: number;
  slotIndex: number;
  refinement: number;
  char: CharacterDef;
  slot: PartySlotConfig;
  combo: ComboActionDef;
  partyChars: CharacterDef[];
  partySlots: PartySlotConfig[];
  partyElements: ElementType[];
  hasStellar: boolean;
  hasHexerei: boolean;
  hasHealer: boolean;
  hasHpChange: boolean;
  hasBondOfLife: boolean;
  hasSelfShield: boolean;
  isLowHp: boolean;
  moonsignCount: number;
  hasNightsoul: boolean;
  onFieldSeconds: number;
  rotationMode: RotationMode;
  state: WeaponRuntimeState;
  addBuff: (buff: {
    id: string;
    label: string;
    target: "self" | "party" | "active";
    start: number;
    duration: number;
    stats?: Partial<StatBlock>;
    dynamic?: (ctx: DynamicBuffContext) => Partial<StatBlock>;
  }) => void;
  addFlatEnergy: (amount: number, offsetSec?: number, label?: string) => void;
}

export interface WeaponSwapContext {
  time: number;
  slotIndex: number;
  refinement: number;
  char: CharacterDef;
  state: WeaponRuntimeState;
  expireBuffPrefix: (idPrefix: string, atTime: number) => void;
}

export interface WeaponSwapInContext {
  time: number;
  slotIndex: number;
  refinement: number;
  char: CharacterDef;
  state: WeaponRuntimeState;
  addBuff: (buff: {
    id: string;
    label: string;
    target: "self" | "party" | "active";
    start: number;
    duration: number;
    stats?: Partial<StatBlock>;
    dynamic?: (ctx: DynamicBuffContext) => Partial<StatBlock>;
  }) => void;
}

export interface Vec2 {
  x: number;
  y: number;
}

export type ConstructKind = "moondrift" | "geo" | "field";

export interface FieldConstruct {
  id: string;
  kind: ConstructKind;
  label: string;
  pos: Vec2;
  createdAt: number;
  expiresAt: number;
}

export interface EnemyHpPoint {
  time: number;
  hp: number;
  hpPct: number;
  wave: number;
}

export interface CharHpPoint {
  time: number;
  slotIndex: number;
  hpPct: number;
  shieldHp: number;
  event?: string;
}

export interface CombatFieldSummary {
  playerPos: Vec2;
  enemyPos: Vec2;
  distanceToEnemy: number;
  enemyMaxHp: number;
  enemyFinalHp: number;
  enemyFinalHpPct: number;
  enemyWavesCleared: number;
  timeToKillSec?: number;
  enemyAttackEnabled: boolean;
  totalEnemyAttacks: number;
  dodgedCount: number;
  shieldAbsorbedCount: number;
  damageTakenCount: number;
  perCharDamageTaken: number[];
  perCharFinalHpPct: number[];
  enemyHpTimeline: EnemyHpPoint[];
  charHpTimeline: CharHpPoint[];
}

export interface WeaponHitContext {
  time: number;
  slotIndex: number;
  activeSlot: number;
  isOnField: boolean;
  refinement: number;
  char: CharacterDef;
  slot: PartySlotConfig;
  hit: HitSpec;
  stats: ComputedCharStats;
  /** 命中前の敵オーラ判定（例: 匣中龍吟の炎/雷付着チェック） */
  hasAura: (el: ElementType) => boolean;
  /** このヒットで発生した反応（存在する場合） */
  reaction?: ReactionType;
  /** このヒットが星反応を起こした、または星反応扱いダメージか */
  isStellarEvent: boolean;
  /** このヒットが星電導反応を起こした、または星電導扱いダメージか */
  isStellarConductEvent: boolean;
  /** このヒットが星拡散反応を起こした、または星拡散扱いダメージか */
  isStellarSwirlEvent: boolean;
  /** このヒットが月感電反応を起こした、または月感電扱いダメージか */
  isLunarChargedEvent: boolean;
  /** このヒットが月開花反応を起こした、または月開花扱いダメージか */
  isLunarBloomEvent: boolean;
  /** このヒットが何らかの月反応を起こした、または月反応扱いダメージか */
  isLunarEvent: boolean;
  /** 現在敵が燃焼状態にあるか（ルミドゥースの挽歌等） */
  isBurning: boolean;
  /** 装備者が直近で爆発を消費済み（エネルギー < 100% 状態）か */
  isEnergyBelowMax: boolean;
  /** 装備者のエネルギーが実質0（コスト0キャラまたは爆発直後）か */
  isEnergyZero: boolean;
  /** 装備者の現在時刻までの累計フィールド滞在秒数（螭龍の剣・千烈の日輪など） */
  onFieldSeconds: number;
  /** 装備者の今回の連続出場秒数（四風原典・古祠の瓏など、退場で0にリセット） */
  currentStaySeconds: number;
  /** 装備者が今回登場する直前の待機秒数（古祠の瓏の5s待機判定用） */
  lastOffFieldSeconds: number;
  partyChars: CharacterDef[];
  partyElements: ElementType[];
  hasStellar: boolean;
  hasHexerei: boolean;
  hasHealer: boolean;
  hasHpChange: boolean;
  hasBondOfLife: boolean;
  hasSelfShield: boolean;
  isLowHp: boolean;
  moonsignCount: number;
  hasNightsoul: boolean;
  rotationMode: RotationMode;
  state: WeaponRuntimeState;
  /** 戦闘フィールド物理状態（位置座標・敵HP・被弾・シールド・実HP%） */
  playerPos: Vec2;
  enemyPos: Vec2;
  distanceToEnemy: number;
  arrowFlightSec: number;
  enemyHpPct: number;
  charHpPct: number;
  hasActiveShield: boolean;
  damageTakenCount: number;
  lastDamageTakenAt: number;
  lastHpChangeAt: number;
  hasConstructWithin: (kind: ConstructKind, maxDist: number) => boolean;
  spawnConstruct: (kind: ConstructKind, pos: Vec2, duration: number, label?: string) => void;
  addDynamicBuff: (buff: {
    id: string;
    label: string;
    target: "self" | "party" | "active";
    start: number;
    duration: number;
    stats?: Partial<StatBlock>;
    dynamic?: (ctx: DynamicBuffContext) => Partial<StatBlock>;
  }) => void;
  addFlatEnergy: (amount: number, offsetSec?: number, label?: string) => void;
}

export interface WeaponPartyActionContext {
  time: number;
  ownerSlot: number;
  actorSlot: number;
  refinement: number;
  ownerChar: CharacterDef;
  actorChar: CharacterDef;
  combo: ComboActionDef;
  partyChars: CharacterDef[];
  partySlots: PartySlotConfig[];
  hasHealer: boolean;
  state: WeaponRuntimeState;
  addBuff: (buff: {
    id: string;
    label: string;
    target: "self" | "party" | "active";
    start: number;
    duration: number;
    stats?: Partial<StatBlock>;
    dynamic?: (ctx: DynamicBuffContext) => Partial<StatBlock>;
  }) => void;
}

export interface WeaponPartyHitContext {
  time: number;
  ownerSlot: number;
  actorSlot: number;
  activeSlot: number;
  refinement: number;
  ownerChar: CharacterDef;
  actorChar: CharacterDef;
  hit: HitSpec;
  reaction?: ReactionType;
  transformative?: ReactionType;
  isLunarCrystallize: boolean;
  isLunarBloom: boolean;
  isLunarCharged: boolean;
  isStellarSwirl: boolean;
  state: WeaponRuntimeState;
  playerPos: Vec2;
  enemyPos: Vec2;
  distanceToEnemy: number;
  enemyHpPct: number;
  hasConstructWithin: (kind: ConstructKind, maxDist: number) => boolean;
  spawnConstruct: (kind: ConstructKind, pos: Vec2, duration: number, label?: string) => void;
  addDynamicBuff: (buff: {
    id: string;
    label: string;
    target: "self" | "party" | "active";
    start: number;
    duration: number;
    stats?: Partial<StatBlock>;
    dynamic?: (ctx: DynamicBuffContext) => Partial<StatBlock>;
  }) => void;
}

export interface WeaponHitResult {
  /** このヒットのみに適用する追加ステータス（例: 匣中龍吟、霧切の巴紋、狼牙など） */
  bonusStats?: Partial<StatBlock>;
  /** 命中時に発生する追加攻撃ヒット（例: 天空の刃の攻撃力20〜40%物理追加ダメージ） */
  procHit?: Omit<HitSpec, "offset">;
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
  /** 精錬 R1〜R5 の常時パッシブステータス */
  passiveStats?: (refinement: number, ctx: WeaponPassiveContext) => Partial<StatBlock>;
  /** 精錬 R1〜R5 のステータス変換パッシブ（護摩HP→ATK・草薙ER→ATK%・赤砂EM→ATK等、聖遺物・固有天賦合算後に評価） */
  convertStats?: (
    refinement: number,
    stats: WeaponConvertStatsInput,
    ctx: WeaponPassiveContext,
  ) => Partial<StatBlock>;
  /** 精錬 R1〜R5 の常時チームバフ（サポート餅武器・終焉・蒼古・祭星者・鶴鳴・シンフォニスト等） */
  teamBuff?: (refinement: number, ctx: WeaponPassiveContext) => Partial<StatBlock>;
  /** アクション発動時の条件付きフック（スキル/爆発/通常アクション実行時） */
  onAction?: (ctx: WeaponActionContext) => void;
  /** 装備者がフィールドから退場した時のフック（蝶の羽化の順番リセット・災憾解除等） */
  onSwapOut?: (ctx: WeaponSwapContext) => void;
  /** 装備者がフィールドへ登場した時のフック（流浪楽章の登場時10s/30s CD等） */
  onSwapIn?: (ctx: WeaponSwapInContext) => void;
  /** パーティ内の任意キャラ（自身含む）がアクションを実行した時のフック（タイダル・シャドー等） */
  onPartyAction?: (ctx: WeaponPartyActionContext) => void;
  /** パーティ内の任意キャラ（自身含む）がヒット・反応を起こした時のフック（山の王の長牙・裁断等） */
  onPartyHit?: (ctx: WeaponPartyHitContext) => void;
  /** ヒット命中時の条件判定フック（リアルタイムのオーラ/反応/層数/エネ状態を参照） */
  onHit?: (ctx: WeaponHitContext) => WeaponHitResult | void;
  favonius?: boolean; // 西風シリーズ（無色粒子3個生成）
  description: string;
}

export interface ArtifactPassiveContext extends WeaponPassiveContext {
  weaponType: WeaponCategory;
  isHexereiChar: boolean;
  hasNightsoul: boolean;
}

export interface ArtifactActionContext {
  time: number;
  slotIndex: number;
  char: CharacterDef;
  slot: PartySlotConfig;
  combo: ComboActionDef;
  partyChars: CharacterDef[];
  partySlots: PartySlotConfig[];
  partyElements: ElementType[];
  hasStellar: boolean;
  hasHexerei: boolean;
  isHexereiChar: boolean;
  hasHealer: boolean;
  hasHpChange: boolean;
  hasBondOfLife: boolean;
  hasSelfShield: boolean;
  isLowHp: boolean;
  moonsignCount: number;
  hasNightsoul: boolean;
  onFieldSeconds: number;
  rotationMode: RotationMode;
  state: WeaponRuntimeState;
  addBuff: (buff: {
    id: string;
    label: string;
    target: "self" | "party" | "active";
    start: number;
    duration: number;
    stats?: Partial<StatBlock>;
    dynamic?: (ctx: DynamicBuffContext) => Partial<StatBlock>;
  }) => void;
  addFlatEnergy: (amount: number, offsetSec?: number, label?: string) => void;
}

export interface ArtifactHitContext extends Omit<WeaponHitContext, "refinement"> {
  weaponType: WeaponCategory;
  isHexereiChar: boolean;
  activeChar: CharacterDef;
  /** 命中前の敵オーラ判定（氷風4の1発目無付着判定・悠久の磐岩の結晶元素判定など） */
  hasPreAura: (el: ElementType) => boolean;
  transformative?: ReactionType;
  swirlElement?: ElementType;
  extraSwirlElement?: ElementType;
  isFrozen: boolean;
  hasSuperconductOrStellarConduct: boolean;
  actionState: WeaponRuntimeState;
}

export interface ArtifactPartyHitContext extends Omit<WeaponPartyHitContext, "refinement"> {
  isOwnerOnField: boolean;
  moonsignCount: number;
  hasHexerei: boolean;
  isHexereiChar: boolean;
}

export interface ArtifactRotationEnergyContext {
  char: CharacterDef;
  slotIndex: number;
  rotStart: number;
  rotDur: number;
  natlanCount: number;
  nightsoulInterval: number;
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
  /** 装備者・パーティ条件に応じた常時パッシブステータス（2セット/4セット条件付き効果） */
  passiveStats?: (ctx: ArtifactPassiveContext) => Partial<StatBlock>;
  /** ステータス変換パッシブ（絶縁の旗印4セット ER→爆発ダメ等） */
  convertStats?: (
    stats: WeaponConvertStatsInput,
    ctx: ArtifactPassiveContext,
  ) => Partial<StatBlock>;
  /** アクション発動時の条件付きフック */
  onAction?: (ctx: ArtifactActionContext) => void;
  /** ヒット命中時の条件判定フック */
  onHit?: (ctx: ArtifactHitContext) => WeaponHitResult | void;
  /** パーティ内の任意キャラ（自身含む）がヒット・反応を起こした時のフック（天穹の顕現せし夜等） */
  onPartyHit?: (ctx: ArtifactPartyHitContext) => void;
  /** ローテーション単位のエネルギー回復（絵巻2セット等） */
  onRotationEnergy?: (
    ctx: ArtifactRotationEnergyContext,
  ) => { time: number; amount: number; label: string } | null;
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
export const DASH_COMBO_ID = "__dash__";
export const JUMP_COMBO_ID = "__jump__";
export const WALK_COMBO_ID = "__walk__";

export const MOVE_CANCEL_META: Record<
  string,
  { shortLabel: string; name: string; duration: number; frames: number; cancelKey: "dash" | "jump" | "walk" }
> = {
  [DASH_COMBO_ID]: { shortLabel: "D", name: "ダッシュ (攻撃後キャンセル)", duration: 20 / 60, frames: 20, cancelKey: "dash" },
  [JUMP_COMBO_ID]: { shortLabel: "J", name: "ジャンプ (攻撃後キャンセル)", duration: 30 / 60, frames: 30, cancelKey: "jump" },
  [WALK_COMBO_ID]: { shortLabel: "W", name: "歩き (攻撃後キャンセル・コンボリセット)", duration: 6 / 60, frames: 6, cancelKey: "walk" },
};

export interface RotationStep {
  uid: string;
  slotIndex: number; // 0-3 (waitステップ時は -1 = 出場中キャラのまま待機、0-3 = 指定キャラで待機)
  comboId: string;
  waitSec?: number; // comboId === "__wait__" 時の待機時間(秒)
  waitFrames?: number; // comboId === "__wait__" 時のフレーム指定(60fps)
  normalCount?: number; // normalSequence 持ちコンボ N(x) の攻撃回数 x（1〜最大段数）
  normalFollowUp?: "c" | "d" | "cd"; // N(x) に連続する重撃(C)・ダッシュ(d)・重撃ダッシュ(Cd)を1括りにする指定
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
  /** メインステータス（時計・杯・冠）を必要ERと実戦バフ込みで自動最適化するか（デフォルトtrue） */
  autoOptimizeMains?: boolean;
  /** 2D位置座標（メートル） */
  playerPos?: Vec2;
  enemyPos?: Vec2;
  /** 敵HP設定（0で無限HP、未指定時は3,000,000） */
  enemyMaxHp?: number;
  /** 敵HPが0になったら次ウェーブとしてリスポーンするか（デフォルトtrue） */
  enemyRespawnOnDeath?: boolean;
  /** 敵の攻撃・被弾シミュレーションを有効化するか（デフォルトfalse） */
  enemyAttackEnabled?: boolean;
  /** 敵の攻撃間隔(秒)（デフォルト5.0秒） */
  enemyAttackInterval?: number;
  /** 敵1撃あたりの基礎ダメージ（デフォルト3000） */
  enemyAttackDamage?: number;
  /** 回避率 0〜100 (%)（デフォルト50%） */
  dodgeRate?: number;
  /** 開幕キャラHP割合 1〜100 (%)（デフォルト100%） */
  initialHpPct?: number;
}

export interface SavedTeam {
  id: string;
  name: string;
  category?: "mutotsu-mochi" | "mutotsu-nonmochi" | "newver-8gold" | "newver-4gold" | "custom";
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
  categoryCr: Partial<Record<AttackCategory, number>>;
  categoryCd: Partial<Record<AttackCategory, number>>;
  subRolls: Record<SubStatKey, number>;
  resolvedMains?: {
    sands: MainStatType;
    goblet: MainStatType;
    circlet: MainStatType;
  };
  dmgBonus: Partial<Record<ElementType | "all" | AttackCategory, number>>;
  flatDmg: Partial<Record<ElementType | "all" | AttackCategory | ReactionType, number>>;
  independentMult: Partial<Record<ElementType | "all" | AttackCategory, number>>;
  talentAdd: Partial<Record<AttackCategory | "all", number>>;
  stellarDmgBonus: number;
  stellarConductDmgBonus: number;
  stellarSwirlDmgBonus: number;
  stellarBaseDmgBonus: number;
  stellarCdBonus: number;
  elevation?: number;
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
  resolvedMains: {
    sands: MainStatType;
    goblet: MainStatType;
    circlet: MainStatType;
  };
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
  combatSummary: CombatFieldSummary;
}
