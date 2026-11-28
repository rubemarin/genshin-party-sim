import { AuraEngine } from "./aura";
import { computeHitDamage } from "./damage";
import { computePartyEnergy, type EnergyTimelineEvent } from "./energy";
import {
  createEmptyStatBlock,
  mergeStatBlock,
  optimizeSubstats,
} from "./stats";
import { WAIT_COMBO_ID } from "../types/sim";
import type {
  ArtifactSetDef,
  AttackCategory,
  BuffSpec,
  CharacterDef,
  CharResultSummary,
  ComboActionDef,
  ComputedCharStats,
  DamageEventLog,
  ElementType,
  HitSpec,
  PartySlotConfig,
  RotationStep,
  SimSettings,
  SimulationResult,
  StatBlock,
  TimelineWarning,
  WeaponDef,
} from "../types/sim";

interface ScheduledHit {
  time: number;
  rotationIndex: number;
  slotIndex: number;
  activeSlot: number;
  actionLabel: string;
  hit: HitSpec;
}

interface ActiveTimelineBuff {
  id: string;
  sourceSlot: number;
  target: "self" | "party" | "active";
  start: number;
  end: number;
  spec: BuffSpec;
}

export interface SimulationInput {
  slots: PartySlotConfig[];
  rotations: RotationStep[][];
  settings: SimSettings;
  getChar: (id: string) => CharacterDef;
  getWeapon: (id: string) => WeaponDef;
  getArtifact: (id: string) => ArtifactSetDef;
}

function getCharCombos(char: CharacterDef, cons: number): ComboActionDef[] {
  return char.getCombos ? char.getCombos(cons) : char.combos;
}

/**
 * 4人パーティ・複数ローテのタイムラインシミュレーションを実行する
 */
export function runSimulation(input: SimulationInput): SimulationResult {
  const { slots, rotations, settings, getChar, getWeapon, getArtifact } = input;

  const chars = slots.map((s) => getChar(s.charId));
  const weapons = slots.map((s) => getWeapon(s.weaponId));
  const artifacts = slots.map((s) => getArtifact(s.artifactSetId));
  const partyElements = chars.map((c) => c.element);

  const hasCryo = partyElements.includes("cryo");
  const hasElectro = partyElements.includes("electro");
  const hasAnemo = partyElements.includes("anemo");

  const hasStellarConduct =
    hasCryo && hasElectro && chars.some((c) => c.enablesStellarConduct);
  const hasStellarSwirl =
    hasCryo && hasAnemo && chars.some((c) => c.enablesStellarSwirl);

  const activeRotations = rotations.slice(0, settings.rotationCount);

  // =========================================================================
  // Pass 1: タイムライン展開（CTチェック・自動待機・オフフィールド・粒子収集）
  // =========================================================================
  const scheduledHits: ScheduledHit[] = [];
  const scheduledBuffs: ActiveTimelineBuff[] = [];
  const energyEvents: EnergyTimelineEvent[] = [];
  const warnings: TimelineWarning[] = [];

  const cdReadyAt = new Map<string, number>(); // `${slotIndex}:${cdGroup}` -> readyTime
  const favoniusReadyAt = new Map<number, number>(); // slotIndex -> readyTime
  const silverdawnReadyAt = new Map<number, number>(); // slotIndex -> readyTime (15s CD)
  const offFieldEndMap = new Map<string, ScheduledHit[]>(); // 同IDオフフィールド上書き用
  const activeSegments: { start: number; end: number; slotIndex: number }[] = [];

  const SWAP_DELAY = 8 / 60; // KQMsim 標準 swap_delay=8 (8F = 0.133s)
  const SWAP_CD = 1.0; // 原神 / kqmsim 公式 キャラ切替クールタイム (60F = 1.00s)

  let currentTime = 0;
  let lastActiveSlot = -1;
  let lastSwapAt = -99;
  const perRotationDuration: number[] = [];
  const rotationTextParts: string[] = [];

  for (let rIdx = 0; rIdx < activeRotations.length; rIdx++) {
    const rotStart = currentTime;
    const steps = activeRotations[rIdx] ?? [];
    const rotStepLabels: string[] = [];
    let currentGroupSlot = -1;
    let currentGroupActions: string[] = [];

    const flushGroupLabel = () => {
      if (currentGroupSlot >= 0 && currentGroupActions.length > 0) {
        rotStepLabels.push(
          `${chars[currentGroupSlot].name} ${currentGroupActions.join("→")}`,
        );
      }
      currentGroupSlot = -1;
      currentGroupActions = [];
    };

    for (const step of steps) {
      const slotIdx = step.slotIndex;

      // 待機アクション wait() の処理（秒 / フレーム指定対応・オーラ減衰・追撃・CD消化・粒子受取を反映）
      if (step.comboId === WAIT_COMBO_ID) {
        const waitDur = Math.max(
          0,
          step.waitFrames != null
            ? step.waitFrames / 60
            : (step.waitSec ?? 0.5),
        );
        const waitLabel =
          step.waitFrames != null
            ? `wait(${step.waitFrames}f)`
            : `wait(${Number(waitDur.toFixed(2))}s)`;

        if (slotIdx >= 0 && slotIdx < slots.length) {
          if (currentGroupSlot !== slotIdx) {
            flushGroupLabel();
            currentGroupSlot = slotIdx;
          }
          currentGroupActions.push(waitLabel);

          if (lastActiveSlot >= 0 && lastActiveSlot !== slotIdx) {
            const swapReadyAt = lastSwapAt + SWAP_CD;
            if (swapReadyAt > currentTime + 0.005) {
              currentTime = swapReadyAt;
            }
            const prevWeapon = weapons[lastActiveSlot];
            if (prevWeapon.id === "thrillingtalesofdragonslayers") {
              const ttdsKey = `ttds:${lastActiveSlot}`;
              const ttdsReady = cdReadyAt.get(ttdsKey) ?? -99;
              if (currentTime >= ttdsReady) {
                cdReadyAt.set(ttdsKey, currentTime + 20);
                const r = Math.max(1, Math.min(5, slots[lastActiveSlot].refinement));
                const atkPct = 24 + (r - 1) * 6;
                scheduledBuffs.push({
                  id: `ttds:${lastActiveSlot}:${slotIdx}:${currentTime.toFixed(2)}`,
                  sourceSlot: slotIdx,
                  target: "self",
                  start: currentTime,
                  end: currentTime + 10.5,
                  spec: {
                    id: "ttds-atk",
                    label: `龍殺しの英傑譚 (攻撃力+${atkPct}%)`,
                    target: "self",
                    startOffset: 0,
                    duration: 10.5,
                    stats: { atkPct },
                  },
                });
              }
            }
            currentTime += SWAP_DELAY;
            lastSwapAt = currentTime;
          } else if (lastActiveSlot < 0) {
            lastSwapAt = -99;
          }
          lastActiveSlot = slotIdx;
        } else {
          if (currentGroupSlot >= 0) {
            currentGroupActions.push(waitLabel);
          } else {
            rotStepLabels.push(waitLabel);
          }
        }

        const activeSlotDuringWait =
          slotIdx >= 0 && slotIdx < slots.length ? slotIdx : lastActiveSlot;
        if (waitDur > 0) {
          if (activeSlotDuringWait >= 0) {
            activeSegments.push({
              start: currentTime,
              end: currentTime + waitDur,
              slotIndex: activeSlotDuringWait,
            });
          }
          currentTime += waitDur;
        }
        continue;
      }

      if (slotIdx < 0 || slotIdx >= slots.length) continue;
      const char = chars[slotIdx];
      const slot = slots[slotIdx];
      const weapon = weapons[slotIdx];
      const artifact = artifacts[slotIdx];
      const combos = getCharCombos(char, slot.constellation);
      const combo = combos.find((c) => c.id === step.comboId);
      if (!combo) continue;

      if (currentGroupSlot !== slotIdx) {
        flushGroupLabel();
        currentGroupSlot = slotIdx;
      }
      currentGroupActions.push(combo.shortLabel);

      // キャラチェンジ時間反映（Swap CD 1.00秒チェック + 切替ディレイ 8f）
      if (lastActiveSlot >= 0 && lastActiveSlot !== slotIdx) {
        const swapReadyAt = lastSwapAt + SWAP_CD;
        if (swapReadyAt > currentTime + 0.005) {
          currentTime = swapReadyAt;
        }
        // 龍殺しの英傑譚: 装備キャラから別キャラへ切り替えた際、切替先キャラの攻撃力+24〜48% (10s, CD20s)
        const prevWeapon = weapons[lastActiveSlot];
        if (prevWeapon.id === "thrillingtalesofdragonslayers") {
          const ttdsKey = `ttds:${lastActiveSlot}`;
          const ttdsReady = cdReadyAt.get(ttdsKey) ?? -99;
          if (currentTime >= ttdsReady) {
            cdReadyAt.set(ttdsKey, currentTime + 20);
            const r = Math.max(1, Math.min(5, slots[lastActiveSlot].refinement));
            const atkPct = 24 + (r - 1) * 6;
            scheduledBuffs.push({
              id: `ttds:${lastActiveSlot}:${slotIdx}:${currentTime.toFixed(2)}`,
              sourceSlot: slotIdx,
              target: "self",
              start: currentTime,
              end: currentTime + 10.5,
              spec: {
                id: "ttds-atk",
                label: `龍殺しの英傑譚 (攻撃力+${atkPct}%)`,
                target: "self",
                startOffset: 0,
                duration: 10.5,
                stats: { atkPct },
              },
            });
          }
        }
        currentTime += SWAP_DELAY;
        lastSwapAt = currentTime;
      } else if (lastActiveSlot < 0) {
        lastSwapAt = -99;
      }
      lastActiveSlot = slotIdx;

      // クールタイムチェック＆自動待機
      if (combo.cooldown && combo.cooldown > 0) {
        const cdKey = `${slotIdx}:${combo.cdGroup || combo.id}`;
        const readyAt = cdReadyAt.get(cdKey) ?? 0;
        if (readyAt > currentTime + 0.01) {
          const waitSec = readyAt - currentTime;
          warnings.push({
            time: Number(currentTime.toFixed(2)),
            slotIndex: slotIdx,
            message: `${char.name} の ${combo.shortLabel} がCT中のため ${waitSec.toFixed(2)}秒 自動待機しました`,
          });
          currentTime = readyAt;
        }
        cdReadyAt.set(cdKey, currentTime + combo.cooldown);
      }

      const actionStart = currentTime;

      // クールタイム短縮 (例: アルレッキーノ通常連撃によるスキルCT短縮)
      if (combo.reducesCd) {
        const key = `${slotIdx}:${combo.reducesCd.cdGroup}`;
        const prev = cdReadyAt.get(key) ?? 0;
        cdReadyAt.set(key, Math.max(actionStart, prev - combo.reducesCd.amount));
      }

      activeSegments.push({
        start: actionStart,
        end: actionStart + combo.duration,
        slotIndex: slotIdx,
      });

      // 爆発エネルギー消費イベント
      if (combo.usesBurstEnergy && char.energyCost > 0) {
        energyEvents.push({
          time: actionStart + 0.05,
          kind: "burst",
          slotIndex: slotIdx,
          activeSlot: slotIdx,
          label: `${char.name} ${combo.shortLabel}`,
        });
        // 金珀・試作 (Prototype Amber): 爆発発動後に装備者のエネルギー回復 (R1:12 ~ R5:18)
        if (weapon.id === "prototypeamber" || weapon.id === "prototype_amber") {
          const amberEnergy = 12 + ((Math.max(1, Math.min(5, slot.refinement)) - 1) * 6) / 4;
          energyEvents.push({
            time: actionStart + 2.0,
            kind: "flat",
            slotIndex: slotIdx,
            activeSlot: slotIdx,
            flatAmount: amberEnergy,
            target: "self",
            label: `${char.name} 金珀・試作`,
          });
        }
      }

      // 聖遺物4セット チームバフ（旧貴族・深林・千岩・天からの贈り物など）
      if (artifact.fourPieceTeamBuff) {
        const tb = artifact.fourPieceTeamBuff;
        const shouldTrigger =
          (tb.trigger === "burst" && combo.kind === "burst") ||
          (tb.trigger === "skill" &&
            (combo.kind === "skill" ||
              // 深林4セットはスキル・爆発どちらでも起動
              (artifact.id === "deepwoodmemories" && combo.kind === "burst") ||
              // ファルザンC6の爆発は3s毎にスキル扱いのサイクロンを自動発動するため千岩4を起動
              (artifact.id === "tenacityofthemillelith" &&
                char.id === "faruzan" &&
                slot.constellation >= 6 &&
                combo.kind === "burst"))) ||
          (tb.trigger === "stellar" &&
            (combo.kind === "skill" || combo.kind === "burst"));
        if (shouldTrigger) {
          let buffStats = tb.stats;
          let buffLabel = tb.label;
          // 月を紡ぐ夜の歌4セット: 月兆1人(初照)=EM+60, 2人以上(満照)=EM+120
          if (artifact.id === "silkenmoonsserenade") {
            const moonsignIds = new Set([
              "lauma", "nefer", "flins", "ineffa", "columbina", "zibai", "illuga", "linnea", "aino",
            ]);
            const msCount = chars.filter((c) => moonsignIds.has(c.id)).length;
            if (msCount <= 1) {
              buffStats = {
                em: 60,
                reactionDmgBonus: { lunarBloom: 10, lunarCharged: 10, lunarCrystallize: 10 },
              };
              buffLabel = "月を紡ぐ夜の歌4 (初照: チーム熟知+60 & 月反応+10%)";
            }
          }
          // 天からの贈り物4セット (celestialgift.go L94): 魔導キャラ2人以上でチーム元素ダメ+40%
          if (artifact.id === "celestialgift") {
            const hexIds = new Set([
              "durin", "nicole", "lohen", "varka", "prune",
              "albedo", "klee", "mona", "fischl", "sucrose", "venti", "razor",
            ]);
            const hexCount = chars.filter((c) => hexIds.has(c.id)).length;
            if (hexCount >= 2) {
              buffStats = { dmgBonus: { all: 40 } };
              buffLabel = "天からの贈り物4 (魔導2人: チーム元素ダメ+40%)";
            }
          }
          scheduledBuffs.push({
            id: `art4:${slotIdx}:${artifact.id}:${actionStart.toFixed(2)}`,
            sourceSlot: slotIdx,
            target: "party",
            start: actionStart + 0.2,
            end: actionStart + 0.2 + tb.duration,
            spec: {
              id: `art4:${artifact.id}`,
              label: buffLabel,
              target: "party",
              startOffset: 0.2,
              duration: tb.duration,
              stats: buffStats,
            },
          });
        }
      }

      // コンボ固有バフ
      if (combo.buffs) {
        for (const b of combo.buffs) {
          scheduledBuffs.push({
            id: `${slotIdx}:${b.id}:${actionStart.toFixed(2)}`,
            sourceSlot: slotIdx,
            target: b.target,
            start: actionStart + b.startOffset,
            end: actionStart + b.startOffset + b.duration,
            spec: b,
          });
        }
      }

      // コンボ内ヒット展開
      for (const h of combo.hits) {
        const count = h.hits ?? 1;
        const interval = h.hitInterval ?? 0.1;
        for (let k = 0; k < count; k++) {
          scheduledHits.push({
            time: actionStart + h.offset + k * interval,
            rotationIndex: rIdx,
            slotIndex: slotIdx,
            activeSlot: slotIdx,
            actionLabel: combo.shortLabel,
            hit: h,
          });
        }
      }

      // 粒子イベント（原神実戦の粒子飛行時間 約1.15s。E→Qで爆発後にキャッチ可能）
      if (combo.particles) {
        const isSacrificial =
          combo.kind === "skill" &&
          (weapon.id.includes("sacrificial") || weapon.name.includes("祭礼"));
        const sacMult = isSacrificial ? 1.8 : 1.0;
        for (const p of combo.particles) {
          energyEvents.push({
            time: actionStart + p.offset + 1.15,
            kind: "particle",
            slotIndex: slotIdx,
            activeSlot: slotIdx, // 後で着弾時刻の実際の出場キャラに上書き
            element: p.element,
            count: p.count * sacMult,
            label: `${char.name} ${combo.shortLabel}${isSacrificial ? "(祭礼)" : ""}`,
          });
        }
      }

      // 西風武器の無色3粒子
      if (weapon.favonius && combo.hits.length > 0) {
        const favCd = [12, 10.5, 9, 7.5, 6][Math.max(0, Math.min(4, slot.refinement - 1))];
        const ready = favoniusReadyAt.get(slotIdx) ?? 0;
        if (actionStart >= ready) {
          favoniusReadyAt.set(slotIdx, actionStart + favCd);
          energyEvents.push({
            time: actionStart + 1.25,
            kind: "particle",
            slotIndex: slotIdx,
            activeSlot: slotIdx,
            element: "clear",
            count: 3,
            label: `${char.name} 西風粒子`,
          });
        }
      }

      // 白銀の夜明け (Silverdawn) 等: 15秒に1回エネルギー+10回復
      if (
        (weapon.id === "silverdawn" || weapon.id === "silverafternoon") &&
        (combo.kind === "skill" || combo.kind === "burst" || combo.kind === "special")
      ) {
        const ready = silverdawnReadyAt.get(slotIdx) ?? 0;
        if (actionStart >= ready) {
          silverdawnReadyAt.set(slotIdx, actionStart + 15);
          energyEvents.push({
            time: actionStart + 1.5,
            kind: "flat",
            slotIndex: slotIdx,
            activeSlot: slotIdx,
            flatAmount: 10,
            target: "self",
            label: `${char.name} 白銀の夜明け`,
          });
        }
      }

      // 固定エネルギー獲得
      if (combo.flatEnergy) {
        for (const fe of combo.flatEnergy) {
          energyEvents.push({
            time: actionStart + fe.offset,
            kind: "flat",
            slotIndex: slotIdx,
            activeSlot: slotIdx,
            flatAmount: fe.amount,
            target: fe.target,
            label: `${char.name} 固定回復`,
          });
        }
      }

      // オフフィールド継続追撃（八重神子・オデット・アリョーシャ・行秋・夜蘭・フィッシュル・ナヒーダ等）
      if (combo.offFields) {
        for (const ofSpec of combo.offFields) {
          const ofKey = `${slotIdx}:${ofSpec.id}`;
          // 同IDの古いオフフィールドのうち、このアクション開始時刻以降の未消化ヒットをキャンセル（再設置・リフレッシュ上書き）
          const prevList = offFieldEndMap.get(ofKey);
          if (prevList) {
            for (let i = prevList.length - 1; i >= 0; i--) {
              if (prevList[i].time >= actionStart) {
                prevList[i].time = -999; // 無効化マーク
              }
            }
          }
          const created: ScheduledHit[] = [];
          // 星電導パーティ時の八重神子 殺生櫻は持続+10s（kqmsim-develop/yaemiko/stellar.go準拠: 24s持続）
          const effectiveCount =
            hasStellarConduct && char.id === "yaemiko" && ofSpec.id === "yae-totems"
              ? Math.max(ofSpec.count, 25)
              : ofSpec.count;
          for (let i = 0; i < effectiveCount; i++) {
            const t = actionStart + ofSpec.startOffset + i * ofSpec.interval;
            const sh: ScheduledHit = {
              time: t,
              rotationIndex: rIdx,
              slotIndex: slotIdx,
              activeSlot: slotIdx, // 後でタイムライン上の実出場キャラで上書き
              actionLabel: ofSpec.label,
              hit: { ...ofSpec.hit, offset: 0 },
            };
            scheduledHits.push(sh);
            created.push(sh);

            if (ofSpec.particlePerTick) {
              const chance = ofSpec.particlePerTick.chance ?? 1;
              energyEvents.push({
                time: t + 0.5,
                kind: "particle",
                slotIndex: slotIdx,
                activeSlot: slotIdx,
                element: ofSpec.particlePerTick.element,
                count: ofSpec.particlePerTick.count * chance,
                label: `${char.name} ${ofSpec.label}`,
              });
            }
          }
          // 八重神子 レベレーション: 2.5s ICD で独立に星電導200%追撃を発動 (kqmsim-develop/yaemiko/stellar.go準拠)
          if (hasStellarConduct && char.id === "yaemiko" && ofSpec.id === "yae-totems") {
            const stellarCount = 9; // 24s / 2.5s
            for (let k = 0; k < stellarCount; k++) {
              const stTime = actionStart + 2.5 + k * 2.5;
              const stellarHit: ScheduledHit = {
                time: stTime,
                rotationIndex: rIdx,
                slotIndex: slotIdx,
                activeSlot: slotIdx,
                actionLabel: "殺生櫻・星",
                hit: {
                  offset: 0,
                  label: "殺生櫻 (星電導)",
                  category: "stellarConduct",
                  element: "electro",
                  scaleStat: "atk",
                  multiplier: 2.0,
                  gauge: 0,
                  icdGroup: "none",
                  stellarType: "conduct",
                },
              };
              scheduledHits.push(stellarHit);
              created.push(stellarHit);
            }
          }
          offFieldEndMap.set(ofKey, created);
        }
      }

      currentTime = actionStart + combo.duration;
    }

    flushGroupLabel();
    if (rotStepLabels.length > 0) {
      rotationTextParts.push(rotStepLabels.join(" / "));
    }

    const rotDur = Math.max(0.01, currentTime - rotStart);
    perRotationDuration.push(Number(rotDur.toFixed(2)));

    // 凸効果・聖遺物2セット(絵巻)・エネルギー回復武器によるローテ毎の固定エネルギー
    const natlanIds = new Set(["mavuika", "citlali", "xilonen", "mualani", "kinich", "chasca", "varesa", "ororon", "iansan", "kachina", "ifa", "aetherpyro"]);
    const natlanCount = chars.filter((c) => natlanIds.has(c.id)).length;
    const nightsoulInterval = natlanCount >= 3 ? 9 : natlanCount === 2 ? 12 : natlanCount === 1 ? 18 : 999;

    chars.forEach((char, sIdx) => {
      if (char.constellationEnergy) {
        const gain = char.constellationEnergy(slots[sIdx].constellation, rotDur);
        if (gain > 0) {
          energyEvents.push({
            time: rotStart + Math.min(rotDur * 0.5, 4.0),
            kind: "flat",
            slotIndex: sIdx,
            activeSlot: sIdx,
            flatAmount: gain,
            target: "self",
            label: `${char.name} 凸エネルギー回復`,
          });
        }
      }
      // 絵巻2セット: 夜魂バーストごとにエネルギー+6
      if (artifacts[sIdx].id === "scrolloftheheroofcindercity" && natlanCount > 0) {
        const procs = Math.max(1, Math.floor(rotDur / nightsoulInterval));
        energyEvents.push({
          time: rotStart + Math.min(rotDur * 0.6, 5.0),
          kind: "flat",
          slotIndex: sIdx,
          activeSlot: sIdx,
          flatAmount: procs * 6,
          target: "self",
          label: `${char.name} 絵巻2セット (+${procs * 6})`,
        });
      }
      // エネルギー回復系の餅武器・特殊武器
      const wid = weapons[sIdx].id;
      const ref = slots[sIdx].refinement;
      if (wid === "tomeoftheeternalflow") {
        energyEvents.push({
          time: rotStart + rotDur * 0.6,
          kind: "flat",
          slotIndex: sIdx,
          activeSlot: sIdx,
          flatAmount: (8 + (ref - 1)) * 2,
          target: "self",
          label: `${char.name} 久遠流転の大典`,
        });
      } else if (wid === "cranesechoingcall") {
        energyEvents.push({
          time: rotStart + rotDur * 0.55,
          kind: "flat",
          slotIndex: sIdx,
          activeSlot: sIdx,
          flatAmount: (2.5 + (ref - 1) * 0.25) * 6,
          target: "self",
          label: `${char.name} 鶴鳴の余韻`,
        });
      } else if (wid === "nocturnescurtaincall") {
        energyEvents.push({
          time: rotStart + rotDur * 0.5,
          kind: "flat",
          slotIndex: sIdx,
          activeSlot: sIdx,
          flatAmount: 14 + (ref - 1) * 1.5,
          target: "self",
          label: `${char.name} 帷の間の夜曲`,
        });
      } else if (wid === "bloodsoakedruins") {
        energyEvents.push({
          time: rotStart + rotDur * 0.55,
          kind: "flat",
          slotIndex: sIdx,
          activeSlot: sIdx,
          flatAmount: 12 + (ref - 1),
          target: "self",
          label: `${char.name} 血染めの荒れ地`,
        });
      } else if (wid === "songofthevigil") {
        energyEvents.push({
          time: rotStart + rotDur * 0.5,
          kind: "flat",
          slotIndex: sIdx,
          activeSlot: sIdx,
          flatAmount: (3 + ref) * 2,
          target: "self",
          label: `${char.name} 武器エネルギー回復`,
        });
      } else if (wid === "frostbreath") {
        energyEvents.push({
          time: rotStart + rotDur * 0.5,
          kind: "flat",
          slotIndex: sIdx,
          activeSlot: sIdx,
          flatAmount: 4.5 + ref * 1.5,
          target: "party",
          label: `${char.name} 全体エネルギー回復`,
        });
      } else if (wid === "lumidouceelegy") {
        // ルミドゥースの挽歌: 燃焼発動で12s毎エネルギー12+(r-1)回復 (18sローテ平均1.5回)
        const hasPyro = chars.some((c) => c.element === "pyro");
        const hasDendro = chars.some((c) => c.element === "dendro");
        if (hasPyro && hasDendro) {
          const perProc = 12 + (ref - 1);
          const procs = Math.max(1, Math.min(2, rotDur / 12));
          energyEvents.push({
            time: rotStart + rotDur * 0.5,
            kind: "flat",
            slotIndex: sIdx,
            activeSlot: sIdx,
            flatAmount: perProc * procs,
            target: "self",
            label: `${char.name} ルミドゥースの挽歌`,
          });
        }
      } else if (wid === "angelosheptades") {
        // 塵と光の七つの誓約 (angelosheptades.go L77): シールド獲得時14s毎エネルギー 13+r 回復
        energyEvents.push({
          time: rotStart + rotDur * 0.45,
          kind: "flat",
          slotIndex: sIdx,
          activeSlot: sIdx,
          flatAmount: 13 + ref,
          target: "self",
          label: `${char.name} 塵と光の七つの誓約`,
        });
      } else if (wid === "exaiphanesblade") {
        // 星鋒の剣 (exaiphanesblade.go L48): 5s毎エネルギー3〜5回復
        const perProc = ref >= 3 ? 5 : 3;
        energyEvents.push({
          time: rotStart + rotDur * 0.5,
          kind: "flat",
          slotIndex: sIdx,
          activeSlot: sIdx,
          flatAmount: perProc * 2,
          target: "self",
          label: `${char.name} 星鋒の剣`,
        });
      }
    });

    // 原神公式仕様: オンフィールド通常・重撃・落下ヒットによる基礎エネルギー回復（約3.5ヒット毎+1）
    const rotNormalHits = new Map<number, number>();
    for (const sh of scheduledHits) {
      if (sh.rotationIndex !== rIdx || sh.time < 0) continue;
      if (sh.hit.category === "normal" || sh.hit.category === "charged" || sh.hit.category === "plunge") {
        rotNormalHits.set(sh.slotIndex, (rotNormalHits.get(sh.slotIndex) ?? 0) + 1);
      }
    }
    for (const [sIdx, hitCnt] of rotNormalHits.entries()) {
      const gain = Math.min(6, Number((hitCnt / 3.5).toFixed(1)));
      if (gain >= 0.5) {
        energyEvents.push({
          time: rotStart + rotDur * 0.75,
          kind: "flat",
          slotIndex: sIdx,
          activeSlot: sIdx,
          flatAmount: gain,
          target: "self",
          label: `${chars[sIdx].name} 通常/重撃ヒット回復`,
        });
      }
    }
  }

  const totalDuration = Math.max(0.01, Number(currentTime.toFixed(2)));

  // 無効化マーク済み・終了時刻を超過したオフフィールドヒットを除外し、時刻順にソート
  const validHits = scheduledHits
    .filter((h) => h.time >= 0 && h.time <= totalDuration + 0.05)
    .sort((a, b) => a.time - b.time);

  // ローテーション終了時刻を超えて発生した粒子イベントを除外
  const validEnergyEvents = energyEvents.filter(
    (e) => e.time >= 0 && e.time <= totalDuration + 0.05,
  );

  // 粒子着弾時刻の「実際の出場キャラ」をタイムラインから解決（ファンネリング＆オフフィールド粒子を正確に反映）
  const getActiveSlotAt = (t: number): number => {
    let last = 0;
    for (const seg of activeSegments) {
      if (t >= seg.start && t <= seg.end + 0.16) return seg.slotIndex;
      if (seg.start <= t) last = seg.slotIndex;
    }
    return last;
  };

  for (const ev of validEnergyEvents) {
    if (ev.kind === "particle") {
      ev.activeSlot = getActiveSlotAt(ev.time);
    }
  }

  // 雷元素共鳴（強権の雷）: 雷キャラ2人以上なら5秒ごとに雷粒子1個生成
  const electroCount = partyElements.filter((e) => e === "electro").length;
  if (electroCount >= 2 && totalDuration > 3) {
    for (let t = 3.5; t < totalDuration; t += 5.0) {
      validEnergyEvents.push({
        time: t,
        kind: "particle",
        slotIndex: -1,
        activeSlot: getActiveSlotAt(t),
        element: "electro",
        count: 1,
        label: "雷共鳴粒子",
      });
    }
  }

  // 各ローテーションの終了境界を計算
  const rotBounds: number[] = [];
  let accDur = 0;
  for (const d of perRotationDuration) {
    accDur += d;
    rotBounds.push(accDur);
  }
  const getRotIdxByTime = (t: number): number => {
    for (let i = 0; i < rotBounds.length; i++) {
      if (t <= rotBounds[i] + 0.05) return i;
    }
    return Math.max(0, rotBounds.length - 1);
  };

  // =========================================================================
  // Pass 2: 必要エネルギー計算 & KQM/LBS 最適サブステ自動配分
  // =========================================================================
  const energySummaries = computePartyEnergy({
    chars,
    events: validEnergyEvents,
    mode: settings.rotationMode,
    totalDuration,
    enemyParticlesEnabled: settings.enemyParticlesEnabled,
    rotationCount: perRotationDuration.length,
  });

  // 武器のチームバフ（祭星者の眺め・岩峰・鶴鳴・シンフォニスト・白銀の湖・塵と光など）を常時パーティバフに登録
  // 本家ソースで「装備者以外の味方のみ」と規定されている武器は装備者自身を除外して二重加算を防止
  const teamBuffExcludesSelfWeapons = new Set([
    "athameartis",             // 黒蝕 (athameartis.go L130: active.Index() == w.char.Index() は除外)
    "wanderingevenstar",       // 彷徨える星 (wanderingevenstar.go L57: 装備者本人は除外)
    "athousandfloatingdreams", // 千夜に浮かぶ夢 (athousandfloatingdreams.go L28: 装備者本人は除外)
  ]);
  weapons.forEach((weapon, sIdx) => {
    if (weapon.teamBuff) {
      const tbStats = weapon.teamBuff(slots[sIdx].refinement, {
        element: chars[sIdx].element,
        hasStellar: hasStellarConduct || hasStellarSwirl,
      });
      const excludesSelf = teamBuffExcludesSelfWeapons.has(weapon.id);
      scheduledBuffs.push({
        id: `weapon-team:${sIdx}:${weapon.id}`,
        sourceSlot: sIdx,
        target: "party",
        start: 0,
        end: totalDuration + 10,
        spec: {
          id: `weapon-team:${weapon.id}`,
          label: `${weapon.name} (チームバフ)`,
          target: "party",
          startOffset: 0,
          duration: totalDuration + 10,
          ...(excludesSelf
            ? {
                dynamic: ({ sourceSlot, targetSlot }) =>
                  sourceSlot === targetSlot ? {} : tbStats,
              }
            : { stats: tbStats }),
        },
      });
    }
  });

  // キャラ毎の最適化用スコア関数（実戦タイムラインのバフを反映した期待値最大化）
  const hasPyro = partyElements.includes("pyro");
  const hasHydro = partyElements.includes("hydro");

  // タイムラインバフ集計ヘルパー（Pass 2 サブステ最適化用: Pass 3 と同一ルールで重複排除）
  const buildHitBuffForOpt = (
    time: number,
    slotIdx: number,
    activeSlot: number,
    partyStatsRef: ComputedCharStats[],
  ): StatBlock => {
    const activeBuff = createEmptyStatBlock();
    const appliedBuffKeys = new Set<string>();
    for (let bi = scheduledBuffs.length - 1; bi >= 0; bi--) {
      const b = scheduledBuffs[bi];
      if (time < b.start || time > b.end) continue;
      if (b.target === "self" && b.sourceSlot !== slotIdx) continue;
      if (b.target === "active" && activeSlot !== slotIdx) continue;
      const isGlobalUnique = b.spec.id.startsWith("art4:") || b.spec.id.startsWith("vv-");
      const dedupeKey = isGlobalUnique ? b.spec.id : `${b.sourceSlot}:${b.spec.id}`;
      if (appliedBuffKeys.has(dedupeKey)) continue;
      appliedBuffKeys.add(dedupeKey);
      if (b.spec.stats) {
        mergeStatBlock(activeBuff, b.spec.stats);
      }
      if (b.spec.dynamic) {
        const dynBlock = b.spec.dynamic({
          sourceChar: chars[b.sourceSlot],
          sourceSlot: slots[b.sourceSlot],
          sourceStats: partyStatsRef[b.sourceSlot],
          targetSlot: slots[slotIdx],
          partySlots: slots,
          partyElements,
          stellarConductStacks: hasStellarConduct ? 8 : 0,
          stellarSwirlStacks: hasStellarSwirl ? 4 : 0,
        });
        mergeStatBlock(activeBuff, dynBlock);
      }
    }
    return activeBuff;
  };

  const runOptimizePass = (partyStatsRef: ComputedCharStats[] | null): ComputedCharStats[] =>
    chars.map((char, slotIdx) => {
      const myHits = validHits.filter((h) => h.slotIndex === slotIdx);
      const reqEr = energySummaries[slotIdx]?.requiredEr ?? 100;

      // ナヒーダは反応トリガー型滅浄三業 (1.858*ATK + 3.715*EM × 8回) を最適化評価に織り込む
      const evalHits: { time: number; activeSlot: number; hit: HitSpec }[] =
        char.id === "nahida"
          ? [
              ...myHits,
              ...Array.from({ length: 8 }, (_, k) => ({
                time: Math.min(totalDuration, (k + 1) * (totalDuration / 9)),
                activeSlot: slotIdx,
                hit: {
                  offset: 0,
                  label: "滅浄三業",
                  category: "skill" as const,
                  element: "dendro" as const,
                  scaleStat: "atk" as const,
                  multiplier: 1.858,
                  emMultiplier: 3.715,
                  gauge: 1.5,
                  icdGroup: "none",
                },
              })),
            ]
          : myHits;

      // 各ヒット時刻の実戦チームバフを事前キャッシュ（Pass 1 時は空バフ、Pass 2 時は実バフ）
      const hitBuffs: StatBlock[] = partyStatsRef
        ? evalHits.map((sh) => buildHitBuffForOpt(sh.time, slotIdx, sh.activeSlot, partyStatsRef))
        : evalHits.map(() => createEmptyStatBlock());

      return optimizeSubstats({
        char,
        weapon: weapons[slotIdx],
        artifact: artifacts[slotIdx],
        slot: slots[slotIdx],
        partySlots: slots,
        partyElements,
        standard: settings.standard,
        freeRolls: settings.freeRolls,
        requiredEr: reqEr,
        hasStellar: hasStellarConduct || hasStellarSwirl,
        evaluateScore: (stats) => {
          // ステータス参照型サポートは主要参照ステを優先
          if (char.id === "vodyanitsa" || char.id === "nilou") {
            return Math.min(74444, stats.hp) * 12 + stats.hp * 0.5;
          }
          if (char.id === "xianyun" || char.id === "shenhe" || char.id === "prune" || char.id === "valeriy") {
            return Math.min(4500, stats.atk) * 15 + stats.atk * 0.5;
          }
          if (char.id === "danika") {
            // ダニカはQチーム攻撃力バフ上限(攻撃力4000で+400)＆シールド吸収量を最優先
            return Math.min(4000, stats.atk) * 15 + stats.atk * 0.5;
          }
          if (
            char.id === "citlali" ||
            char.id === "sucrose" ||
            char.id === "kazuha" ||
            char.id === "lauma" ||
            char.id === "illuga" ||
            char.id === "mizuki" ||
            (char.id === "kokomi" && artifacts[slotIdx].id === "flowerofparadiselost")
          ) {
            return stats.em * 10 + stats.atk * 0.2;
          }
          if (myHits.length === 0) {
            const crit = 1 + (Math.min(100, stats.cr) / 100) * (stats.cd / 100);
            return stats.atk * crit + stats.em * 2;
          }
          // 溶解・蒸発メインアタッカーは一定割合の増幅反応を織り込んでEMサブステを適正配分
          const canMelt = char.element === "pyro" && hasCryo;
          const canRevMelt = char.element === "cryo" && hasPyro;
          const canVape = char.element === "pyro" && hasHydro;
          const canFwdVape = char.element === "hydro" && hasPyro && char.id === "mualani";
          let total = 0;
          for (let i = 0; i < evalHits.length; i++) {
            const sh = evalHits[i];
            const fakeAura =
              canMelt && i % 2 === 0
                ? { applied: true, reaction: "melt" as const, ampMultiplier: 2.0 }
                : canFwdVape
                  ? { applied: true, reaction: "vaporize" as const, ampMultiplier: 2.0 }
                  : canVape && i % 2 === 0
                    ? { applied: true, reaction: "vaporize" as const, ampMultiplier: 1.5 }
                    : canRevMelt && i % 2 === 0
                      ? { applied: true, reaction: "melt" as const, ampMultiplier: 1.5 }
                      : { applied: false };
            const out = computeHitDamage({
              hit: sh.hit,
              stats,
              activeBuff: hitBuffs[i],
              auraRes: fakeAura,
              charLevel: slots[slotIdx].level,
              enemyLevel: settings.enemyLevel,
              enemyBaseRes: settings.enemyBaseRes,
              superconductActive: false,
              polestarActive: hasStellarConduct,
              stellarConductStacks: hasStellarConduct ? 8 : 0,
              stellarSwirlStacks: hasStellarSwirl ? 4 : 0,
            });
            total += out.expectedDmg;
          }
          return total;
        },
      });
    });

  // 1パス目でサポート含む基礎配分を確定 → 2パス目で実戦バフ（オデット/炉炎/ベネット/スクロース/封印CD等）込みの最適配分を算出
  const firstPassStats = runOptimizePass(null);
  const optimizedStats: ComputedCharStats[] = runOptimizePass(firstPassStats);

  // =========================================================================
  // Pass 3: 本番タイムライン実行（元素付着・反応・動的バフ・ダメージ確定）
  // =========================================================================
  const hasLunarCharged = chars.some((c) =>
    c.id === "flins" || c.id === "ineffa" || c.id === "columbina",
  ) && partyElements.includes("hydro") && partyElements.includes("electro");

  const auraEngine = new AuraEngine({
    hasStellarConduct,
    hasStellarSwirl,
    hasLunarCharged,
    bossMode: settings.bossMode,
  });

  // 翠緑の影デバフなどの動的生成バフ（拡散発生時に追加）
  const dynamicRuntimeBuffs: ActiveTimelineBuff[] = [];
  const nahidaSlotIdx = chars.findIndex((c) => c.id === "nahida");
  let nahidaLastTrikarma = -99;
  // 申鶴 氷翎: 1回のE発動ごとにキャラ別最大5スタック消費（本家仕様）
  const shenheQuillUsed = new Map<string, number>();

  const damageLogs: DamageEventLog[] = [];
  const charTotalDpr = [0, 0, 0, 0];
  const charPerRotDpr = slots.map(() => perRotationDuration.map(() => 0));
  const charByCategory: Partial<Record<AttackCategory, number>>[] = slots.map(
    () => ({}),
  );
  const elementalTotals: Partial<Record<ElementType, number>> = {};

  for (const sh of validHits) {
    const slotIdx = sh.slotIndex;
    const char = chars[slotIdx];
    const stats = optimizedStats[slotIdx];
    const rotIdx = getRotIdxByTime(sh.time);

    // 1. 元素付着 & 反応判定
    const auraRes = auraEngine.applyElement({
      time: sh.time,
      slotIndex: slotIdx,
      element: sh.hit.element,
      gauge: sh.hit.gauge,
      icdGroup: sh.hit.icdGroup,
    });

    // 翠緑の影4セット: 拡散発動で対象元素耐性-40% (10秒, 感電共存時は水・雷の二重拡散対応)
    if (
      auraRes.swirlElement &&
      artifacts[slotIdx].id === "viridescentvenerer"
    ) {
      const swirlEls: ElementType[] = [auraRes.swirlElement];
      if (auraRes.extraSwirlElement && auraRes.extraSwirlElement !== auraRes.swirlElement) {
        swirlEls.push(auraRes.extraSwirlElement);
      }
      for (const swEl of swirlEls) {
        dynamicRuntimeBuffs.push({
          id: `vv:${swEl}:${sh.time.toFixed(2)}`,
          sourceSlot: slotIdx,
          target: "party",
          start: sh.time,
          end: sh.time + 10,
          spec: {
            id: `vv-${swEl}`,
            label: `翠緑4 (${swEl}耐性-40%)`,
            target: "party",
            startOffset: 0,
            duration: 10,
            stats: { resShred: { [swEl]: 40 } },
          },
        });
      }
    }

    // 万葉A4: 拡散発動で熟知1あたり0.04%の元素ダメバフ (8秒)
    if (auraRes.swirlElement && char.id === "kazuha") {
      const kazuhaBonus = Number((stats.em * 0.04).toFixed(2));
      dynamicRuntimeBuffs.push({
        id: `kazuha-a4:${auraRes.swirlElement}:${sh.time.toFixed(2)}`,
        sourceSlot: slotIdx,
        target: "party",
        start: sh.time,
        end: sh.time + 8,
        spec: {
          id: `kazuha-a4-${auraRes.swirlElement}`,
          label: `万葉A4 (${auraRes.swirlElement}ダメ+${kazuhaBonus}%)`,
          target: "party",
          startOffset: 0,
          duration: 8,
          stats: { dmgBonus: { [auraRes.swirlElement]: kazuhaBonus } },
        },
      });
    }

    // 2. この時刻に有効なバフを集計（重複IDは1回のみ適用）
    const activeBuff = createEmptyStatBlock();
    const appliedBuffKeys = new Set<string>();
    const allBuffs = [...scheduledBuffs, ...dynamicRuntimeBuffs];

    // ソースキャラの現時刻における実効ステータスを算出（チーム熟知バフ・攻撃バフ等をラウマQ/バレリーCA/申鶴E等へ正しく反映）
    const sourceEffectiveCache = new Map<string, ComputedCharStats>();
    const getEffectiveSourceStats = (srcSlot: number, excludeSpecId: string): ComputedCharStats => {
      const cacheKey = `${srcSlot}:${excludeSpecId}`;
      const cached = sourceEffectiveCache.get(cacheKey);
      if (cached) return cached;

      const base = optimizedStats[srcSlot];
      const srcBuff = createEmptyStatBlock();
      const srcApplied = new Set<string>();
      for (let bi = allBuffs.length - 1; bi >= 0; bi--) {
        const ob = allBuffs[bi];
        if (sh.time < ob.start || sh.time > ob.end) continue;
        if (ob.spec.id === excludeSpecId) continue;
        if (ob.target === "self" && ob.sourceSlot !== srcSlot) continue;
        if (ob.target === "active" && sh.activeSlot !== srcSlot) continue;
        const isGlobalUnique = ob.spec.id.startsWith("art4:") || ob.spec.id.startsWith("vv-");
        const dKey = isGlobalUnique ? ob.spec.id : `${ob.sourceSlot}:${ob.spec.id}`;
        if (srcApplied.has(dKey)) continue;
        srcApplied.add(dKey);
        if (ob.spec.stats) {
          mergeStatBlock(srcBuff, ob.spec.stats);
        }
        // 他キャラ由来の動的バフ（ニィロウA1/ナヒーダQ/スクロースA4等）は1段のみ反映し循環を防止
        if (ob.spec.dynamic && ob.sourceSlot !== srcSlot) {
          mergeStatBlock(
            srcBuff,
            ob.spec.dynamic({
              sourceChar: chars[ob.sourceSlot],
              sourceSlot: slots[ob.sourceSlot],
              sourceStats: optimizedStats[ob.sourceSlot],
              targetSlot: slots[srcSlot],
              partySlots: slots,
              partyElements,
              stellarConductStacks: auraEngine.stellarConductStacks,
              stellarSwirlStacks: auraEngine.stellarSwirlStacks,
            }),
          );
        }
      }
      const eff: ComputedCharStats = {
        ...base,
        atk: base.atk + (base.baseAtk * srcBuff.atkPct) / 100 + srcBuff.atkFlat,
        hp: base.hp + (base.baseHp * srcBuff.hpPct) / 100 + srcBuff.hpFlat,
        def: base.def + (base.baseDef * srcBuff.defPct) / 100 + srcBuff.defFlat,
        em: base.em + srcBuff.em,
      };
      sourceEffectiveCache.set(cacheKey, eff);
      return eff;
    };

    // 最新のバフ掛け直しを優先して重複排除（申鶴2回目Eの氷翎リフレッシュ等を正しく反映）
    // 聖遺物4セット(art4:*)・翠緑デバフ(vv-*)はパーティ全体で1重のみ有効
    for (let bi = allBuffs.length - 1; bi >= 0; bi--) {
      const b = allBuffs[bi];
      if (sh.time < b.start || sh.time > b.end) continue;
      if (b.target === "self" && b.sourceSlot !== slotIdx) continue;
      if (b.target === "active" && sh.activeSlot !== slotIdx) continue;

      const isGlobalUnique = b.spec.id.startsWith("art4:") || b.spec.id.startsWith("vv-");
      const dedupeKey = isGlobalUnique ? b.spec.id : `${b.sourceSlot}:${b.spec.id}`;
      if (appliedBuffKeys.has(dedupeKey)) continue;
      appliedBuffKeys.add(dedupeKey);

      if (b.spec.stats) {
        mergeStatBlock(activeBuff, b.spec.stats);
      }
      if (b.spec.dynamic) {
        const dynBlock = b.spec.dynamic({
          sourceChar: chars[b.sourceSlot],
          sourceSlot: slots[b.sourceSlot],
          sourceStats: getEffectiveSourceStats(b.sourceSlot, b.spec.id),
          targetSlot: slots[slotIdx],
          partySlots: slots,
          partyElements,
          stellarConductStacks: auraEngine.stellarConductStacks,
          stellarSwirlStacks: auraEngine.stellarSwirlStacks,
        });
        // 申鶴 氷翎: 1回のE発動ごとにキャラ別最大5ヒットまで氷実数加算を適用（6ヒット目以降はA4ダメバフのみ）
        if (b.spec.id === "shenhe-icy-quill" && sh.hit.element === "cryo") {
          const qKey = `${b.id}:${slotIdx}`;
          const used = shenheQuillUsed.get(qKey) ?? 0;
          if (used < 5) {
            shenheQuillUsed.set(qKey, used + 1);
            mergeStatBlock(activeBuff, dynBlock);
          } else {
            const { flatDmg: _omit, ...rest } = dynBlock;
            mergeStatBlock(activeBuff, rest);
          }
        } else {
          mergeStatBlock(activeBuff, dynBlock);
        }
      }
    }

    // 3. ヒットダメージ計算
    // 八重神子 レベレーション: 殺生櫻の強化ヒット (+0.8*ATK 実数加算, 2.5s毎)
    let effectiveHit = sh.hit;
    if (
      hasStellarConduct &&
      char.id === "yaemiko" &&
      sh.actionLabel === "殺生櫻" &&
      sh.hit.category === "skill"
    ) {
      effectiveHit = {
        ...sh.hit,
        customBonus: {
          ...(sh.hit.customBonus ?? {}),
          flatDmg: (sh.hit.customBonus?.flatDmg ?? 0) + stats.atk * 0.27, // 3ヒットに1回 0.8*ATK 相当の平均
        },
      };
    }

    const out = computeHitDamage({
      hit: effectiveHit,
      stats,
      activeBuff,
      auraRes,
      charLevel: slots[slotIdx].level,
      enemyLevel: settings.enemyLevel,
      enemyBaseRes: settings.enemyBaseRes,
      superconductActive: auraEngine.isSuperconductActive(),
      polestarActive: auraEngine.isPolestarActive(),
      stellarConductStacks: auraEngine.stellarConductStacks,
      stellarSwirlStacks: auraEngine.stellarSwirlStacks,
    });

    charTotalDpr[slotIdx] += out.expectedDmg;
    if (rotIdx < charPerRotDpr[slotIdx].length) {
      charPerRotDpr[slotIdx][rotIdx] += out.expectedDmg;
    }
    charByCategory[slotIdx][sh.hit.category] =
      (charByCategory[slotIdx][sh.hit.category] ?? 0) + out.expectedDmg;
    elementalTotals[sh.hit.element] =
      (elementalTotals[sh.hit.element] ?? 0) + out.expectedDmg;

    damageLogs.push({
      time: Number(sh.time.toFixed(2)),
      rotationIndex: rotIdx,
      slotIndex: slotIdx,
      charId: char.id,
      charName: char.name,
      actionLabel: sh.actionLabel,
      hitLabel: sh.hit.label,
      element: sh.hit.element,
      category: sh.hit.category,
      reaction: out.reactionType,
      expectedDmg: Math.round(out.expectedDmg),
      minDmg: Math.round(out.minDmg),
      maxDmg: Math.round(out.maxDmg),
      critRate: Number(out.critRate.toFixed(1)),
      critDmg: Number(out.critDmg.toFixed(1)),
      atk: Math.round(stats.atk + stats.baseAtk * (activeBuff.atkPct / 100) + activeBuff.atkFlat),
      hp: Math.round(stats.hp + stats.baseHp * (activeBuff.hpPct / 100) + activeBuff.hpFlat),
      def: Math.round(stats.def + stats.baseDef * (activeBuff.defPct / 100) + activeBuff.defFlat),
      em: Math.round(stats.em + activeBuff.em),
      dmgBonusPct: Number(out.dmgBonusPct.toFixed(1)),
      resMult: Number(out.resMult.toFixed(3)),
      defMult: Number(out.defMult.toFixed(3)),
      stellarStacks: sh.hit.stellarType
        ? sh.hit.stellarType === "conduct"
          ? auraEngine.stellarConductStacks
          : auraEngine.stellarSwirlStacks
        : undefined,
      formulaNote: out.formulaNote,
    });

    // ナヒーダ 蘊種印・滅浄三業: 反応発生トリガー (本家 nahida/skill.go & burst.go 準拠: 2.5s ICD、雷1/2人で2.25s/2.13sに短縮)
    const nahidaElectroCount = partyElements.filter((e) => e === "electro").length;
    const nahidaTriIcd = nahidaElectroCount >= 2 ? 2.13 : nahidaElectroCount === 1 ? 2.25 : 2.5;
    if (
      nahidaSlotIdx >= 0 &&
      auraRes.reaction &&
      sh.time - nahidaLastTrikarma >= nahidaTriIcd
    ) {
      const seedActive = scheduledBuffs.some(
        (b) =>
          b.sourceSlot === nahidaSlotIdx &&
          b.spec.id === "nahida-seed" &&
          sh.time >= b.start &&
          sh.time <= b.end,
      );
      if (seedActive) {
        nahidaLastTrikarma = sh.time;
        const triHit: HitSpec = {
          offset: 0,
          label: "滅浄三業",
          category: "skill",
          element: "dendro",
          scaleStat: "atk",
          multiplier: 1.858,
          emMultiplier: 3.715,
          gauge: 1.5,
          icdGroup: "none",
        };
        const triAura = auraEngine.applyElement({
          time: sh.time,
          slotIndex: nahidaSlotIdx,
          element: "dendro",
          gauge: 1.5,
          icdGroup: "none",
        });
        const nStats = optimizedStats[nahidaSlotIdx];
        const nBuff = createEmptyStatBlock();
        const nApplied = new Set<string>();
        for (const b of allBuffs) {
          if (sh.time < b.start || sh.time > b.end) continue;
          if (b.target === "self" && b.sourceSlot !== nahidaSlotIdx) continue;
          if (b.target === "active" && sh.activeSlot !== nahidaSlotIdx) continue;
          const dKey = `${b.sourceSlot}:${b.spec.id}`;
          if (nApplied.has(dKey)) continue;
          nApplied.add(dKey);
          if (b.spec.stats) mergeStatBlock(nBuff, b.spec.stats);
          if (b.spec.dynamic) {
            mergeStatBlock(
              nBuff,
              b.spec.dynamic({
                sourceChar: chars[b.sourceSlot],
                sourceSlot: slots[b.sourceSlot],
                sourceStats: getEffectiveSourceStats(b.sourceSlot, b.spec.id),
                targetSlot: slots[nahidaSlotIdx],
                partySlots: slots,
                partyElements,
                stellarConductStacks: auraEngine.stellarConductStacks,
                stellarSwirlStacks: auraEngine.stellarSwirlStacks,
              }),
            );
          }
        }
        const triOut = computeHitDamage({
          hit: triHit,
          stats: nStats,
          activeBuff: nBuff,
          auraRes: triAura,
          charLevel: slots[nahidaSlotIdx].level,
          enemyLevel: settings.enemyLevel,
          enemyBaseRes: settings.enemyBaseRes,
          superconductActive: auraEngine.isSuperconductActive(),
          polestarActive: auraEngine.isPolestarActive(),
          stellarConductStacks: auraEngine.stellarConductStacks,
          stellarSwirlStacks: auraEngine.stellarSwirlStacks,
        });
        charTotalDpr[nahidaSlotIdx] += triOut.expectedDmg;
        if (rotIdx < charPerRotDpr[nahidaSlotIdx].length) {
          charPerRotDpr[nahidaSlotIdx][rotIdx] += triOut.expectedDmg;
        }
        charByCategory[nahidaSlotIdx].skill =
          (charByCategory[nahidaSlotIdx].skill ?? 0) + triOut.expectedDmg;
        elementalTotals.dendro = (elementalTotals.dendro ?? 0) + triOut.expectedDmg;
        damageLogs.push({
          time: Number(sh.time.toFixed(2)),
          rotationIndex: rotIdx,
          slotIndex: nahidaSlotIdx,
          charId: "nahida",
          charName: chars[nahidaSlotIdx].name,
          actionLabel: "滅浄三業",
          hitLabel: "滅浄三業",
          element: "dendro",
          category: "skill",
          reaction: triOut.reactionType,
          expectedDmg: Math.round(triOut.expectedDmg),
          minDmg: Math.round(triOut.minDmg),
          maxDmg: Math.round(triOut.maxDmg),
          critRate: Number(triOut.critRate.toFixed(1)),
          critDmg: Number(triOut.critDmg.toFixed(1)),
          atk: Math.round(nStats.atk + nStats.baseAtk * (nBuff.atkPct / 100) + nBuff.atkFlat),
          hp: Math.round(nStats.hp + nStats.baseHp * (nBuff.hpPct / 100) + nBuff.hpFlat),
          def: Math.round(nStats.def + nStats.baseDef * (nBuff.defPct / 100) + nBuff.defFlat),
          em: Math.round(nStats.em + nBuff.em),
          dmgBonusPct: Number(triOut.dmgBonusPct.toFixed(1)),
          resMult: Number(triOut.resMult.toFixed(3)),
          defMult: Number(triOut.defMult.toFixed(3)),
          formulaNote: triOut.formulaNote,
        });
      }
    }
  }

  auraEngine.advanceTo(totalDuration);

  // =========================================================================
  // 集計
  // =========================================================================
  const totalDpr = charTotalDpr.reduce((a, b) => a + b, 0);
  const teamDps = totalDpr / totalDuration;

  const perRotationDpr = perRotationDuration.map((_, rIdx) =>
    Math.round(
      charPerRotDpr.reduce((sum, arr) => sum + (arr[rIdx] ?? 0), 0),
    ),
  );
  const perRotationDps = perRotationDpr.map((dpr, rIdx) =>
    Math.round(dpr / Math.max(0.01, perRotationDuration[rIdx])),
  );

  const elementalShare: Partial<Record<ElementType, number>> = {};
  if (totalDpr > 0) {
    for (const [el, dmg] of Object.entries(elementalTotals)) {
      if (dmg && dmg > 0) {
        elementalShare[el as ElementType] = Number(
          ((dmg / totalDpr) * 100).toFixed(1),
        );
      }
    }
  }

  const charSummaries: CharResultSummary[] = chars.map((char, idx) => ({
    slotIndex: idx,
    charId: char.id,
    charName: char.name,
    element: char.element,
    totalDpr: Math.round(charTotalDpr[idx]),
    dps: Math.round(charTotalDpr[idx] / totalDuration),
    sharePct: totalDpr > 0 ? Number(((charTotalDpr[idx] / totalDpr) * 100).toFixed(2)) : 0,
    perRotationDpr: charPerRotDpr[idx].map((v) => Math.round(v)),
    perRotationDps: charPerRotDpr[idx].map((v, rIdx) =>
      Math.round(v / Math.max(0.01, perRotationDuration[rIdx])),
    ),
    requiredEr: energySummaries[idx]?.requiredEr ?? 100,
    stats: optimizedStats[idx],
    damageByCategory: charByCategory[idx],
  }));

  return {
    totalDpr: Math.round(totalDpr),
    teamDps: Math.round(teamDps),
    totalDuration,
    perRotationDuration,
    perRotationDpr,
    perRotationDps,
    elementalShare,
    charSummaries,
    energySummaries,
    damageLogs,
    auraTimeline: auraEngine.samples,
    reactionLogs: auraEngine.reactions,
    warnings,
    rotationText: rotationTextParts.join(" / "),
    hasStellarConduct,
    hasStellarSwirl,
  };
}
