import type {
  AttackCategory,
  CharHpPoint,
  CombatFieldSummary,
  ConstructKind,
  EnemyHpPoint,
  FieldConstruct,
  SimSettings,
  Vec2,
} from "../types/sim";

export const DEFAULT_PLAYER_POS: Vec2 = { x: 0, y: 0 };
/** 標準戦闘距離 8.0m（弾弓0.3s圏内・アモス中距離・月籠16m圏内） */
export const DEFAULT_ENEMY_POS: Vec2 = { x: 0, y: 8.0 };
export const DEFAULT_ENEMY_MAX_HP = 3_000_000;
export const DEFAULT_ENEMY_ATTACK_INTERVAL = 5.0;
export const DEFAULT_ENEMY_ATTACK_DAMAGE = 3000;
export const DEFAULT_DODGE_RATE = 50;

export function distance2D(a: Vec2, b: Vec2): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

/**
 * 距離と攻撃種別から弓矢の飛行時間(秒)を算出する。
 * - 通常矢: 60 m/s
 * - 重撃矢: 35 m/s（甘雨の霜華の矢は着弾後開花遅延 +0.30s を加算）
 */
export function calcArrowFlightSec(
  distanceMeters: number,
  category: AttackCategory,
  charId: string,
): number {
  const dist = Math.max(0, distanceMeters);
  if (category === "charged") {
    const baseFlight = dist / 35;
    return charId === "ganyu" ? baseFlight + 0.3 : baseFlight;
  }
  if (category === "normal") {
    return dist / 60;
  }
  return 0;
}

interface ActiveShield {
  hp: number;
  expiresAt: number;
  label: string;
}

/**
 * シミュレーション中の2D位置座標・設置物・敵HP・被弾/シールド/キャラHPをリアルタイム管理するエンジン
 */
export class CombatFieldEngine {
  readonly playerPos: Vec2;
  readonly enemyPos: Vec2;
  readonly distanceToEnemy: number;
  readonly enemyMaxHp: number;
  readonly enemyRespawnOnDeath: boolean;
  readonly enemyAttackEnabled: boolean;
  readonly enemyAttackInterval: number;
  readonly enemyAttackDamage: number;
  readonly dodgeRate: number;

  private enemyCurrentHp: number;
  private enemyWave = 1;
  private enemyWavesCleared = 0;
  private timeToKillSec: number | undefined;
  private readonly enemyHpTimeline: EnemyHpPoint[] = [];

  private readonly maxHps: number[];
  private readonly currentHps: number[];
  private readonly damageTakenCounts: number[];
  private readonly lastDamageTakenAt: number[];
  private lastPartyHpChangeAt = -99;
  private readonly charHpTimeline: CharHpPoint[] = [];

  private activeShield: ActiveShield | null = null;
  private nextEnemyAttackAt: number;
  private totalEnemyAttacks = 0;
  private dodgedCount = 0;
  private shieldAbsorbedCount = 0;
  private totalDamageTaken = 0;
  private dodgeAccumulator = 0;

  private constructs: FieldConstruct[] = [];
  private constructSeq = 0;
  private onHpDeltaCb: ((time: number, deltaPct: number) => void) | null = null;

  /** パーティHP増減(%単位・オーバーヒール除外)の通知コールバックを登録 */
  setOnHpDelta(cb: ((time: number, deltaPct: number) => void) | null): void {
    this.onHpDeltaCb = cb;
  }

  constructor(settings: SimSettings, charMaxHps: number[]) {
    this.playerPos = settings.playerPos ? { ...settings.playerPos } : { ...DEFAULT_PLAYER_POS };
    this.enemyPos = settings.enemyPos ? { ...settings.enemyPos } : { ...DEFAULT_ENEMY_POS };
    this.distanceToEnemy = distance2D(this.playerPos, this.enemyPos);

    this.enemyMaxHp = settings.enemyMaxHp ?? DEFAULT_ENEMY_MAX_HP;
    this.enemyRespawnOnDeath = settings.enemyRespawnOnDeath ?? true;
    this.enemyCurrentHp = this.enemyMaxHp;

    this.enemyAttackEnabled = settings.enemyAttackEnabled ?? false;
    this.enemyAttackInterval = Math.max(0.5, settings.enemyAttackInterval ?? DEFAULT_ENEMY_ATTACK_INTERVAL);
    this.enemyAttackDamage = Math.max(0, settings.enemyAttackDamage ?? DEFAULT_ENEMY_ATTACK_DAMAGE);
    this.dodgeRate = Math.max(0, Math.min(100, settings.dodgeRate ?? DEFAULT_DODGE_RATE));
    this.nextEnemyAttackAt = this.enemyAttackInterval;

    const initPct = Math.max(1, Math.min(100, settings.initialHpPct ?? 100));
    this.maxHps = charMaxHps.map((hp) => Math.max(1, hp));
    this.currentHps = this.maxHps.map((hp) => (hp * initPct) / 100);
    this.damageTakenCounts = charMaxHps.map(() => 0);
    this.lastDamageTakenAt = charMaxHps.map(() => -99);

    if (this.enemyMaxHp > 0) {
      this.enemyHpTimeline.push({ time: 0, hp: this.enemyCurrentHp, hpPct: 100, wave: 1 });
    }
    for (let i = 0; i < this.maxHps.length; i++) {
      this.charHpTimeline.push({
        time: 0,
        slotIndex: i,
        hpPct: initPct,
        shieldHp: 0,
        event: "開始",
      });
    }
  }

  /** 設置物（月籠・岩創造物・フィールド等）を配置 */
  spawnConstruct(kind: ConstructKind, pos: Vec2, time: number, duration: number, label?: string): void {
    this.constructSeq++;
    this.constructs.push({
      id: `${kind}:${this.constructSeq}`,
      kind,
      label: label ?? kind,
      pos: { ...pos },
      createdAt: time,
      expiresAt: time + duration,
    });
    // 期限切れを整理
    this.constructs = this.constructs.filter((c) => c.expiresAt >= time);
  }

  /** プレイヤー位置から指定距離以内に有効な設置物が存在するか */
  hasConstructWithin(kind: ConstructKind, maxDist: number, time: number): boolean {
    for (const c of this.constructs) {
      if (c.kind !== kind) continue;
      if (time < c.createdAt || time > c.expiresAt) continue;
      if (distance2D(this.playerPos, c.pos) <= maxDist) {
        return true;
      }
    }
    return false;
  }

  /** 現在の敵残HP% (無限HP時は100%) */
  getEnemyHpPct(): number {
    if (this.enemyMaxHp <= 0) return 100;
    return Math.max(0, Math.min(100, (this.enemyCurrentHp / this.enemyMaxHp) * 100));
  }

  /** 敵へダメージを適用し、HP減算・討伐・ウェーブ遷移を更新 */
  applyDamageToEnemy(time: number, dmg: number): void {
    if (this.enemyMaxHp <= 0 || dmg <= 0) return;
    this.enemyCurrentHp = Math.max(0, this.enemyCurrentHp - dmg);
    const pct = this.getEnemyHpPct();
    this.enemyHpTimeline.push({
      time,
      hp: this.enemyCurrentHp,
      hpPct: pct,
      wave: this.enemyWave,
    });

    if (this.enemyCurrentHp <= 0) {
      if (this.timeToKillSec === undefined) {
        this.timeToKillSec = time;
      }
      this.enemyWavesCleared++;
      if (this.enemyRespawnOnDeath) {
        this.enemyWave++;
        this.enemyCurrentHp = this.enemyMaxHp;
        this.enemyHpTimeline.push({
          time: time + 0.001,
          hp: this.enemyCurrentHp,
          hpPct: 100,
          wave: this.enemyWave,
        });
      }
    }
  }

  /** シールドを付与（強いシールドが優先して上書き） */
  addShield(time: number, shieldHp: number, duration: number, label: string): void {
    if (shieldHp <= 0 || duration <= 0) return;
    const curRemaining = this.getActiveShieldHp(time);
    if (shieldHp >= curRemaining) {
      this.activeShield = {
        hp: shieldHp,
        expiresAt: time + duration,
        label,
      };
    }
  }

  getActiveShieldHp(time: number): number {
    if (!this.activeShield) return 0;
    if (time > this.activeShield.expiresAt || this.activeShield.hp <= 0) {
      this.activeShield = null;
      return 0;
    }
    return this.activeShield.hp;
  }

  hasActiveShield(time: number): boolean {
    return this.getActiveShieldHp(time) > 0;
  }

  /** 回復を適用（targetSlot < 0 でパーティ全員） */
  applyHeal(time: number, targetSlot: number, amount: number, label?: string): void {
    if (amount <= 0) return;
    const targets = targetSlot < 0
      ? this.maxHps.map((_, idx) => idx)
      : targetSlot < this.maxHps.length
        ? [targetSlot]
        : [];
    let changed = false;
    for (const idx of targets) {
      const prev = this.currentHps[idx];
      const next = Math.min(this.maxHps[idx], prev + amount);
      if (next > prev + 0.5) {
        this.currentHps[idx] = next;
        changed = true;
        if (this.onHpDeltaCb && this.maxHps[idx] > 0) {
          this.onHpDeltaCb(time, ((next - prev) / this.maxHps[idx]) * 100);
        }
        this.charHpTimeline.push({
          time,
          slotIndex: idx,
          hpPct: this.getCharHpPct(idx),
          shieldHp: this.getActiveShieldHp(time),
          event: label ?? "回復",
        });
      }
    }
    if (changed) {
      this.lastPartyHpChangeAt = time;
    }
  }

  /** 自傷によるHP減少（最低HP%まで減少、被弾カウントには含めない） */
  applySelfDrain(time: number, targetSlot: number, drainPctOfMax: number, minHpPct = 50, label?: string): void {
    const targets = targetSlot < 0
      ? this.maxHps.map((_, idx) => idx)
      : targetSlot < this.maxHps.length
        ? [targetSlot]
        : [];
    let changed = false;
    for (const idx of targets) {
      const prev = this.currentHps[idx];
      const floorHp = (this.maxHps[idx] * minHpPct) / 100;
      const next = Math.max(floorHp, prev - (this.maxHps[idx] * drainPctOfMax) / 100);
      if (next < prev - 0.5) {
        this.currentHps[idx] = next;
        changed = true;
        if (this.onHpDeltaCb && this.maxHps[idx] > 0) {
          this.onHpDeltaCb(time, ((prev - next) / this.maxHps[idx]) * 100);
        }
        this.charHpTimeline.push({
          time,
          slotIndex: idx,
          hpPct: this.getCharHpPct(idx),
          shieldHp: this.getActiveShieldHp(time),
          event: label ?? "自傷",
        });
      }
    }
    if (changed) {
      this.lastPartyHpChangeAt = time;
    }
  }

  /** 指定時刻までに発生する敵の定期攻撃を処理 */
  advanceEnemyAttacksTo(time: number, getActiveSlotAt: (t: number) => number): void {
    if (!this.enemyAttackEnabled || this.enemyAttackDamage <= 0) return;

    while (this.nextEnemyAttackAt <= time + 0.0001) {
      const atkTime = this.nextEnemyAttackAt;
      this.nextEnemyAttackAt += this.enemyAttackInterval;
      this.totalEnemyAttacks++;

      // 決定論的な回避判定（再現性を維持）
      this.dodgeAccumulator += this.dodgeRate;
      if (this.dodgeAccumulator >= 100) {
        this.dodgeAccumulator -= 100;
        this.dodgedCount++;
        continue;
      }

      const activeSlot = getActiveSlotAt(atkTime);
      if (activeSlot < 0 || activeSlot >= this.maxHps.length) continue;

      let remainingDmg = this.enemyAttackDamage;
      const shieldHp = this.getActiveShieldHp(atkTime);
      if (shieldHp > 0 && this.activeShield) {
        if (shieldHp >= remainingDmg) {
          this.activeShield.hp -= remainingDmg;
          this.shieldAbsorbedCount++;
          this.charHpTimeline.push({
            time: atkTime,
            slotIndex: activeSlot,
            hpPct: this.getCharHpPct(activeSlot),
            shieldHp: this.activeShield.hp,
            event: `シールド吸収(${this.activeShield.label})`,
          });
          continue;
        } else {
          remainingDmg -= shieldHp;
          this.activeShield = null;
        }
      }

      // シールド貫通または無シールド被弾
      const prevHp = this.currentHps[activeSlot];
      const nextHp = Math.max(1, prevHp - remainingDmg);
      this.currentHps[activeSlot] = nextHp;
      if (this.onHpDeltaCb && this.maxHps[activeSlot] > 0 && prevHp > nextHp) {
        this.onHpDeltaCb(atkTime, ((prevHp - nextHp) / this.maxHps[activeSlot]) * 100);
      }
      this.damageTakenCounts[activeSlot]++;
      this.totalDamageTaken++;
      this.lastDamageTakenAt[activeSlot] = atkTime;
      this.lastPartyHpChangeAt = atkTime;
      this.charHpTimeline.push({
        time: atkTime,
        slotIndex: activeSlot,
        hpPct: this.getCharHpPct(activeSlot),
        shieldHp: 0,
        event: `被弾(-${Math.round(remainingDmg)})`,
      });
    }
  }

  getCharHpPct(slotIndex: number): number {
    if (slotIndex < 0 || slotIndex >= this.maxHps.length) return 100;
    return Math.max(0, Math.min(100, (this.currentHps[slotIndex] / this.maxHps[slotIndex]) * 100));
  }

  getDamageTakenCount(slotIndex: number): number {
    return this.damageTakenCounts[slotIndex] ?? 0;
  }

  getLastDamageTakenAt(slotIndex: number): number {
    return this.lastDamageTakenAt[slotIndex] ?? -99;
  }

  getLastPartyHpChangeAt(): number {
    return this.lastPartyHpChangeAt;
  }

  buildSummary(): CombatFieldSummary {
    return {
      playerPos: { ...this.playerPos },
      enemyPos: { ...this.enemyPos },
      distanceToEnemy: this.distanceToEnemy,
      enemyMaxHp: this.enemyMaxHp,
      enemyFinalHp: this.enemyCurrentHp,
      enemyFinalHpPct: this.getEnemyHpPct(),
      enemyWavesCleared: this.enemyWavesCleared,
      timeToKillSec: this.timeToKillSec,
      enemyAttackEnabled: this.enemyAttackEnabled,
      totalEnemyAttacks: this.totalEnemyAttacks,
      dodgedCount: this.dodgedCount,
      shieldAbsorbedCount: this.shieldAbsorbedCount,
      damageTakenCount: this.totalDamageTaken,
      perCharDamageTaken: [...this.damageTakenCounts],
      perCharFinalHpPct: this.maxHps.map((_, idx) => this.getCharHpPct(idx)),
      enemyHpTimeline: this.enemyHpTimeline,
      charHpTimeline: this.charHpTimeline,
    };
  }
}
