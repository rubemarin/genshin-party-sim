import { AuraEngine } from "./aura";
import { calcArrowFlightSec, CombatFieldEngine } from "./combatState";
import {
  computeHitDamage,
  computeTeamReactionDamage,
  type TeamReactionKind,
  type TeamReactionParticipant,
} from "./damage";
import { computePartyEnergy, type EnergyTimelineEvent } from "./energy";
import {
  createEmptyStatBlock,
  mergeStatBlock,
  optimizeMainsAndSubstats,
  optimizeSubstats,
} from "./stats";
import {
  DASH_COMBO_ID,
  MOVE_CANCEL_META,
  WAIT_COMBO_ID,
} from "../types/sim";
import {
  analyzePartyWeaponFlags,
  getHealActionSpanSec,
  hasShogogi,
  HEXEREI_CHAR_IDS,
  isBurstAction,
  isKeidouCharId,
  isNatlanCharId,
  isSkillAction,
  isTravelerId,
  KEIDOU_YANG_CHAR_IDS,
  KEIDOU_YIN_CHAR_IDS,
  LIYUE_CHAR_IDS,
  rPick,
  rScale,
  SELF_SHIELD_CHAR_IDS,
} from "../data/weapons/utils";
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
  WeaponRuntimeState,
} from "../types/sim";

interface ScheduledHit {
  time: number;
  rotationIndex: number;
  slotIndex: number;
  activeSlot: number;
  actionLabel: string;
  hit: HitSpec;
  mityaShardMeta?: {
    caId: number;
    shotIndex: number;
    isLast: boolean;
  };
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
  type ScheduledCombatEvent =
    | { time: number; kind: "shield"; slotIndex: number; duration: number; label: string }
    | { time: number; kind: "heal"; slotIndex: number; targetSlot: number; pctOfMax: number; label: string }
    | { time: number; kind: "drain"; slotIndex: number; targetSlot: number; pctOfMax: number; minHpPct: number; label: string };
  const daigogiWindows: Array<[number, number]> = [];
  let lastYangEQ = -999;
  let lastYangSlot = -1;
  let lastYinEQ = -999;
  let lastYinSlot = -1;
  let nextDaigogiReadyAt = -999;
  const partyHasShogogi = hasShogogi(slots);
  const xiaoNewBurstStarts: number[] = [];
  let xiaoNewDaigogiEnergyGranted = false;
  const scheduledCombatEvents: ScheduledCombatEvent[] = [];

  const cdReadyAt = new Map<string, number>(); // `${slotIndex}:${cdGroup}` -> readyTime
  const favoniusReadyAt = new Map<number, number>(); // slotIndex -> readyTime
  const offFieldEndMap = new Map<string, ScheduledHit[]>(); // 同IDオフフィールド上書き用
  const activeSegments: { start: number; end: number; slotIndex: number }[] = [];

  // 武器共通フック用のパーティ特性・ランタイム状態・爆発消費時刻
  const hasStellar = hasStellarConduct || hasStellarSwirl;
  const slotPartyFlags = chars.map((c) => analyzePartyWeaponFlags(slots, c.id));
  const weaponActionStates: WeaponRuntimeState[] = slots.map(() => ({ data: {} }));
  const artifactActionStates: WeaponRuntimeState[] = slots.map(() => ({ data: {} }));
  const burstTimesBySlot: number[][] = slots.map(() => []);
  const expireBuffPrefix = (slotIndex: number, idPrefix: string, atTime: number) => {
    for (const b of scheduledBuffs) {
      if (b.sourceSlot === slotIndex && b.spec.id.startsWith(idPrefix) && b.end > atTime) {
        b.end = Math.max(b.start, atTime);
      }
    }
  };

  const SWAP_DELAY = 12 / 60; // KQMsim デフォルト規格 swap_delay=12 (12F = 0.20s)
  const SWAP_CD = 1.0; // 原神 / kqmsim 公式 キャラ切替クールタイム (60F = 1.00s)

  let currentTime = 0;
  let lastActiveSlot = -1;
  let lastSwapAt = -99;
  const perRotationDuration: number[] = [];
  const rotationTextParts: string[] = [];

  // 状態依存アクション自動切替用（Pass 1 タイムライン展開状態）
  const tlState = {
    anastasiaHonorEndAt: -99,
    anastasiaDoomEndAt: -99,
    anastasiaDoomStage: 0,
    anastasiaC6HonorReady: false,
    danikaAnchorEndAt: -99,
    odetteRecastEndAt: -99,
    aethercryoStarCaReadyAt: -99,
    skirkSevenPhaseEndAt: -99,
    flinsEEndAt: -99,
    flinsSqEndAt: -99,
    varesaPassionate: false,
    varesaApexEndAt: -99,
    vesnaModeEndAt: -99,
    vesnaSwordStage: 0,
    vesnaSwordEssence: 0,
    vesnaLv3Used: 0,
    lohenModeEndAt: -99,
    varkaModeEndAt: -99,
    zibaiModeEndAt: -99,
    linneaRecastEndAt: -99,
    chascaFlyEndAt: -99,
    kinichLinkEndAt: -99,
    mualaniSurfEndAt: -99,
    mavuikaBikeEndAt: -99,
    durinPendingTransformAt: -99,
    clorindeVigilEndAt: -99,
    xianyunLeapCount: 0,
    xianyunLeapEndAt: -99,
    nilouStep: 0,
    nilouEndAt: -99,
    cynoBurstEndAt: -99,
    tighnariFastCa: 0,
    tighnariFastCaEndAt: -99,
    ayatoSkillEndAt: -99,
    yaeTotemCount: 0,
    yaeTotemEndAt: -99,
    kokomiBurstEndAt: -99,
    raidenBurstEndAt: -99,
    tartagliaMeleeEndAt: -99,
    dilucEStep: 0,
    dilucEEndAt: -99,
    keqingStilettoEndAt: -99,
    ganyuNewC6InstantUntil: -99,
    sethosBurstEndAt: -99,
    gamingBurstEndAt: -99,
    chevreuseC4Shots: 0,
    chevreuseC4EndAt: -99,
  };

  for (let rIdx = 0; rIdx < activeRotations.length; rIdx++) {
    const rotStart = currentTime;
    const rawStepsBase = activeRotations[rIdx] ?? [];
    // フリンズ C1以上: 無凸2回sQローテを自動でC1+ 3回sQローテへ切替（凸比較・計算画面すべてに反映）
    const flinsIdxForRot = chars.findIndex((c) => c.id === "flins");
    const rawSteps = (() => {
      if (flinsIdxForRot < 0 || slots[flinsIdxForRot].constellation < 1) return rawStepsBase;
      const flinsSteps = rawStepsBase.filter((s) => s.slotIndex === flinsIdxForRot);
      const hasFlinsE = flinsSteps.some((s) => s.comboId === "e");
      const flinsSqCount = flinsSteps.filter((s) => s.comboId === "sq" || s.comboId === "q").length;
      if (!hasFlinsE || flinsSqCount >= 3) return rawStepsBase;

      const sucroseIdxForRot = chars.findIndex((c) => c.id === "sucrose");
      const out: RotationStep[] = [];
      let replacedFlins = false;
      for (let i = 0; i < rawStepsBase.length; i++) {
        const s = rawStepsBase[i];
        // スクロースの R2 (e -> q -> n) を C1+指定通り (e -> dash -> n) に調整
        if (
          sucroseIdxForRot >= 0 &&
          s.slotIndex === sucroseIdxForRot &&
          s.comboId === "q" &&
          rawStepsBase[i - 1]?.slotIndex === sucroseIdxForRot &&
          rawStepsBase[i - 1]?.comboId === "e"
        ) {
          out.push({
            uid: `${s.uid}-c1dash`,
            slotIndex: sucroseIdxForRot,
            comboId: DASH_COMBO_ID,
          });
          continue;
        }
        if (s.slotIndex === flinsIdxForRot && s.comboId === "e" && !replacedFlins) {
          replacedFlins = true;
          // 連続するフリンズ出場区間をすべて読み飛ばして C1+ 3回sQコンボへ置換
          while (i + 1 < rawStepsBase.length && rawStepsBase[i + 1].slotIndex === flinsIdxForRot) {
            i++;
          }
          const uidBase = `flins-c1-r${rIdx + 1}`;
          const c1Seq: Array<{ comboId: string; normalCount?: number }> = [
            { comboId: "e" },
            { comboId: "nx", normalCount: 1 },
            { comboId: "se" },
            { comboId: "nx", normalCount: 1 },
            { comboId: "sq" },
            { comboId: "n4d" },
            { comboId: "nx", normalCount: 2 },
            { comboId: "se" },
            { comboId: "nx", normalCount: 1 },
            { comboId: "sq" },
            { comboId: "n4d" },
            { comboId: "nx", normalCount: 2 },
            { comboId: "se" },
            { comboId: "nx", normalCount: 1 },
            { comboId: "sq" },
          ];
          c1Seq.forEach((item, k) => {
            out.push({
              uid: `${uidBase}-${k + 1}`,
              slotIndex: flinsIdxForRot,
              comboId: item.comboId,
              ...(item.normalCount != null ? { normalCount: item.normalCount } : {}),
            });
          });
          continue;
        }
        out.push(s);
      }
      return out;
    })();
    type ExpandedStep = RotationStep & { _overrideLabel?: string; _suppressLabel?: boolean };
    const steps: ExpandedStep[] = [];
    const NO_AUTO_N1_CHAR_IDS = new Set(["iansan", "arlecchino", "skirk"]);
    for (const s of rawSteps) {
      if (s.normalFollowUp && s.slotIndex >= 0 && s.slotIndex < slots.length) {
        const sc = chars[s.slotIndex];
        const sCombos = sc.getCombos ? sc.getCombos(slots[s.slotIndex].constellation) : sc.combos;
        const baseN = sCombos.find((c) => c.id === s.comboId);
        if (!baseN) {
          steps.push(s);
          continue;
        }
        const maxN = baseN.normalSequence?.length ?? 1;
        const clampedN = Math.max(1, Math.min(maxN, Math.round(s.normalCount ?? 1)));
        const charged = sCombos.find((c) => c.kind === "charged" && !c.hidden);
        const suffix =
          s.normalFollowUp === "c"
            ? charged
              ? "C"
              : ""
            : s.normalFollowUp === "cd"
              ? charged
                ? "Cd"
                : "d"
              : "d";
        steps.push({
          ...s,
          normalFollowUp: undefined,
          _overrideLabel: `N${clampedN}${suffix}`,
        });
        if ((s.normalFollowUp === "c" || s.normalFollowUp === "cd") && charged) {
          steps.push({
            uid: `${s.uid}-c`,
            slotIndex: s.slotIndex,
            comboId: charged.id,
            _suppressLabel: true,
          });
        }
        if (s.normalFollowUp === "d" || s.normalFollowUp === "cd") {
          steps.push({
            uid: `${s.uid}-d`,
            slotIndex: s.slotIndex,
            comboId: DASH_COMBO_ID,
            _suppressLabel: true,
          });
        }
      } else if (
        (s.comboId === "c" || s.comboId === "ca") &&
        s.slotIndex >= 0 &&
        s.slotIndex < slots.length
      ) {
        // 片手剣・長柄武器キャラは直前に通常攻撃がない単独重撃(C)の場合、仕様どおり自動でN1を含める
        const sc = chars[s.slotIndex];
        const sCombos = sc.getCombos ? sc.getCombos(slots[s.slotIndex].constellation) : sc.combos;
        const cb = sCombos.find((c) => c.id === s.comboId);
        const nxCombo = sCombos.find((c) => c.normalSequence && c.normalSequence.length > 0);
        const prevStep = steps[steps.length - 1];
        const prevIsSameNormal =
          prevStep != null &&
          prevStep.slotIndex === s.slotIndex &&
          sCombos.find((c) => c.id === prevStep.comboId)?.kind === "normal";
        const needsAutoN1 =
          (sc.weaponType === "sword" || sc.weaponType === "polearm") &&
          !NO_AUTO_N1_CHAR_IDS.has(sc.id) &&
          cb?.kind === "charged" &&
          !cb.hits.some((h) => h.category === "normal") &&
          !prevIsSameNormal &&
          nxCombo != null;
        if (needsAutoN1 && nxCombo) {
          steps.push({
            uid: `${s.uid}-auton1`,
            slotIndex: s.slotIndex,
            comboId: nxCombo.id,
            normalCount: 1,
            _overrideLabel: "N1C",
          });
          steps.push({
            ...s,
            _suppressLabel: true,
          });
        } else {
          steps.push(s);
        }
      } else {
        steps.push(s);
      }
    }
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

    for (let stepIdx = 0; stepIdx < steps.length; stepIdx++) {
      const step = steps[stepIdx];
      let slotIdx = step.slotIndex;

      // 共通移動・キャンセルアクション (D / J / W)
      const moveMeta = MOVE_CANCEL_META[step.comboId];
      if (moveMeta) {
        const targetSlotIdx =
          slotIdx >= 0 && slotIdx < slots.length ? slotIdx : lastActiveSlot;
        const targetChar = targetSlotIdx >= 0 ? chars[targetSlotIdx] : undefined;
        // マーヴィカ双駆輪中の D は自動的に双駆輪ダッシュ攻撃 (159.8%) として実行
        if (
          step.comboId === DASH_COMBO_ID &&
          targetChar?.id === "mavuika" &&
          currentTime <= tlState.mavuikaBikeEndAt + 1e-6
        ) {
          slotIdx = targetSlotIdx;
        } else {
          if (slotIdx >= 0 && slotIdx < slots.length) {
            if (currentGroupSlot !== slotIdx) {
              flushGroupLabel();
              currentGroupSlot = slotIdx;
            }
            if (!step._suppressLabel) {
              currentGroupActions.push(step._overrideLabel ?? moveMeta.shortLabel);
            }
            if (lastActiveSlot >= 0 && lastActiveSlot !== slotIdx) {
              const swapReadyAt = lastSwapAt + SWAP_CD;
              if (swapReadyAt > currentTime + 0.005) currentTime = swapReadyAt;
              currentTime += SWAP_DELAY;
              lastSwapAt = currentTime;
            } else if (lastActiveSlot < 0) {
              lastSwapAt = -99;
            }
            lastActiveSlot = slotIdx;
          } else {
            if (currentGroupSlot >= 0) {
              if (!step._suppressLabel) {
              currentGroupActions.push(step._overrideLabel ?? moveMeta.shortLabel);
            }
            } else {
              rotStepLabels.push(moveMeta.shortLabel);
            }
          }
          if (targetSlotIdx >= 0) {
            activeSegments.push({
              start: currentTime,
              end: currentTime + moveMeta.duration,
              slotIndex: targetSlotIdx,
            });
          }
          currentTime += moveMeta.duration;
          continue;
        }
      }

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
            if (prevWeapon.onSwapOut) {
              const prevSlot = lastActiveSlot;
              prevWeapon.onSwapOut({
                time: currentTime,
                slotIndex: prevSlot,
                refinement: slots[prevSlot].refinement,
                char: chars[prevSlot],
                state: weaponActionStates[prevSlot],
                expireBuffPrefix: (prefix, atTime) => expireBuffPrefix(prevSlot, prefix, atTime),
              });
            }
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
      const isSwappingIn = lastActiveSlot >= 0 && lastActiveSlot !== slotIdx;
      const isSwirlOnly = !hasStellarConduct && hasStellarSwirl;

      let resolvedComboId =
        step.comboId === DASH_COMBO_ID && char.id === "mavuika"
          ? "d"
          : char.id === "mitya" && (step.comboId === "ca5" || step.comboId === "ca4")
            ? "ca"
            : char.id === "navia" && (step.comboId === "e_3n2" || step.comboId === "2e_n3")
              ? "e"
              : char.id === "nefer" && step.comboId === "mabo"
                ? "ca"
                : step.comboId;

      // 状態に応じた単一ボタンからの自動切替
      if (char.id === "aethercryo" || char.id === "luminecryo") {
        if (resolvedComboId === "q") {
          resolvedComboId = isSwirlOnly ? "q_swirl" : "q";
        } else if (resolvedComboId === "ca" || resolvedComboId === "n2cd") {
          if ((hasStellarConduct || hasStellarSwirl) && currentTime >= tlState.aethercryoStarCaReadyAt - 1e-6) {
            const prefix = resolvedComboId === "n2cd" ? "n2cd" : "ca";
            resolvedComboId = isSwirlOnly ? `${prefix}_swirl` : `${prefix}_conduct`;
            tlState.aethercryoStarCaReadyAt = currentTime + 15;
          }
        }
      } else if (char.id === "odette") {
        if (resolvedComboId === "e" && currentTime <= tlState.odetteRecastEndAt + 1e-6) {
          resolvedComboId = isSwirlOnly ? "se_swirl" : "se";
          tlState.odetteRecastEndAt = -99;
        } else if (resolvedComboId === "se" && isSwirlOnly) {
          resolvedComboId = "se_swirl";
        }
      } else if (char.id === "anastasia") {
        if (resolvedComboId === "q" && currentTime <= tlState.anastasiaHonorEndAt + 1e-6) {
          resolvedComboId = "q_honor";
        } else if (
          (resolvedComboId === "e" || resolvedComboId === "se") &&
          currentTime <= tlState.anastasiaDoomEndAt + 1e-6
        ) {
          tlState.anastasiaC6HonorReady = false;
          tlState.anastasiaDoomStage += 1;
          resolvedComboId =
            tlState.anastasiaDoomStage === 1
              ? "se1"
              : tlState.anastasiaDoomStage === 2
                ? "se2"
                : "se3";
          if (tlState.anastasiaDoomStage >= 3) {
            tlState.anastasiaDoomEndAt = -99;
            tlState.anastasiaHonorEndAt = -99;
            tlState.anastasiaDoomStage = 0;
          }
        } else if (
          (resolvedComboId === "n" || resolvedComboId === "n3") &&
          slot.constellation >= 6 &&
          tlState.anastasiaC6HonorReady &&
          steps[stepIdx - 1]?.slotIndex === slotIdx &&
          steps[stepIdx - 1]?.comboId === "he" &&
          steps[stepIdx + 1]?.slotIndex === slotIdx &&
          steps[stepIdx + 1]?.comboId === "q"
        ) {
          resolvedComboId = "se_c6";
          tlState.anastasiaC6HonorReady = false;
        } else if (
          (resolvedComboId === "e" || resolvedComboId === "se") &&
          slot.constellation >= 6 &&
          tlState.anastasiaC6HonorReady
        ) {
          resolvedComboId = "se_c6";
          tlState.anastasiaC6HonorReady = false;
        } else if (resolvedComboId === "se_c6") {
          tlState.anastasiaC6HonorReady = false;
        }
      } else if (char.id === "danika") {
        if (resolvedComboId === "e" && currentTime <= tlState.danikaAnchorEndAt + 1e-6) {
          resolvedComboId = isSwappingIn ? "se" : "sweep_e";
        }
      } else if (char.id === "skirk") {
        if (resolvedComboId === "q" && currentTime <= tlState.skirkSevenPhaseEndAt + 1e-6) {
          resolvedComboId = "q_ext";
        }
      } else if (char.id === "flins") {
        if (resolvedComboId === "e" && currentTime <= tlState.flinsEEndAt + 1e-6) {
          resolvedComboId = "se";
        } else if (resolvedComboId === "q" && currentTime <= tlState.flinsSqEndAt + 1e-6) {
          resolvedComboId = "sq";
        }
      } else if (char.id === "varesa") {
        if (resolvedComboId === "q" && currentTime <= tlState.varesaApexEndAt + 1e-6) {
          resolvedComboId = "sq";
        }
      } else if (char.id === "vesna") {
        if ((resolvedComboId === "e" || resolvedComboId === "se") && currentTime <= tlState.vesnaModeEndAt + 1e-6) {
          const maxLv3 = slot.constellation >= 1 ? 4 : 3;
          if (tlState.vesnaLv3Used < maxLv3 && tlState.vesnaSwordEssence >= 6) {
            tlState.vesnaSwordEssence -= 6;
            tlState.vesnaSwordStage = Math.min(3, tlState.vesnaSwordStage + 1);
            if (tlState.vesnaSwordStage >= 3) {
              tlState.vesnaLv3Used += 1;
            }
            resolvedComboId =
              tlState.vesnaSwordStage === 1
                ? "se1"
                : tlState.vesnaSwordStage === 2
                  ? "se2"
                  : "se3";
            if (tlState.vesnaLv3Used >= maxLv3) {
              tlState.vesnaModeEndAt = -99;
            }
          }
        }
      } else if (char.id === "lohen") {
        if (resolvedComboId === "e" && currentTime <= tlState.lohenModeEndAt + 1e-6) {
          resolvedComboId = "se";
        }
      } else if (char.id === "varka") {
        if (resolvedComboId === "e" && currentTime <= tlState.varkaModeEndAt + 1e-6) {
          resolvedComboId = "se";
        }
      } else if (char.id === "zibai") {
        if (resolvedComboId === "e" && currentTime <= tlState.zibaiModeEndAt + 1e-6) {
          resolvedComboId = "se";
        }
      } else if (char.id === "linnea") {
        if (resolvedComboId === "e" && currentTime <= tlState.linneaRecastEndAt + 1e-6) {
          resolvedComboId = "se";
          tlState.linneaRecastEndAt = -99;
        }
      } else if (char.id === "chasca") {
        if (resolvedComboId === "ca" && currentTime <= tlState.chascaFlyEndAt + 1e-6) {
          resolvedComboId = "ca_multi";
        }
      } else if (char.id === "kinich") {
        if (resolvedComboId === "e" && currentTime <= tlState.kinichLinkEndAt + 1e-6) {
          resolvedComboId = "se";
        } else if (resolvedComboId === "nx" && currentTime <= tlState.kinichLinkEndAt + 1e-6) {
          resolvedComboId = "loop";
        }
      } else if (char.id === "mualani") {
        if (resolvedComboId === "nx" && currentTime <= tlState.mualaniSurfEndAt + 1e-6) {
          resolvedComboId = "se";
        }
      } else if (char.id === "durin") {
        if (resolvedComboId === "nx" && currentTime <= tlState.durinPendingTransformAt + 1e-6) {
          resolvedComboId = "se_black";
          tlState.durinPendingTransformAt = -99;
        }
      } else if (char.id === "clorinde") {
        if (resolvedComboId === "e" && currentTime <= tlState.clorindeVigilEndAt + 1e-6) {
          resolvedComboId = "se";
        } else if (resolvedComboId === "n" && currentTime <= tlState.clorindeVigilEndAt + 1e-6) {
          resolvedComboId = "sn";
        }
      } else if (char.id === "xianyun" || char.id === "xianyun_new") {
        if (resolvedComboId === "e" && tlState.xianyunLeapCount > 0 && tlState.xianyunLeapCount < 3 && currentTime <= tlState.xianyunLeapEndAt + 1e-6) {
          resolvedComboId = "se_leap";
        } else if (resolvedComboId === "p" && tlState.xianyunLeapCount > 0 && currentTime <= tlState.xianyunLeapEndAt + 1e-6) {
          resolvedComboId = tlState.xianyunLeapCount >= 3 ? "sp3" : tlState.xianyunLeapCount === 2 ? "sp2" : "sp1";
          tlState.xianyunLeapCount = 0;
          tlState.xianyunLeapEndAt = -99;
        }
      } else if (char.id === "wriothesley") {
        if (hasStellarConduct) {
          if (["n", "c", "n5", "n5cd", "n5c", "n5n2cd", "n5n2c"].includes(resolvedComboId)) {
            resolvedComboId = `${resolvedComboId}_stellar`;
          }
        }
      } else if (char.id === "nilou") {
        if (resolvedComboId === "e" && tlState.nilouStep > 0 && currentTime <= tlState.nilouEndAt + 1e-6) {
          resolvedComboId = tlState.nilouStep === 1 ? "se1" : tlState.nilouStep === 2 ? "se2" : "se3";
        }
      } else if (char.id === "cyno") {
        if (resolvedComboId === "q" && hasStellarConduct) {
          resolvedComboId = "q_stellar";
        } else if (resolvedComboId === "se" && hasStellarConduct) {
          resolvedComboId = "se_stellar";
        } else if (resolvedComboId === "n5dn3se" && hasStellarConduct) {
          resolvedComboId = "n5dn3se_stellar";
        } else if (resolvedComboId === "n5dn2se" && hasStellarConduct) {
          resolvedComboId = "n5dn2se_stellar";
        } else if (resolvedComboId === "e" && currentTime <= tlState.cynoBurstEndAt + 1e-6) {
          resolvedComboId = "e_burst";
        } else if (resolvedComboId === "n" && currentTime <= tlState.cynoBurstEndAt + 1e-6) {
          resolvedComboId = "sn";
        }
      } else if (char.id === "tighnari") {
        if (resolvedComboId === "c" && tlState.tighnariFastCa > 0 && currentTime <= tlState.tighnariFastCaEndAt + 1e-6) {
          resolvedComboId = "c_fast";
          tlState.tighnariFastCa -= 1;
        }
      } else if (char.id === "kamisatoayato") {
        if (resolvedComboId === "n" && currentTime <= tlState.ayatoSkillEndAt + 1e-6) {
          resolvedComboId = "sn";
        }
      } else if (char.id === "yaemiko") {
        if (resolvedComboId === "e") {
          if (currentTime > tlState.yaeTotemEndAt) tlState.yaeTotemCount = 0;
          if (tlState.yaeTotemCount >= 2) {
            resolvedComboId = "se_full";
            tlState.yaeTotemCount = 0;
          }
        }
      } else if (char.id === "kokomi") {
        if (resolvedComboId === "n" && currentTime <= tlState.kokomiBurstEndAt + 1e-6) {
          resolvedComboId = "sn";
        }
      } else if (char.id === "raiden") {
        if (currentTime <= tlState.raidenBurstEndAt + 1e-6) {
          if (resolvedComboId === "n") resolvedComboId = "sn";
          else if (resolvedComboId === "c") resolvedComboId = "sc";
        }
      } else if (char.id === "tartaglia") {
        if (resolvedComboId === "q" && currentTime <= tlState.tartagliaMeleeEndAt + 1e-6) {
          resolvedComboId = "sq";
        }
      } else if (char.id === "diluc") {
        if (resolvedComboId === "e" && tlState.dilucEStep > 0 && currentTime <= tlState.dilucEEndAt + 1e-6) {
          resolvedComboId = tlState.dilucEStep === 1 ? "se2" : "se3";
        }
      } else if (char.id === "keqing" || char.id === "keqing_new" || char.id === "keqing_v3") {
        if (resolvedComboId === "e" && currentTime <= tlState.keqingStilettoEndAt + 1e-6) {
          resolvedComboId = "se";
        }
      } else if (char.id === "ganyu_new" || char.id === "ganyu_v3") {
        if (resolvedComboId === "q") {
          const cryoCount = chars.filter((c) => c.element === "cryo").length;
          if (cryoCount === 1) resolvedComboId = "q_solo";
        } else if (
          resolvedComboId === "c" &&
          slot.constellation >= 6 &&
          currentTime <= tlState.ganyuNewC6InstantUntil + 1e-6
        ) {
          resolvedComboId = "c_instant";
          tlState.ganyuNewC6InstantUntil = -99;
        }
      } else if (char.id === "sethos") {
        if (resolvedComboId === "n" && currentTime <= tlState.sethosBurstEndAt + 1e-6) {
          resolvedComboId = "sn";
        }
      } else if (char.id === "gaming") {
        if (resolvedComboId === "e" && currentTime <= tlState.gamingBurstEndAt + 1e-6) {
          resolvedComboId = "se";
        }
      } else if (char.id === "chevreuse") {
        if (resolvedComboId === "he" && tlState.chevreuseC4Shots > 0 && currentTime <= tlState.chevreuseC4EndAt + 1e-6) {
          resolvedComboId = "she_free";
          tlState.chevreuseC4Shots -= 1;
        }
      }

      const baseCombo = combos.find((c) => c.id === resolvedComboId);
      if (!baseCombo) continue;

      // 可変回数通常攻撃 N(x): 1〜最大段数へクランプして動的展開
      let combo: ComboActionDef = baseCombo;
      if (baseCombo.normalSequence && baseCombo.normalSequence.length > 0) {
        const maxN = baseCombo.normalSequence.length;
        const rawN = step.normalCount ?? 1;
        const clampedN = Math.max(
          1,
          Math.min(maxN, Math.round(Number.isFinite(rawN) ? rawN : 1)),
        );
        let accDur = 0;
        const seqHits: HitSpec[] = [];
        for (let si = 0; si < clampedN; si++) {
          const seg = baseCombo.normalSequence[si];
          for (const h of seg.hits) {
            seqHits.push({ ...h, offset: accDur + h.offset });
          }
          accDur += seg.stepDuration;
        }
        combo = {
          ...baseCombo,
          shortLabel: `N${clampedN}`,
          name: `通常攻撃 N${clampedN}`,
          duration: Number(accDur.toFixed(2)),
          hits: seqHits,
          ...(baseCombo.reducesCd
            ? { reducesCd: { ...baseCombo.reducesCd, amount: baseCombo.reducesCd.amount * clampedN } }
            : {}),
        };
      } else if (baseCombo.customWaitMeta) {
        const meta = baseCombo.customWaitMeta;
        const maxF = meta.maxFrames ?? 120;
        const rawF = step.waitFrames ?? meta.defaultFrames;
        const clampedF = Math.max(0, Math.min(maxF, Math.round(Number.isFinite(rawF) ? rawF : meta.defaultFrames)));
        const extraSec = clampedF / 60;
        combo = {
          ...baseCombo,
          shortLabel: `${meta.prefix}${clampedF}${meta.suffix}`,
          duration: Number((baseCombo.duration + extraSec).toFixed(4)),
          hits: baseCombo.hits.map((h) => ({ ...h, offset: Number((h.offset + extraSec).toFixed(4)) })),
          ...(baseCombo.particles
            ? { particles: baseCombo.particles.map((p) => ({ ...p, offset: Number((p.offset + extraSec).toFixed(4)) })) }
            : {}),
        };
      }

      if (currentGroupSlot !== slotIdx) {
        flushGroupLabel();
        currentGroupSlot = slotIdx;
      }
      if (!step._suppressLabel) {
        currentGroupActions.push(step._overrideLabel ?? combo.shortLabel);
      }

      // キャラチェンジ時間反映（Swap CD 1.00秒チェック + 切替ディレイ 12f）
      if (lastActiveSlot >= 0 && lastActiveSlot !== slotIdx) {
        const swapReadyAt = lastSwapAt + SWAP_CD;
        if (swapReadyAt > currentTime + 0.005) {
          currentTime = swapReadyAt;
        }
        // 龍殺しの英傑譚: 装備キャラから別キャラへ切り替えた際、切替先キャラの攻撃力+24〜48% (10s, CD20s)
        const prevWeapon = weapons[lastActiveSlot];
        if (prevWeapon.onSwapOut) {
          const prevSlot = lastActiveSlot;
          prevWeapon.onSwapOut({
            time: currentTime,
            slotIndex: prevSlot,
            refinement: slots[prevSlot].refinement,
            char: chars[prevSlot],
            state: weaponActionStates[prevSlot],
            expireBuffPrefix: (prefix, atTime) => expireBuffPrefix(prevSlot, prefix, atTime),
          });
        }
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
        // 新キャラ登場時フック（流浪楽章など）
        if (weapon.onSwapIn) {
          weapon.onSwapIn({
            time: currentTime,
            slotIndex: slotIdx,
            refinement: slot.refinement,
            char,
            state: weaponActionStates[slotIdx],
            addBuff: (b) => {
              scheduledBuffs.push({
                id: `wpn-in:${slotIdx}:${b.id}:${b.start.toFixed(2)}`,
                sourceSlot: slotIdx,
                target: b.target,
                start: b.start,
                end: b.start + b.duration,
                spec: {
                  id: `wpn:${b.id}`,
                  label: b.label,
                  target: b.target,
                  startOffset: 0,
                  duration: b.duration,
                  stats: b.stats,
                  dynamic: b.dynamic,
                },
              });
            },
          });
        }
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
        // 祭礼武器 (祭礼の剣/大剣/断片/弓: 古祠の瓏は除外) のスキルCTリセット (R1〜R5: CT 30/26/22/19/16s)
        const isSacResetWeapon =
          combo.kind === "skill" &&
          (weapon.id === "sacrificialbow" ||
            weapon.id === "sacrificialsword" ||
            weapon.id === "sacrificialfragments" ||
            weapon.id === "sacrificialgreatsword");
        if (isSacResetWeapon) {
          const sacKey = `sac:${slotIdx}`;
          const sacReady = cdReadyAt.get(sacKey) ?? -99;
          if (currentTime >= sacReady - 1e-6) {
            const sacCdTable = [30, 26, 22, 19, 16];
            const sacCd = sacCdTable[Math.max(0, Math.min(4, slot.refinement - 1))];
            cdReadyAt.set(cdKey, currentTime);
            cdReadyAt.set(sacKey, currentTime + sacCd);
          }
        }
      }

      const actionStart = currentTime;

      // クールタイム短縮 (例: アルレッキーノ通常連撃によるスキルCT短縮)
      if (combo.reducesCd) {
        const key = `${slotIdx}:${combo.reducesCd.cdGroup}`;
        const prev = cdReadyAt.get(key) ?? 0;
        cdReadyAt.set(key, Math.max(actionStart, prev - combo.reducesCd.amount));
      }

      // 攻撃後の D / J / W キャンセルによるモーション短縮を先読み計算
      const nextStep = steps[stepIdx + 1];
      const nextMoveMeta = nextStep ? MOVE_CANCEL_META[nextStep.comboId] : undefined;
      const isCanceledByNext =
        !!nextMoveMeta &&
        (nextStep.slotIndex < 0 || nextStep.slotIndex === slotIdx);

      let effectiveDuration = combo.duration;
      if (isCanceledByNext && nextMoveMeta) {
        const explicit = combo.cancelDuration?.[nextMoveMeta.cancelKey];
        if (explicit != null) {
          effectiveDuration = Math.min(combo.duration, explicit);
        } else if (combo.hits.length > 0) {
          const maxHitOffset = Math.max(
            ...combo.hits.map(
              (h) => h.offset + (h.hits && h.hits > 1 ? (h.hits - 1) * (h.hitInterval ?? 0) : 0),
            ),
          );
          if (nextMoveMeta.cancelKey === "walk") {
            effectiveDuration = Math.min(
              combo.duration,
              Math.max(maxHitOffset + 0.05, combo.duration * 0.78),
            );
          } else {
            effectiveDuration = Math.min(combo.duration, maxHitOffset + 1 / 60);
          }
        }
      }

      // タイムライン状態の更新（次アクション自動切替用）
      if (char.id === "anastasia") {
        if (resolvedComboId === "he") {
          tlState.anastasiaHonorEndAt = actionStart + 15;
          tlState.anastasiaDoomEndAt = -99;
          tlState.anastasiaDoomStage = 0;
          if (slot.constellation >= 6) {
            tlState.anastasiaC6HonorReady = true;
          }
        } else if (resolvedComboId === "e") {
          tlState.anastasiaHonorEndAt = -99;
          tlState.anastasiaDoomEndAt = -99;
          tlState.anastasiaDoomStage = 0;
          tlState.anastasiaC6HonorReady = false;
        } else if (resolvedComboId === "q_honor") {
          tlState.anastasiaHonorEndAt = actionStart + 14;
          tlState.anastasiaDoomEndAt = actionStart + 14;
          tlState.anastasiaDoomStage = 0;
        }
      } else if (char.id === "danika") {
        if (resolvedComboId === "e" || resolvedComboId === "se") {
          tlState.danikaAnchorEndAt = actionStart + 25;
        }
      } else if (char.id === "odette") {
        if (resolvedComboId === "e" || resolvedComboId === "q") {
          tlState.odetteRecastEndAt = actionStart + 6;
        }
      } else if (char.id === "skirk") {
        if (resolvedComboId === "e") tlState.skirkSevenPhaseEndAt = actionStart + 12.5;
        if (resolvedComboId === "q") tlState.skirkSevenPhaseEndAt = -99;
      } else if (char.id === "flins") {
        if (resolvedComboId === "e") tlState.flinsEEndAt = actionStart + 10;
        if (resolvedComboId === "se") tlState.flinsSqEndAt = actionStart + 6;
        if (resolvedComboId === "sq") tlState.flinsSqEndAt = -99;
      } else if (char.id === "varesa") {
        if (resolvedComboId === "q") {
          tlState.varesaPassionate = true;
        } else if (resolvedComboId === "p" || resolvedComboId === "ecp" || resolvedComboId === "cp") {
          if (tlState.varesaPassionate) {
            tlState.varesaApexEndAt = actionStart + 3;
            tlState.varesaPassionate = false;
          } else {
            tlState.varesaPassionate = true;
          }
        } else if (resolvedComboId === "sq") {
          tlState.varesaApexEndAt = -99;
        }
      } else if (char.id === "vesna") {
        if (resolvedComboId === "e") {
          tlState.vesnaModeEndAt = actionStart + 15;
          tlState.vesnaSwordStage = 0;
          tlState.vesnaSwordEssence = 12; // 2層 × 6pt
          tlState.vesnaLv3Used = 0;
        } else if (currentTime <= tlState.vesnaModeEndAt + 1e-6) {
          if (resolvedComboId === "n") {
            const cnt = step.normalCount ?? 1;
            // KQMsim vesna/attack.go: N1:+1, N2:+1, N3(2hit):+2, N4:+1, N5:+1, N6:+3
            const naPts = [0, 1, 2, 4, 5, 6, 9];
            const gain = naPts[Math.min(6, Math.max(1, cnt))] ?? 1;
            tlState.vesnaSwordEssence = Math.min(18, tlState.vesnaSwordEssence + gain);
          } else if (resolvedComboId === "ca") {
            tlState.vesnaSwordEssence = Math.min(18, tlState.vesnaSwordEssence + 2);
          } else if (resolvedComboId === "n1c") {
            tlState.vesnaSwordEssence = Math.min(18, tlState.vesnaSwordEssence + 3);
          } else if (resolvedComboId === "n3c") {
            tlState.vesnaSwordEssence = Math.min(18, tlState.vesnaSwordEssence + 6);
          } else if (resolvedComboId === "q") {
            tlState.vesnaSwordEssence = Math.min(18, tlState.vesnaSwordEssence + 6);
          }
        }
      } else if (char.id === "lohen") {
        if (resolvedComboId === "e") tlState.lohenModeEndAt = actionStart + 13;
      } else if (char.id === "varka") {
        if (resolvedComboId === "e") tlState.varkaModeEndAt = actionStart + 12;
      } else if (char.id === "zibai") {
        if (resolvedComboId === "e") tlState.zibaiModeEndAt = actionStart + 15;
      } else if (char.id === "linnea") {
        if (resolvedComboId === "e") tlState.linneaRecastEndAt = actionStart + 3;
      } else if (char.id === "chasca") {
        if (resolvedComboId === "e") tlState.chascaFlyEndAt = actionStart + 10;
        if (resolvedComboId === "q") tlState.chascaFlyEndAt = -99;
      } else if (char.id === "kinich") {
        if (resolvedComboId === "e") tlState.kinichLinkEndAt = actionStart + 10;
      } else if (char.id === "mualani") {
        if (resolvedComboId === "e") tlState.mualaniSurfEndAt = actionStart + 10;
      } else if (char.id === "mavuika") {
        if (resolvedComboId === "q" || resolvedComboId === "c" || resolvedComboId === "f") {
          tlState.mavuikaBikeEndAt = actionStart + 9;
        } else if (resolvedComboId === "e") {
          tlState.mavuikaBikeEndAt = -99;
        }
      } else if (char.id === "durin") {
        if (resolvedComboId === "e") {
          tlState.durinPendingTransformAt = actionStart + 6;
        }
      } else if (char.id === "clorinde") {
        if (resolvedComboId === "e") {
          tlState.clorindeVigilEndAt = actionStart + 8.5;
        }
      } else if (char.id === "xianyun" || char.id === "xianyun_new") {
        if (resolvedComboId === "e") {
          tlState.xianyunLeapCount = 1;
          tlState.xianyunLeapEndAt = actionStart + 4.0;
        } else if (resolvedComboId === "se_leap") {
          tlState.xianyunLeapCount = Math.min(3, tlState.xianyunLeapCount + 1);
          tlState.xianyunLeapEndAt = actionStart + 4.0;
        }
      } else if (char.id === "nilou") {
        if (resolvedComboId === "e") {
          tlState.nilouStep = 1;
          tlState.nilouEndAt = actionStart + 10.0;
        } else if (resolvedComboId === "se1") {
          tlState.nilouStep = 2;
        } else if (resolvedComboId === "se2") {
          tlState.nilouStep = 3;
        } else if (resolvedComboId === "se3") {
          tlState.nilouStep = 0;
          tlState.nilouEndAt = -99;
        }
      } else if (char.id === "cyno") {
        if (resolvedComboId === "q" || resolvedComboId === "q_stellar") {
          tlState.cynoBurstEndAt = actionStart + 18.0;
        }
      } else if (char.id === "tighnari") {
        if (resolvedComboId === "e") {
          tlState.tighnariFastCa = 3;
          tlState.tighnariFastCaEndAt = actionStart + 12.0;
        }
      } else if (char.id === "kamisatoayato") {
        if (resolvedComboId === "e") {
          tlState.ayatoSkillEndAt = actionStart + 6.0;
        }
      } else if (char.id === "yaemiko") {
        if (resolvedComboId === "e") {
          tlState.yaeTotemCount += 1;
          tlState.yaeTotemEndAt = actionStart + 14.0;
        } else if (resolvedComboId === "q") {
          tlState.yaeTotemCount = 0;
          tlState.yaeTotemEndAt = -99;
        }
      } else if (char.id === "kokomi") {
        if (resolvedComboId === "q") {
          tlState.kokomiBurstEndAt = actionStart + 10.5;
        }
      } else if (char.id === "raiden") {
        if (resolvedComboId === "q") {
          tlState.raidenBurstEndAt = actionStart + 9.0;
        }
      } else if (char.id === "tartaglia") {
        if (resolvedComboId === "e") {
          tlState.tartagliaMeleeEndAt = actionStart + 10.0;
        }
      } else if (char.id === "diluc") {
        if (resolvedComboId === "e") {
          tlState.dilucEStep = 1;
          tlState.dilucEEndAt = actionStart + 4.5;
        } else if (resolvedComboId === "se2") {
          tlState.dilucEStep = 2;
          tlState.dilucEEndAt = actionStart + 4.5;
        } else if (resolvedComboId === "se3") {
          tlState.dilucEStep = 0;
          tlState.dilucEEndAt = -99;
        }
      } else if (char.id === "keqing" || char.id === "keqing_new" || char.id === "keqing_v3") {
        if (resolvedComboId === "e") {
          tlState.keqingStilettoEndAt = actionStart + 5.0;
        } else if (resolvedComboId === "se") {
          tlState.keqingStilettoEndAt = -99;
        }
      } else if (char.id === "ganyu_new" || char.id === "ganyu_v3") {
        if (resolvedComboId === "e" && slot.constellation >= 6) {
          tlState.ganyuNewC6InstantUntil = actionStart + 30.0;
        }
      } else if (char.id === "sethos") {
        if (resolvedComboId === "q") {
          tlState.sethosBurstEndAt = actionStart + 8.0;
        }
      } else if (char.id === "gaming") {
        if (resolvedComboId === "q") {
          tlState.gamingBurstEndAt = actionStart + 13.5;
        }
      } else if (char.id === "chevreuse") {
        if (resolvedComboId === "q" && slot.constellation >= 4) {
          tlState.chevreuseC4Shots = 2;
          tlState.chevreuseC4EndAt = actionStart + 6.5;
        }
      }

      activeSegments.push({
        start: actionStart,
        end: actionStart + effectiveDuration,
        slotIndex: slotIdx,
      });

      // 爆発エネルギー消費イベント
      if (combo.usesBurstEnergy && char.energyCost > 0) {
        burstTimesBySlot[slotIdx].push(actionStart + 0.05);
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

      // 聖遺物4セット アクション発動フック（旧貴族・天からの贈り物・追憶のしめ縄・炎魔女・残響の森・歴史の遺物等）
      if (artifact.onAction) {
        const flags = slotPartyFlags[slotIdx];
        artifact.onAction({
          time: actionStart,
          slotIndex: slotIdx,
          char,
          slot,
          combo,
          partyChars: chars,
          partySlots: slots,
          partyElements,
          hasStellar,
          hasHexerei: flags.hasHexerei,
          isHexereiChar: HEXEREI_CHAR_IDS.has(char.id),
          hasHealer: flags.hasHealer,
          hasHpChange: flags.hasHpChange,
          hasBondOfLife: flags.hasBondOfLife,
          hasSelfShield: flags.hasSelfShield,
          isLowHp: flags.isLowHp,
          moonsignCount: flags.moonsignCount,
          hasNightsoul: isNatlanCharId(char.id),
          onFieldSeconds: activeSegments.reduce(
            (sum, seg) =>
              seg.slotIndex === slotIdx && seg.start < actionStart
                ? sum + Math.max(0, Math.min(seg.end, actionStart) - seg.start)
                : sum,
            0,
          ),
          rotationMode: settings.rotationMode,
          state: artifactActionStates[slotIdx],
          addBuff: (b) => {
            const specId = b.target === "party" ? `art4:${b.id}` : `art4-self:${b.id}`;
            scheduledBuffs.push({
              id: `art4:${slotIdx}:${b.id}:${b.start.toFixed(2)}`,
              sourceSlot: slotIdx,
              target: b.target,
              start: b.start,
              end: b.start + b.duration,
              spec: {
                id: specId,
                label: b.label,
                target: b.target,
                startOffset: 0,
                duration: b.duration,
                stats: b.stats,
                dynamic: b.dynamic,
              },
            });
          },
          addFlatEnergy: (amount, offsetSec = 0.2, label) => {
            energyEvents.push({
              time: actionStart + offsetSec,
              kind: "flat",
              slotIndex: slotIdx,
              activeSlot: slotIdx,
              flatAmount: amount,
              target: "self",
              label: label ?? `${char.name} ${artifact.name}`,
            });
          },
        });
      } else if (artifact.fourPieceTeamBuff) {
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

      // 武器アクション発動フック（三日月の含光・蒼耀・天空の刃・蝶の羽化・海淵・船渠剣・赦罪・静水流転・霧切・新たなる枝等）
      if (weapon.onAction) {
        const flags = slotPartyFlags[slotIdx];
        weapon.onAction({
          time: actionStart,
          slotIndex: slotIdx,
          refinement: slot.refinement,
          char,
          slot,
          combo,
          partyChars: chars,
          partySlots: slots,
          partyElements,
          hasStellar,
          hasHexerei: flags.hasHexerei,
          hasHealer: flags.hasHealer,
          hasHpChange: flags.hasHpChange,
          hasBondOfLife: flags.hasBondOfLife,
          hasSelfShield: flags.hasSelfShield,
          isLowHp: flags.isLowHp,
          moonsignCount: flags.moonsignCount,
          hasNightsoul: isNatlanCharId(char.id),
          onFieldSeconds: activeSegments.reduce(
            (sum, seg) => (seg.slotIndex === slotIdx && seg.start < actionStart ? sum + Math.max(0, Math.min(seg.end, actionStart) - seg.start) : sum),
            0,
          ),
          rotationMode: settings.rotationMode,
          state: weaponActionStates[slotIdx],
          addBuff: (b) => {
            scheduledBuffs.push({
              id: `wpn:${slotIdx}:${b.id}:${b.start.toFixed(2)}`,
              sourceSlot: slotIdx,
              target: b.target,
              start: b.start,
              end: b.start + b.duration,
              spec: {
                id: `wpn:${b.id}`,
                label: b.label,
                target: b.target,
                startOffset: 0,
                duration: b.duration,
                stats: b.stats,
                dynamic: b.dynamic,
              },
            });
          },
          addFlatEnergy: (amount, offsetSec = 0.2, label) => {
            if (amount <= 0) return;
            energyEvents.push({
              time: actionStart + offsetSec,
              kind: "flat",
              slotIndex: slotIdx,
              activeSlot: slotIdx,
              flatAmount: amount,
              target: "self",
              label: label ?? `${char.name} ${weapon.name}`,
            });
          },
        });
      }

      // パーティ全体アクション通知フック（タイダル・シャドーのヒーラー治療連動等）
      for (let wSlot = 0; wSlot < slots.length; wSlot++) {
        const wDef = weapons[wSlot];
        if (!wDef.onPartyAction) continue;
        wDef.onPartyAction({
          time: actionStart,
          ownerSlot: wSlot,
          actorSlot: slotIdx,
          refinement: slots[wSlot].refinement,
          ownerChar: chars[wSlot],
          actorChar: char,
          combo,
          partyChars: chars,
          partySlots: slots,
          hasHealer: slotPartyFlags[wSlot].hasHealer,
          state: weaponActionStates[wSlot],
          addBuff: (b) => {
            scheduledBuffs.push({
              id: `wpn:${wSlot}:${b.id}:${b.start.toFixed(2)}`,
              sourceSlot: wSlot,
              target: b.target,
              start: b.start,
              end: b.start + b.duration,
              spec: {
                id: `wpn:${b.id}`,
                label: b.label,
                target: b.target,
                startOffset: 0,
                duration: b.duration,
                stats: b.stats,
                dynamic: b.dynamic,
              },
            });
          },
        });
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

      // 戦闘フィールド用イベント（シールド・回復・自傷）をタイムラインへ登録
      if (SELF_SHIELD_CHAR_IDS.has(char.id) && (isSkillAction(combo) || isBurstAction(combo))) {
        scheduledCombatEvents.push({
          time: actionStart + 0.2,
          kind: "shield",
          slotIndex: slotIdx,
          duration: char.id === "zhongli" ? 20 : 12,
          label: `${char.name}シールド`,
        });
      }
      const healSpan = getHealActionSpanSec(char.id, combo);
      if (healSpan !== null) {
        const ticks = Math.max(1, Math.floor(healSpan / 2) + 1);
        for (let t = 0; t < ticks; t++) {
          scheduledCombatEvents.push({
            time: actionStart + 0.4 + t * 2.0,
            kind: "heal",
            slotIndex: slotIdx,
            targetSlot: -1, // チーム全体回復（単体回復でも出場中を確実にカバー）
            pctOfMax: 18,
            label: `${char.name}回復`,
          });
        }
      }
      if (
        (weapon.id === "prototypeamber" || weapon.id === "prototype_amber") &&
        isBurstAction(combo)
      ) {
        const pct = rScale(slot.refinement, 4, 6);
        for (let t = 0; t < 3; t++) {
          scheduledCombatEvents.push({
            time: actionStart + 2.0 * (t + 1),
            kind: "heal",
            slotIndex: slotIdx,
            targetSlot: -1,
            pctOfMax: pct,
            label: "試作金珀回復",
          });
        }
      }
      if (partyHasShogogi && (isSkillAction(combo) || isBurstAction(combo))) {
        const isYang = KEIDOU_YANG_CHAR_IDS.has(char.id);
        const isYin = KEIDOU_YIN_CHAR_IDS.has(char.id);
        let triggeredDaigogi = false;
        if (isYang) {
          if (
            lastYinSlot !== slotIdx &&
            actionStart - lastYinEQ <= 8.0 + 1e-6 &&
            actionStart >= nextDaigogiReadyAt - 1e-6
          ) {
            daigogiWindows.push([actionStart, actionStart + 30.0]);
            nextDaigogiReadyAt = actionStart + 18.0;
            triggeredDaigogi = true;
          }
        }
        if (isYin) {
          if (
            lastYangSlot !== slotIdx &&
            actionStart - lastYangEQ <= 8.0 + 1e-6 &&
            actionStart >= nextDaigogiReadyAt - 1e-6
          ) {
            daigogiWindows.push([actionStart, actionStart + 30.0]);
            nextDaigogiReadyAt = actionStart + 18.0;
            triggeredDaigogi = true;
          }
        }
        if (isYang) {
          lastYangEQ = actionStart;
          lastYangSlot = slotIdx;
        }
        if (isYin) {
          lastYinEQ = actionStart;
          lastYinSlot = slotIdx;
        }
        if (triggeredDaigogi && !xiaoNewDaigogiEnergyGranted) {
          const xnIdx = chars.findIndex((c) => c.id === "xiao_new" || c.id === "xiao_v3");
          if (xnIdx >= 0) {
            xiaoNewDaigogiEnergyGranted = true;
            energyEvents.push({
              time: actionStart,
              kind: "flat",
              slotIndex: xnIdx,
              activeSlot: slotIdx,
              flatAmount: 50,
              target: "self",
              label: "魈(new) 大合儀エネ+50",
            });
          }
        }
      }
      if (char.id === "furina" && isSkillAction(combo)) {
        // 本家サロン3体合計: 毎秒約2.4%HP消費 × 4人 (21s持続・下限50%)
        for (let t = 0; t < 14; t++) {
          scheduledCombatEvents.push({
            time: actionStart + 1.5 + t * 1.5,
            kind: "drain",
            slotIndex: slotIdx,
            targetSlot: -1,
            pctOfMax: 3.6,
            minHpPct: 50,
            label: "フリーナ自傷",
          });
        }
      } else if (char.id === "neuvillette" && (combo.kind === "charged" || combo.id.includes("ca"))) {
        // ヌヴィレット重撃自傷: 3s間の自傷合計-40% (下限50%) ※源水の雫吸収回復はneuvState側で吸収数×16%を動的実行
        for (let t = 0; t < 5; t++) {
          scheduledCombatEvents.push({
            time: actionStart + 0.6 + t * 0.5,
            kind: "drain",
            slotIndex: slotIdx,
            targetSlot: slotIdx,
            pctOfMax: 8,
            minHpPct: 50,
            label: "ヌヴィレット重撃自傷",
          });
        }
      } else if ((char.id === "hutao" || char.id === "hutao_new" || char.id === "hutao_v3") && isSkillAction(combo)) {
        scheduledCombatEvents.push({
          time: actionStart + 0.1,
          kind: "drain",
          slotIndex: slotIdx,
          targetSlot: slotIdx,
          pctOfMax: 30,
          minHpPct: 1,
          label: "胡桃自傷",
        });
      } else if (char.id === "kuki" && isSkillAction(combo)) {
        scheduledCombatEvents.push({
          time: actionStart + 0.1,
          kind: "drain",
          slotIndex: slotIdx,
          targetSlot: slotIdx,
          pctOfMax: 30,
          minHpPct: 20,
          label: "久岐忍自傷",
        });
      } else if ((char.id === "xiao" || char.id === "xiao_new" || char.id === "xiao_v3") && isBurstAction(combo)) {
        if (char.id === "xiao_new" || char.id === "xiao_v3") {
          xiaoNewBurstStarts.push(actionStart);
        }
        for (let t = 0; t < 15; t++) {
          scheduledCombatEvents.push({
            time: actionStart + 1.0 + t * 1.0,
            kind: "drain",
            slotIndex: slotIdx,
            targetSlot: slotIdx,
            pctOfMax: 2,
            minHpPct: 1,
            label: "魈自傷",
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

      currentTime = actionStart + effectiveDuration;
    }

    flushGroupLabel();
    if (rotStepLabels.length > 0) {
      rotationTextParts.push(rotStepLabels.join(" / "));
    }

    const rotDur = Math.max(0.01, currentTime - rotStart);
    perRotationDuration.push(Number(rotDur.toFixed(2)));

    // 凸効果・聖遺物2セット(絵巻)・エネルギー回復武器によるローテ毎の固定エネルギー
    const natlanIds = new Set(["mavuika", "citlali", "xilonen", "mualani", "kinich", "chasca", "varesa", "ororon", "iansan", "kachina", "ifa", "aetherpyro", "luminepyro"]);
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
      // 聖遺物ローテ単位エネルギー回復（絵巻2セット: 夜魂バーストごとにエネルギー+6等）
      const artRotEnergy = artifacts[sIdx].onRotationEnergy?.({
        char,
        slotIndex: sIdx,
        rotStart,
        rotDur,
        natlanCount,
        nightsoulInterval,
      });
      if (artRotEnergy) {
        energyEvents.push({
          time: artRotEnergy.time,
          kind: "flat",
          slotIndex: sIdx,
          activeSlot: sIdx,
          flatAmount: artRotEnergy.amount,
          target: "self",
          label: artRotEnergy.label,
        });
      } else if (
        !artifacts[sIdx].onRotationEnergy &&
        artifacts[sIdx].id === "scrolloftheheroofcindercity" &&
        natlanCount > 0
      ) {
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
        // 久遠流転の大典: HP増減あり時のみ12s毎エネルギー8〜12回復
        if (slotPartyFlags[sIdx].hasHpChange) {
          const procs = rotDur >= 15 ? 2 : 1;
          energyEvents.push({
            time: rotStart + rotDur * 0.6,
            kind: "flat",
            slotIndex: sIdx,
            activeSlot: sIdx,
            flatAmount: (8 + (ref - 1)) * procs,
            target: "self",
            label: `${char.name} 久遠流転の大典`,
          });
        }
      } else if (wid === "cranesechoingcall") {
        // 鶴鳴の余韻: チーム内落下攻撃命中時0.7s毎エネルギー2.5〜3.5回復
        const plungeHits = scheduledHits.filter(
          (sh) =>
            sh.time >= rotStart &&
            sh.time < rotStart + rotDur &&
            sh.hit.category === "plunge",
        );
        if (plungeHits.length > 0) {
          let lastE = -99;
          let procs = 0;
          for (const ph of plungeHits) {
            if (ph.time >= lastE + 0.7) {
              lastE = ph.time;
              procs++;
            }
          }
          energyEvents.push({
            time: rotStart + rotDur * 0.55,
            kind: "flat",
            slotIndex: sIdx,
            activeSlot: sIdx,
            flatAmount: (2.5 + (ref - 1) * 0.25) * procs,
            target: "self",
            label: `${char.name} 鶴鳴の余韻`,
          });
        }
      } else if (wid === "nocturnescurtaincall") {
        // 帷の間の夜曲: 月反応発動/月反応ダメ時のみ18s毎エネルギー14〜18回復 (nocturnes.go: 13+r)
        const hasLunar =
          scheduledHits.some(
            (sh) =>
              sh.slotIndex === sIdx &&
              sh.time >= rotStart &&
              sh.time < rotStart + rotDur &&
              Boolean(sh.hit.lunarType),
          ) ||
          chars.some((c) => c.id === "columbina" || c.id === "flins" || c.id === "ineffa" || c.id === "lauma" || c.id === "nefer" || c.id === "zibai");
        if (hasLunar) {
          energyEvents.push({
            time: rotStart + rotDur * 0.5,
            kind: "flat",
            slotIndex: sIdx,
            activeSlot: sIdx,
            flatAmount: 13 + ref,
            target: "self",
            label: `${char.name} 帷の間の夜曲`,
          });
        }
      } else if (wid === "bloodsoakedruins") {
        // 血染めの荒れ地: 月感電反応または月感電ダメージ発動時のみ14s毎エネルギー12〜16回復
        const canTriggerLunarCharged =
          (chars.some((c) => c.id === "flins" || c.id === "ineffa" || c.id === "columbina") &&
            partyElements.includes("hydro") &&
            partyElements.includes("electro")) ||
          scheduledHits.some(
            (sh) =>
              sh.slotIndex === sIdx &&
              sh.time >= rotStart &&
              sh.time < rotStart + rotDur &&
              sh.hit.lunarType === "charged",
          );
        if (canTriggerLunarCharged) {
          energyEvents.push({
            time: rotStart + rotDur * 0.55,
            kind: "flat",
            slotIndex: sIdx,
            activeSlot: sIdx,
            flatAmount: 12 + (ref - 1),
            target: "self",
            label: `${char.name} 血染めの荒れ地`,
          });
        }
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
        // 塵と光の七つの誓約 (angelosheptades.go L77): 装備者自身がシールド獲得時のみ14s毎エネルギー 13+r 回復
        if (slotPartyFlags[sIdx].hasSelfShield) {
          energyEvents.push({
            time: rotStart + rotDur * 0.45,
            kind: "flat",
            slotIndex: sIdx,
            activeSlot: sIdx,
            flatAmount: 13 + ref,
            target: "self",
            label: `${char.name} 塵と光の七つの誓約`,
          });
        }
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

  // ヒットトリガー型武器のエネルギー回復を Pass 2 必要ER計算へ事前反映（星鋒の剣・白銀の湖を舞う翼）
  {
    const exaiphanesNextAt = new Map<number, number>();
    const whitelakeNextAt = new Map<number, number>();
    for (const sh of validHits) {
      const sIdx = sh.slotIndex;
      const w = weapons[sIdx];
      const ref = slots[sIdx].refinement;
      if (w.id === "exaiphanesblade" && isTravelerId(chars[sIdx].id)) {
        const nextAt = exaiphanesNextAt.get(sIdx) ?? -99;
        if (sh.time >= nextAt) {
          exaiphanesNextAt.set(sIdx, sh.time + 5);
          validEnergyEvents.push({
            time: sh.time + 0.05,
            kind: "flat",
            slotIndex: sIdx,
            activeSlot: sIdx,
            flatAmount: rPick(ref, [3, 3, 5, 5, 5]),
            target: "self",
            label: `${chars[sIdx].name} 星鋒の剣`,
          });
        }
      } else if (w.id === "whitelakefrostfeather" && (sh.hit.stellarType || hasStellar)) {
        const nextAt = whitelakeNextAt.get(sIdx) ?? -99;
        if (sh.time >= nextAt && (sh.hit.stellarType || sh.hit.gauge > 0)) {
          whitelakeNextAt.set(sIdx, sh.time + 3.5);
          validEnergyEvents.push({
            time: sh.time + 0.05,
            kind: "flat",
            slotIndex: sIdx,
            activeSlot: sIdx,
            flatAmount: rScale(ref, 4, 8),
            target: "self",
            label: `${chars[sIdx].name} 白銀の湖を舞う翼`,
          });
        }
      }
    }
    // コロンビーナ C1(満照・月感電: 重力干渉毎に出場キャラ+6) / C4(重力干渉毎に本人+4)
    const colEIdx = chars.findIndex((c) => c.id === "columbina");
    if (colEIdx >= 0) {
      const colCons = slots[colEIdx].constellation;
      const colMoonsign = slotPartyFlags[colEIdx].moonsignCount >= 2;
      const isElectroParty =
        partyElements.includes("electro") &&
        !partyElements.includes("dendro") &&
        !partyElements.includes("geo");
      const interval = colCons >= 2 ? 4.5 : 6.0;
      let c1ReadyAt = -99;
      for (const sh of validHits) {
        if (sh.slotIndex === colEIdx && sh.hit.label === "引力初撃") {
          const procTimes: number[] = [];
          if (colCons >= 1 && sh.time >= c1ReadyAt - 1e-6) {
            c1ReadyAt = sh.time + 15.0;
            procTimes.push(sh.time + 0.72);
          }
          for (let dt = interval; dt <= 18.0; dt += interval) {
            if (sh.time + dt < totalDuration) procTimes.push(sh.time + dt);
          }
          for (const pt of procTimes) {
            if (colCons >= 4) {
              validEnergyEvents.push({
                time: pt,
                kind: "flat",
                slotIndex: colEIdx,
                activeSlot: getActiveSlotAt(pt),
                flatAmount: 4,
                target: "self",
                label: "コロンビーナ C4",
              });
            }
            if (colCons >= 1 && colMoonsign && isElectroParty) {
              const act = getActiveSlotAt(pt);
              validEnergyEvents.push({
                time: pt,
                kind: "flat",
                slotIndex: act,
                activeSlot: act,
                flatAmount: 6,
                target: "self",
                label: "コロンビーナ C1",
              });
            }
          }
        }
      }
    }
    // シロネン C2: サンプル音源起動時、雷元素味方の元素エネルギー+25回復
    const xiloEIdx = chars.findIndex((c) => c.id === "xilonen");
    if (xiloEIdx >= 0 && slots[xiloEIdx].constellation >= 2) {
      const phecCnt = partyElements.filter(
        (e) => e === "pyro" || e === "hydro" || e === "cryo" || e === "electro",
      ).length;
      if (phecCnt >= 2 && partyElements.includes("electro")) {
        for (const sh of validHits) {
          if (sh.slotIndex === xiloEIdx && sh.hit.label === "ヨワル・スクラッチ 突進") {
            for (let eSlot = 0; eSlot < chars.length; eSlot++) {
              if (chars[eSlot].element === "electro") {
                validEnergyEvents.push({
                  time: sh.time + 0.8,
                  kind: "flat",
                  slotIndex: eSlot,
                  activeSlot: getActiveSlotAt(sh.time + 0.8),
                  flatAmount: 25,
                  target: "self",
                  label: "シロネン C2",
                });
              }
            }
          }
        }
      }
    }
  }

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
      const flags = slotPartyFlags[sIdx];
      const tbStats = weapon.teamBuff(slots[sIdx].refinement, {
        element: chars[sIdx].element,
        hasStellar,
        charId: chars[sIdx].id,
        partyElements,
        ...flags,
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
    // 動的聖遺物・キャラ固有の常時/高稼働CRバフを最適化評価に織り込み、オーバークリティカルを防止
    const optArtId = artifacts[slotIdx].id;
    const optFlags = slotPartyFlags[slotIdx];
    if (optArtId === "nightoftheskysunveiling") {
      activeBuff.cr += optFlags.moonsignCount >= 2 ? 30 : optFlags.moonsignCount >= 1 ? 15 : 0;
    } else if (
      optArtId === "obsidiancodex" &&
      isNatlanCharId(chars[slotIdx].id) &&
      !appliedBuffKeys.has(`${slotIdx}:art4-self:obsidiancodex`)
    ) {
      activeBuff.cr += 40;
    } else if (optArtId === "marechausseehunter" && optFlags.hasHpChange) {
      activeBuff.cr += 36;
    } else if (optArtId === "blizzardstrayer") {
      activeBuff.cr += hasHydro ? 40 : 20;
    } else if (optArtId === "disenchantmentindeepshadow" && hasStellarConduct) {
      activeBuff.cr += 16;
    } else if (optArtId === "scarletproof" && hasStellarSwirl) {
      activeBuff.cr += 16;
    } else if (optArtId === "adaycarvedfromrisingwinds" && HEXEREI_CHAR_IDS.has(chars[slotIdx].id)) {
      activeBuff.cr += 20;
    } else if (optArtId === "relicofhistory" && chars[slotIdx].element === "cryo") {
      activeBuff.cr += hasStellar ? 40 : 20;
    }
    if (chars[slotIdx].id === "columbina") {
      activeBuff.cr += 15; // A1: 重力干渉3層でCR+15%
      if (slots[slotIdx].constellation >= 2) {
        activeBuff.hpPct += 40; // C2: 明照中 HP+40%
      }
    }
    const optColIdx = chars.findIndex((c) => c.id === "columbina");
    if (optColIdx >= 0 && partyStatsRef[optColIdx]) {
      const cStats = partyStatsRef[optColIdx];
      const cHp =
        cStats.hp +
        (slots[optColIdx].constellation >= 2 ? cStats.baseHp * 0.4 : 0);
      activeBuff.stellarBaseDmgBonus += Math.min(7, (cHp / 1000) * 0.2);
    }
    const optDurinIdx = chars.findIndex((c) => c.id === "durin");
    if (optDurinIdx >= 0) {
      const dCons = slots[optDurinIdx].constellation;
      const dHex = slots.filter((s) => HEXEREI_CHAR_IDS.has(s.charId)).length >= 2;
      const dBlack = partyElements.includes("hydro") || partyElements.includes("cryo");
      if (!dBlack) {
        const shred = dHex ? 35 : 20;
        activeBuff.resShred.pyro = (activeBuff.resShred.pyro ?? 0) + shred;
        for (const el of partyElements) {
          if (el === "electro" || el === "anemo" || el === "geo" || el === "dendro") {
            activeBuff.resShred[el] = (activeBuff.resShred[el] ?? 0) + shred;
          }
        }
      } else if (slotIdx === optDurinIdx) {
        const ampB = dHex ? 70 : 40;
        activeBuff.reactionDmgBonus.vaporize = (activeBuff.reactionDmgBonus.vaporize ?? 0) + ampB;
        activeBuff.reactionDmgBonus.melt = (activeBuff.reactionDmgBonus.melt ?? 0) + ampB;
      }
      if (dCons >= 2) {
        activeBuff.dmgBonus.pyro = (activeBuff.dmgBonus.pyro ?? 0) + 50;
        for (const el of partyElements) {
          if (el !== "physical") {
            activeBuff.dmgBonus[el] = (activeBuff.dmgBonus[el] ?? 0) + 50;
          }
        }
      }
    }
    const optNeferIdx = chars.findIndex((c) => c.id === "nefer");
    if (optNeferIdx >= 0 && partyStatsRef[optNeferIdx]) {
      activeBuff.stellarBaseDmgBonus += Math.min(
        14,
        partyStatsRef[optNeferIdx].em * 0.0175,
      );
    }
    const optFlinsIdx = chars.findIndex((c) => c.id === "flins");
    if (optFlinsIdx >= 0 && partyStatsRef[optFlinsIdx]) {
      const fStats = partyStatsRef[optFlinsIdx];
      const fCons = slots[optFlinsIdx].constellation;
      const fAsc = slotPartyFlags[optFlinsIdx].moonsignCount >= 2;
      activeBuff.stellarBaseDmgBonus += Math.min(14, (fStats.atk / 100) * 0.7);
      if (fCons >= 2 && fAsc) {
        activeBuff.resShred.electro = (activeBuff.resShred.electro ?? 0) + 25;
      }
      if (slotIdx === optFlinsIdx) {
        if (fAsc) {
          activeBuff.reactionDmgBonus.lunarCharged =
            (activeBuff.reactionDmgBonus.lunarCharged ?? 0) + 20;
        }
        activeBuff.em +=
          fCons >= 4
            ? Math.min(220, fStats.atk * 0.1)
            : Math.min(160, fStats.atk * 0.08);
      }
    }
    const optLaumaIdx = chars.findIndex((c) => c.id === "lauma");
    if (optLaumaIdx >= 0 && partyStatsRef[optLaumaIdx]) {
      const lStats = partyStatsRef[optLaumaIdx];
      const lCons = slots[optLaumaIdx].constellation;
      const lAsc = slotPartyFlags[optLaumaIdx].moonsignCount >= 2;
      activeBuff.resShred.dendro = (activeBuff.resShred.dendro ?? 0) + 25;
      activeBuff.resShred.hydro = (activeBuff.resShred.hydro ?? 0) + 25;
      activeBuff.stellarBaseDmgBonus += Math.min(14, lStats.em * 0.0175);
      if (lCons >= 2 && lAsc) {
        activeBuff.reactionDmgBonus.lunarBloom =
          (activeBuff.reactionDmgBonus.lunarBloom ?? 0) + 40;
      }
      if (slotIdx === optLaumaIdx) {
        activeBuff.dmgBonus.skill =
          (activeBuff.dmgBonus.skill ?? 0) + Math.min(32, lStats.em * 0.04);
      }
    }
    const optIneffaIdx = chars.findIndex((c) => c.id === "ineffa");
    if (optIneffaIdx >= 0 && partyStatsRef[optIneffaIdx]) {
      const iStats = partyStatsRef[optIneffaIdx];
      const iCons = slots[optIneffaIdx].constellation;
      activeBuff.stellarBaseDmgBonus += Math.min(14, (iStats.atk / 100) * 0.7);
      if (iCons >= 1) {
        activeBuff.reactionDmgBonus.lunarCharged =
          (activeBuff.reactionDmgBonus.lunarCharged ?? 0) +
          Math.min(50, (iStats.atk / 100) * 2.5);
      }
      if (slotIdx === optIneffaIdx || slotIdx === activeSlot) {
        activeBuff.em += iStats.atk * 0.06;
      }
    }
    const optEscIdx = chars.findIndex((c) => c.id === "escoffier");
    if (optEscIdx >= 0) {
      const eCons = slots[optEscIdx].constellation;
      const hcCnt = Math.min(
        4,
        partyElements.filter((e) => e === "hydro" || e === "cryo").length,
      );
      const shred = [0, 5, 10, 15, 55][hcCnt] ?? 0;
      activeBuff.resShred.cryo = (activeBuff.resShred.cryo ?? 0) + shred;
      activeBuff.resShred.hydro = (activeBuff.resShred.hydro ?? 0) + shred;
      if (eCons >= 1 && hcCnt >= 4 && chars[slotIdx].element === "cryo") {
        activeBuff.cd += 60;
      }
    }
    const optMizIdx = chars.findIndex((c) => c.id === "mizuki");
    if (optMizIdx >= 0 && partyStatsRef[optMizIdx]) {
      const mStats = partyStatsRef[optMizIdx];
      const mCons = slots[optMizIdx].constellation;
      const mEm = mStats.em + 100; // A4昼想夜夢込み概算
      const c3M = mCons >= 3 ? 1.18 : 1.0;
      activeBuff.reactionDmgBonus.swirl =
        (activeBuff.reactionDmgBonus.swirl ?? 0) + mEm * 0.45 * c3M;
      activeBuff.stellarSwirlDmgBonus += mEm * 0.045 * c3M;
      activeBuff.em += mEm * 0.1;
      if (mCons >= 2) {
        for (const el of ["pyro", "hydro", "cryo", "electro", "anemo"] as const) {
          activeBuff.resShred[el] = (activeBuff.resShred[el] ?? 0) + 20;
        }
        if (slotIdx !== optMizIdx) {
          for (const el of ["pyro", "hydro", "cryo", "electro"] as const) {
            activeBuff.dmgBonus[el] =
              (activeBuff.dmgBonus[el] ?? 0) + mEm * 0.04;
          }
        }
      }
      if (mCons >= 6 && slotIdx === optMizIdx) {
        const over = Math.max(0, mEm - 500);
        activeBuff.cr += Math.min(20, over * 0.04);
        activeBuff.cd += Math.min(80, over * 0.16);
      }
    }
    const optCitIdx = chars.findIndex((c) => c.id === "citlali");
    if (optCitIdx >= 0) {
      const cCons = slots[optCitIdx].constellation;
      const shred = cCons >= 2 ? 40 : 20;
      activeBuff.resShred.pyro = (activeBuff.resShred.pyro ?? 0) + shred;
      activeBuff.resShred.hydro = (activeBuff.resShred.hydro ?? 0) + shred;
      if (cCons >= 2 && slotIdx !== optCitIdx && slotIdx === activeSlot) {
        activeBuff.em += 250;
      }
      if (cCons >= 6) {
        activeBuff.dmgBonus.pyro = (activeBuff.dmgBonus.pyro ?? 0) + 60;
        activeBuff.dmgBonus.hydro = (activeBuff.dmgBonus.hydro ?? 0) + 60;
        if (slotIdx === optCitIdx) {
          activeBuff.dmgBonus.all = (activeBuff.dmgBonus.all ?? 0) + 100;
        }
      }
    }
    const optPmcIdx = chars.findIndex((c) => c.id === "aetherpyro" || c.id === "luminepyro");
    if (optPmcIdx >= 0 && slots[optPmcIdx].constellation >= 1 && slotIdx === activeSlot) {
      activeBuff.dmgBonus.all =
        (activeBuff.dmgBonus.all ?? 0) +
        6 +
        (isNatlanCharId(chars[slotIdx].id) ? 9 : 0);
    }
    if (chars[slotIdx].id === "chasca") {
      const phecSet = new Set(
        partyElements.filter(
          (e, i) =>
            i !== slotIdx &&
            (e === "pyro" || e === "hydro" || e === "cryo" || e === "electro"),
        ),
      );
      const layers = Math.min(
        3,
        phecSet.size + (slots[slotIdx].constellation >= 2 ? 1 : 0),
      );
      activeBuff.dmgBonus.charged =
        (activeBuff.dmgBonus.charged ?? 0) + ([0, 15, 35, 65][layers] ?? 0);
    }
    const optXiloIdx = chars.findIndex((c) => c.id === "xilonen");
    if (optXiloIdx >= 0) {
      const xCons = slots[optXiloIdx].constellation;
      const phecCnt = partyElements.filter(
        (e) => e === "pyro" || e === "hydro" || e === "cryo" || e === "electro",
      ).length;
      const shred = xCons >= 3 ? 45 : 36;
      activeBuff.resShred.geo = (activeBuff.resShred.geo ?? 0) + shred;
      if (phecCnt >= 2) {
        for (const el of ["pyro", "hydro", "cryo", "electro"] as const) {
          if (partyElements.includes(el)) {
            activeBuff.resShred[el] = (activeBuff.resShred[el] ?? 0) + shred;
          }
        }
      }
      if (xCons >= 2) {
        const tEl = chars[slotIdx].element;
        if (tEl === "geo") activeBuff.dmgBonus.geo = (activeBuff.dmgBonus.geo ?? 0) + 50;
        if (phecCnt >= 2) {
          if (tEl === "pyro") activeBuff.atkPct += 45;
          if (tEl === "hydro") activeBuff.hpPct += 45;
          if (tEl === "cryo") activeBuff.cd += 60;
        }
      }
      if (slotIdx === optXiloIdx) {
        activeBuff.defPct += 20; // A4
        if (phecCnt < 2) {
          activeBuff.dmgBonus.normal = (activeBuff.dmgBonus.normal ?? 0) + 30;
          activeBuff.dmgBonus.plunge = (activeBuff.dmgBonus.plunge ?? 0) + 30;
        }
      }
    }
    const optKinIdx = chars.findIndex((c) => c.id === "kinich");
    if (optKinIdx >= 0) {
      const kCons = slots[optKinIdx].constellation;
      if (kCons >= 2) {
        activeBuff.resShred.dendro = (activeBuff.resShred.dendro ?? 0) + 30;
      }
      if (kCons >= 1 && slotIdx === optKinIdx) {
        activeBuff.categoryCd ??= {};
        activeBuff.categoryCd.skill = (activeBuff.categoryCd.skill ?? 0) + 80;
      }
    }
    return activeBuff;
  };

  const runOptimizePass = (partyStatsRef: ComputedCharStats[] | null): ComputedCharStats[] =>
    chars.map((char, slotIdx) => {
      const myHits = validHits.filter((h) => h.slotIndex === slotIdx);
      const reqEr = energySummaries[slotIdx]?.requiredEr ?? 100;

      // 動的生成ヒット（ナヒーダ滅浄三業・ミティヤ勾配爆破・コロンビーナ重力干渉・ネフェル幻影重撃追撃）を最適化評価に織り込む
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
          : char.id === "mitya"
            ? [
                ...myHits,
                ...Array.from({ length: 12 }, (_, k) => ({
                  time: Math.min(totalDuration, (k + 1) * (totalDuration / 13)),
                  activeSlot: slotIdx,
                  hit: {
                    offset: 0,
                    label: "勾配爆破",
                    category: "stellarConduct" as const,
                    element: "electro" as const,
                    scaleStat: "em" as const,
                    multiplier: 4.032,
                    gauge: 1,
                    icdGroup: "none",
                    stellarType: "conduct" as const,
                  },
                })),
              ]
            : char.id === "columbina"
              ? (() => {
                  const hasDendro = partyElements.includes("dendro");
                  const hasElectro = partyElements.includes("electro");
                  const hasGeo = partyElements.includes("geo");
                  const lType: "bloom" | "charged" | "crystallize" = hasDendro
                    ? "bloom"
                    : hasElectro
                      ? "charged"
                      : hasGeo
                        ? "crystallize"
                        : "charged";
                  const perProcMult = lType === "bloom" ? 0.0316 : lType === "charged" ? 0.152 : 0.143;
                  const hitsPerProc = lType === "bloom" ? 5 : 1;
                  const procCount = Math.max(3, activeRotations.length * 3);
                  const giHits: typeof myHits = [];
                  for (let k = 0; k < procCount; k++) {
                    const t = Math.min(totalDuration, (k + 1) * (totalDuration / (procCount + 1)));
                    for (let hi = 0; hi < hitsPerProc; hi++) {
                      giHits.push({
                        time: t,
                        rotationIndex: 0,
                        slotIndex: slotIdx,
                        activeSlot: slotIdx,
                        actionLabel: "重力干渉",
                        hit: {
                          offset: 0,
                          label: "重力干渉",
                          category: "lunar" as const,
                          element: "hydro" as const,
                          scaleStat: "hp" as const,
                          multiplier: perProcMult,
                          gauge: 0,
                          icdGroup: "none",
                          lunarType: lType,
                        },
                      });
                    }
                  }
                  return [...myHits, ...giHits];
                })()
              : char.id === "ineffa"
                ? [
                    ...myHits,
                    ...Array.from({ length: 16 }, (_, k) => ({
                      time: Math.min(totalDuration, (k + 1) * (totalDuration / 17)),
                      activeSlot: slotIdx,
                      hit: {
                        offset: 0,
                        label: "A1 過電流 (月感電)",
                        category: "lunar" as const,
                        element: "electro" as const,
                        scaleStat: "atk" as const,
                        multiplier: 0.65,
                        gauge: 0,
                        icdGroup: "none",
                        lunarType: "charged" as const,
                      },
                    })),
                  ]
                : char.id === "nefer"
                  ? (() => {
                      // ネフェルの幻影重撃(残影)は実戦通り1ヒットごとの倍率(1.728×2 + 2.304×1)かつ出場中時刻で評価し、
                      // ラウマ青蒼の詠唱(実数加算)やナヒーダQ(出場EMバフ)の比率を本番と一致させる
                      const onFieldTimes = myHits.length > 0
                        ? myHits.map((h) => h.time)
                        : [totalDuration * 0.5];
                      const phantomHits: typeof myHits = [];
                      for (let k = 0; k < 12; k++) {
                        const t = onFieldTimes[k % onFieldTimes.length];
                        const mults = [1.728, 1.728, 2.304];
                        for (const mult of mults) {
                          phantomHits.push({
                            time: t,
                            rotationIndex: 0,
                            slotIndex: slotIdx,
                            activeSlot: slotIdx,
                            actionLabel: "幻影重撃",
                            hit: {
                              offset: 0,
                              label: "幻影重撃 (残影)",
                              category: "lunar" as const,
                              element: "dendro" as const,
                              scaleStat: "em" as const,
                              multiplier: mult,
                              gauge: 0,
                              icdGroup: "none",
                              lunarType: "bloom" as const,
                            },
                          });
                        }
                      }
                      return [...myHits, ...phantomHits];
                    })()
                  : myHits;

      // 各ヒット時刻の実戦チームバフを事前キャッシュ（Pass 1 時は空バフ、Pass 2 時は実バフ）
      const hitBuffs: StatBlock[] = partyStatsRef
        ? evalHits.map((sh) => {
            const b = buildHitBuffForOpt(sh.time, slotIdx, sh.activeSlot, partyStatsRef);
            // ラウマ蒼の讃歌(月開花ヒットへの実数加算: ラウマEM×400%)をPass 2最適化評価へ反映
            const laumaIdx = chars.findIndex((c) => c.id === "lauma");
            if (laumaIdx >= 0 && sh.hit.lunarType === "bloom") {
              const laumaStats = partyStatsRef[laumaIdx];
              const laumaCons = slots[laumaIdx].constellation;
              const c3Mult = laumaCons >= 3 ? 1.18 : 1.0;
              const laumaFlat = laumaStats.em * (4.0003 * c3Mult + (laumaCons >= 2 ? 4.0 : 0));
              if (!b.flatDmg) b.flatDmg = {};
              b.flatDmg.lunarBloom = (b.flatDmg.lunarBloom ?? 0) + laumaFlat;
            }
            return b;
          })
        : evalHits.map(() => createEmptyStatBlock());

      const isStatScaleSupport =
        char.id === "vodyanitsa" ||
        char.id === "nilou" ||
        char.id === "xianyun" ||
        char.id === "xianyun_new" ||
        char.id === "shenhe" ||
        char.id === "shenhe_new" ||
        char.id === "shenhe_v3" ||
        char.id === "pingmo" ||
        char.id === "pingmo_v3" ||
        char.id === "prune" ||
        char.id === "valeriy" ||
        char.id === "danika" ||
        char.id === "nicole" ||
        char.id === "citlali" ||
        char.id === "sucrose" ||
        char.id === "kazuha" ||
        char.id === "lauma" ||
        char.id === "illuga" ||
        char.id === "zhongli_new" ||
        char.id === "zhongli_v3";
      const optFn =
        settings.autoOptimizeMains !== false && (partyStatsRef !== null || isStatScaleSupport)
          ? optimizeMainsAndSubstats
          : optimizeSubstats;
      return optFn({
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
          if (char.id === "vodyanitsa") {
            return Math.min(65000, stats.hp) * 12 + stats.hp * 0.5;
          }
          if (char.id === "nilou") {
            return Math.min(74444, stats.hp) * 12 + stats.hp * 0.5;
          }
          if (char.id === "zhongli_new" || char.id === "zhongli_v3") {
            // 鍾離(v2): 小合儀上限HP 40,000 / 鍾離(v3): 小合儀上限HP 35,000 (金縢の鎧装備時は40,000) を最優先
            const hpTarget =
              char.id === "zhongli_v3" && weapons[slotIdx].id !== "zhongli_new_sig" ? 35000 : 40000;
            const crit = 1 + (Math.min(100, stats.cr) / 100) * (stats.cd / 100);
            return Math.min(hpTarget, stats.hp) * 100 + stats.hp * crit * 0.5;
          }
          if (char.id === "pingmo" || char.id === "pingmo_v3") {
            // 萍末: 洗塵・存服真景の参照ATK上限 (無凸2500 / C1以上3000) を実戦ATKバフ込みで最優先達成し、余剰は水ダメ・会心で火力を最大化
            const pCons = slots[slotIdx].constellation;
            const atkTarget = pCons >= 1 ? 3000 : 2500;
            const avgBuffAtkPct =
              hitBuffs.length > 0
                ? hitBuffs.reduce((acc, b) => acc + b.atkPct, 0) / hitBuffs.length
                : 0;
            const avgBuffAtkFlat =
              hitBuffs.length > 0
                ? hitBuffs.reduce((acc, b) => acc + b.atkFlat, 0) / hitBuffs.length
                : 0;
            const extraAtkPct = 30 + (pCons >= 1 ? 50 : 0) + avgBuffAtkPct; // 大合儀+30% + C1最大+50% + 武器/聖遺物/千岩等の実戦ATK%
            const effAtk = stats.atk + stats.baseAtk * (extraAtkPct / 100) + avgBuffAtkFlat;
            const hydroDmg =
              (stats.dmgBonus.all ?? 0) +
              (stats.dmgBonus.hydro ?? 0) +
              (stats.dmgBonus.burst ?? 0) * 0.5 +
              Math.min(40, Math.floor(effAtk / 100) * 1.6);
            const crit = 1 + (Math.min(100, stats.cr) / 100) * (stats.cd / 100);
            return Math.min(atkTarget, effAtk) * 100 + effAtk * (1 + hydroDmg / 100) * crit;
          }
          if (
            char.id === "xianyun" ||
            char.id === "xianyun_new" ||
            char.id === "shenhe" ||
            char.id === "shenhe_new" ||
            char.id === "shenhe_v3" ||
            char.id === "prune" ||
            char.id === "valeriy"
          ) {
            return Math.min(4500, stats.atk) * 15 + stats.atk * 0.5;
          }
          if (char.id === "danika" || char.id === "nicole") {
            // ダニカ/ニコは攻撃力4000上限のチーム攻撃力バフ＆シールド吸収量を最優先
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
          if (char.id === "columbina") {
            // コロンビーナ月兆祝福 (HP 35,000 でチーム月反応基礎ダメ+7%) を評価へ反映
            const hpRatio = Math.min(1, stats.hp / 35000);
            total *= 1 + 0.15 * hpRatio;
          }
          if (char.id === "odette") {
            // オデットA4(攻撃力3000で星反応独立乗算1.3x)を最適化評価へ正確に反映
            const a4Ratio =
              (1 + Math.min(0.3, (Math.max(0, stats.atk - 1000) / 100) * 0.015)) / 1.3;
            total *= a4Ratio;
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

  const hasLunarCrystallize = chars.some((c) =>
    c.id === "zibai" || c.id === "linnea" || c.id === "columbina",
  ) && partyElements.includes("hydro") && partyElements.includes("geo");

  const auraEngine = new AuraEngine({
    hasStellarConduct,
    hasStellarSwirl,
    hasLunarCharged,
    hasLunarCrystallize,
    bossMode: settings.bossMode,
  });

  // 月感電・月結晶・星拡散の関与キャラ追跡 (element -> Map<slotIndex, lastApplyTime>) & 星の嵐3秒爆発管理
  const recentElemAppliers = new Map<ElementType, Map<number, number>>();
  const recordElemApplier = (el: ElementType, sIdx: number, t: number) => {
    let m = recentElemAppliers.get(el);
    if (!m) {
      m = new Map<number, number>();
      recentElemAppliers.set(el, m);
    }
    m.set(sIdx, t);
  };
  const getReactionParticipants = (els: ElementType[], atTime: number, triggerSlot: number): number[] => {
    const set = new Set<number>([triggerSlot]);
    for (const el of els) {
      const m = recentElemAppliers.get(el);
      if (m) {
        for (const [sIdx, lastT] of m.entries()) {
          if (atTime - lastT <= 10.0) set.add(sIdx);
        }
      }
    }
    // 万一履歴が少ない場合でもパーティ内の対応元素キャラをフォールバック候補に含めない（実付着ベース）
    return [...set];
  };
  let stellarStormExplodeAt = -1;
  let stellarStormSwirls = 0;
  let stellarStormRotIdx = 0;
  let stellarStormActiveSlot = 0;
  let stellarStormTriggerSlot = 0;

  // 2D位置座標・設置物・敵HP・被弾/シールド/キャラHPをリアルタイム管理
  const combatEngine = new CombatFieldEngine(
    settings,
    optimizedStats.map((s) => s.hp),
  );
  scheduledCombatEvents.sort((a, b) => a.time - b.time);
  let combatEventCursor = 0;
  const advanceCombatStateTo = (targetTime: number) => {
    while (
      combatEventCursor < scheduledCombatEvents.length &&
      scheduledCombatEvents[combatEventCursor].time <= targetTime + 0.0001
    ) {
      const ev = scheduledCombatEvents[combatEventCursor++];
      combatEngine.advanceEnemyAttacksTo(ev.time, getActiveSlotAt);
      if (ev.kind === "shield") {
        const s = optimizedStats[ev.slotIndex];
        const cId = chars[ev.slotIndex].id;
        const shieldHp =
          cId === "zhongli"
            ? s.hp * 0.23 + 2711
            : Math.max(s.hp * 0.16 + 1500, s.def * 1.2 + 1200);
        combatEngine.addShield(ev.time, shieldHp, ev.duration, ev.label);
      } else if (ev.kind === "heal") {
        const baseHp =
          ev.targetSlot >= 0 ? optimizedStats[ev.targetSlot].hp : optimizedStats[ev.slotIndex].hp;
        combatEngine.applyHeal(ev.time, ev.targetSlot, (baseHp * ev.pctOfMax) / 100, ev.label);
      } else if (ev.kind === "drain") {
        combatEngine.applySelfDrain(ev.time, ev.targetSlot, ev.pctOfMax, ev.minHpPct, ev.label);
      }
    }
    combatEngine.advanceEnemyAttacksTo(targetTime, getActiveSlotAt);
  };

  // 翠緑の影デバフなどの動的生成バフ（拡散発生時に追加）
  const dynamicRuntimeBuffs: ActiveTimelineBuff[] = [];
  const weaponHitStates: WeaponRuntimeState[] = slots.map((_, i) => ({
    data: { ...weaponActionStates[i].data },
  }));
  const getOnFieldSecondsAt = (targetSlot: number, atTime: number): number => {
    let total = 0;
    for (const seg of activeSegments) {
      if (seg.slotIndex !== targetSlot) continue;
      if (seg.start >= atTime) break;
      total += Math.max(0, Math.min(seg.end, atTime) - seg.start);
    }
    return total;
  };
  const getStayInfoAt = (
    targetSlot: number,
    atTime: number,
  ): { currentStaySeconds: number; lastOffFieldSeconds: number } => {
    let curStart = -1;
    let curEnd = -1;
    let prevEnd = -1;
    for (const seg of activeSegments) {
      if (seg.start > atTime + 0.001) break;
      if (seg.slotIndex === targetSlot) {
        if (curStart < 0) {
          curStart = seg.start;
          curEnd = seg.end;
        } else if (seg.start <= curEnd + 0.25) {
          curEnd = Math.max(curEnd, seg.end);
        } else {
          prevEnd = curEnd;
          curStart = seg.start;
          curEnd = seg.end;
        }
      }
    }
    if (curStart < 0) {
      return { currentStaySeconds: 0, lastOffFieldSeconds: atTime + 10 };
    }
    if (atTime > curEnd + 0.25) {
      return { currentStaySeconds: 0, lastOffFieldSeconds: atTime - curEnd };
    }
    const currentStaySeconds = Math.max(0, atTime - curStart);
    const lastOffFieldSeconds =
      prevEnd >= 0
        ? Math.max(0, curStart - prevEnd)
        : settings.rotationMode === "spiral"
          ? curStart + 5
          : curStart;
    return { currentStaySeconds, lastOffFieldSeconds };
  };
  const nahidaSlotIdx = chars.findIndex((c) => c.id === "nahida");
  let nahidaLastTrikarma = -99;
  // 申鶴 氷翎: 1回のE発動ごとにキャラ別最大5スタック消費（本家仕様）
  const shenheQuillUsed = new Map<string, number>();
  const artifactHitStates: WeaponRuntimeState[] = slots.map(() => ({ data: {} }));
  let lastSuperconductAt = -99;
  let lastStellarConductAt = -99;
  let lastFreezeAt = -99;

  const damageLogs: DamageEventLog[] = [];
  const charTotalDpr = [0, 0, 0, 0];
  const charPerRotDpr = slots.map(() => perRotationDuration.map(() => 0));
  const charByCategory: Partial<Record<AttackCategory, number>>[] = slots.map(
    () => ({}),
  );
  const elementalTotals: Partial<Record<ElementType, number>> = {};

  // マーヴィカ 動的「戦意 (Fighting Spirit: 0〜200)」蓄積・Q消費＆A4リアルタイム減衰システム（本家 mavuika/burst.go & asc.go 準拠）
  const mavuikaSlotIdx = chars.findIndex((c) => c.id === "mavuika");
  interface MavuikaSpiritState {
    slotIndex: number;
    fightingSpirit: number; // 現在戦意 (0..200)
    burstStacks: number; // 直近Qで消費した戦意 (0..200)
    burstEndAt: number; // 死生の炉終了時刻 (Q後7.0s)
    a4StartAt: number; // A4開始時刻 (Q発動)
    a4EndAt: number; // A4終了時刻 (Q後20.0s)
    lastNaGainAt: number; // 通常攻撃命中 0.1s ICD
    lastNsSlotAt: number[]; // 各ナタキャラの夜魂消費イベント簡易ICD
    ringEndAt: number; // 焚曜の輪 展開終了時刻
    bikeEndAt: number; // 双駆輪 搭乗終了時刻
    c6ScorchNextAt: number; // C6 双駆輪 焚曜の輪・灼影 3s CD
  }
  const mavuikaState: MavuikaSpiritState | null =
    mavuikaSlotIdx >= 0
      ? {
          slotIndex: mavuikaSlotIdx,
          fightingSpirit: settings.rotationMode === "spiral" ? 200 : 0,
          burstStacks: 0,
          burstEndAt: -99,
          a4StartAt: -99,
          a4EndAt: -99,
          lastNaGainAt: -99,
          lastNsSlotAt: slots.map(() => -99),
          ringEndAt: -99,
          bikeEndAt: -99,
          c6ScorchNextAt: -99,
        }
      : null;

  const gainMavuikaSpirit = (amount: number) => {
    if (!mavuikaState || amount <= 0) return;
    const c1Eff = slots[mavuikaState.slotIndex].constellation >= 1 ? 1.25 : 1.0;
    mavuikaState.fightingSpirit = Math.min(
      200,
      mavuikaState.fightingSpirit + amount * c1Eff,
    );
  };

  // アルレッキーノ 動的「命の契約 (Bond of Life: 0〜200%)」＆赤死の宴システム（本家 arlecchino/attack.go, skill.go, burst.go, cons.go 準拠）
  const arlecchinoSlotIdx = chars.findIndex((c) => c.id === "arlecchino");
  interface ArlecchinoBolState {
    slotIndex: number;
    bolRatio: number; // 現在の命の契約比率 (0.00..2.00)
    directiveAppliedAt: number; // 血償の勅令付与時刻 (-99なら未付与)
    directiveExpiresAt: number; // 勅令終了時刻 (付与+30s)
    c2ReadyAt: number; // 2凸 900%炎範囲追撃 10s CD
    lastConsumeAt: number; // 通常攻撃消費 0.03s ICD
    weaponCaBolReadyAt: number; // 赤月のシルエット重撃+25%契約 14s CD
  }
  const arlecchinoState: ArlecchinoBolState | null =
    arlecchinoSlotIdx >= 0
      ? {
          slotIndex: arlecchinoSlotIdx,
          bolRatio: 0,
          directiveAppliedAt: -99,
          directiveExpiresAt: -99,
          c2ReadyAt: -99,
          lastConsumeAt: -99,
          weaponCaBolReadyAt: -99,
        }
      : null;

  // フリーナ 動的「テンション (Fanfare: 0〜300 / C1: 初期150・上限400 / C2: 獲得×3.5・上限800超過分HP+140%)」システム（本家 furina/burst.go 準拠）
  const furinaSlotIdx = chars.findIndex((c) => c.id === "furina");
  interface FurinaFanfareState {
    slotIndex: number;
    fanfare: number; // 現在テンション (0..maxC2Fanfare)
    burstStartAt: number; // Q開始時刻
    burstEndAt: number; // Q終了時刻 (+18.2s)
    maxQFanfare: number; // 与ダメバフ上限 (300 / C1:400)
    maxC2Fanfare: number; // C2超過込み上限 (300 / C1:400 / C2:800)
  }
  const furinaState: FurinaFanfareState | null =
    furinaSlotIdx >= 0
      ? (() => {
          const fc = slots[furinaSlotIdx].constellation;
          const maxQ = fc >= 1 ? 400 : 300;
          const maxC2 = fc >= 2 ? 800 : maxQ;
          return {
            slotIndex: furinaSlotIdx,
            fanfare: 0,
            burstStartAt: -99,
            burstEndAt: -99,
            maxQFanfare: maxQ,
            maxC2Fanfare: maxC2,
          };
        })()
      : null;
  if (furinaState) {
    combatEngine.setOnHpDelta((hpTime, deltaPct) => {
      if (
        hpTime >= furinaState.burstStartAt - 1e-6 &&
        hpTime <= furinaState.burstEndAt + 1e-6 &&
        deltaPct > 0
      ) {
        const fc = slots[furinaState.slotIndex].constellation;
        const mult = fc >= 2 ? 3.5 : 1.0;
        furinaState.fanfare = Math.min(
          furinaState.maxC2Fanfare,
          furinaState.fanfare + deltaPct * mult,
        );
      }
    });
  }

  // ヌヴィレット 動的「源水の雫 (E+3 / Q+6 / 15s持続 / 重撃最大3個吸収×HP16%回復)」＆ A1水反応独立乗算(1/1.1/1.25/1.6x)＆ A4実HP%水ダメバフシステム
  const neuvSlotIdx = chars.findIndex((c) => c.id === "neuvillette");
  interface NeuvilletteState {
    slotIndex: number;
    droplets: number[]; // 各源水の雫の有効期限タイムスタンプ (生成+15s)
    a1Ends: Record<string, number>; // 水関連反応ごとの30s有効期限
    lastAbsorbAt: number; // 直近CAセットでの吸収時刻
    currentAbsorbed: number; // 現在CAセットで吸収した雫数 (0..3)
  }
  const neuvState: NeuvilletteState | null =
    neuvSlotIdx >= 0
      ? {
          slotIndex: neuvSlotIdx,
          droplets: [],
          a1Ends: {},
          lastAbsorbAt: -99,
          currentAbsorbed: 0,
        }
      : null;

  // スカーク 動的「蛇の狡智 (0〜100)」＆「虚境の裂け目 (0〜3個)」＆「死川渡り (0〜3層)」＆「武芸伝授」＆ C1〜C6 システム（LUNABASE準拠）
  const skirkSlotIdx = chars.findIndex((c) => c.id === "skirk");
  interface SkirkState {
    slotIndex: number;
    martialPassive: boolean; // 武芸伝授: 水/氷のみ＆双方1名以上でチーム全員スキルLv+1 (×1.06)
    serpentsSubtlety: number; // 蛇の狡智 (0..100)
    voidRifts: number[]; // 虚境の裂け目の有効期限タイムスタンプ (最大3個, 17.5s持続)
    lastRiftGenAt: number; // 裂け目生成 2.5s ICD
    a4CharEnds: number[]; // 各味方スロットの「死川渡り」有効期限 (+20s)
    sevenPhaseEndAt: number; // 七相一閃終了時刻 (+12.5s)
    extBuffEndAt: number; // 極悪技・尽 通常バフ終了時刻 (+12.5s)
    extBuffRemaining: number; // 極悪技・尽 残りヒット数 (最大10)
    extBuffVoids: number; // 極悪技・尽で吸収した裂け目数 (0..3)
    c2AtkEndAt: number; // C2 攻撃力+70%終了時刻 (+12.5s)
    burstBonusSS: number; // 直近Q(極悪技・滅)で適用する超過蛇の狡智 (0..12 / C2:0..22)
    lastBurstTriggerAt: number; // 同一Q内6ヒットの重複消費防止
    c6SeverExpiries: number[]; // C6 極悪技・斬 (最大3層, 15s)
    lastC6NaAt: number; // C6 通常3/5段消費の同段重複防止
  }
  const skirkState: SkirkState | null =
    skirkSlotIdx >= 0
      ? {
          slotIndex: skirkSlotIdx,
          martialPassive:
            partyElements.every((e) => e === "hydro" || e === "cryo") &&
            partyElements.includes("hydro") &&
            partyElements.includes("cryo"),
          serpentsSubtlety: 0,
          voidRifts: [],
          lastRiftGenAt: -99,
          a4CharEnds: slots.map(() => -99),
          sevenPhaseEndAt: -99,
          extBuffEndAt: -99,
          extBuffRemaining: 0,
          extBuffVoids: 0,
          c2AtkEndAt: -99,
          burstBonusSS: 0,
          lastBurstTriggerAt: -99,
          c6SeverExpiries: [],
          lastC6NaAt: -99,
        }
      : null;

  // バッチ1: 雷電(願力)・クロリンデ(契約/A1/A4)・ムアラニ(A4/C1)・リネ(プロップ/A4/C2/C4)・夜蘭(A4漸増)・胡桃(実HP50%A4)・嘉明(実HP50%A4)
  const raidenSlotIdx = chars.findIndex((c) => c.id === "raiden");
  const raidenState =
    raidenSlotIdx >= 0
      ? {
          slotIndex: raidenSlotIdx,
          resolve: 0, // 0..60
          burstResolve: 0,
          burstEndAt: -99,
          lastAllyBurstAt: slots.map(() => -99),
        }
      : null;

  const clorindeSlotIdx = chars.findIndex((c) => c.id === "clorinde");
  const clorindeState =
    clorindeSlotIdx >= 0
      ? {
          slotIndex: clorindeSlotIdx,
          bolRatio: 0,
          a1Ends: [] as number[], // 最大3層 (15s)
          a4Ends: [] as number[], // 最大2層 (15s, CR+10%×2)
        }
      : null;

  const mualaniSlotIdx = chars.findIndex((c) => c.id === "mualani");
  const mualaniState =
    mualaniSlotIdx >= 0
      ? {
          slotIndex: mualaniSlotIdx,
          a4Stacks: 0, // 0..3
          nextNightsoulBurstAt: 0,
          c1UsedInRot: -1,
        }
      : null;

  const lyneySlotIdx = chars.findIndex((c) => c.id === "lyney");
  const lyneyState =
    lyneySlotIdx >= 0
      ? {
          slotIndex: lyneySlotIdx,
          propStacks: 0, // 0..5
          c4EndAt: -99,
        }
      : null;

  const yelanSlotIdx = chars.findIndex((c) => c.id === "yelan");
  const yelanState =
    yelanSlotIdx >= 0
      ? {
          slotIndex: yelanSlotIdx,
          burstStartAt: -99,
          burstEndAt: -99,
        }
      : null;

  const hutaoSlotIdx = chars.findIndex((c) => c.id === "hutao");
  const hutaoNewSlotIdx = chars.findIndex((c) => c.id === "hutao_new" || c.id === "hutao_v3");
  const keqingNewSlotIdx = chars.findIndex((c) => c.id === "keqing_new" || c.id === "keqing_v3");
  const ganyuNewSlotIdx = chars.findIndex((c) => c.id === "ganyu_new" || c.id === "ganyu_v3");
  const xiaoNewSlotIdx = chars.findIndex((c) => c.id === "xiao_new" || c.id === "xiao_v3");
  const shenheNewSlotIdx = chars.findIndex((c) => c.id === "shenhe_new" || c.id === "shenhe_v3");
  const yelanNewSlotIdx = chars.findIndex((c) => c.id === "yelan_new");
  const yanfeiNewSlotIdx = chars.findIndex((c) => c.id === "yanfei_new");
  const zhongliNewSlotIdx = chars.findIndex((c) => c.id === "zhongli_new" || c.id === "zhongli_v3");
  const chongyunNewSlotIdx = chars.findIndex((c) => c.id === "chongyun_new");
  const xianyunNewSlotIdx = chars.findIndex((c) => c.id === "xianyun_new");
  const pingmoSlotIdx = chars.findIndex((c) => c.id === "pingmo" || c.id === "pingmo_v3");
  const qingpingSlotIdx = chars.findIndex((c) => c.id === "qingping" || c.id === "qingping_v3");
  const isDaigogiActive = (t: number): boolean =>
    daigogiWindows.some(([s, e]) => t >= s - 1e-6 && t <= e + 1e-6);

  const pingmoState =
    pingmoSlotIdx >= 0
      ? {
          slotIndex: pingmoSlotIdx,
          cons: slots[pingmoSlotIdx].constellation,
          isV3: chars[pingmoSlotIdx].id === "pingmo_v3",
          cdReduce:
            Math.min(
              2,
              chars.filter((c, i) => i !== pingmoSlotIdx && LIYUE_CHAR_IDS.has(c.id)).length,
            ) * 0.4,
          domainEndAt: -99,
          domainUpgraded: false,
          nextGenkyoAt: 999999,
          genkyoPool: 0,
          nextLotusAt: -99,
          nextPavilionAt: -99,
          nextZitherAt: 999999,
          lastLotusAt: -99,
          lastPavilionAt: -99,
          lastZitherAt: -99,
          shinkeiEndAt: -99,
          c1LotusEndAt: -99,
          c1PavilionEndAt: -99,
          c1ZitherEndAt: -99,
          c4DefEndAt: -99,
          c6NaEndAt: -99,
          c6NaLeft: 0,
          dejinBySlot: slots.map(() => [] as number[]),
          c6CdEndBySlot: slots.map(() => -99),
        }
      : null;

  const qingpingState =
    qingpingSlotIdx >= 0
      ? {
          slotIndex: qingpingSlotIdx,
          cons: slots[qingpingSlotIdx].constellation,
          isV3: chars[qingpingSlotIdx].id === "qingping_v3",
          boardEndAt: -99,
          whiteStones: 0,
          hasBlackStone: false,
          nextOnFieldStoneAt: -99,
          nextOffFieldStoneAt: -99,
          nextC1StoneAt: 999999,
          chikiDmg: 0,
          chikiCr: 0,
          chikiEr: 0,
          chikiCursor: 0,
          a4Ready: false,
          c2Stacks: 0,
        }
      : null;

  const xianyunNewState =
    xianyunNewSlotIdx >= 0
      ? {
          slotIndex: xianyunNewSlotIdx,
          cons: slots[xianyunNewSlotIdx].constellation,
          qEndAt: -99,
          stacks: 0, // 補助仙力 (最大8, C4衝撃波で最大+2回復)
          c4Recovered: 0,
          featherExpiries: [] as number[], // A1 風翎 (20s, 最大4層)
          c6DefEndAt: -99, // C6 小合儀 防御-30% (16s)
          daigogiShredUntil: {} as Partial<Record<string, number>>, // 大合儀 竹星命中 対応元素耐性-40% (4.5s)
          plungeWinStart: slots.map(() => -99),
          plungeWinCount: slots.map(() => 0),
        }
      : null;

  const chongyunNewState =
    chongyunNewSlotIdx >= 0
      ? {
          slotIndex: chongyunNewSlotIdx,
          cons: slots[chongyunNewSlotIdx].constellation,
          fieldEndAt: -99, // 重華積霜エリア (10s)
          nextBladeAt: -99, // 小合儀 霊刃連携 (CT 3s)
          c6CdEndAt: -99, // C6 小合儀 E/Q発動でCD+60% (12s)
        }
      : null;

  const zhongliNewState =
    zhongliNewSlotIdx >= 0
      ? {
          slotIndex: zhongliNewSlotIdx,
          cons: slots[zhongliNewSlotIdx].constellation,
          isV3: chars[zhongliNewSlotIdx].id === "zhongli_v3",
          otherLiyueCount: chars.filter(
            (c, i) => i !== zhongliNewSlotIdx && LIYUE_CHAR_IDS.has(c.id),
          ).length,
          shieldEndAt: -99,
          pillarExpiries: [] as number[], // 岩脊 (30s, C1最大2本)
          nextTenkyokuAt: -99, // 天極共鳴 CT 1.8s
          tenkyokuShredEndAt: -99, // 天極共鳴 耐性ダウン6s
          tenkyokuShredPct: 0, // 最大10% (HP1000毎0.25%)
          c4HpEndAt: -99, // C4 Q後15s HP+50%
          c6Ready: false, // C6 天遒煌煌
          c6NextGainAt: -99, // CT 3.8s
        }
      : null;

  const yanfeiNewState =
    yanfeiNewSlotIdx >= 0
      ? {
          slotIndex: yanfeiNewSlotIdx,
          cons: slots[yanfeiNewSlotIdx].constellation,
          seals: 0,
          qEndAt: -99,
          nextSealTickAt: 999999,
          a1Bonus: 0,
          a1EndAt: -99,
          hasGaiin: false, // 小合儀 蓋印論定 (印上限到達→次重撃炎ダメ+20%)
          gaiinForCurrentCa: false,
          lastUsedSeals: 0,
        }
      : null;

  const yelanNewState =
    yelanNewSlotIdx >= 0
      ? {
          slotIndex: yelanNewSlotIdx,
          cons: slots[yelanNewSlotIdx].constellation,
          burstStartAt: -99,
          burstEndAt: -99,
          hasBreakthrough: true, // 非打破4s経過で自動獲得
          nextBreakthroughAt: 0,
          c2Bonus: 0, // C2小合儀: 打破/玲瓏打破命中毎+4% (最大+40%)
          c4Expiries: [] as number[], // C4: E命中毎+15%HP (25s, 最大4層=+60%)
        }
      : null;

  const xiaoNewState =
    xiaoNewSlotIdx >= 0
      ? {
          slotIndex: xiaoNewSlotIdx,
          cons: slots[xiaoNewSlotIdx].constellation,
          isV3: chars[xiaoNewSlotIdx].id === "xiao_v3",
          c1AtkEndAt: -99, // V3 C1: 奮羽獲得でATK+50%(10s)
          burstIdx: 0,
          burstStartAt: -99,
          burstEndAt: -99,
          a1HitStacks: 0,
          a1LastHitAt: -99,
          eStackCount: 0,
          eStackEndAt: -99,
          featherExpiries: [] as number[], // 奮羽 (12s, 最大3層)
        }
      : null;

  const shenheNewState =
    shenheNewSlotIdx >= 0
      ? {
          slotIndex: shenheNewSlotIdx,
          cons: slots[shenheNewSlotIdx].constellation,
          isV3: chars[shenheNewSlotIdx].id === "shenhe_v3",
          quillEndAt: -99,
          quillsBySlot: slots.map(() => 0),
          frostStacks: 0, // C4 霜霄訣 (最大50層, 60s)
          frostEndAt: -99,
        }
      : null;

  const ganyuNewState =
    ganyuNewSlotIdx >= 0
      ? {
          slotIndex: ganyuNewSlotIdx,
          cons: slots[ganyuNewSlotIdx].constellation,
          isV3: chars[ganyuNewSlotIdx].id === "ganyu_v3",
          cryoCount: chars.filter((c) => c.element === "cryo").length,
          qStartAt: -99,
          qEndAt: -99,
          lotusExpiries: [] as number[], // 氷蓮(6s)
          xuanShuangStacks: 0, // 玄霜章典 (最大2層, C2最大3層)
          c1ShredEndAt: -99, // C1 氷耐性-15% (6s)
          c2AtkEndAt: -99, // C2 策明 攻撃力+50% (10s)
          nextBloomTriple: false, // 氷1名・小合儀: 氷蓮消費による霜華開花300%
        }
      : null;

  const keqingNewState =
    keqingNewSlotIdx >= 0
      ? {
          slotIndex: keqingNewSlotIdx,
          cons: slots[keqingNewSlotIdx].constellation,
          isV3: chars[keqingNewSlotIdx].id === "keqing_v3",
          markEndAt: -99, // 雷痕 (10s)
          c1EndAt: -99, // C1 雷痕付与後10s 雷ダメ+15%
          c4OffFieldEndAt: -99, // C4 控え攻撃が雷痕敵へ命中で刻晴通常・重撃+20% (10s)
        }
      : null;

  const hutaoNewState =
    hutaoNewSlotIdx >= 0
      ? {
          slotIndex: hutaoNewSlotIdx,
          cons: slots[hutaoNewSlotIdx].constellation,
          isV3: chars[hutaoNewSlotIdx].id === "hutao_v3",
          eEndAt: -99,
          butterflyStacks: 0, // C1「蝶影」0..4
          caCountInE: 0, // E中の重撃回数 (3回まで蝶影獲得可)
          c6EndAt: -99,
          c6NextReadyAt: -99,
        }
      : null;
  const gamingSlotIdx = chars.findIndex((c) => c.id === "gaming");

  // バッチ2: ヴァレサ(夜魂/猛烈パッション/マキシマムドライブ/A1/A4/C1〜C6)・宵宮(A1積層)・魈(A1時間漸増)・アルハイゼン(琢光鏡)・エウルア(光臨の剣)・綾人(浪閃)・煙緋(丹火の印)
  const varesaSlotIdx = chars.findIndex((c) => c.id === "varesa");
  const varesaState =
    varesaSlotIdx >= 0
      ? {
          slotIndex: varesaSlotIdx,
          cons: slots[varesaSlotIdx].constellation,
          a4Ends: [] as number[], // 夜魂バースト12s毎 攻撃+35%×最大2層
          nextNbAt: 0,
          nightsoul: 0, // 0..40
          passionEndAt: -99, // 猛烈パッション 15s
          apexDriveEndAt: -99, // マキシマムドライブ 3s
          rainbowEndAt: -99, // A1 レインボークラッシュ 5s
          c4DiligentEndAt: -99, // C4 勇往邁進 15s
        }
      : null;

  const yoimiyaSlotIdx = chars.findIndex((c) => c.id === "yoimiya");
  const yoimiyaState =
    yoimiyaSlotIdx >= 0
      ? { slotIndex: yoimiyaSlotIdx, stacks: 0, endAt: -99 }
      : null;

  const xiaoSlotIdx = chars.findIndex((c) => c.id === "xiao");
  const xiaoState =
    xiaoSlotIdx >= 0
      ? { slotIndex: xiaoSlotIdx, burstStartAt: -99, burstEndAt: -99 }
      : null;

  const alhaithamSlotIdx = chars.findIndex((c) => c.id === "alhaitham");
  const alhaithamState =
    alhaithamSlotIdx >= 0
      ? { slotIndex: alhaithamSlotIdx, mirrors: 0, nextDecayAt: Infinity }
      : null;

  const eulaSlotIdx = chars.findIndex((c) => c.id === "eula");
  const eulaState =
    eulaSlotIdx >= 0
      ? { slotIndex: eulaSlotIdx, activeUntil: -99, stacks: 0 }
      : null;

  const ayatoSlotIdx = chars.findIndex((c) => c.id === "kamisatoayato");
  const ayatoState =
    ayatoSlotIdx >= 0
      ? { slotIndex: ayatoSlotIdx, namisen: 0, eEndAt: -99 }
      : null;

  const yanfeiSlotIdx = chars.findIndex((c) => c.id === "yanfei");
  const yanfeiState =
    yanfeiSlotIdx >= 0
      ? { slotIndex: yanfeiSlotIdx, seals: 0, a1Bonus: 0, a1EndAt: -99 }
      : null;

  // ダニカ 動的「塵払いの心得 (0〜100)」・「護衛の意思 (待機中100→キャラチェン自動発動)」・「掃討の意思 (出場中100発動・5回で錨破壊)」＆「A4掃討層・Q掃討強化・C2〜C6」
  const danikaSlotIdx = chars.findIndex((c) => c.id === "danika");
  const DANIKA_ANCHOR_DURATION = 25.0;
  const DANIKA_NA_MULTS = [1.3261, 1.2131, 0.7911, 1.9386];
  interface DanikaSwapEntry {
    time: number;
    hasExplicitSE: boolean;
  }
  const danikaSwapEntries: DanikaSwapEntry[] = [];
  if (danikaSlotIdx >= 0) {
    for (let si = 1; si < activeSegments.length; si++) {
      const prevSeg = activeSegments[si - 1];
      const curSeg = activeSegments[si];
      if (curSeg.slotIndex === danikaSlotIdx && prevSeg.slotIndex !== danikaSlotIdx) {
        const swapT = curSeg.start;
        if (
          danikaSwapEntries.length > 0 &&
          swapT - danikaSwapEntries[danikaSwapEntries.length - 1].time < 0.2
        ) {
          continue;
        }
        const hasExplicitSE = validHits.some(
          (vh) =>
            vh.slotIndex === danikaSlotIdx &&
            vh.actionLabel === "sE" &&
            vh.time >= swapT - 0.05 &&
            vh.time <= swapT + 0.75,
        );
        danikaSwapEntries.push({ time: swapT, hasExplicitSE });
      }
    }
  }
  interface DanikaState {
    slotIndex: number;
    cons: number;
    anchorEndAt: number; // 雷の錨の有効期限
    dustInsight: number; // 塵払いの心得 (0..100)
    lastOffFieldGainAt: number; // 待機中・味方雷/氷命中+50 の 0.1s ICD
    lastNormalGainAt: number; // 出場中・通常各段1回制限 (N3の2hit重複防止)
    maidMode: "none" | "guard" | "sweep"; // 護衛の侍女 / 掃討の侍女
    sweepCount: number; // 掃討の意思発動回数 (0..5, 5回で錨破壊)
    a4SweepLayers: number; // A4掃討層 (0..3, 通常命中時に追加+25/層)
    qBuffEndAt: number; // Q強化継続時刻 (+20s)
    c2InstantGuardReady: boolean; // C2: 戦闘開始時に即護衛の意思発動可
    c2OdeStacks: number[]; // C2: 各キャラの祝歌層数 (最大10)
    swapCursor: number; // danikaSwapEntries の処理済みインデックス
  }
  const danikaState: DanikaState | null =
    danikaSlotIdx >= 0
      ? {
          slotIndex: danikaSlotIdx,
          cons: slots[danikaSlotIdx].constellation,
          anchorEndAt: -99,
          dustInsight: 0,
          lastOffFieldGainAt: -99,
          lastNormalGainAt: -99,
          maidMode: "none",
          sweepCount: 0,
          a4SweepLayers: 0,
          qBuffEndAt: -99,
          c2InstantGuardReady: slots[danikaSlotIdx].constellation >= 2,
          c2OdeStacks: slots.map(() => 0),
          swapCursor: 0,
        }
      : null;

  const resetDanikaC2Ode = () => {
    if (!danikaState || danikaState.cons < 2) return;
    for (let i = 0; i < danikaState.c2OdeStacks.length; i++) {
      danikaState.c2OdeStacks[i] = 10;
    }
  };

  const grantDanikaGuardShield = (atTime: number) => {
    if (!danikaState) return;
    const baseAtk = optimizedStats[danikaState.slotIndex]?.atk ?? 2000;
    const shieldHp = Math.round(baseAtk * 4.2025 + 3220.41);
    combatEngine.addShield(
      atTime,
      shieldHp,
      DANIKA_ANCHOR_DURATION,
      "護衛シールド (攻撃力420.25%+3220・雷250%)",
    );
  };

  const advanceDanikaTo = (toTime: number) => {
    if (!danikaState) return;
    // 雷の錨が自然終了していたら侍女状態と心得をリセット
    if (danikaState.anchorEndAt > -50 && toTime > danikaState.anchorEndAt + 1e-6) {
      danikaState.anchorEndAt = -99;
      danikaState.dustInsight = 0;
      danikaState.maidMode = "none";
      danikaState.sweepCount = 0;
      danikaState.a4SweepLayers = 0;
    }
    // 待機中に心得100到達した状態でダニカへキャラチェンジした場合の「護衛の意思」自動発動
    while (
      danikaState.swapCursor < danikaSwapEntries.length &&
      danikaSwapEntries[danikaState.swapCursor].time <= toTime + 1e-6
    ) {
      const entry = danikaSwapEntries[danikaState.swapCursor++];
      if (entry.hasExplicitSE) {
        // 明示的なsEアクションが直後にあるため、そちらで消費・発動させる
        continue;
      }
      const canFireGuard =
        (entry.time <= danikaState.anchorEndAt + 1e-6 &&
          danikaState.dustInsight >= 100 &&
          danikaState.maidMode !== "sweep") ||
        danikaState.c2InstantGuardReady;
      if (canFireGuard) {
        danikaState.c2InstantGuardReady = false;
        danikaState.dustInsight = 0;
        danikaState.maidMode = "guard";
        danikaState.anchorEndAt = entry.time + DANIKA_ANCHOR_DURATION;
        grantDanikaGuardShield(entry.time);
        resetDanikaC2Ode();
        const fireT = entry.time + 0.1;
        enqueueInjectedHit({
          time: fireT,
          rotationIndex: getRotIdxByTime(fireT),
          slotIndex: danikaState.slotIndex,
          activeSlot: danikaState.slotIndex,
          actionLabel: "護衛の意思(自動)",
          hit: {
            offset: 0,
            label: "護衛の意思 (星電導/キャラチェン自動発動)",
            category: "stellarConduct",
            element: "electro",
            scaleStat: "atk",
            multiplier: 1.2211,
            gauge: 0,
            icdGroup: "none",
            stellarType: "conduct",
          },
        });
      }
    }
  };

  // アナスターシャ 動的「加護(慈愛/栄光)」「封印→100pt解封→次登場時の凱旋自動発動」「蒼星の聖冠Q追撃」「星拡散1.5倍切替」「A4/C2/C3/C5/C6」
  const anastasiaSlotIdx = chars.findIndex((c) => c.id === "anastasia");
  interface AnastasiaSwapEntry {
    time: number;
    kind: "enter" | "leave";
  }
  const anastasiaSwapEntries: AnastasiaSwapEntry[] = [];
  if (anastasiaSlotIdx >= 0) {
    for (let si = 1; si < activeSegments.length; si++) {
      const prevSeg = activeSegments[si - 1];
      const curSeg = activeSegments[si];
      if (curSeg.slotIndex === anastasiaSlotIdx && prevSeg.slotIndex !== anastasiaSlotIdx) {
        anastasiaSwapEntries.push({ time: curSeg.start, kind: "enter" });
      } else if (prevSeg.slotIndex === anastasiaSlotIdx && curSeg.slotIndex !== anastasiaSlotIdx) {
        anastasiaSwapEntries.push({ time: curSeg.start, kind: "leave" });
      }
    }
  }
  interface AnastasiaState {
    slotIndex: number;
    cons: number;
    blessing: "love" | "honor";
    burstLoveEndAt: number;
    c2HonorEndAt: number;
    honorSealCdEndAt: number;
    burstLoveToSeal: boolean;
    sealed: boolean;
    unsealPoints: number;
    lastAdvanceAt: number;
    triumphReadyEndAt: number;
    c6LoveReady: boolean;
    c6NextAt: number;
    swapCursor: number;
  }
  const anastasiaState: AnastasiaState | null =
    anastasiaSlotIdx >= 0
      ? {
          slotIndex: anastasiaSlotIdx,
          cons: slots[anastasiaSlotIdx].constellation,
          blessing: "love",
          burstLoveEndAt: -99,
          c2HonorEndAt: -99,
          honorSealCdEndAt: -99,
          burstLoveToSeal: false,
          sealed: false,
          unsealPoints: 0,
          lastAdvanceAt: 0,
          triumphReadyEndAt: -99,
          c6LoveReady: false,
          c6NextAt: -99,
          swapCursor: 0,
        }
      : null;

  const consumeAnastasiaUnsealPoints = (amt: number, atTime: number) => {
    if (!anastasiaState || !anastasiaState.sealed || anastasiaState.unsealPoints <= 0) return;
    anastasiaState.unsealPoints -= amt;
    if (anastasiaState.unsealPoints <= 0) {
      anastasiaState.unsealPoints = 0;
      anastasiaState.sealed = false;
      anastasiaState.triumphReadyEndAt = atTime + 20.0;
    }
  };

  const enqueueAnastasiaTriumph = (atTime: number, isC6Double: boolean) => {
    if (!anastasiaState) return;
    const isSwirl = !hasStellarConduct && hasStellarSwirl;
    const baseMult = (isSwirl ? 6.012 : 4.008) * (isC6Double ? 2.0 : 1.0);
    const fireT = atTime + 0.12;
    enqueueInjectedHit({
      time: fireT,
      rotationIndex: getRotIdxByTime(fireT),
      slotIndex: anastasiaState.slotIndex,
      activeSlot: getActiveSlotAt(fireT),
      actionLabel: isC6Double ? "凱旋(C6)" : "凱旋(自動)",
      hit: {
        offset: 0,
        label: isC6Double
          ? `蒼星の聖勅・凱旋 C6 (${isSwirl ? "星拡散" : "星電導"})`
          : `蒼星の聖勅・凱旋 (${isSwirl ? "星拡散" : "星電導"}/解封自動発動)`,
        category: isSwirl ? "stellarSwirl" : "stellarConduct",
        element: "cryo",
        scaleStat: "atk",
        multiplier: baseMult,
        gauge: 0,
        icdGroup: "none",
        stellarType: isSwirl ? "swirl" : "conduct",
      },
    });
  };

  const advanceAnastasiaTo = (toTime: number) => {
    if (!anastasiaState) return;
    const stepTime = (targetT: number) => {
      if (targetT <= anastasiaState.lastAdvanceAt) return;
      const dt = targetT - anastasiaState.lastAdvanceAt;
      anastasiaState.lastAdvanceAt = targetT;
      if (anastasiaState.sealed && anastasiaState.unsealPoints > 0) {
        // 毎秒5ptずつ封印解除（12F毎に1pt）
        consumeAnastasiaUnsealPoints(dt * 5.0, targetT);
      }
    };

    while (
      anastasiaState.swapCursor < anastasiaSwapEntries.length &&
      anastasiaSwapEntries[anastasiaState.swapCursor].time <= toTime + 1e-6
    ) {
      const ev = anastasiaSwapEntries[anastasiaState.swapCursor++];
      stepTime(ev.time);
      if (ev.kind === "leave") {
        if (anastasiaState.burstLoveToSeal) {
          anastasiaState.burstLoveToSeal = false;
          anastasiaState.sealed = true;
          anastasiaState.unsealPoints = 100;
        }
        if (anastasiaState.c6LoveReady) {
          anastasiaState.c6LoveReady = false;
          enqueueAnastasiaTriumph(ev.time, true);
        }
      } else if (ev.kind === "enter") {
        if (ev.time <= anastasiaState.triumphReadyEndAt + 1e-6) {
          anastasiaState.triumphReadyEndAt = -99;
          enqueueAnastasiaTriumph(ev.time, false);
        }
      }
    }
    stepTime(toTime);
  };

  // ヴェスナ 動的「風巡りの臨戦(15s)」「A1粛正(0〜6層)」「C1(星拡散+20%/Lv3 4回目)」「C2(開始時即6層＆攻撃+40%)」「C3/C5」「C6(飛翔の剣・変＆星拡散20%向上)」
  const vesnaSlotIdx = chars.findIndex((c) => c.id === "vesna");
  interface VesnaState {
    slotIndex: number;
    cons: number;
    modeEndAt: number;
    purgationStacks: number; // A1粛正 (0..6)
    lv3CountInMode: number;
    c1BonusQueuedInMode: boolean;
  }
  const vesnaState: VesnaState | null =
    vesnaSlotIdx >= 0
      ? {
          slotIndex: vesnaSlotIdx,
          cons: slots[vesnaSlotIdx].constellation,
          modeEndAt: -99,
          purgationStacks: 0,
          lv3CountInMode: 0,
          c1BonusQueuedInMode: false,
        }
      : null;

  // ヴォジャニーツァ 動的「悠久の歌(16s/C2:25s)」「A4メロディ25層(出場)/コーラス10層(待機)」「C1〜C6」
  const vodyanitsaSlotIdx = chars.findIndex((c) => c.id === "vodyanitsa");
  interface VodyanitsaState {
    slotIndex: number;
    cons: number;
    songEndAt: number; // 悠久の歌 (16s / C2: 25s)
    a4EndAt: number; // メロディ/コーラス (30s)
    melodyStacks: number; // 出場キャラ用 (最大25)
    chorusStacks: number; // 待機キャラ用 (最大10)
    duetEndAt: number; // C2 黒と白のデュエット (+5s, 角笛命中で更新)
    c4HpStacks: number; // C4 HP+20% × 最大3層 (+60%)
  }
  const vodyanitsaState: VodyanitsaState | null =
    vodyanitsaSlotIdx >= 0
      ? {
          slotIndex: vodyanitsaSlotIdx,
          cons: slots[vodyanitsaSlotIdx].constellation,
          songEndAt: -99,
          a4EndAt: -99,
          melodyStacks: 0,
          chorusStacks: 0,
          duetEndAt: -99,
          c4HpStacks: 0,
        }
      : null;

  // サンドローネ 動的「C2冷却ビーム会心ダメ漸増(+40%→+100%)」「C3/C5」「C4共振砲連携(CT4s)」「C6集束型冷却ビーム×4＆星反応20%向上」
  const sandroneSlotIdx = chars.findIndex((c) => c.id === "sandrone");
  interface SandroneState {
    slotIndex: number;
    cons: number;
    beamShotInCast: number;
    lastBeamAt: number;
    c4NextAt: number;
  }
  const sandroneState: SandroneState | null =
    sandroneSlotIdx >= 0
      ? {
          slotIndex: sandroneSlotIdx,
          cons: slots[sandroneSlotIdx].constellation,
          beamShotInCast: 0,
          lastBeamAt: -99,
          c4NextAt: -99,
        }
      : null;

  // オデット 動的「独舞者(20s)」「A4実ATK連動(最大1.3x)」「C1払暁追加(300%/450%)」「C3/C5」「C4星反応追撃(66%/99%, CT3.5s)」「C6向上(全員+25%/本人+45%)」
  const odetteSlotIdx = chars.findIndex((c) => c.id === "odette");
  interface OdetteState {
    slotIndex: number;
    cons: number;
    doubleEndAt: number;
    c4NextAt: number;
  }
  const odetteState: OdetteState | null =
    odetteSlotIdx >= 0
      ? {
          slotIndex: odetteSlotIdx,
          cons: slots[odetteSlotIdx].constellation,
          doubleEndAt: -99,
          c4NextAt: -99,
        }
      : null;

  // ローエン 動的「C1闘争心上限300%」「C2破邪の刃500%(CT4s)」「C3/C5」「C6会心ダメ+175%＆追加魂を穿つ痛み」
  const lohenSlotIdx = chars.findIndex((c) => c.id === "lohen");
  interface LohenState {
    slotIndex: number;
    cons: number;
    c2ReadyEndAt: number;
    c2NextAt: number;
    c6ExtraNextAt: number;
  }
  const lohenState: LohenState | null =
    lohenSlotIdx >= 0
      ? {
          slotIndex: lohenSlotIdx,
          cons: slots[lohenSlotIdx].constellation,
          c2ReadyEndAt: -99,
          c2NextAt: -99,
          c6ExtraNextAt: -99,
        }
      : null;

  // ニコ 動的「魔導秘儀(ミステリウムの影+300%ニコATK)」「C1ミステリウムの影・合性(600%出場ATK, CT6s)」「C3/C5」「C4導きの加護(各キャラ8回×70%ニコATK)」
  const nicoleSlotIdx = chars.findIndex((c) => c.id === "nicole");
  const nicoleHexCount = slots.filter((s) => HEXEREI_CHAR_IDS.has(s.charId)).length;
  interface NicoleState {
    slotIndex: number;
    cons: number;
    hasHexerei: boolean;
    eEndAt: number;
    c1NextAt: number;
    c4Charges: number[];
  }
  const nicoleState: NicoleState | null =
    nicoleSlotIdx >= 0
      ? {
          slotIndex: nicoleSlotIdx,
          cons: slots[nicoleSlotIdx].constellation,
          hasHexerei: nicoleHexCount >= 2,
          eEndAt: -99,
          c1NextAt: -99,
          c4Charges: slots.map(() => 0),
        }
      : null;

  // リンネア 動的「C1文献調査(最大18層・月結晶75%DEF/100万トン5層×150%DEF)」「C2(100万トンCD+150%)」「C3」「C6(即18層・消費2倍/効果150%・満照時月結晶25%向上)」
  const linneaSlotIdx = chars.findIndex((c) => c.id === "linnea");
  const linneaMoonsignCount = slots.filter((s) =>
    ["columbina", "flins", "ineffa", "nefer", "lauma", "zibai", "linnea", "jahoda", "aino", "illuga"].includes(s.charId),
  ).length;
  interface LinneaState {
    slotIndex: number;
    cons: number;
    isAscendant: boolean;
    stacks: number; // C1文献調査 (0..18)
    stacksEndAt: number;
  }
  const linneaState: LinneaState | null =
    linneaSlotIdx >= 0
      ? {
          slotIndex: linneaSlotIdx,
          cons: slots[linneaSlotIdx].constellation,
          isAscendant: linneaMoonsignCount >= 2,
          stacks: 0,
          stacksEndAt: -99,
        }
      : null;

  // ファルカ 動的「優先元素変換(炎>水>雷>氷)」「C1初回出づる四風/蒼牙200%」「C2 800%風追撃」「C3/C5」「C6無料蒼牙追撃」
  const varkaSlotIdx = chars.findIndex((c) => c.id === "varka");
  const varkaPhecEl: ElementType =
    (["pyro", "hydro", "electro", "cryo"] as const).find((e) => partyElements.includes(e)) ?? "anemo";
  interface VarkaState {
    slotIndex: number;
    cons: number;
    phecEl: ElementType;
    c1WineReady: boolean;
    c1WineWindowEndAt: number;
  }
  const varkaState: VarkaState | null =
    varkaSlotIdx >= 0
      ? {
          slotIndex: varkaSlotIdx,
          cons: slots[varkaSlotIdx].constellation,
          phecEl: varkaPhecEl,
          c1WineReady: false,
          c1WineWindowEndAt: -99,
        }
      : null;

  // 茲白 動的「A1太陰降(+60%DEF)」「満照N4追加」「C1(5回目翔ける霊駒＆初回2段+220%)」「C2(満照時2段+550%DEF)」「C3/C5」「C4(次N4追加250%)」「C6(月結晶+48%向上)」
  const zibaiSlotIdx = chars.findIndex((c) => c.id === "zibai");
  const zibaiMoonsignCount = slots.filter((s) =>
    ["columbina", "flins", "ineffa", "nefer", "lauma", "zibai", "linnea", "jahoda", "aino", "illuga"].includes(s.charId),
  ).length;
  interface ZibaiState {
    slotIndex: number;
    cons: number;
    isAscendant: boolean;
    steedCountInRot: number;
    lastSteedAt: number;
    c4MoonFlowerReady: boolean;
    c6ElevEndAt: number;
  }
  const zibaiState: ZibaiState | null =
    zibaiSlotIdx >= 0
      ? {
          slotIndex: zibaiSlotIdx,
          cons: slots[zibaiSlotIdx].constellation,
          isAscendant: zibaiMoonsignCount >= 2,
          steedCountInRot: 0,
          lastSteedAt: -99,
          c4MoonFlowerReady: false,
          c6ElevEndAt: -99,
        }
      : null;

  // キィニチ 動的「狩人の心得(A4: +320%ATK×最大2層)」・C1砲撃CD+100%・C2草耐性-30%＆初回砲撃+100%・C3/C5・C6バウンド700% システム（LUNABASE準拠）
  const kinichSlotIdx = chars.findIndex((c) => c.id === "kinich");
  interface KinichState {
    slotIndex: number;
    cons: number;
    a4Ends: number[]; // 狩人の心得 (15s, 最大2層)
    nextNbAt: number;
    c2ShredEndAt: number; // C2 スキル命中後6s 草耐性-30% (チーム全員)
  }
  const kinichState: KinichState | null =
    kinichSlotIdx >= 0
      ? {
          slotIndex: kinichSlotIdx,
          cons: slots[kinichSlotIdx].constellation,
          a4Ends: [],
          nextNbAt: 0,
          c2ShredEndAt: -99,
        }
      : null;

  // シロネン 動的「サンプル音源(耐性-36%/C3:-45%)」・ブレードハント・A1/A4・Q追加ビート・C2/C4/C5/C6 システム（LUNABASE準拠）
  const xilonenSlotIdx = chars.findIndex((c) => c.id === "xilonen");
  interface XilonenState {
    slotIndex: number;
    cons: number;
    phecCount: number;
    nightsoul: number; // 0..90
    blessingEndAt: number; // 夜魂の加護 (9s)
    samplerEndAt: number; // サンプル音源アクティブ (15s)
    a4DefEndAt: number; // A4 夜魂バースト DEF+20% (15s)
    nextNbAt: number;
    c4StacksBySlot: number[]; // C4 栄華の恵み (15s, 各キャラ6回)
    c4EndAt: number;
    c6EndAt: number; // C6 永夜の祝福 (5s継続, 15s CD)
    c6NextAt: number;
  }
  const xilonenState: XilonenState | null =
    xilonenSlotIdx >= 0
      ? {
          slotIndex: xilonenSlotIdx,
          cons: slots[xilonenSlotIdx].constellation,
          phecCount: partyElements.filter(
            (e) =>
              e === "pyro" || e === "hydro" || e === "cryo" || e === "electro",
          ).length,
          nightsoul: 0,
          blessingEndAt: -99,
          samplerEndAt: -99,
          a4DefEndAt: -99,
          nextNbAt: 0,
          c4StacksBySlot: slots.map(() => 0),
          c4EndAt: -99,
          c6EndAt: -99,
          c6NextAt: -99,
        }
      : null;

  // チャスカ 動的「マルチ照準(6発PHEC変換)」・Q分裂6発・A1・A4夜魂バースト流紅弾・C1〜C6 システム（LUNABASE準拠）
  const chascaSlotIdx = chars.findIndex((c) => c.id === "chasca");
  interface ChascaState {
    slotIndex: number;
    cons: number;
    phecAllies: ElementType[];
    uniquePhecCount: number;
    a1BonusPct: number;
    shotCounter: number;
    multiAimIdx: number;
    c6NextAt: number; // C6 猛襲 3s CD (マルチ照準CD+120%)
    nextNbAt: number; // A4 夜魂バースト流紅弾
  }
  const chascaState: ChascaState | null =
    chascaSlotIdx >= 0
      ? (() => {
          const cons = slots[chascaSlotIdx].constellation;
          const phecAllies = partyElements.filter(
            (e, i) =>
              i !== chascaSlotIdx &&
              (e === "pyro" ||
                e === "hydro" ||
                e === "cryo" ||
                e === "electro"),
          );
          const uniquePhecCount = new Set(phecAllies).size;
          const a1Layers = Math.min(3, uniquePhecCount + (cons >= 2 ? 1 : 0));
          return {
            slotIndex: chascaSlotIdx,
            cons,
            phecAllies,
            uniquePhecCount,
            a1BonusPct: [0, 15, 35, 65][a1Layers] ?? 0,
            shotCounter: 0,
            multiAimIdx: 0,
            c6NextAt: -99,
            nextNbAt: 0,
          };
        })()
      : null;

  // 炎主人公 動的「流火の剣(夜魂の加護12s)」・異邦の星炎(聖火の刃→咬炎)・C1〜C6 システム（LUNABASE準拠）
  const pyroTravelerSlotIdx = chars.findIndex((c) => c.id === "aetherpyro" || c.id === "luminepyro");
  interface PyroTravelerState {
    slotIndex: number;
    cons: number;
    skillEndAt: number; // ブレイジング/バーニング・ロック & 夜魂の加護 (12s)
    bladeStacks: number; // 異邦の星炎「聖火の刃」(最大2層)
    nextNbAt: number; // 夜魂バースト間隔
    biteNextAt: number; // 重撃・咬炎 15s CD
  }
  const pyroTravelerState: PyroTravelerState | null =
    pyroTravelerSlotIdx >= 0
      ? {
          slotIndex: pyroTravelerSlotIdx,
          cons: slots[pyroTravelerSlotIdx].constellation,
          skillEndAt: -99,
          bladeStacks: 0,
          nextNbAt: 0,
          biteNextAt: -99,
        }
      : null;

  // シトラリ 動的「イツパパ」・白曜シールド・A1炎水耐性ダウン・C1星の刃10層・C2・C3/C5・C4黒星スカル1800%EM・C6秘律カウント システム（LUNABASE準拠）
  const citlaliSlotIdx = chars.findIndex((c) => c.id === "citlali");
  interface CitlaliState {
    slotIndex: number;
    cons: number;
    itzpapaEndAt: number; // イツパパ存在期間 (E後20s)
    shredEndAt: number; // A1/C2 凍結/溶解後12s 炎・水耐性-20%(-40%)
    c1Stacks: number; // C1 星の刃 (Eで10層, 凍結/溶解8s毎+3層)
    c1RefillNextAt: number;
    c4NextAt: number; // C4 憑霊のスカル・黒星 8s CD (1800%EM氷)
    c6Count: number; // C6 秘律カウント (上限40: チーム炎水+1.5%/層, 本人全ダメ+2.5%/層)
  }
  const citlaliState: CitlaliState | null =
    citlaliSlotIdx >= 0
      ? {
          slotIndex: citlaliSlotIdx,
          cons: slots[citlaliSlotIdx].constellation,
          itzpapaEndAt: -99,
          shredEndAt: -99,
          c1Stacks: 0,
          c1RefillNextAt: -99,
          c4NextAt: -99,
          c6Count: 0,
        }
      : null;

  // 夢見月瑞希 動的「夢浮かみ」・A4昼想夜夢・廓然夢生(2.5s CD 1000%EM星拡散)・C1〜C6 システム（LUNABASE準拠）
  const mizukiSlotIdx = chars.findIndex((c) => c.id === "mizuki");
  interface MizukiState {
    slotIndex: number;
    cons: number;
    hasCryoPartner: boolean;
    floatEndAt: number; // 夢浮かみ終了時刻 (5s+A1延長最大10s)
    a4EmEndAt: number; // A4昼想夜夢: 他キャラPHEC命中で4s間EM+100
    radiantSwirlEndAt: number; // 輝映・星拡散 (星拡散後8s)
    proudReady: boolean; // 廓然夢生 強化風波武装
    proudNextAt: number; // 廓然夢生 2.5s CD
    c1NextAt: number; // C1 二十三夜待ち 3.5s CD
  }
  const mizukiState: MizukiState | null =
    mizukiSlotIdx >= 0
      ? {
          slotIndex: mizukiSlotIdx,
          cons: slots[mizukiSlotIdx].constellation,
          hasCryoPartner: partyElements.includes("cryo"),
          floatEndAt: -99,
          a4EmEndAt: -99,
          radiantSwirlEndAt: -99,
          proudReady: false,
          proudNextAt: -99,
          c1NextAt: -99,
        }
      : null;

  // エスコフィエ 動的「チルドモード」・A1回復・A4水氷耐性ダウン・C1〜C6 システム（LUNABASE準拠）
  const escoffierSlotIdx = chars.findIndex((c) => c.id === "escoffier");
  interface EscoffierState {
    slotIndex: number;
    cons: number;
    hydroCryoCount: number;
    shredEndAt: number; // E/パフェ/Q命中後12s 水・氷耐性-5/10/15/55%
    chilledEndAt: number; // チルドモード20s
    ousiaNextAt: number; // ウーシア迸発の刃 10s CD
    c1EndAt: number; // C1: 水氷4名時 E/Q後15s チーム氷ダメCD+60%
    c2Stacks: number; // C2: E後15s 冷製料理5層 (他出場キャラ氷ダメ +240%ATK)
    c2EndAt: number;
    c6Procs: number; // C6: チルドモード中 最大6回 (0.5s CD) 500%ATK氷スキル追撃
    c6NextAt: number;
  }
  const escoffierState: EscoffierState | null =
    escoffierSlotIdx >= 0
      ? {
          slotIndex: escoffierSlotIdx,
          cons: slots[escoffierSlotIdx].constellation,
          hydroCryoCount: Math.min(
            4,
            partyElements.filter((e) => e === "hydro" || e === "cryo").length,
          ),
          shredEndAt: -99,
          chilledEndAt: -99,
          ousiaNextAt: -99,
          c1EndAt: -99,
          c2Stacks: 0,
          c2EndAt: -99,
          c6Procs: 0,
          c6NextAt: -99,
        }
      : null;

  // イネファ 動的「ビルギッタ」・A1過電流・A4再構築プロトコル・月兆祝福・C1〜C6 システム（LUNABASE準拠）
  const ineffaSlotIdx = chars.findIndex((c) => c.id === "ineffa");
  interface IneffaState {
    slotIndex: number;
    cons: number;
    hasHydroPartner: boolean;
    a4EndAt: number; // Q後20s: イネファ＆出場キャラ EM+6%ATK
    c1EndAt: number; // C1: シールド展開後20s チーム月感電ダメ+2.5%/100ATK (最大+50%)
    c6NextAt: number; // C6: キャリア再結合中 雷雲雷撃後 135%ATK月感電 (3.5s CD)
  }
  const ineffaState: IneffaState | null =
    ineffaSlotIdx >= 0
      ? {
          slotIndex: ineffaSlotIdx,
          cons: slots[ineffaSlotIdx].constellation,
          hasHydroPartner: partyElements.includes("hydro"),
          a4EndAt: -99,
          c1EndAt: -99,
          c6NextAt: -99,
        }
      : null;

  // ラウマ 動的「詠月」・Q「蒼の讃歌(18+詠月×6層)」・A1・A4・月兆祝福・C1〜C6 システム（LUNABASE準拠）
  const laumaSlotIdx = chars.findIndex((c) => c.id === "lauma");
  interface LaumaState {
    slotIndex: number;
    cons: number;
    isAscendant: boolean;
    shredEndAt: number; // スキル/聖域命中後10s 草・水耐性-25%
    a1EndAt: number; // E後20s (初照:開花系会心15/100, 満照:月開花CR+10%/CD+20%)
    moonSongStacks: number; // 詠月 (最大3層, 15s)
    moonSongEndAt: number;
    lastHoldDewConsumed: number; // 直近hEの草露消費数
    paleHymnStacks: number; // 蒼の讃歌 (18層 + 詠月×6層 + C6聖域+2層)
    paleHymnEndAt: number;
    burstConvertEndAt: number; // Q後15s以内の詠月変換ウィンドウ
    burstConverted: boolean;
    c6SanctuaryProcs: number; // 1回の聖域継続中のC6追撃回数 (最大8回)
    c1HealEndAt: number; // C1: E/Q後20s 月開花でEM500%回復 (1.9s CD)
    c1NextHealAt: number;
  }
  const laumaState: LaumaState | null =
    laumaSlotIdx >= 0
      ? {
          slotIndex: laumaSlotIdx,
          cons: slots[laumaSlotIdx].constellation,
          isAscendant: slotPartyFlags[laumaSlotIdx].moonsignCount >= 2,
          shredEndAt: -99,
          a1EndAt: -99,
          moonSongStacks: 0,
          moonSongEndAt: -99,
          lastHoldDewConsumed: 0,
          paleHymnStacks: 0,
          paleHymnEndAt: -99,
          burstConvertEndAt: -99,
          burstConverted: false,
          c6SanctuaryProcs: 0,
          c1HealEndAt: -99,
          c1NextHealAt: -99,
        }
      : null;

  // フリンズ 動的「幽炎の露顕」・A1・A4・月兆祝福・C1〜C6 システム（LUNABASE準拠）
  const flinsSlotIdx = chars.findIndex((c) => c.id === "flins");
  interface FlinsState {
    slotIndex: number;
    cons: number;
    isAscendant: boolean;
    hasHydroPartner: boolean;
    infusionEndAt: number; // 幽炎の露顕 終了時刻 (+10s)
    c2NextNaEndAt: number; // C2: 北国の嵐槍後6s間の次通常攻撃追加50%ATK月感電
    c2ShredEndAt: number; // C2満照: 出場雷攻撃命中後7s間 雷耐性-25%
  }
  const flinsState: FlinsState | null =
    flinsSlotIdx >= 0
      ? {
          slotIndex: flinsSlotIdx,
          cons: slots[flinsSlotIdx].constellation,
          isAscendant: slotPartyFlags[flinsSlotIdx].moonsignCount >= 2,
          hasHydroPartner: partyElements.includes("hydro"),
          infusionEndAt: -99,
          c2NextNaEndAt: -99,
          c2ShredEndAt: -99,
        }
      : null;

  // ドゥリン 動的「本質変転（純白の正 / 漆黒の否）」・A1・A4「原象」・C1「輪廻啓発」・C2・C3/C5・C4・C6 システム（LUNABASE準拠）
  const durinSlotIdx = chars.findIndex((c) => c.id === "durin");
  interface DurinState {
    slotIndex: number;
    cons: number;
    hexCount: number;
    defaultMode: "white" | "black";
    formMode: "white" | "black";
    formEndAt: number; // 純白の正 / 漆黒の否 継続終了時刻 (+30s)
    burstMode: "white" | "black";
    burstEndAt: number; // 爆発 継続終了時刻 (+20s)
    a4Stacks: number; // A4 原象 (最大10層)
    c1StacksBySlot: number[]; // C1 輪廻啓発 (白:他キャラ各20層 / 黒:本人20層、C4時期待値29層)
    c1EndAt: number;
    a1ShredEndAt: Partial<Record<ElementType, number>>; // 白焔A1 耐性ダウン (6s)
    c2DmgEndAt: Partial<Record<ElementType, number>>; // C2 ダメバフ+50% (6s)
    c6WhiteDefEndAt: number; // C6 白焔 敵防御-30% (6s)
    blackDragonTickCount: number; // 黒蝕の龍 20s間16回上限カウンタ
  }
  const durinState: DurinState | null =
    durinSlotIdx >= 0
      ? (() => {
          const defaultMode: "white" | "black" =
            partyElements.includes("hydro") || partyElements.includes("cryo")
              ? "black"
              : "white";
          return {
            slotIndex: durinSlotIdx,
            cons: slots[durinSlotIdx].constellation,
            hexCount: slots.filter((s) => HEXEREI_CHAR_IDS.has(s.charId)).length,
            defaultMode,
            formMode: defaultMode,
            formEndAt: -99,
            burstMode: defaultMode,
            burstEndAt: -99,
            a4Stacks: 0,
            c1StacksBySlot: slots.map(() => 0),
            c1EndAt: -99,
            a1ShredEndAt: {},
            c2DmgEndAt: {},
            c6WhiteDefEndAt: -99,
            blackDragonTickCount: 0,
          };
        })()
      : null;

  // コロンビーナ 動的「引力値 (0〜60)」蓄積＆60到達時の自動「引力の干渉」発射システム（LUNABASE準拠）
  const columbinaSlotIdx = chars.findIndex((c) => c.id === "columbina");
  type ColumbinaLunarType = "charged" | "bloom" | "crystallize";
  interface ColumbinaGravityState {
    slotIndex: number;
    cons: number;
    isAscendant: boolean;
    elevationBonus: number; // C1(+1.5%)+C2(+7%)+C3(+1.5%)+C4(+1.5%)+C5(+1.5%)+C6(+7%) = 最大+20%
    skillEndAt: number; // E展開終了時刻 (+25s)
    burstEndAt: number; // Q「月の領域」終了時刻 (+20s)
    gravityExpiryAt: number; // 月反応トリガー蓄積終了時刻 (+2.0s)
    lastAdvanceAt: number;
    lastReaction: ColumbinaLunarType | null;
    gravity: Record<ColumbinaLunarType, number>;
    a1Stacks: number; // A1: 引力の干渉発動毎にCR+5% (10s, 最大3層=+15%)
    a1EndAt: number;
    c1NextAt: number; // C1: E発動時即時引力の干渉 15s CD
    c1ShieldEndAt: number; // C1満照・月結晶: 雨海の盾 8s
    c2HpEndAt: number; // C2: 明照効果 8s (HP+40% & 満照時出場バフ)
    c2ActiveType: ColumbinaLunarType | null;
    c4NextAt: number; // C4: 引力の干渉ダメージアップ 15s CD
    c6ElemCdEndAt: Partial<Record<ElementType, number>>; // C6: 月の領域中 月反応関与元素CD+80% (8s)
  }
  const columbinaState: ColumbinaGravityState | null =
    columbinaSlotIdx >= 0
      ? (() => {
          const cons = slots[columbinaSlotIdx].constellation;
          const elevationBonus =
            (cons >= 1 ? 0.015 : 0) +
            (cons >= 2 ? 0.07 : 0) +
            (cons >= 3 ? 0.015 : 0) +
            (cons >= 4 ? 0.015 : 0) +
            (cons >= 5 ? 0.015 : 0) +
            (cons >= 6 ? 0.07 : 0);
          return {
            slotIndex: columbinaSlotIdx,
            cons,
            isAscendant: slotPartyFlags[columbinaSlotIdx].moonsignCount >= 2,
            elevationBonus,
            skillEndAt: -99,
            burstEndAt: -99,
            gravityExpiryAt: -99,
            lastAdvanceAt: 0,
            lastReaction: null,
            gravity: { charged: 0, bloom: 0, crystallize: 0 },
            a1Stacks: 0,
            a1EndAt: -99,
            c1NextAt: -99,
            c1ShieldEndAt: -99,
            c2HpEndAt: -99,
            c2ActiveType: null,
            c4NextAt: -99,
            c6ElemCdEndAt: {},
          };
        })()
      : null;

  const fireColumbinaGravityInterference = (
    atTime: number,
    clearGravity: boolean,
  ) => {
    if (!columbinaState) return;
    // 最も引力値が高い月反応タイプを決定（同値時はチーム元素数で判定）
    const electroCnt = partyElements.filter((e) => e === "electro").length;
    const dendroCnt = partyElements.filter((e) => e === "dendro").length;
    const geoCnt = partyElements.filter((e) => e === "geo").length;
    let bestType: ColumbinaLunarType =
      geoCnt > electroCnt && geoCnt >= dendroCnt
        ? "crystallize"
        : dendroCnt > electroCnt
          ? "bloom"
          : "charged";
    let bestVal = -1;
    for (const k of ["charged", "bloom", "crystallize"] as const) {
      if (columbinaState.gravity[k] > bestVal && columbinaState.gravity[k] > 0) {
        bestVal = columbinaState.gravity[k];
        bestType = k;
      }
    }
    if (clearGravity) {
      columbinaState.gravity.charged = 0;
      columbinaState.gravity.bloom = 0;
      columbinaState.gravity.crystallize = 0;
    }

    // A1: 引力の干渉発動毎にCR+5% (10s, 最大3層=+15%)
    if (atTime <= columbinaState.a1EndAt + 1e-6) {
      columbinaState.a1Stacks = Math.min(3, columbinaState.a1Stacks + 1);
    } else {
      columbinaState.a1Stacks = 1;
    }
    columbinaState.a1EndAt = atTime + 10.0;

    // C1満照・月結晶: 雨海の盾 8s
    if (columbinaState.cons >= 1 && columbinaState.isAscendant && bestType === "crystallize") {
      columbinaState.c1ShieldEndAt = atTime + 8.0;
    }

    // C2: 明照効果 8s (HP+40% & 満照時出場バフ)
    if (columbinaState.cons >= 2) {
      columbinaState.c2HpEndAt = atTime + 8.0;
      columbinaState.c2ActiveType = bestType;
    }

    // C3: 元素スキルLv+3 (×1.18)
    const skillLvMult = columbinaState.cons >= 3 ? 1.18 : 1.0;

    // C4: 引力の干渉ダメージアップ (15s CD: 月感電+12.5%HP / 月開花+2.5%HP×5 / 月結晶+12.5%HP)
    let applyC4 = false;
    if (columbinaState.cons >= 4 && atTime >= columbinaState.c4NextAt - 1e-6) {
      applyC4 = true;
      columbinaState.c4NextAt = atTime + 15.0;
    }
    const colBaseStats = optimizedStats[columbinaState.slotIndex];
    const colEstHp =
      colBaseStats.hp +
      (columbinaState.cons >= 2 ? colBaseStats.baseHp * 0.4 : 0);

    const rotIndex = getRotIdxByTime(atTime);
    if (bestType === "bloom") {
      // 月開花: 2.534% HP × 5連ヒット
      const delays = [0.85, 0.93, 1.03, 1.18, 1.37];
      delays.forEach((d, idx) => {
        enqueueInjectedHit({
          time: atTime + d,
          rotationIndex: rotIndex,
          slotIndex: columbinaState.slotIndex,
          activeSlot: getActiveSlotAt(atTime + d),
          actionLabel: "重力干渉",
          hit: {
            offset: 0,
            label: `重力干渉・月開花 #${idx + 1}${applyC4 ? "(C4)" : ""}`,
            category: "lunar",
            element: "dendro",
            scaleStat: "hp",
            multiplier: 0.02534 * skillLvMult,
            gauge: 0,
            icdGroup: "none",
            lunarType: "bloom",
            customBonus: applyC4 ? { flatDmg: colEstHp * 0.025 } : undefined,
          },
        });
      });
    } else if (bestType === "crystallize") {
      // 月結晶: 15.883% HP × 1ヒット
      const fireT = atTime + 0.72;
      enqueueInjectedHit({
        time: fireT,
        rotationIndex: rotIndex,
        slotIndex: columbinaState.slotIndex,
        activeSlot: getActiveSlotAt(fireT),
        actionLabel: "重力干渉",
        hit: {
          offset: 0,
          label: `重力干渉・月結晶${applyC4 ? "(C4)" : ""}`,
          category: "lunar",
          element: "geo",
          scaleStat: "hp",
          multiplier: 0.15883 * skillLvMult,
          gauge: 0,
          icdGroup: "none",
          lunarType: "crystallize",
          customBonus: applyC4 ? { flatDmg: colEstHp * 0.125 } : undefined,
        },
      });
    } else {
      // 月感電: 8.467% HP × 1ヒット
      const fireT = atTime + 0.72;
      enqueueInjectedHit({
        time: fireT,
        rotationIndex: rotIndex,
        slotIndex: columbinaState.slotIndex,
        activeSlot: getActiveSlotAt(fireT),
        actionLabel: "重力干渉",
        hit: {
          offset: 0,
          label: `重力干渉・月感電${applyC4 ? "(C4)" : ""}`,
          category: "lunar",
          element: "electro",
          scaleStat: "hp",
          multiplier: 0.08467 * skillLvMult,
          gauge: 0,
          icdGroup: "none",
          lunarType: "charged",
          customBonus: applyC4 ? { flatDmg: colEstHp * 0.125 } : undefined,
        },
      });
    }
  };

  const advanceColumbinaGravity = (toTime: number) => {
    if (!columbinaState) return;
    let cur = columbinaState.lastAdvanceAt;
    columbinaState.lastAdvanceAt = toTime;
    if (toTime <= cur || !columbinaState.lastReaction) return;
    const activeEnd = Math.min(
      toTime,
      columbinaState.skillEndAt,
      columbinaState.gravityExpiryAt,
    );
    if (activeEnd <= cur) return;

    const rate =
      slots[columbinaState.slotIndex].constellation >= 2 ? 13.4 : 10.0; // 毎秒10 (C2: +34%)
    const rx = columbinaState.lastReaction;
    while (cur < activeEnd - 1e-6) {
      const total =
        columbinaState.gravity.charged +
        columbinaState.gravity.bloom +
        columbinaState.gravity.crystallize;
      const neededSec = Math.max(0.01, (60 - total) / rate);
      if (cur + neededSec <= activeEnd + 1e-6) {
        cur += neededSec;
        columbinaState.gravity[rx] += neededSec * rate;
        fireColumbinaGravityInterference(cur, true);
      } else {
        columbinaState.gravity[rx] += (activeEnd - cur) * rate;
        cur = activeEnd;
      }
    }
  };

  // 草露 (Verdant Dew: 初期3個・上限3) & コロンビーナ月嶺露 (Moonridge Dew: 上限3) & ネフェル影舞/偽りの帷システム
  const neferSlotIdx = chars.findIndex((c) => c.id === "nefer");
  const hasColumbinaInParty = chars.some((c) => c.id === "columbina");
  const hasLunarBloomParty = chars.some(
    (c) => c.id === "nefer" || c.id === "lauma" || c.id === "columbina",
  );
  interface VerdantDewState {
    dew: number; // 草露 (初期3・上限3)
    moonridgeDew: number; // コロンビーナA4 月嶺露 (上限3)
    genExpiryAt: number; // 月開花反応後の生成ウィンドウ終了時刻 (+2.48s)
    partialSec: number; // 蓄積済み生成時間 (2.43sで+1)
    lastAdvanceAt: number;
    lastMoonridgeAt: number;
    moonridgeWindowStartAt: number; // コロンビーナA4: 18s毎に最大3滴
    moonridgeWindowCount: number;
    // ネフェル固有
    neferSlotIndex: number;
    shadowDanceEndAt: number; // 影舞状態終了時刻 (E後9秒)
    shadowDanceCharges: number; // 1回のEで最大3回の幻の戯
    veilStacks: number; // 偽りの帷 (最大3層、C2で5層)
    a1EmEndAt: number; // A1: 偽りの帷3層到達時 EM+100 (8秒)
  }
  const dewState: VerdantDewState | null = hasLunarBloomParty
    ? {
        dew: 3, // デフォルト初期3個所持
        moonridgeDew: 0,
        genExpiryAt: -99,
        partialSec: 0,
        lastAdvanceAt: 0,
        lastMoonridgeAt: -99,
        moonridgeWindowStartAt: -99,
        moonridgeWindowCount: 0,
        neferSlotIndex: neferSlotIdx,
        shadowDanceEndAt: -99,
        shadowDanceCharges: 0,
        veilStacks: 0,
        a1EmEndAt: -99,
      }
    : null;

  const advanceVerdantDew = (toTime: number) => {
    if (!dewState) return;
    const prev = dewState.lastAdvanceAt;
    dewState.lastAdvanceAt = toTime;
    if (toTime <= prev) return;
    if (dewState.dew >= 3) {
      dewState.partialSec = 0;
      return;
    }
    const activeEnd = Math.min(toTime, dewState.genExpiryAt);
    if (activeEnd > prev) {
      // ネフェルA4(砂塵の娘): EM500超過分100毎に草露生成速度+10%(最大+50%)、C4: 影の舞中さらに+25%
      let speedMult = 1.0;
      if (dewState.neferSlotIndex >= 0) {
        const nefEm = (optimizedStats[dewState.neferSlotIndex]?.em ?? 0) + 250; // 実戦EMバフ(ナヒーダQ/夜歌/A1等)を加味
        const extra = Math.min(0.5, Math.max(0, (nefEm - 500) / 1000));
        const c4Bonus =
          slots[dewState.neferSlotIndex].constellation >= 4 &&
          toTime <= dewState.shadowDanceEndAt + 1e-6
            ? 0.25
            : 0;
        speedMult = 1 + extra + c4Bonus;
      }
      dewState.partialSec += (activeEnd - prev) * speedMult;
      while (dewState.partialSec >= 2.43 && dewState.dew < 3) {
        dewState.partialSec -= 2.43;
        dewState.dew += 1;
      }
      if (dewState.dew >= 3) dewState.partialSec = 0;
    }
  };

  const consumeOneDew = (): boolean => {
    if (!dewState) return false;
    if (dewState.dew > 0) {
      dewState.dew -= 1;
      return true;
    }
    if (dewState.moonridgeDew > 0) {
      dewState.moonridgeDew -= 1;
      return true;
    }
    return false;
  };

  // ナヴィア 動的「裂晶の欠片（0〜6層）」蓄積・E消費＆A1岩元素付与システム（本家 navia/skill.go & burst.go 準拠）
  const naviaSlotIdx = chars.findIndex((c) => c.id === "navia");
  interface NaviaShrapnelState {
    slotIndex: number;
    shrapnel: number; // 0..6
    lastBurstGainAt: number; // Q砲撃2.4s ICD
    lastLunarCrystGainAt: number; // 月結晶1.0s ICD
    a1InfusionEndAt: number; // E発動後4.0s間 岩元素付与＆通常/重撃/落下+40%
  }
  const naviaState: NaviaShrapnelState | null =
    naviaSlotIdx >= 0
      ? {
          slotIndex: naviaSlotIdx,
          shrapnel: 0,
          lastBurstGainAt: -99,
          lastLunarCrystGainAt: -99,
          a1InfusionEndAt: -99,
        }
      : null;
  const NAVIA_SHOT_MULT: Record<number, number> = {
    5: 1.2,
    7: 1.4,
    9: 1.666,
    11: 2.0,
  };

  // ミティヤ 動的プリズム蓄積・消費＆スキルモード（短押しE=サブアタ / sE=切替 / 長押しhE=即アタッカー）
  const mityaSlotIdx = chars.findIndex((c) => c.id === "mitya");
  interface MityaPrismState {
    slotIndex: number;
    cons: number;
    maxPrisms: number; // 無凸4, 1凸以上5
    prisms: number;
    skillState: "none" | "press" | "hold";
    skillEndAt: number;
    prismGainUntil: number; // 星電導トリガー獲得継続終了時刻 (3s + A1長押し3s = 6s)
    nextPrismGainAt: number; // 次回1.5s自動獲得時刻
    prismExpireAt: number; // 最終獲得+10s (基礎6s + A4 4s) で全消滅
    caSeq: number;
    consumedTotal: number; // C4: 5消費毎にEM300%星電導
    c6RefundAccum: number; // C6: オーバーロード消費時34%でビーコン生成
  }
  const mityaState: MityaPrismState | null =
    mityaSlotIdx >= 0
      ? {
          slotIndex: mityaSlotIdx,
          cons: slots[mityaSlotIdx].constellation,
          maxPrisms: 4 + (slots[mityaSlotIdx].constellation >= 1 ? 1 : 0),
          prisms: 0,
          skillState: "none",
          skillEndAt: -99,
          prismGainUntil: -99,
          nextPrismGainAt: Infinity,
          prismExpireAt: -99,
          caSeq: 0,
          consumedTotal: 0,
          c6RefundAccum: 0,
        }
      : null;

  const getMityaSkillState = (atTime: number): "none" | "press" | "hold" => {
    if (!mityaState || atTime > mityaState.skillEndAt + 1e-6) return "none";
    return mityaState.skillState;
  };

  // 動的挿入ヒット用の時刻昇順キュー（validHits とマージ走査）
  const injectedHits: ScheduledHit[] = [];
  const enqueueInjectedHit = (item: ScheduledHit) => {
    let idx = injectedHits.length;
    while (idx > 0 && injectedHits[idx - 1].time > item.time) {
      idx--;
    }
    injectedHits.splice(idx, 0, item);
  };

  const onMityaBeaconConsumed = (atTime: number) => {
    if (!mityaState) return;
    mityaState.consumedTotal += 1;
    // C4: 検知コア存在中、変形ビーコンを5つ消費するたびに熟知300%の星電導ダメージ
    if (
      mityaState.cons >= 4 &&
      getMityaSkillState(atTime) !== "none" &&
      mityaState.consumedTotal % 5 === 0
    ) {
      enqueueInjectedHit({
        time: atTime + 0.03,
        rotationIndex: getRotIdxByTime(atTime),
        slotIndex: mityaState.slotIndex,
        activeSlot: getActiveSlotAt(atTime),
        actionLabel: "C4同位体",
        hit: {
          offset: 0,
          label: "崩壊より生まれし同位体 C4 (星電導)",
          category: "stellarConduct",
          element: "electro",
          scaleStat: "em",
          multiplier: 3.0,
          gauge: 0,
          icdGroup: "none",
          stellarType: "conduct",
        },
      });
    }
  };

  const grantOneMityaPrism = (atTime: number) => {
    if (!mityaState) return;
    if (mityaState.prisms > 0 && atTime > mityaState.prismExpireAt + 1e-6) {
      mityaState.prisms = 0;
    }
    mityaState.prisms += 1;
    // 短押し(安定状態)モード中に上限超過すると1個消費して変形ビーコン消費時ダメ(144%EM 星電導)自動発射
    if (
      getMityaSkillState(atTime) === "press" &&
      mityaState.prisms > mityaState.maxPrisms
    ) {
      mityaState.prisms = mityaState.maxPrisms;
      onMityaBeaconConsumed(atTime);
      enqueueInjectedHit({
        time: atTime + 0.01,
        rotationIndex: getRotIdxByTime(atTime),
        slotIndex: mityaState.slotIndex,
        activeSlot: getActiveSlotAt(atTime),
        actionLabel: "プリズムサージ",
        hit: {
          offset: 0,
          label: "プリズムサージ (星電導)",
          category: "stellarConduct",
          element: "electro",
          scaleStat: "em",
          multiplier: 1.44,
          gauge: 0,
          icdGroup: "none",
          stellarType: "conduct",
        },
      });
    } else {
      mityaState.prisms = Math.min(mityaState.maxPrisms, mityaState.prisms);
    }
    mityaState.prismExpireAt = atTime + 10.0;
  };

  const advanceMityaPrisms = (toTime: number) => {
    if (!mityaState) return;
    while (
      mityaState.nextPrismGainAt <= toTime + 1e-6 &&
      mityaState.nextPrismGainAt <= mityaState.prismGainUntil + 1e-6
    ) {
      const gainT = mityaState.nextPrismGainAt;
      grantOneMityaPrism(gainT);
      mityaState.nextPrismGainAt = gainT + 1.5;
    }
    if (toTime > mityaState.prismGainUntil + 1e-6) {
      mityaState.nextPrismGainAt = Infinity;
    }
    if (mityaState.prisms > 0 && toTime > mityaState.prismExpireAt + 1e-6) {
      mityaState.prisms = 0;
    }
  };

  const addMityaPrismsDirect = (atTime: number, count: number) => {
    if (!mityaState || count <= 0) return;
    advanceMityaPrisms(atTime);
    for (let k = 0; k < count; k++) {
      grantOneMityaPrism(atTime);
    }
  };

  const scheduleNextMityaShard = (
    baseHit: ScheduledHit,
    caId: number,
    nextShotIndex: number,
  ) => {
    if (!mityaState || mityaState.prisms <= 0) return;
    const now = baseHit.time;
    // 残1個でも、ラストティック(0.35s)到達前に1.5s獲得が起きるなら2個に増えて通常ティック継続
    const willGainBeforeLastTick =
      mityaState.prisms === 1 &&
      mityaState.nextPrismGainAt <= now + 0.35 + 1e-6 &&
      mityaState.nextPrismGainAt <= mityaState.prismGainUntil + 1e-6;
    const isLast = mityaState.prisms === 1 && !willGainBeforeLastTick;
    // 本家 charge.go: 通常ティック 18F(0.30s), ラストティック 21F(0.35s)+フィニッシャー30F(0.50s)=0.85s
    const delay = isLast ? 0.85 : 0.3;
    const fireTime = now + delay;
    enqueueInjectedHit({
      time: fireTime,
      rotationIndex: baseHit.rotationIndex,
      slotIndex: mityaState.slotIndex,
      activeSlot: getActiveSlotAt(fireTime),
      actionLabel: baseHit.actionLabel,
      hit: {
        offset: 0,
        label: `勾配爆破 #${nextShotIndex} (星電導)`,
        category: "stellarConduct",
        element: "electro",
        scaleStat: "em",
        multiplier: 4.032,
        gauge: 1,
        icdGroup: "none",
        stellarType: "conduct",
      },
      mityaShardMeta: {
        caId,
        shotIndex: nextShotIndex,
        isLast,
      },
    });
  };

  let validHitCursor = 0;
  while (validHitCursor < validHits.length || injectedHits.length > 0) {
    let sh: ScheduledHit;
    if (
      injectedHits.length > 0 &&
      (validHitCursor >= validHits.length ||
        injectedHits[0].time <= validHits[validHitCursor].time)
    ) {
      sh = injectedHits.shift()!;
    } else {
      sh = validHits[validHitCursor++];
    }
    const slotIdx = sh.slotIndex;
    const char = chars[slotIdx];
    const stats = optimizedStats[slotIdx];
    const rotIdx = getRotIdxByTime(sh.time);

    // 0.5 ミティヤのプリズム・草露・コロンビーナ重力値を現在時刻まで進行
    advanceMityaPrisms(sh.time);
    advanceVerdantDew(sh.time);
    advanceColumbinaGravity(sh.time);

    // 0.6 ミティヤ sE（モード切替）＆短押しEパルスの状態チェック
    if (mityaState && slotIdx === mityaState.slotIndex) {
      if (sh.hit.label === "モード切替") {
        const curMode = getMityaSkillState(sh.time);
        if (curMode === "press") {
          mityaState.skillState = "hold";
        } else if (curMode === "hold") {
          mityaState.skillState = "press";
        } else {
          // E未発動時にsEを押した場合もアタッカーモードへ移行
          mityaState.skillState = "hold";
          mityaState.skillEndAt = sh.time + 25.0;
        }
        continue;
      }
      if (
        sh.hit.label === "プリズムパルス" &&
        getMityaSkillState(sh.time) !== "press"
      ) {
        // sEでアタッカーモードへ切替済み、または25s終了後はパルス停止
        continue;
      }
    }
    // ドゥリン 黒蝕の龍は20秒間に16回（1.25s間隔相当）のため17回目以降の定期追撃をスキップ
    if (
      durinState &&
      slotIdx === durinState.slotIndex &&
      sh.hit.label === "ドゥリン龍追撃" &&
      durinState.burstMode === "black"
    ) {
      if (durinState.blackDragonTickCount >= 16) {
        continue;
      }
    }
    // フリンズ E展開マーカー(ダメージ0)および C1限定3回目嵐槍・シンフォニーの制御
    if (flinsState && slotIdx === flinsState.slotIndex) {
      if (sh.hit.label === "幽炎の露顕・展開") {
        flinsState.infusionEndAt = sh.time + 10.0;
        continue;
      }
      if (
        flinsState.cons < 1 &&
        (sh.hit.label === "北国の嵐槍 (C1)" ||
          sh.hit.label === "雷霆のシンフォニー (C1)")
      ) {
        continue;
      }
    }
    // チャスカ マルチ照準6発の動的PHEC元素変換＆C1/C2/C3/C6展開
    if (
      chascaState &&
      slotIdx === chascaState.slotIndex &&
      sh.hit.label.startsWith("マルチ照準・発射")
    ) {
      const c3SkillMult = chascaState.cons >= 3 ? 1.18 : 1.0;
      const baseConv = Math.min(3, chascaState.phecAllies.length);
      let extraConv = 0;
      if (chascaState.uniquePhecCount > 0) {
        if (chascaState.cons >= 1) {
          // C1: 発動確率+33.3%(2種で100%) & 2発目も追加変換(計+2発)
          const trig =
            chascaState.uniquePhecCount >= 2 ||
            chascaState.multiAimIdx % 3 !== 2;
          if (trig) extraConv = 2;
        } else {
          // A1: 異PHEC 1/2/3種で33%/66.7%/100%で3発目変換(+1発)
          const trig =
            chascaState.uniquePhecCount >= 3 ||
            (chascaState.uniquePhecCount === 2 &&
              chascaState.multiAimIdx % 3 !== 2) ||
            (chascaState.uniquePhecCount === 1 &&
              chascaState.multiAimIdx % 3 === 0);
          if (trig) extraConv = 1;
        }
      }
      chascaState.multiAimIdx += 1;
      const isFourBullet = sh.hit.label.includes("(4弾)");
      const totalBullets = isFourBullet ? 4 : 6;
      const effectiveBaseConv = isFourBullet ? Math.min(1, chascaState.phecAllies.length) : baseConv;
      const convCount = Math.min(totalBullets, effectiveBaseConv + extraConv);
      const windCount = totalBullets - convCount;
      const isC6Fatal =
        chascaState.cons >= 6 &&
        extraConv > 0 &&
        sh.time >= chascaState.c6NextAt - 1e-6;
      if (isC6Fatal) {
        chascaState.c6NextAt = sh.time + 3.0;
      }

      // 光輝弾(後に装填された弾から優先発射)
      let firstConvEl: ElementType = "anemo";
      for (let i = 0; i < convCount; i++) {
        const el =
          chascaState.phecAllies[
            chascaState.shotCounter % chascaState.phecAllies.length
          ];
        chascaState.shotCounter += 1;
        if (i === 0) firstConvEl = el;
        enqueueInjectedHit({
          time: sh.time + i * 0.08,
          rotationIndex: sh.rotationIndex,
          slotIndex: slotIdx,
          activeSlot: getActiveSlotAt(sh.time + i * 0.08),
          actionLabel: sh.actionLabel,
          hit: {
            offset: 0,
            label: `シャドウチェイサー弾・光輝(${el})${isC6Fatal ? " [C6]" : ""}`,
            category: "charged",
            element: el,
            scaleStat: "atk",
            multiplier: 2.9983 * c3SkillMult,
            gauge: 1,
            icdGroup: `chasca-${el}`,
            customBonus: {
              dmgPct: chascaState.a1BonusPct,
              cd: isC6Fatal ? 120 : 0,
            },
          },
        });
      }
      // 残り風弾
      for (let i = 0; i < windCount; i++) {
        enqueueInjectedHit({
          time: sh.time + (convCount + i) * 0.08,
          rotationIndex: sh.rotationIndex,
          slotIndex: slotIdx,
          activeSlot: getActiveSlotAt(sh.time + (convCount + i) * 0.08),
          actionLabel: sh.actionLabel,
          hit: {
            offset: 0,
            label: `シャドウチェイサー弾(風)${isC6Fatal ? " [C6]" : ""}`,
            category: "charged",
            element: "anemo",
            scaleStat: "atk",
            multiplier: 0.8784 * c3SkillMult,
            gauge: 1,
            icdGroup: "chasca-wind",
            customBonus: isC6Fatal ? { cd: 120 } : undefined,
          },
        });
      }
      // C2: マルチ照準毎に400%ATK同一元素範囲ダメージ (重撃扱い, 1U ICDなし)
      if (chascaState.cons >= 2 && convCount > 0) {
        enqueueInjectedHit({
          time: sh.time + 0.12,
          rotationIndex: sh.rotationIndex,
          slotIndex: slotIdx,
          activeSlot: getActiveSlotAt(sh.time + 0.12),
          actionLabel: "チャスカC2",
          hit: {
            offset: 0,
            label: `C2 銃口・灼熱のスモーク(${firstConvEl})`,
            category: "charged",
            element: firstConvEl,
            scaleStat: "atk",
            multiplier: 4.0,
            gauge: 1,
            icdGroup: "none",
          },
        });
      }
      continue;
    }
    // シロネン 非夜魂中のブレードハント4段および夜魂中通常2段-2のスキップ制御
    if (xilonenState && slotIdx === xilonenState.slotIndex) {
      const inBlessing = sh.time <= xilonenState.blessingEndAt + 1e-6;
      if (sh.hit.label === "ブレードハント4段" && !inBlessing) {
        continue;
      }
      if (sh.hit.label === "通常2段-2" && inBlessing) {
        continue;
      }
    }
    // スカーク 0倍率アクション (E起動 / hE長押し / 極悪技・尽) の状態遷移とC1晶刃/C6斬獲得
    if (skirkState && slotIdx === skirkState.slotIndex) {
      const sc = slots[slotIdx].constellation;
      const lbl0 = sh.hit.label;
      if (
        lbl0 === "極悪技・閃 起動" ||
        lbl0 === "極悪技・閃 長押し" ||
        lbl0 === "極悪技・尽"
      ) {
        skirkState.voidRifts = skirkState.voidRifts.filter(
          (exp) => exp >= sh.time - 1e-6,
        );
        const absorbForSkirk = (): number => {
          const cnt = skirkState.voidRifts.length;
          if (cnt > 0) {
            skirkState.voidRifts = [];
            skirkState.serpentsSubtlety = Math.min(
              100,
              skirkState.serpentsSubtlety + cnt * 8,
            );
            if (sc >= 1) {
              for (let k = 0; k < cnt; k++) {
                enqueueInjectedHit({
                  time: sh.time + 0.1 + k * 0.08,
                  rotationIndex: sh.rotationIndex,
                  slotIndex: slotIdx,
                  activeSlot: getActiveSlotAt(sh.time + 0.1 + k * 0.08),
                  actionLabel: "スカークC1",
                  hit: {
                    offset: 0,
                    label: `C1 晶刃 #${k + 1}`,
                    category: "charged",
                    element: "cryo",
                    scaleStat: "atk",
                    multiplier: 5.0,
                    gauge: 0,
                    icdGroup: "none",
                  },
                });
              }
            }
            if (sc >= 6) {
              skirkState.c6SeverExpiries = skirkState.c6SeverExpiries.filter(
                (exp) => exp >= sh.time - 1e-6,
              );
              for (let k = 0; k < cnt; k++) {
                if (skirkState.c6SeverExpiries.length >= 3) {
                  skirkState.c6SeverExpiries.shift();
                }
                skirkState.c6SeverExpiries.push(sh.time + 15.0);
              }
            }
          }
          return cnt;
        };

        if (lbl0 === "極悪技・閃 起動") {
          skirkState.serpentsSubtlety = Math.min(
            100,
            skirkState.serpentsSubtlety + 45 + (sc >= 2 ? 10 : 0),
          );
          skirkState.sevenPhaseEndAt = sh.time + 12.5;
        } else if (lbl0 === "極悪技・閃 長押し") {
          skirkState.serpentsSubtlety = Math.min(
            100,
            skirkState.serpentsSubtlety + 45 + (sc >= 2 ? 10 : 0),
          );
          absorbForSkirk();
        } else if (lbl0 === "極悪技・尽") {
          const abs = absorbForSkirk();
          skirkState.extBuffVoids = abs;
          skirkState.extBuffRemaining = 10;
          skirkState.extBuffEndAt = sh.time + 12.5;
          if (sc >= 2) skirkState.c2AtkEndAt = sh.time + 12.5;
        }
        continue;
      }
    }
    // ラウマ Q爆発(蒼の讃歌獲得)および hE長押し2段(動的草露消費)の制御
    if (laumaState && slotIdx === laumaState.slotIndex) {
      if (sh.hit.label === "ラウマ爆発・蒼の讃歌") {
        laumaState.paleHymnStacks = 18;
        laumaState.paleHymnEndAt = sh.time + 15.0;
        laumaState.burstConvertEndAt = sh.time + 15.0;
        laumaState.burstConverted = false;
        if (
          laumaState.moonSongStacks > 0 &&
          sh.time <= laumaState.moonSongEndAt + 1e-6
        ) {
          laumaState.paleHymnStacks += laumaState.moonSongStacks * 6;
          laumaState.moonSongStacks = 0;
          laumaState.burstConverted = true;
        }
        if (laumaState.cons >= 1) {
          laumaState.c1HealEndAt = sh.time + 20.0;
        }
        continue;
      }
      if (sh.hit.label === "霜林長押し月開花") {
        let consumed = 0;
        while (consumed < 3 && consumeOneDew()) {
          consumed += 1;
        }
        laumaState.lastHoldDewConsumed = consumed;
        if (consumed === 0) {
          continue;
        }
        laumaState.moonSongStacks = consumed;
        laumaState.moonSongEndAt = sh.time + 15.0;
        if (
          sh.time <= laumaState.burstConvertEndAt + 1e-6 &&
          !laumaState.burstConverted
        ) {
          laumaState.paleHymnStacks += consumed * 6;
          laumaState.paleHymnEndAt = Math.max(
            laumaState.paleHymnEndAt,
            sh.time + 15.0,
          );
          laumaState.moonSongStacks = 0;
          laumaState.burstConverted = true;
        }
      }
    }

    // 1. 命中前の敵オーラ状態・戦闘フィールド状態（シールド/回復/自傷/敵攻撃）を更新してから元素付着 & 反応判定
    advanceCombatStateTo(sh.time);
    advanceDanikaTo(sh.time);
    advanceAnastasiaTo(sh.time);
    auraEngine.advanceTo(sh.time);
    const preHitHasAura = {
      pyro: auraEngine.hasElementalAura("pyro"),
      hydro: auraEngine.hasElementalAura("hydro"),
      electro: auraEngine.hasElementalAura("electro"),
      cryo: auraEngine.hasElementalAura("cryo"),
      dendro: auraEngine.hasElementalAura("dendro"),
      anemo: auraEngine.hasElementalAura("anemo"),
      geo: auraEngine.hasElementalAura("geo"),
      physical: false,
    } as Record<ElementType, boolean>;

    const isNaviaA1GeoInfused = Boolean(
      naviaState &&
        slotIdx === naviaState.slotIndex &&
        (sh.hit.category === "normal" ||
          sh.hit.category === "charged" ||
          sh.hit.category === "plunge") &&
        sh.time <= naviaState.a1InfusionEndAt + 1e-6,
    );
    const auraRes = auraEngine.applyElement({
      time: sh.time,
      slotIndex: slotIdx,
      element: isNaviaA1GeoInfused ? "geo" : sh.hit.element,
      gauge: isNaviaA1GeoInfused ? Math.max(1, sh.hit.gauge) : sh.hit.gauge,
      icdGroup: sh.hit.icdGroup,
    });

    const realActiveSlot = getActiveSlotAt(sh.time);
    const isLunarChargedHit = Boolean(
      sh.hit.lunarType === "charged" ||
        auraRes.reaction === "lunarCharged" ||
        auraRes.transformative === "lunarCharged",
    );
    const isLunarBloomHit = Boolean(
      sh.hit.lunarType === "bloom" ||
        auraRes.reaction === "lunarBloom" ||
        auraRes.transformative === "lunarBloom",
    );
    const isLunarCrystallizeHit = Boolean(
      sh.hit.lunarType === "crystallize" ||
        auraRes.reaction === "lunarCrystallize",
    );
    const isStellarSwirlHit = Boolean(
      sh.hit.stellarType === "swirl" || auraRes.stellarSwirlTriggered,
    );
    const isStellarConductHit = Boolean(
      sh.hit.stellarType === "conduct" || auraRes.stellarConductTriggered,
    );
    if (
      auraRes.transformative === "superconduct" ||
      auraRes.reaction === "superconduct"
    ) {
      lastSuperconductAt = sh.time;
    }
    if (isStellarConductHit) {
      lastStellarConductAt = sh.time;
    }
    // ヌヴィレット A1「古海継嗣の権威」: 水関連反応発生で各反応種ごとに30s層を付与
    if (neuvState) {
      const r = auraRes.reaction;
      const tr = auraRes.transformative;
      if (r === "vaporize") neuvState.a1Ends.vaporize = sh.time + 30.0;
      if (r === "freeze" || tr === "freeze") neuvState.a1Ends.freeze = sh.time + 30.0;
      if (r === "electroCharged" || tr === "electroCharged") neuvState.a1Ends.electroCharged = sh.time + 30.0;
      if (r === "bloom" || tr === "bloom") neuvState.a1Ends.bloom = sh.time + 30.0;
      if (
        (r === "swirl" || tr === "swirl") &&
        (auraRes.swirlElement === "hydro" || auraRes.extraSwirlElement === "hydro")
      ) {
        neuvState.a1Ends.swirlHydro = sh.time + 30.0;
      }
      if (
        (r === "crystallize" || tr === "crystallize") &&
        (auraRes.consumedAura === "hydro" ||
          auraRes.swirlElement === "hydro" ||
          auraRes.extraSwirlElement === "hydro" ||
          sh.hit.element === "hydro")
      ) {
        neuvState.a1Ends.crystallizeHydro = sh.time + 30.0;
      }
      if (isLunarChargedHit) neuvState.a1Ends.lunarCharged = sh.time + 30.0;
      if (isLunarBloomHit) neuvState.a1Ends.lunarBloom = sh.time + 30.0;
      if (isLunarCrystallizeHit) neuvState.a1Ends.lunarCrystallize = sh.time + 30.0;
    }
    // スカーク A1「虚境の裂け目」(凍結/超電導/氷拡散/氷結晶/星電導/星拡散で2.5s毎1個、最大3個) & A4「死河の渡り」(味方水/氷命中20s)
    if (skirkState) {
      const r = auraRes.reaction;
      const tr = auraRes.transformative;
      const isCryoReaction =
        r === "freeze" ||
        tr === "freeze" ||
        r === "superconduct" ||
        tr === "superconduct" ||
        isStellarConductHit ||
        isStellarSwirlHit ||
        ((r === "swirl" || tr === "swirl") &&
          (auraRes.swirlElement === "cryo" || auraRes.extraSwirlElement === "cryo")) ||
        ((r === "crystallize" || tr === "crystallize") &&
          (auraRes.consumedAura === "cryo" || auraRes.swirlElement === "cryo"));
      if (isCryoReaction && sh.time - skirkState.lastRiftGenAt >= 2.5 - 1e-6) {
        skirkState.lastRiftGenAt = sh.time;
        skirkState.voidRifts = skirkState.voidRifts.filter((exp) => exp >= sh.time - 1e-6);
        if (skirkState.voidRifts.length >= 3) {
          skirkState.voidRifts.shift();
        }
        skirkState.voidRifts.push(sh.time + 17.5);
      }
      // A4: スカーク以外の水・氷キャラが自身の元素ダメを命中させると20s間1層
      if (
        slotIdx !== skirkState.slotIndex &&
        (char.element === "hydro" || char.element === "cryo") &&
        sh.hit.element === char.element
      ) {
        skirkState.a4CharEnds[slotIdx] = sh.time + 20.0;
      }
    }
    // 雷電将軍 願力(0〜60層): 味方の元素爆発発動で energyCost × 0.2 (C1: 雷×1.8 / 他×1.2)
    if (
      raidenState &&
      slotIdx !== raidenState.slotIndex &&
      sh.hit.category === "burst" &&
      sh.time - raidenState.lastAllyBurstAt[slotIdx] >= 4.0
    ) {
      raidenState.lastAllyBurstAt[slotIdx] = sh.time;
      const rc = slots[raidenState.slotIndex].constellation;
      const c1Mult = rc >= 1 ? (char.element === "electro" ? 1.8 : 1.2) : 1.0;
      const gain = char.energyCost * 0.2 * c1Mult;
      raidenState.resolve = Math.min(60, raidenState.resolve + gain);
    }
    // クロリンデ A1(雷関連反応3層・15s)
    if (clorindeState) {
      const r = auraRes.reaction;
      const tr = auraRes.transformative;
      const isElectroReact =
        r === "electroCharged" ||
        tr === "electroCharged" ||
        r === "overload" ||
        tr === "overload" ||
        r === "superconduct" ||
        tr === "superconduct" ||
        r === "quicken" ||
        r === "aggravate" ||
        isLunarChargedHit ||
        isStellarConductHit ||
        ((r === "swirl" || tr === "swirl") &&
          (auraRes.swirlElement === "electro" || auraRes.extraSwirlElement === "electro")) ||
        ((r === "crystallize" || tr === "crystallize") &&
          (auraRes.consumedAura === "electro" || auraRes.swirlElement === "electro"));
      if (isElectroReact) {
        clorindeState.a1Ends = clorindeState.a1Ends.filter((e) => e >= sh.time - 1e-6);
        if (clorindeState.a1Ends.length >= 3) clorindeState.a1Ends.shift();
        clorindeState.a1Ends.push(sh.time + 15.0);
      }
    }
    // ムアラニ A4: 夜魂バースト間隔で層獲得(最大3層)
    if (mualaniState && sh.time >= mualaniState.nextNightsoulBurstAt - 1e-6) {
      const natlanCnt = chars.filter((c) => isNatlanCharId(c.id)).length;
      const nbInterval = natlanCnt >= 3 ? 9 : natlanCnt === 2 ? 12 : 18;
      mualaniState.a4Stacks = Math.min(3, mualaniState.a4Stacks + 1);
      mualaniState.nextNightsoulBurstAt = sh.time + nbInterval;
    }
    // マーヴィカ 戦意 (Fighting Spirit) 動的蓄積（味方通常命中+1.5/0.1s ICD & ナタキャラ夜魂値消費）
    if (mavuikaState) {
      // 1) 味方(自身含む)の通常攻撃命中: +1.5 (0.1s ICD)
      if (
        sh.hit.category === "normal" &&
        sh.time - mavuikaState.lastNaGainAt >= 0.1 - 1e-6
      ) {
        mavuikaState.lastNaGainAt = sh.time;
        gainMavuikaSpirit(1.5);
      }
      // 2) ナタキャラの夜魂消費による戦意獲得
      if (isNatlanCharId(char.id)) {
        if (slotIdx === mavuikaState.slotIndex) {
          // マーヴィカ自身の焚曜の輪追撃 (2s毎に約11.5夜魂消費, 合計80)
          if (sh.hit.label === "焚曜の輪 追撃" && sh.time > mavuikaState.burstEndAt) {
            gainMavuikaSpirit(11.5);
          } else if (sh.hit.label === "焚曜の輪 初撃") {
            gainMavuikaSpirit(10);
          }
        } else if (
          sh.hit.category === "skill" ||
          sh.hit.category === "burst" ||
          sh.hit.category === "charged" ||
          sh.hit.category === "plunge"
        ) {
          // 味方ナタキャラのスキル/爆発/主力攻撃による夜魂消費（キャラ別実値近似）
          const lastT = mavuikaState.lastNsSlotAt[slotIdx] ?? -99;
          if (sh.time - lastT >= 1.5 - 1e-6) {
            mavuikaState.lastNsSlotAt[slotIdx] = sh.time;
            const nsAmt =
              char.id === "xilonen"
                ? 45 // E+N2で90消費(2回分)
                : char.id === "citlali"
                  ? 24 // E/Qで継続消費
                  : char.id === "mualani" ||
                      char.id === "kinich" ||
                      char.id === "chasca" ||
                      char.id === "varesa"
                    ? 25
                    : 20;
            gainMavuikaSpirit(nsAmt);
          }
        }
      }
    }
    // ドゥリン 本質変転(純白/漆黒)・爆発発動・A1/C2反応トリガー (LUNABASE準拠)
    if (durinState) {
      if (slotIdx === durinState.slotIndex) {
        if (sh.hit.label === "白炎スキル") {
          durinState.formMode = durinState.defaultMode;
          durinState.formEndAt = sh.time + 30.0;
        } else if (sh.hit.label === "変転・純白の正") {
          durinState.formMode = "white";
          durinState.formEndAt = sh.time + 30.0;
        } else if (sh.hit.label === "変転・漆黒の否 #1") {
          durinState.formMode = "black";
          durinState.formEndAt = sh.time + 30.0;
        } else if (sh.hit.label === "ドゥリン爆発 1段") {
          durinState.burstMode =
            sh.time <= durinState.formEndAt + 1e-6
              ? durinState.formMode
              : "white";
          durinState.burstEndAt = sh.time + 20.0;
          durinState.a4Stacks = 10;
          durinState.blackDragonTickCount = 0;
          durinState.c1EndAt = sh.time + 20.0;
          const c1Init = durinState.cons >= 4 ? 29 : 20; // C4: 30%確率非消費 → 期待値20/0.7≈29層
          for (let i = 0; i < slots.length; i++) {
            if (durinState.burstMode === "white") {
              durinState.c1StacksBySlot[i] =
                i === durinState.slotIndex ? 0 : c1Init;
            } else {
              durinState.c1StacksBySlot[i] =
                i === durinState.slotIndex ? c1Init : 0;
            }
          }
        }
        // C6白焔: 爆発・白焔の龍命中時、敵防御-30% (6s)
        if (
          durinState.cons >= 6 &&
          durinState.burstMode === "white" &&
          (sh.hit.label.startsWith("ドゥリン爆発") ||
            sh.hit.label === "ドゥリン龍追撃")
        ) {
          durinState.c6WhiteDefEndAt = Math.max(
            durinState.c6WhiteDefEndAt,
            sh.time + 6.0,
          );
        }
      }

      // 爆発継続中(20s)の炎関連反応検出 → A1(白焔耐性ダウン6s) & C2(チーム炎+関与元素ダメ+50% 6s)
      if (sh.time <= durinState.burstEndAt + 1e-6) {
        let reactPartner: ElementType | null = null;
        let isWhiteEligible = false;
        if (auraRes.reaction === "vaporize") {
          reactPartner = "hydro";
        } else if (auraRes.reaction === "melt") {
          reactPartner = "cryo";
        } else if (
          auraRes.reaction === "overload" ||
          auraRes.transformative === "overload"
        ) {
          reactPartner = "electro";
          isWhiteEligible = true;
        } else if (
          (auraRes.reaction === "swirl" ||
            auraRes.transformative === "swirl") &&
          auraRes.swirlElement === "pyro"
        ) {
          reactPartner = "anemo";
          isWhiteEligible = true;
        } else if (
          (auraRes.reaction === "crystallize" ||
            auraRes.transformative === "crystallize") &&
          (sh.hit.element === "pyro" || preHitHasAura.pyro)
        ) {
          reactPartner = "geo";
          isWhiteEligible = true;
        } else if (
          auraRes.reaction === "burning" ||
          (sh.hit.element === "pyro" && preHitHasAura.dendro) ||
          (sh.hit.element === "dendro" && preHitHasAura.pyro)
        ) {
          reactPartner = "dendro";
          isWhiteEligible = true;
        }

        if (reactPartner) {
          const endAt = sh.time + 6.0;
          if (durinState.burstMode === "white" && isWhiteEligible) {
            durinState.a1ShredEndAt.pyro = Math.max(
              durinState.a1ShredEndAt.pyro ?? -99,
              endAt,
            );
            durinState.a1ShredEndAt[reactPartner] = Math.max(
              durinState.a1ShredEndAt[reactPartner] ?? -99,
              endAt,
            );
          }
          if (durinState.cons >= 2) {
            durinState.c2DmgEndAt.pyro = Math.max(
              durinState.c2DmgEndAt.pyro ?? -99,
              endAt,
            );
            durinState.c2DmgEndAt[reactPartner] = Math.max(
              durinState.c2DmgEndAt[reactPartner] ?? -99,
              endAt,
            );
          }
        }
      }
    }
    // コロンビーナ E/Q展開＆月反応による引力値蓄積・C6トリガー (LUNABASE準拠)
    if (columbinaState) {
      if (
        slotIdx === columbinaState.slotIndex &&
        sh.hit.label === "引力初撃"
      ) {
        const wasActive = sh.time <= columbinaState.skillEndAt + 1e-6;
        if (!wasActive) {
          columbinaState.gravity.charged = 0;
          columbinaState.gravity.bloom = 0;
          columbinaState.gravity.crystallize = 0;
        }
        columbinaState.skillEndAt = sh.time + 25.0;
        // C1: E発動時に引力の干渉を即時1回追加発動（15s CD、引力値消費なし）
        if (
          columbinaState.cons >= 1 &&
          sh.time >= columbinaState.c1NextAt - 1e-6
        ) {
          columbinaState.c1NextAt = sh.time + 15.0;
          fireColumbinaGravityInterference(sh.time, false);
        }
      } else if (
        slotIdx === columbinaState.slotIndex &&
        sh.hit.label === "月の領域"
      ) {
        columbinaState.burstEndAt = sh.time + 20.0;
      }

      let detectedLunar: ColumbinaLunarType | null = null;
      if (isLunarCrystallizeHit) detectedLunar = "crystallize";
      else if (isLunarBloomHit) detectedLunar = "bloom";
      else if (isLunarChargedHit) detectedLunar = "charged";
      else if (
        auraRes.reaction === "electroCharged" ||
        auraRes.transformative === "electroCharged"
      ) {
        detectedLunar = "charged";
      } else if (
        auraRes.reaction === "bloom" ||
        auraRes.transformative === "bloom"
      ) {
        detectedLunar = "bloom";
      } else if (
        auraRes.reaction === "crystallize" ||
        auraRes.transformative === "crystallize"
      ) {
        detectedLunar = "crystallize";
      }

      if (detectedLunar) {
        if (sh.time <= columbinaState.skillEndAt + 1e-6) {
          columbinaState.lastReaction = detectedLunar;
          columbinaState.gravityExpiryAt = Math.max(
            columbinaState.gravityExpiryAt,
            sh.time + 2.0,
          );
        }
        // C6: 月の領域中に月反応を起こした後の8s間、関与元素のチーム会心ダメージ+80%
        if (
          columbinaState.cons >= 6 &&
          sh.time <= columbinaState.burstEndAt + 1e-6
        ) {
          const endAt = sh.time + 8.0;
          columbinaState.c6ElemCdEndAt.hydro = Math.max(
            columbinaState.c6ElemCdEndAt.hydro ?? -99,
            endAt,
          );
          const partner: ElementType =
            detectedLunar === "charged"
              ? "electro"
              : detectedLunar === "bloom"
                ? "dendro"
                : "geo";
          columbinaState.c6ElemCdEndAt[partner] = Math.max(
            columbinaState.c6ElemCdEndAt[partner] ?? -99,
            endAt,
          );
        }
      }
    }
    // 草露 (Verdant Dew) の月開花蓄積＆ネフェル影舞モード・幻影重撃の動的展開
    if (dewState) {
      // 月開花（または開花）発生で草露生成タイマーを +2.48s (149F) 延長
      const isBloomTrigger =
        auraRes.reaction === "bloom" ||
        auraRes.reaction === "lunarBloom" ||
        auraRes.transformative === "bloom" ||
        auraRes.transformative === "lunarBloom";
      if (isBloomTrigger) {
        dewState.genExpiryAt = Math.max(dewState.genExpiryAt, sh.time + 2.48);
        // コロンビーナA4(新月の法則): 月の領域中で月開花を起こした時、山月の草露(上限3)を1滴付与（18s毎に最大3滴）
        if (
          columbinaState &&
          sh.time <= columbinaState.burstEndAt + 1e-6 &&
          dewState.moonridgeDew < 3 &&
          sh.time - dewState.lastMoonridgeAt >= 0.5 - 1e-6
        ) {
          if (sh.time - dewState.moonridgeWindowStartAt >= 14.0 - 1e-6) {
            dewState.moonridgeWindowStartAt = sh.time;
            dewState.moonridgeWindowCount = 0;
          }
          if (dewState.moonridgeWindowCount < 3) {
            dewState.lastMoonridgeAt = sh.time;
            dewState.moonridgeWindowCount += 1;
            dewState.moonridgeDew += 1;
          }
        }
      }
      // ネフェルE: 影の舞状態(9秒・幻の戯最大3回)を起動 & 満照C2で即時偽りの帳+2層
      if (
        dewState.neferSlotIndex === slotIdx &&
        sh.hit.label === "スキル展開"
      ) {
        dewState.shadowDanceEndAt = sh.time + 9.0;
        dewState.shadowDanceCharges = 3;
        if (
          slots[slotIdx].constellation >= 2 &&
          slotPartyFlags[slotIdx].moonsignCount >= 2
        ) {
          dewState.veilStacks = Math.min(5, dewState.veilStacks + 2);
        }
      }
    }
    // ナヴィア 裂晶の欠片（0〜6層）蓄積ロジック（結晶反応 / 月結晶1s ICD / Q砲撃2.4s ICD）
    if (naviaState) {
      if (
        auraRes.reaction === "crystallize" ||
        auraRes.transformative === "crystallize"
      ) {
        naviaState.shrapnel = Math.min(6, naviaState.shrapnel + 1);
      } else if (
        isLunarCrystallizeHit &&
        sh.time - naviaState.lastLunarCrystGainAt >= 1.0 - 1e-6
      ) {
        naviaState.lastLunarCrystGainAt = sh.time;
        naviaState.shrapnel = Math.min(6, naviaState.shrapnel + 1);
      }
      if (
        slotIdx === naviaState.slotIndex &&
        sh.hit.category === "burst" &&
        sh.time - naviaState.lastBurstGainAt >= 2.4 - 1e-6
      ) {
        naviaState.lastBurstGainAt = sh.time;
        naviaState.shrapnel = Math.min(6, naviaState.shrapnel + 1);
      }
    }
    // ミティヤ プリズム獲得＆動的勾配爆破の連鎖発射（mitya/skill.go & prism.go & charge.go & burst.go & cons.go）
    if (mityaState) {
      // 0) ミティヤ 短押しE（サブアタモード） / 長押しhE（即アタッカーモード＋プリズム+1）
      if (slotIdx === mityaState.slotIndex) {
        if (sh.hit.label === "スキル短押し") {
          mityaState.skillState = "press";
          mityaState.skillEndAt = sh.time + 25.0;
          if (slots[slotIdx].constellation >= 1) {
            addMityaPrismsDirect(sh.time, 1);
          }
        } else if (sh.hit.label === "スキル長押し") {
          mityaState.skillState = "hold";
          mityaState.skillEndAt = sh.time + 25.0;
          // skill.go L123: 長押しEでプリズム+1（C1はさらに+1）
          addMityaPrismsDirect(
            sh.time,
            1 + (slots[slotIdx].constellation >= 1 ? 1 : 0),
          );
        }
      }
      // 1) チーム星電導発生: 未稼働なら即時+1＆1.5sタイマー開始、稼働中なら終了時刻を延長 (基礎3s / アタッカーモード+A1で6s)
      if (auraRes.stellarConductTriggered) {
        if (
          mityaState.prismGainUntil < sh.time - 1e-6 ||
          mityaState.nextPrismGainAt === Infinity
        ) {
          addMityaPrismsDirect(sh.time, 1);
          mityaState.nextPrismGainAt = sh.time + 1.5;
        }
        const gainSpan = getMityaSkillState(sh.time) === "hold" ? 6.0 : 3.0;
        mityaState.prismGainUntil = Math.max(mityaState.prismGainUntil, sh.time + gainSpan);
      }
      // 2) ミティヤ元素爆発命中: プリズム+3個獲得 (burst.go L49)
      if (slotIdx === mityaState.slotIndex && sh.hit.category === "burst") {
        addMityaPrismsDirect(sh.time, 3);
      }
      // 4) ミティヤ重撃初撃: アタッカーモード(hold)時のみ所持プリズムに応じて勾配爆破を連鎖予約
      if (
        slotIdx === mityaState.slotIndex &&
        sh.hit.label === "特殊重撃初撃" &&
        getMityaSkillState(sh.time) === "hold"
      ) {
        mityaState.caSeq += 1;
        scheduleNextMityaShard(sh, mityaState.caSeq, 1);
      }
      // 5) 勾配爆破発射時: プリズム1個消費し、残っていれば（重撃中の1.5s獲得分・C6 34%返還含む）次弾を自動予約
      if (sh.mityaShardMeta) {
        mityaState.prisms = Math.max(0, mityaState.prisms - 1);
        onMityaBeaconConsumed(sh.time);
        if (mityaState.cons >= 6 && getMityaSkillState(sh.time) === "hold") {
          mityaState.c6RefundAccum += 0.34;
          if (mityaState.c6RefundAccum >= 1.0 - 1e-6) {
            mityaState.c6RefundAccum -= 1.0;
            mityaState.prisms = Math.min(mityaState.maxPrisms, mityaState.prisms + 1);
          }
        }
        if (!sh.mityaShardMeta.isLast && mityaState.prisms > 0) {
          scheduleNextMityaShard(
            sh,
            sh.mityaShardMeta.caId,
            sh.mityaShardMeta.shotIndex + 1,
          );
        }
      }
    }
    if (auraRes.reaction === "freeze") {
      lastFreezeAt = sh.time;
    }
    const isFrozenNow =
      auraRes.reaction === "freeze" ||
      (sh.time - lastFreezeAt <= 3.5 &&
        (preHitHasAura.cryo || auraEngine.hasElementalAura("cryo")));
    const hasSuperconductOrStellarConductNow =
      sh.time - lastSuperconductAt <= 12.0 ||
      sh.time - lastStellarConductAt <= 12.0;

    // 結晶反応シールド & 月結晶の月籠(Moondrift)設置物を実座標へ生成
    if (auraRes.reaction === "crystallize") {
      const em = stats.em;
      const emMult = 1 + (4.44 * em) / (em + 1400);
      combatEngine.addShield(sh.time, 1851 * emMult, 15, "結晶シールド");
    }
    if (isLunarCrystallizeHit) {
      combatEngine.spawnConstruct("moondrift", combatEngine.enemyPos, sh.time, 15, "月籠");
    }

    // 1.4 パーティ全体ヒット・反応通知フック（山の王の長牙のチーム燃焼/烈開花、裁断のチーム結晶/月結晶、夜を紡ぐ天鏡のチーム月開花、旋流の讃美歌の凍結/星拡散等）
    for (let wSlot = 0; wSlot < slots.length; wSlot++) {
      const wDef = weapons[wSlot];
      if (!wDef.onPartyHit) continue;
      wDef.onPartyHit({
        time: sh.time,
        ownerSlot: wSlot,
        actorSlot: slotIdx,
        activeSlot: realActiveSlot,
        refinement: slots[wSlot].refinement,
        ownerChar: chars[wSlot],
        actorChar: char,
        hit: sh.hit,
        reaction: auraRes.reaction,
        transformative: auraRes.transformative,
        isLunarCrystallize: isLunarCrystallizeHit,
        isLunarBloom: isLunarBloomHit,
        isLunarCharged: isLunarChargedHit,
        isStellarSwirl: isStellarSwirlHit,
        state: weaponHitStates[wSlot],
        playerPos: combatEngine.playerPos,
        enemyPos: combatEngine.enemyPos,
        distanceToEnemy: combatEngine.distanceToEnemy,
        enemyHpPct: combatEngine.getEnemyHpPct(),
        hasConstructWithin: (kind, maxDist) =>
          combatEngine.hasConstructWithin(kind, maxDist, sh.time),
        spawnConstruct: (kind, pos, duration, label) =>
          combatEngine.spawnConstruct(kind, pos, sh.time, duration, label),
        addDynamicBuff: (b) => {
          dynamicRuntimeBuffs.push({
            id: `wpn-dyn:${wSlot}:${b.id}:${b.start.toFixed(2)}`,
            sourceSlot: wSlot,
            target: b.target,
            start: b.start,
            end: b.start + b.duration,
            spec: {
              id: `wpn-dyn:${b.id}`,
              label: b.label,
              target: b.target,
              startOffset: 0,
              duration: b.duration,
              stats: b.stats,
              dynamic: b.dynamic,
            },
          });
        },
      });
    }

    // 1.4b 聖遺物パーティ全体ヒット・反応通知フック（天穹の顕現せし夜の出場中月反応トリガー等）
    for (let aSlot = 0; aSlot < slots.length; aSlot++) {
      const aDef = artifacts[aSlot];
      if (!aDef.onPartyHit) continue;
      const aFlags = slotPartyFlags[aSlot];
      aDef.onPartyHit({
        time: sh.time,
        ownerSlot: aSlot,
        actorSlot: slotIdx,
        activeSlot: realActiveSlot,
        isOwnerOnField: realActiveSlot === aSlot,
        ownerChar: chars[aSlot],
        actorChar: char,
        hit: sh.hit,
        reaction: auraRes.reaction,
        transformative: auraRes.transformative,
        isLunarCrystallize: isLunarCrystallizeHit,
        isLunarBloom: isLunarBloomHit,
        isLunarCharged: isLunarChargedHit,
        isStellarSwirl: isStellarSwirlHit,
        moonsignCount: aFlags.moonsignCount,
        hasHexerei: aFlags.hasHexerei,
        isHexereiChar: HEXEREI_CHAR_IDS.has(chars[aSlot].id),
        state: artifactHitStates[aSlot],
        playerPos: combatEngine.playerPos,
        enemyPos: combatEngine.enemyPos,
        distanceToEnemy: combatEngine.distanceToEnemy,
        enemyHpPct: combatEngine.getEnemyHpPct(),
        hasConstructWithin: (kind, maxDist) =>
          combatEngine.hasConstructWithin(kind, maxDist, sh.time),
        spawnConstruct: (kind, pos, duration, label) =>
          combatEngine.spawnConstruct(kind, pos, sh.time, duration, label),
        addDynamicBuff: (b) => {
          const specId = b.target === "party" ? `art4:${b.id}` : `art4-self:${b.id}`;
          dynamicRuntimeBuffs.push({
            id: `art4-dyn:${aSlot}:${b.id}:${b.start.toFixed(2)}`,
            sourceSlot: aSlot,
            target: b.target,
            start: b.start,
            end: b.start + b.duration,
            spec: {
              id: specId,
              label: b.label,
              target: b.target,
              startOffset: 0,
              duration: b.duration,
              stats: b.stats,
              dynamic: b.dynamic,
            },
          });
        },
      });
    }

    // 1.5 武器ヒット時条件判定フック（匣中龍吟・霧切・狼牙・岩峰・聖顕・原木刀・導炎・新たなる枝・白銀の湖・黒蝕・蒼耀・天空の刃・星鋒等）
    let weaponHitBonus: Partial<StatBlock> | undefined;
    let weaponProcHit: Omit<HitSpec, "offset"> | undefined;
    const hitWeapon = weapons[slotIdx];
    if (hitWeapon.onHit) {
      const flags = slotPartyFlags[slotIdx];
      const bTimes = burstTimesBySlot[slotIdx];
      let sinceLastBurst = Infinity;
      for (let bi = bTimes.length - 1; bi >= 0; bi--) {
        if (bTimes[bi] <= sh.time + 0.001) {
          sinceLastBurst = sh.time - bTimes[bi];
          break;
        }
      }
      const isEnergyZero = char.energyCost === 0 || sinceLastBurst <= 4.0;
      const isEnergyBelowMax = char.energyCost > 0 && sinceLastBurst < 12.0;
      const isStellarConductEvent = Boolean(
        sh.hit.stellarType === "conduct" || auraRes.stellarConductTriggered,
      );
      const isStellarSwirlEvent = Boolean(
        sh.hit.stellarType === "swirl" || auraRes.stellarSwirlTriggered,
      );
      const isStellarEvent = isStellarConductEvent || isStellarSwirlEvent;
      const isLunarChargedEvent = isLunarChargedHit;
      const isLunarBloomEvent = isLunarBloomHit;
      const isLunarEvent = isLunarChargedHit || isLunarBloomHit || isLunarCrystallizeHit;
      const isBurning = auraRes.reaction === "burning" || auraEngine.isBurningActive();
      const stayInfo = getStayInfoAt(slotIdx, sh.time);
      const wRes = hitWeapon.onHit({
        time: sh.time,
        slotIndex: slotIdx,
        activeSlot: realActiveSlot,
        isOnField: realActiveSlot === slotIdx,
        refinement: slots[slotIdx].refinement,
        char,
        slot: slots[slotIdx],
        hit: sh.hit,
        stats,
        hasAura: (el) => preHitHasAura[el] || auraEngine.hasElementalAura(el),
        reaction: auraRes.reaction ?? auraRes.transformative,
        isStellarEvent,
        isStellarConductEvent,
        isStellarSwirlEvent,
        isLunarChargedEvent,
        isLunarBloomEvent,
        isLunarEvent,
        isBurning,
        isEnergyBelowMax,
        isEnergyZero,
        onFieldSeconds: getOnFieldSecondsAt(slotIdx, sh.time),
        currentStaySeconds: stayInfo.currentStaySeconds,
        lastOffFieldSeconds: stayInfo.lastOffFieldSeconds,
        partyChars: chars,
        partyElements,
        hasStellar,
        hasHexerei: flags.hasHexerei,
        hasHealer: flags.hasHealer,
        hasHpChange: flags.hasHpChange,
        hasBondOfLife: flags.hasBondOfLife,
        hasSelfShield: flags.hasSelfShield,
        isLowHp: flags.isLowHp,
        moonsignCount: flags.moonsignCount,
        hasNightsoul: isNatlanCharId(char.id),
        rotationMode: settings.rotationMode,
        state: weaponHitStates[slotIdx],
        playerPos: combatEngine.playerPos,
        enemyPos: combatEngine.enemyPos,
        distanceToEnemy: combatEngine.distanceToEnemy,
        arrowFlightSec: calcArrowFlightSec(combatEngine.distanceToEnemy, sh.hit.category, char.id),
        enemyHpPct: combatEngine.getEnemyHpPct(),
        charHpPct: combatEngine.getCharHpPct(slotIdx),
        hasActiveShield: combatEngine.hasActiveShield(sh.time),
        damageTakenCount: combatEngine.getDamageTakenCount(slotIdx),
        lastDamageTakenAt: combatEngine.getLastDamageTakenAt(slotIdx),
        lastHpChangeAt: combatEngine.getLastPartyHpChangeAt(),
        hasConstructWithin: (kind, maxDist) =>
          combatEngine.hasConstructWithin(kind, maxDist, sh.time),
        spawnConstruct: (kind, pos, duration, label) =>
          combatEngine.spawnConstruct(kind, pos, sh.time, duration, label),
        addDynamicBuff: (b) => {
          dynamicRuntimeBuffs.push({
            id: `wpn-dyn:${slotIdx}:${b.id}:${b.start.toFixed(2)}`,
            sourceSlot: slotIdx,
            target: b.target,
            start: b.start,
            end: b.start + b.duration,
            spec: {
              id: `wpn-dyn:${b.id}`,
              label: b.label,
              target: b.target,
              startOffset: 0,
              duration: b.duration,
              stats: b.stats,
              dynamic: b.dynamic,
            },
          });
        },
        addFlatEnergy: () => {
          // Pass 2 事前エネルギー集計で反映済み
        },
      });
      if (wRes?.bonusStats) weaponHitBonus = wRes.bonusStats;
      if (wRes?.procHit) weaponProcHit = wRes.procHit;
    }

    // 1.6 聖遺物ヒット時条件判定フック（黄金の劇団・暁の星と月の歌・氷風・影に沈む幻・歴史の遺物・深廊の終曲・風立ちの日・紅血の証・炉炎溶錬・翠緑・深林・千岩・磐岩・絵巻・月を紡ぐ夜の歌等）
    let artifactHitBonus: Partial<StatBlock> | undefined;
    const hitArtifact = artifacts[slotIdx];
    if (hitArtifact.onHit) {
      const flags = slotPartyFlags[slotIdx];
      const bTimes = burstTimesBySlot[slotIdx];
      let sinceLastBurst = Infinity;
      for (let bi = bTimes.length - 1; bi >= 0; bi--) {
        if (bTimes[bi] <= sh.time + 0.001) {
          sinceLastBurst = sh.time - bTimes[bi];
          break;
        }
      }
      const isEnergyZero = char.energyCost === 0 || sinceLastBurst <= 4.0;
      const isEnergyBelowMax = char.energyCost > 0 && sinceLastBurst < 12.0;
      const isStellarConductEvent = isStellarConductHit;
      const isStellarSwirlEvent = isStellarSwirlHit;
      const isStellarEvent = isStellarConductEvent || isStellarSwirlEvent;
      const isLunarChargedEvent = isLunarChargedHit;
      const isLunarBloomEvent = isLunarBloomHit;
      const isLunarEvent = isLunarChargedHit || isLunarBloomHit || isLunarCrystallizeHit;
      const isBurning = auraRes.reaction === "burning" || auraEngine.isBurningActive();
      const stayInfo = getStayInfoAt(slotIdx, sh.time);
      const aRes = hitArtifact.onHit({
        time: sh.time,
        slotIndex: slotIdx,
        activeSlot: realActiveSlot,
        isOnField: realActiveSlot === slotIdx,
        char,
        activeChar: chars[realActiveSlot] ?? char,
        slot: slots[slotIdx],
        weaponType: char.weaponType,
        hit: sh.hit,
        stats,
        hasAura: (el) => preHitHasAura[el] || auraEngine.hasElementalAura(el),
        hasPreAura: (el) => Boolean(preHitHasAura[el]),
        reaction: auraRes.reaction ?? auraRes.transformative,
        transformative: auraRes.transformative,
        swirlElement: auraRes.swirlElement,
        extraSwirlElement: auraRes.extraSwirlElement,
        isFrozen: isFrozenNow,
        hasSuperconductOrStellarConduct: hasSuperconductOrStellarConductNow,
        isStellarEvent,
        isStellarConductEvent,
        isStellarSwirlEvent,
        isLunarChargedEvent,
        isLunarBloomEvent,
        isLunarEvent,
        isBurning,
        isEnergyBelowMax,
        isEnergyZero,
        onFieldSeconds: getOnFieldSecondsAt(slotIdx, sh.time),
        currentStaySeconds: stayInfo.currentStaySeconds,
        lastOffFieldSeconds: stayInfo.lastOffFieldSeconds,
        partyChars: chars,
        partyElements,
        hasStellar,
        hasHexerei: flags.hasHexerei,
        isHexereiChar: HEXEREI_CHAR_IDS.has(char.id),
        hasHealer: flags.hasHealer,
        hasHpChange: flags.hasHpChange,
        hasBondOfLife: flags.hasBondOfLife,
        hasSelfShield: flags.hasSelfShield,
        isLowHp: flags.isLowHp,
        moonsignCount: flags.moonsignCount,
        hasNightsoul: isNatlanCharId(char.id),
        rotationMode: settings.rotationMode,
        state: artifactHitStates[slotIdx],
        actionState: artifactActionStates[slotIdx],
        playerPos: combatEngine.playerPos,
        enemyPos: combatEngine.enemyPos,
        distanceToEnemy: combatEngine.distanceToEnemy,
        arrowFlightSec: calcArrowFlightSec(combatEngine.distanceToEnemy, sh.hit.category, char.id),
        enemyHpPct: combatEngine.getEnemyHpPct(),
        charHpPct: combatEngine.getCharHpPct(slotIdx),
        hasActiveShield: combatEngine.hasActiveShield(sh.time),
        damageTakenCount: combatEngine.getDamageTakenCount(slotIdx),
        lastDamageTakenAt: combatEngine.getLastDamageTakenAt(slotIdx),
        lastHpChangeAt: combatEngine.getLastPartyHpChangeAt(),
        hasConstructWithin: (kind, maxDist) =>
          combatEngine.hasConstructWithin(kind, maxDist, sh.time),
        spawnConstruct: (kind, pos, duration, label) =>
          combatEngine.spawnConstruct(kind, pos, sh.time, duration, label),
        addDynamicBuff: (b) => {
          const specId = b.target === "party" ? `art4:${b.id}` : `art4-self:${b.id}`;
          dynamicRuntimeBuffs.push({
            id: `art4-dyn:${slotIdx}:${b.id}:${b.start.toFixed(2)}`,
            sourceSlot: slotIdx,
            target: b.target,
            start: b.start,
            end: b.start + b.duration,
            spec: {
              id: specId,
              label: b.label,
              target: b.target,
              startOffset: 0,
              duration: b.duration,
              stats: b.stats,
              dynamic: b.dynamic,
            },
          });
        },
        addFlatEnergy: () => {
          // Pass 1/2 事前エネルギー集計で反映済み
        },
      });
      if (aRes?.bonusStats) artifactHitBonus = aRes.bonusStats;
    }

    // 翠緑の影4セット（後方互換フォールバック: onHit 未定義時のみ）
    if (
      !hitArtifact.onHit &&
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
    if (weaponHitBonus) {
      mergeStatBlock(activeBuff, weaponHitBonus);
    }
    if (artifactHitBonus) {
      mergeStatBlock(activeBuff, artifactHitBonus);
    }
    // ミティヤA1 / C1 / C2 / C3 / C5 / C6
    let effectiveHit = sh.hit;
    if (mityaState) {
      const mMode = getMityaSkillState(sh.time);
      if (mMode === "press" && mityaState.prisms > 0) {
        activeBuff.em += mityaState.prisms * 30;
      }
      if (mMode !== "none") {
        // C1: 検知コア存在中、フィールド上キャラの会心ダメ+40%
        if (mityaState.cons >= 1 && slotIdx === realActiveSlot) {
          activeBuff.cd += 40;
        }
        // C2: 検知コア存在中、氷・雷耐性-20% ＆ 安定状態全員EM+123 / オーバーロード出場キャラEM+234
        if (mityaState.cons >= 2) {
          activeBuff.resShred.cryo = (activeBuff.resShred.cryo ?? 0) + 20;
          activeBuff.resShred.electro = (activeBuff.resShred.electro ?? 0) + 20;
          if (mMode === "press") {
            activeBuff.em += 123;
          } else if (mMode === "hold" && slotIdx === realActiveSlot) {
            activeBuff.em += 234;
          }
        }
      }
      // C6: チーム全員の星電導反応ダメージ20%向上（独立乗算）
      if (mityaState.cons >= 6 && effectiveHit.stellarType === "conduct") {
        effectiveHit = {
          ...effectiveHit,
          specialMult: (effectiveHit.specialMult ?? 1) * 1.2,
        };
      }
      if (slotIdx === mityaState.slotIndex) {
        if (sh.hit.label === "特殊重撃初撃" && mMode !== "hold") {
          effectiveHit = {
            ...effectiveHit,
            label: "通常重撃",
            multiplier: 2.4638,
          };
        }
        // C6: 安定状態コアは本来の115%ダメージ
        if (
          mityaState.cons >= 6 &&
          mMode === "press" &&
          (effectiveHit.label === "プリズムパルス" || effectiveHit.label.startsWith("プリズムサージ"))
        ) {
          effectiveHit = {
            ...effectiveHit,
            specialMult: (effectiveHit.specialMult ?? 1) * 1.15,
          };
        }
        // C3: スキルLv+3 (×1.18) / C5: 通常攻撃Lv+3 (×1.18)
        if (
          mityaState.cons >= 3 &&
          (effectiveHit.label === "スキル短押し" ||
            effectiveHit.label === "スキル長押し" ||
            effectiveHit.label === "プリズムパルス" ||
            effectiveHit.label.startsWith("プリズムサージ"))
        ) {
          effectiveHit = {
            ...effectiveHit,
            multiplier: effectiveHit.multiplier * 1.18,
          };
        }
        if (
          mityaState.cons >= 5 &&
          (effectiveHit.category === "normal" ||
            effectiveHit.category === "charged" ||
            effectiveHit.label.startsWith("勾配爆破"))
        ) {
          effectiveHit = {
            ...effectiveHit,
            multiplier: effectiveHit.multiplier * 1.18,
          };
        }
      }
    }
    // ナヴィア 動的「裂晶の欠片」消費（E倍率・弾数・超過ダメバフ・C2/C6）＆A1岩付与(4秒)
    if (naviaState && slotIdx === naviaState.slotIndex) {
      if (sh.hit.label === "セレモニアル・クリスタルショット") {
        const consumed = naviaState.shrapnel;
        const shots = 5 + Math.min(consumed, 3) * 2;
        const shotMult = NAVIA_SHOT_MULT[shots] ?? 1.2;
        const excess = Math.max(0, consumed - 3);
        const cons = slots[slotIdx].constellation;
        const dmgBonusPct = excess * 15;
        const c2Cr = cons >= 2 ? Math.min(consumed, 3) * 12 : 0;
        const c6Cd = cons >= 6 ? excess * 45 : 0;
        if (dmgBonusPct > 0) {
          activeBuff.dmgBonus.skill = (activeBuff.dmgBonus.skill ?? 0) + dmgBonusPct;
        }
        if (c2Cr > 0) {
          activeBuff.cr += c2Cr;
        }
        if (c6Cd > 0) {
          activeBuff.cd += c6Cd;
        }
        effectiveHit = {
          ...sh.hit,
          label: `クリスタルショット (${consumed}層/${shots}発)`,
          multiplier: sh.hit.multiplier * shotMult,
        };
        // A1: スキル後4秒間 岩元素付与＆通常/重撃/落下ダメ+40%
        naviaState.a1InfusionEndAt = sh.time + 4.0;
        // 消費（6凸は3層超過分を返却、5凸以下は0）
        naviaState.shrapnel = cons >= 6 ? Math.max(0, consumed - 3) : 0;
      } else if (
        (sh.hit.category === "normal" ||
          sh.hit.category === "charged" ||
          sh.hit.category === "plunge") &&
        sh.time <= naviaState.a1InfusionEndAt + 1e-6
      ) {
        effectiveHit = {
          ...sh.hit,
          element: "geo",
          gauge: sh.hit.gauge > 0 ? sh.hit.gauge : 1,
        };
        activeBuff.dmgBonus.normal = (activeBuff.dmgBonus.normal ?? 0) + 40;
        activeBuff.dmgBonus.charged = (activeBuff.dmgBonus.charged ?? 0) + 40;
        activeBuff.dmgBonus.plunge = (activeBuff.dmgBonus.plunge ?? 0) + 40;
      }
    }
    // マーヴィカ A4(出場キャラへのリアルタイム減衰与ダメバフ)・動的戦意・C2(基礎ATK+200 & 焚曜の輪チーム防御-20%)・C3/C5・C6 (LUNABASE準拠)
    if (mavuikaState) {
      const mCons = slots[mavuikaState.slotIndex].constellation;
      const c3BurstMult = mCons >= 3 ? 1.18 : 1.0;
      const c5SkillMult = mCons >= 5 ? 1.18 : 1.0;

      // C2(焚曜の輪) / C6(双駆輪・灼影): 周囲の敵の防御力-20% (チーム全員)
      const hasMavDefShred =
        (mCons >= 2 && sh.time <= mavuikaState.ringEndAt + 1e-6) ||
        (mCons >= 6 && sh.time <= mavuikaState.bikeEndAt + 1e-6);
      if (hasMavDefShred) {
        activeBuff.defShred += 20;
      }

      // A4: 出場キャラに burstStacks * 0.2% (20sかけて線形減衰, C4は減衰なし＆+10%)
      if (
        realActiveSlot === slotIdx &&
        !(slotIdx === mavuikaState.slotIndex && sh.hit.label.startsWith("墜陽斬")) &&
        sh.time >= mavuikaState.a4StartAt - 1e-6 &&
        sh.time <= mavuikaState.a4EndAt + 1e-6 &&
        mavuikaState.burstStacks > 0
      ) {
        const isC4 = mCons >= 4;
        const basePct = mavuikaState.burstStacks * 0.2 + (isC4 ? 10 : 0);
        const elapsed = Math.max(0, sh.time - mavuikaState.a4StartAt);
        const decayRatio = isC4 ? 1.0 : Math.max(0, (20 - Math.floor(elapsed)) / 20);
        activeBuff.dmgBonus.all = (activeBuff.dmgBonus.all ?? 0) + basePct * decayRatio;
      }

      if (slotIdx === mavuikaState.slotIndex) {
        const lbl = effectiveHit.label;
        // C2: 基礎攻撃力+200に対する攻撃力%バフ連動分を補完 (本体200はpassive.atkFlatに計上済み)
        if (mCons >= 2) {
          const mSt = optimizedStats[slotIdx];
          const staticAtkPctRatio = Math.max(
            0,
            (mSt.atk - 311 - 200) / Math.max(1, mSt.baseAtk) - 1,
          );
          const totalAtkPctRatio = staticAtkPctRatio + activeBuff.atkPct / 100;
          if (totalAtkPctRatio > 0) {
            activeBuff.atkFlat += 200 * totalAtkPctRatio;
          }
        }

        if (lbl === "焚曜の輪 初撃" || lbl === "焚曜の輪 追撃") {
          mavuikaState.ringEndAt = sh.time + 12.0;
          if (c5SkillMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c5SkillMult,
            };
          }
          // C6: 焚曜の輪追撃命中時、双駆輪突進 200% 炎スキルダメージ
          if (mCons >= 6 && lbl === "焚曜の輪 追撃") {
            enqueueInjectedHit({
              time: sh.time + 0.1,
              rotationIndex: sh.rotationIndex,
              slotIndex: slotIdx,
              activeSlot: getActiveSlotAt(sh.time + 0.1),
              actionLabel: "マーヴィカC6",
              hit: {
                offset: 0,
                label: "C6 双駆輪突進 (200%)",
                category: "skill",
                element: "pyro",
                scaleStat: "atk",
                multiplier: 2.0,
                gauge: 0,
                icdGroup: "none",
              },
            });
          }
        } else if (lbl.startsWith("墜陽斬")) {
          // 戦意を全消費して死生の炉(7s) & A4(20s)を起動、双駆輪形態へ切替
          const consumed = Math.round(mavuikaState.fightingSpirit);
          mavuikaState.burstStacks = consumed;
          mavuikaState.fightingSpirit = 0;
          mavuikaState.burstEndAt = sh.time + 7.0;
          mavuikaState.a4StartAt = sh.time;
          mavuikaState.a4EndAt = sh.time + 20.0;
          mavuikaState.ringEndAt = -99;
          mavuikaState.bikeEndAt = sh.time + 9.0;
          if (mCons >= 6) {
            activeBuff.defShred += 20; // C6 焚曜の輪・灼影 即時適用
          }
          // 本家 burst.go: 墜陽斬自身にもA4最大値が乗る
          const isC4 = mCons >= 4;
          const a4Now = consumed * 0.2 + (isC4 ? 10 : 0);
          activeBuff.dmgBonus.all = (activeBuff.dmgBonus.all ?? 0) + a4Now;
          // 墜陽斬倍率: (基礎800.64% + 消費戦意 × 2.88%) × C3
          effectiveHit = {
            ...effectiveHit,
            label: `墜陽斬 (戦意${consumed})`,
            multiplier: (8.0064 + consumed * 0.0288) * c3BurstMult,
          };
        } else if (lbl.startsWith("双駆輪・")) {
          mavuikaState.ringEndAt = -99;
          mavuikaState.bikeEndAt = Math.max(mavuikaState.bikeEndAt, sh.time + 3.0);
          let mult = effectiveHit.multiplier * c5SkillMult;
          if (sh.time <= mavuikaState.burstEndAt + 1e-6) {
            // 死生の炉(7s)中: 双駆輪・重撃/終撃に戦意×1.02%×C3、ダッシュに戦意×0.51%×C3を加算
            if (effectiveHit.category === "charged") {
              mult += mavuikaState.burstStacks * 0.0102 * c3BurstMult;
            } else if (effectiveHit.category === "normal") {
              mult += mavuikaState.burstStacks * 0.0051 * c3BurstMult;
            }
          }
          effectiveHit = { ...effectiveHit, multiplier: mult };
          // C6: 双駆輪搭乗中 3秒毎に焚曜の輪・灼影 (500% 炎スキルダメージ)
          if (mCons >= 6 && sh.time >= mavuikaState.c6ScorchNextAt - 1e-6) {
            mavuikaState.c6ScorchNextAt = sh.time + 3.0;
            enqueueInjectedHit({
              time: sh.time + 0.12,
              rotationIndex: sh.rotationIndex,
              slotIndex: slotIdx,
              activeSlot: getActiveSlotAt(sh.time + 0.12),
              actionLabel: "マーヴィカC6",
              hit: {
                offset: 0,
                label: "C6 焚曜の輪・灼影 (500%)",
                category: "skill",
                element: "pyro",
                scaleStat: "atk",
                multiplier: 5.0,
                gauge: 0,
                icdGroup: "none",
              },
            });
          }
        }
      }
    }
    // アルレッキーノ 動的「命の契約 (0〜200%)」＆赤死の宴 (契約>=30%で炎付与＆通常倍率+契約%×238.04%(C1:+338.04%), 1ヒット毎7.5%消費)
    if (arlecchinoState && slotIdx === arlecchinoState.slotIndex) {
      const arleCons = slots[slotIdx].constellation;
      const arleWeaponId = weapons[slotIdx].id;
      const absorbDirective = (): { absorbed: boolean; isDue: boolean; gained: number } => {
        if (
          arlecchinoState.directiveAppliedAt >= 0 &&
          sh.time >= arlecchinoState.directiveAppliedAt - 1e-6 &&
          sh.time <= arlecchinoState.directiveExpiresAt + 1e-6
        ) {
          const isDue = arleCons >= 2 || sh.time - arlecchinoState.directiveAppliedAt >= 5.0 - 1e-6;
          const gain = isDue ? 1.3 : 0.65;
          arlecchinoState.bolRatio = Math.min(2.0, arlecchinoState.bolRatio + gain);
          arlecchinoState.directiveAppliedAt = -99;
          arlecchinoState.directiveExpiresAt = -99;
          return { absorbed: true, isDue, gained: gain };
        }
        return { absorbed: false, isDue: false, gained: 0 };
      };

      if (sh.hit.category === "skill") {
        // E命中: 血償の勅令を付与 (30s持続、5s経過またはC2で「結」に昇格)
        arlecchinoState.directiveAppliedAt = sh.time;
        arlecchinoState.directiveExpiresAt = sh.time + 30.0;
      } else if (sh.hit.category === "charged") {
        // 重撃: 血償の勅令を回収 (+65% / 結+130%) + 赤月のシルエット装備時は14s毎+25%
        const abs = absorbDirective();
        if (
          arleWeaponId === "crimsonmoonssemblance" &&
          sh.time >= arlecchinoState.weaponCaBolReadyAt - 1e-6
        ) {
          arlecchinoState.weaponCaBolReadyAt = sh.time + 14.0;
          arlecchinoState.bolRatio = Math.min(2.0, arlecchinoState.bolRatio + 0.25);
        }
        let extraMult = 0;
        let c2Tag = "";
        if (abs.absorbed && abs.isDue && arleCons >= 2 && sh.time >= arlecchinoState.c2ReadyAt - 1e-6) {
          arlecchinoState.c2ReadyAt = sh.time + 10.0;
          extraMult = 9.0; // C2: 血償の勅令・結回収時に攻撃力900%炎範囲ダメージ
          c2Tag = "+C2炎爆";
        }
        effectiveHit = {
          ...sh.hit,
          element: arlecchinoState.bolRatio >= 0.3 ? "pyro" : sh.hit.element,
          multiplier: sh.hit.multiplier + extraMult,
          label: `${sh.hit.label}${c2Tag} [契約${Math.round(arlecchinoState.bolRatio * 100)}%]`,
        };
      } else if (sh.hit.category === "normal") {
        // 通常攻撃: 命の契約 >= 30% で赤死の宴 (炎元素付与 + 契約% × (238.04% + C1:100%))、ヒット後に現在契約の7.5%消費
        if (arlecchinoState.bolRatio >= 0.3 - 1e-6) {
          const bolNow = arlecchinoState.bolRatio;
          const masquePerBol = 2.3804 + (arleCons >= 1 ? 1.0 : 0);
          effectiveHit = {
            ...sh.hit,
            element: "pyro",
            multiplier: sh.hit.multiplier + masquePerBol * bolNow,
            label: `${sh.hit.label} [契約${Math.round(bolNow * 100)}%]`,
          };
          if (sh.time - arlecchinoState.lastConsumeAt >= 0.03 - 1e-6) {
            arlecchinoState.lastConsumeAt = sh.time;
            arlecchinoState.bolRatio = Math.max(0, arlecchinoState.bolRatio * (1 - 0.075));
          }
        } else {
          // 契約30%未満: 炎付与解除 (物理通常)
          effectiveHit = {
            ...sh.hit,
            element: "physical",
            gauge: 0,
            label: `${sh.hit.label} [契約${Math.round(arlecchinoState.bolRatio * 100)}%]`,
          };
        }
      } else if (sh.hit.category === "burst") {
        // Q: 勅令があれば回収 → C6時は契約%×700%加算 → 契約全消費(0%)
        absorbDirective();
        const bolBeforeQ = arlecchinoState.bolRatio;
        const c6Mult = arleCons >= 6 ? 7.0 * bolBeforeQ : 0;
        effectiveHit = {
          ...sh.hit,
          multiplier: sh.hit.multiplier + c6Mult,
          label: `${sh.hit.label} [契約${Math.round(bolBeforeQ * 100)}%消費]`,
        };
        arlecchinoState.bolRatio = 0;
      }
    }
    // フリーナ 動的「テンション」起動(Q)・チーム全員与ダメバフ・C2超過HP変換・サロンメンバーHP50%超人数倍率(1.0〜1.4x)
    if (furinaState) {
      const fc = slots[furinaState.slotIndex].constellation;
      if (slotIdx === furinaState.slotIndex && sh.hit.category === "burst") {
        // 本家 burst.go: Qヒット直前にテンション開始(C1は初期150pt、Q自身にも乗る)
        furinaState.burstStartAt = sh.time;
        furinaState.burstEndAt = sh.time + 18.2;
        furinaState.fanfare = fc >= 1 ? 150 : 0;
        effectiveHit = {
          ...sh.hit,
          label: `${sh.hit.label} [テンション${Math.round(furinaState.fanfare)}]`,
        };
      }
      // 爆発継続中: チーム全員へテンション与ダメバフ (Lv10: 0.25%/pt, C3+: 0.31%/pt)
      if (
        sh.time >= furinaState.burstStartAt - 1e-6 &&
        sh.time <= furinaState.burstEndAt + 1e-6
      ) {
        const effFanfare = Math.min(furinaState.fanfare, furinaState.maxQFanfare);
        const dmgPerPt = fc >= 3 ? 0.31 : 0.25;
        if (effFanfare > 0) {
          activeBuff.dmgBonus.all = (activeBuff.dmgBonus.all ?? 0) + effFanfare * dmgPerPt;
        }
        // C2: 400超過分テンション×0.35% = フリーナHP上限最大+140%
        if (slotIdx === furinaState.slotIndex && fc >= 2 && furinaState.fanfare > 400) {
          const c2HpPct = Math.min(140, (furinaState.fanfare - 400) * 0.35);
          activeBuff.hpPct += c2HpPct;
        }
      }
      // サロンメンバー3体: HP50%超の味方人数に応じて 1.0 / 1.1 / 1.2 / 1.3 / 1.4倍
      if (
        slotIdx === furinaState.slotIndex &&
        (sh.hit.label === "シュヴァルマラン" ||
          sh.hit.label === "ウッシャー" ||
          sh.hit.label === "クラバレッタ")
      ) {
        let above50 = 0;
        for (let i = 0; i < slots.length; i++) {
          if (combatEngine.getCharHpPct(i) > 50.01) above50++;
        }
        const salonMult = 1.0 + Math.min(4, above50) * 0.1;
        effectiveHit = {
          ...effectiveHit,
          specialMult: salonMult,
        };
      }
    }
    // ヌヴィレット 動的「源水の雫」生成/吸収・A1(1〜3層独立乗算＆C2 CD)・A4(実HP%水ダメバフ)
    if (neuvState && slotIdx === neuvState.slotIndex) {
      const nc = slots[slotIdx].constellation;
      // 期限切れの雫を除去
      neuvState.droplets = neuvState.droplets.filter((exp) => exp >= sh.time - 1e-6);

      // E: 源水の雫3個生成 / Q初撃: 源水の雫6個生成 (各15s持続)
      if (sh.hit.category === "skill") {
        for (let k = 0; k < 3; k++) neuvState.droplets.push(sh.time + 15.0);
      } else if (
        sh.hit.category === "burst" &&
        (sh.hit.label === "元素爆発" || sh.hit.label === "海よ、私は帰ってきた")
      ) {
        for (let k = 0; k < 6; k++) neuvState.droplets.push(sh.time + 15.0);
      } else if (sh.hit.category === "charged") {
        // CAセット開始時に最大3個の源水の雫を自動吸収 → 吸収数×16%HP回復 (フリーナテンションにも即連動!)
        if (sh.time - neuvState.lastAbsorbAt >= 2.8 - 1e-6) {
          neuvState.lastAbsorbAt = sh.time;
          const absorbed = Math.min(3, neuvState.droplets.length);
          neuvState.droplets.splice(0, absorbed);
          neuvState.currentAbsorbed = absorbed;
          if (absorbed > 0) {
            const healAmt = optimizedStats[slotIdx].hp * (0.16 * absorbed);
            combatEngine.applyHeal(sh.time, slotIdx, healAmt, `源水の雫×${absorbed}吸収回復`);
          }
        }
        // A1: 有効な水関連反応種数 + C1(+1層), 最大3層 → 1.0 / 1.1 / 1.25 / 1.6倍独立乗算
        let activeReactions = 0;
        for (const exp of Object.values(neuvState.a1Ends)) {
          if (exp >= sh.time - 1e-6) activeReactions++;
        }
        const a1Stacks = Math.min(3, activeReactions + (nc >= 1 ? 1 : 0));
        const a1Mult = [1.0, 1.1, 1.25, 1.6][a1Stacks] ?? 1.0;
        activeBuff.independentMult ??= {};
        activeBuff.independentMult.charged = (activeBuff.independentMult.charged ?? 1) * a1Mult;
        if (nc >= 2 && a1Stacks > 0) {
          activeBuff.categoryCd ??= {};
          activeBuff.categoryCd.charged = (activeBuff.categoryCd.charged ?? 0) + 14 * a1Stacks;
        }
        effectiveHit = {
          ...effectiveHit,
          label: `${effectiveHit.label} [雫${neuvState.currentAbsorbed}/A1:${a1Stacks}層]`,
        };
      }

      // A4: 現在HP%が30%を超える1%毎に水ダメ+0.6% (HP80%以上で最大+30%)
      const curHpPct = combatEngine.getCharHpPct(slotIdx);
      const a4Hydro = Math.max(0, Math.min(30, (curHpPct - 30) * 0.6));
      if (a4Hydro > 0) {
        activeBuff.dmgBonus.hydro = (activeBuff.dmgBonus.hydro ?? 0) + a4Hydro;
      }
    }
    // スカーク 固有天賦「武芸伝授」(水/氷のみ＆双方1名以上でチーム全員スキルLv+1 → ×1.06)
    if (
      skirkState &&
      skirkState.martialPassive &&
      slotIdx !== skirkState.slotIndex &&
      effectiveHit.category === "skill"
    ) {
      effectiveHit = {
        ...effectiveHit,
        multiplier: effectiveHit.multiplier * 1.06,
        emMultiplier: effectiveHit.emMultiplier
          ? effectiveHit.emMultiplier * 1.06
          : undefined,
      };
    }
    // スカーク 動的「蛇の狡智」「虚境の裂け目」「死川渡り(A4)」「武芸伝授」＆ C1〜C6 (LUNABASE準拠)
    if (skirkState && slotIdx === skirkState.slotIndex) {
      const sc = slots[slotIdx].constellation;
      const c3BurstMult = sc >= 3 ? 1.18 : 1.0;
      const c5SkillMult =
        (sc >= 5 ? 1.18 : 1.0) * (skirkState.martialPassive ? 1.06 : 1.0);
      skirkState.voidRifts = skirkState.voidRifts.filter(
        (exp) => exp >= sh.time - 1e-6,
      );
      skirkState.c6SeverExpiries = skirkState.c6SeverExpiries.filter(
        (exp) => exp >= sh.time - 1e-6,
      );
      const absorbRifts = (): number => {
        const cnt = skirkState.voidRifts.length;
        if (cnt > 0) {
          skirkState.voidRifts = [];
          skirkState.serpentsSubtlety = Math.min(
            100,
            skirkState.serpentsSubtlety + cnt * 8,
          );
          if (sc >= 1) {
            for (let k = 0; k < cnt; k++) {
              enqueueInjectedHit({
                time: sh.time + 0.1 + k * 0.08,
                rotationIndex: sh.rotationIndex,
                slotIndex: slotIdx,
                activeSlot: getActiveSlotAt(sh.time + 0.1 + k * 0.08),
                actionLabel: "スカークC1",
                hit: {
                  offset: 0,
                  label: `C1 晶刃 #${k + 1}`,
                  category: "charged",
                  element: "cryo",
                  scaleStat: "atk",
                  multiplier: 5.0,
                  gauge: 0,
                  icdGroup: "none",
                },
              });
            }
          }
          if (sc >= 6) {
            for (let k = 0; k < cnt; k++) {
              if (skirkState.c6SeverExpiries.length >= 3) {
                skirkState.c6SeverExpiries.shift();
              }
              skirkState.c6SeverExpiries.push(sh.time + 15.0);
            }
          }
        }
        return cnt;
      };
      // 現在の死川渡り層数 (0..3)
      let a4Stacks = 0;
      for (let i = 0; i < skirkState.a4CharEnds.length; i++) {
        if (i !== slotIdx && skirkState.a4CharEnds[i] >= sh.time - 1e-6)
          a4Stacks++;
      }
      a4Stacks = Math.min(3, a4Stacks);

      // A4 独立乗算 (七相通常: 1.0/1.1/1.2/1.7x, 爆発: 1.0/1.05/1.15/1.6x) & C4 攻撃力+0/10/20/40%
      activeBuff.independentMult ??= {};
      if (sh.time <= skirkState.sevenPhaseEndAt + 1e-6 || sh.actionLabel === "E 3N5") {
        activeBuff.independentMult.normal =
          (activeBuff.independentMult.normal ?? 1) *
          ([1.0, 1.1, 1.2, 1.7][a4Stacks] ?? 1.0);
      }
      activeBuff.independentMult.burst =
        (activeBuff.independentMult.burst ?? 1) *
        ([1.0, 1.05, 1.15, 1.6][a4Stacks] ?? 1.0);
      if (sc >= 4 && a4Stacks > 0) {
        activeBuff.atkPct += [0, 10, 20, 40][a4Stacks] ?? 0;
      }
      if (sc >= 2 && sh.time <= skirkState.c2AtkEndAt + 1e-6) {
        activeBuff.atkPct += 70;
      }

      if (sh.hit.category === "charged" && !sh.hit.label.startsWith("C1 晶刃")) {
        const inSeven = sh.time <= skirkState.sevenPhaseEndAt + 1e-6;
        if (inSeven) {
          // 七相一閃中重撃: 88.06%×3 氷 + 裂け目全吸収
          const abs = sh.hit.label === "スカーク重撃-1" ? absorbRifts() : 0;
          effectiveHit = {
            ...effectiveHit,
            element: "cryo",
            multiplier: 0.8806 * c5SkillMult,
            gauge: 1,
            label:
              sh.hit.label === "スカーク重撃-1"
                ? `七相重撃-1 [裂け目${abs}吸収]`
                : "七相重撃-2",
          };
          if (sh.hit.label === "スカーク重撃-2") {
            enqueueInjectedHit({
              time: sh.time + 0.12,
              rotationIndex: sh.rotationIndex,
              slotIndex: slotIdx,
              activeSlot: getActiveSlotAt(sh.time + 0.12),
              actionLabel: sh.actionLabel,
              hit: {
                offset: 0,
                label: "七相重撃-3",
                category: "charged",
                element: "cryo",
                scaleStat: "atk",
                multiplier: 0.8806 * c5SkillMult,
                gauge: 1,
                icdGroup: "skirk-ca",
              },
            });
          }
        }
      } else if (
        sh.hit.category === "burst" &&
        !sh.hit.label.startsWith("C6 極悪技・斬")
      ) {
        // 通常爆発(極悪技・滅): 同一Qの最初のヒットで蛇の狡智を全消費し、50超過分(上限12/C2:22)×34.78%×C3を全6ヒットに加算
        if (sh.time - skirkState.lastBurstTriggerAt >= 2.0) {
          skirkState.lastBurstTriggerAt = sh.time;
          const maxBonus = 12 + (sc >= 2 ? 10 : 0);
          skirkState.burstBonusSS = Math.max(
            0,
            Math.min(maxBonus, skirkState.serpentsSubtlety - 50),
          );
          skirkState.serpentsSubtlety = 0;
          // C6: 極悪技・滅発動時、すべての極悪技・斬を消費し 1層につき750%ATK氷爆発連携攻撃
          if (sc >= 6 && skirkState.c6SeverExpiries.length > 0) {
            const severCnt = skirkState.c6SeverExpiries.length;
            skirkState.c6SeverExpiries = [];
            for (let k = 0; k < severCnt; k++) {
              enqueueInjectedHit({
                time: sh.time + 0.25 + k * 0.1,
                rotationIndex: sh.rotationIndex,
                slotIndex: slotIdx,
                activeSlot: getActiveSlotAt(sh.time + 0.25 + k * 0.1),
                actionLabel: "スカークC6",
                hit: {
                  offset: 0,
                  label: `C6 極悪技・斬(滅) #${k + 1}`,
                  category: "burst",
                  element: "cryo",
                  scaleStat: "atk",
                  multiplier: 7.5,
                  gauge: 0,
                  icdGroup: "none",
                },
              });
            }
          }
        }
        const addMult = skirkState.burstBonusSS * 0.3478 * c3BurstMult;
        effectiveHit = {
          ...effectiveHit,
          multiplier: effectiveHit.multiplier * c3BurstMult + addMult,
          label: `${effectiveHit.label} [超過狡智+${Math.round(skirkState.burstBonusSS)}/死川${a4Stacks}層]`,
        };
      } else if (sh.hit.category === "normal") {
        // プリセット互換: E 3N5 開始時は七相一閃中扱い
        if (sh.actionLabel === "E 3N5" && sh.time > skirkState.sevenPhaseEndAt) {
          skirkState.sevenPhaseEndAt = sh.time + 12.5;
          skirkState.serpentsSubtlety = Math.min(
            100,
            skirkState.serpentsSubtlety + 45 + (sc >= 2 ? 10 : 0),
          );
          absorbRifts();
        }
        const inSeven = sh.time <= skirkState.sevenPhaseEndAt + 1e-6;
        // 七相一閃中: 通常 N(x) を氷強化倍率へ自動変換 + C5/武芸伝授(スキルLv依存)適用
        if (inSeven && !sh.hit.label.startsWith("C6 極悪技・斬")) {
          const lbl = effectiveHit.label;
          const sevenMap: Record<string, number> = {
            "通常1段": 2.6256,
            "通常2段": 2.3681,
            "通常3段-1": 1.4969,
            "通常3段-2": 1.4969,
            "通常4段": 1.592,
            "通常5段": 3.8868,
          };
          if (sevenMap[lbl] !== undefined) {
            effectiveHit = {
              ...effectiveHit,
              label: lbl === "通常4段" ? "七相N4-1" : lbl.replace("通常", "七相N").replace("段", ""),
              element: "cryo",
              multiplier: sevenMap[lbl] * c5SkillMult,
              gauge: 1,
            };
            if (lbl === "通常4段") {
              enqueueInjectedHit({
                time: sh.time + 0.16,
                rotationIndex: sh.rotationIndex,
                slotIndex: slotIdx,
                activeSlot: getActiveSlotAt(sh.time + 0.16),
                actionLabel: sh.actionLabel,
                hit: {
                  offset: 0,
                  label: "七相N4-2",
                  category: "normal",
                  element: "cryo",
                  scaleStat: "atk",
                  multiplier: 1.592,
                  gauge: 1,
                  icdGroup: "skirk-na",
                },
              });
            }
          } else {
            effectiveHit = {
              ...effectiveHit,
              element: "cryo",
              multiplier: effectiveHit.multiplier * c5SkillMult,
              gauge: Math.max(1, effectiveHit.gauge),
            };
          }

          // C6: 七相一閃の通常3段目または5段目命中時、極悪技・斬1層消費して 180%ATK×3 氷通常連携攻撃
          const effLbl = effectiveHit.label;
          if (
            sc >= 6 &&
            skirkState.c6SeverExpiries.length > 0 &&
            (effLbl === "七相N3-1" || effLbl === "七相N5") &&
            sh.time - skirkState.lastC6NaAt >= 0.35
          ) {
            skirkState.lastC6NaAt = sh.time;
            skirkState.c6SeverExpiries.shift();
            for (let k = 0; k < 3; k++) {
              enqueueInjectedHit({
                time: sh.time + 0.08 + k * 0.07,
                rotationIndex: sh.rotationIndex,
                slotIndex: slotIdx,
                activeSlot: getActiveSlotAt(sh.time + 0.08 + k * 0.07),
                actionLabel: "スカークC6",
                hit: {
                  offset: 0,
                  label: `C6 極悪技・斬(通常) #${k + 1}`,
                  category: "normal",
                  element: "cryo",
                  scaleStat: "atk",
                  multiplier: 1.8,
                  gauge: 0,
                  icdGroup: "none",
                },
              });
            }
          }
        }
        // 極悪技・尽の凋落通常与ダメバフ消費 (最大10ヒット: 0/1/2/3枚 = 8/12/16/20% × C3)
        if (
          skirkState.extBuffRemaining > 0 &&
          sh.time <= skirkState.extBuffEndAt + 1e-6
        ) {
          skirkState.extBuffRemaining--;
          const extDmg =
            ([8, 12, 16, 20][skirkState.extBuffVoids] ?? 8) * c3BurstMult;
          activeBuff.dmgBonus.normal =
            (activeBuff.dmgBonus.normal ?? 0) + extDmg;
        }
      }
    }
    // 雷電将軍 動的「願力(0〜60層)」消費＆倍率加算
    if (raidenState && slotIdx === raidenState.slotIndex) {
      if (sh.hit.label.startsWith("夢想の一太刀")) {
        const consumed = Math.round(raidenState.resolve);
        raidenState.burstResolve = consumed;
        raidenState.resolve = 0;
        raidenState.burstEndAt = sh.time + 7.5;
        effectiveHit = {
          ...effectiveHit,
          multiplier: effectiveHit.multiplier + consumed * 0.07,
          label: `夢想の一太刀 [願力${consumed}]`,
        };
      } else if ((sh.hit.label.startsWith("夢想の一心") || sh.hit.label.startsWith("一心")) && sh.time <= raidenState.burstEndAt + 1e-6) {
        effectiveHit = {
          ...effectiveHit,
          multiplier: effectiveHit.multiplier + raidenState.burstResolve * 0.0131,
        };
      }
    }
    // クロリンデ 動的「命の契約(0〜200%)」＆A1(雷反応3層実数加算)＆A4(契約増減CR+10%×2)
    if (clorindeState && slotIdx === clorindeState.slotIndex) {
      const cc = slots[slotIdx].constellation;
      clorindeState.a1Ends = clorindeState.a1Ends.filter((e) => e >= sh.time - 1e-6);
      clorindeState.a4Ends = clorindeState.a4Ends.filter((e) => e >= sh.time - 1e-6);
      const pushA4 = () => {
        if (clorindeState.a4Ends.length >= 2) clorindeState.a4Ends.shift();
        clorindeState.a4Ends.push(sh.time + 15.0);
      };
      if (sh.hit.label.includes("銃撃")) {
        clorindeState.bolRatio = Math.min(2.0, clorindeState.bolRatio + 0.35);
        pushA4();
      } else if (sh.hit.label.includes("貫通")) {
        if (clorindeState.bolRatio > 0) {
          clorindeState.bolRatio = 0;
          pushA4();
        }
      } else if (sh.hit.category === "burst") {
        clorindeState.bolRatio = Math.min(2.0, clorindeState.bolRatio + 1.2);
        pushA4();
      }
      // A4: 契約増減でCR+10%×最大2層
      if (clorindeState.a4Ends.length > 0) {
        activeBuff.cr += Math.min(2, clorindeState.a4Ends.length) * 10;
      }
      // A1: 雷反応層数×(ATK×20%/C2:30%, 上限600/900×層数)
      const a1Stacks = Math.min(3, clorindeState.a1Ends.length);
      if (a1Stacks > 0) {
        const atkNow = optimizedStats[slotIdx].atk;
        const perStack = Math.min(cc >= 2 ? 900 : 600, atkNow * (cc >= 2 ? 0.3 : 0.2));
        const a1Flat = perStack * a1Stacks;
        activeBuff.flatDmg ??= {};
        activeBuff.flatDmg.normal = (activeBuff.flatDmg.normal ?? 0) + a1Flat;
        activeBuff.flatDmg.burst = (activeBuff.flatDmg.burst ?? 0) + a1Flat;
      }
    }
    // ムアラニ 動的A4(爆発+15%×層数HP) & C1(1噛み目のみ+66%HP) & C3(スキルLv+3) & C5(爆発Lv+3) & C6(全噛み+66%HP)
    if (mualaniState && slotIdx === mualaniState.slotIndex) {
      const mc = slots[slotIdx].constellation;
      const c3SkillMult = mc >= 3 ? 1.18 : 1.0;
      const c5BurstMult = mc >= 5 ? 1.18 : 1.0;
      if (sh.hit.category === "burst") {
        const a4Bonus = mualaniState.a4Stacks * 0.15;
        effectiveHit = {
          ...effectiveHit,
          multiplier: effectiveHit.multiplier * c5BurstMult + a4Bonus,
          label: `${effectiveHit.label} [A4:${mualaniState.a4Stacks}層]`,
        };
        mualaniState.a4Stacks = 0;
      } else if (sh.hit.category === "normal" && sh.hit.label.includes("噛みつき")) {
        const baseM = effectiveHit.multiplier * c3SkillMult;
        if (mc >= 6) {
          effectiveHit = {
            ...effectiveHit,
            multiplier: baseM + 0.66,
            label: `${effectiveHit.label} [C6+66%HP]`,
          };
        } else if (mc >= 1 && mualaniState.c1UsedInRot !== sh.rotationIndex) {
          mualaniState.c1UsedInRot = sh.rotationIndex;
          effectiveHit = {
            ...effectiveHit,
            multiplier: baseM + 0.66,
            label: `${effectiveHit.label} [C1+66%HP]`,
          };
        } else if (c3SkillMult !== 1.0) {
          effectiveHit = { ...effectiveHit, multiplier: baseM };
        }
      } else if (sh.hit.label === "サメサメバイト 基礎" && c3SkillMult !== 1.0) {
        effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * c3SkillMult };
      }
    }
    // リネ 動的「プロップ残数(0〜5層)」＆A4(炎付着時+60%+他炎×20%)＆C2(出場2s毎CD+20%×3)＆C4(重撃後6s炎耐性-20%)
    if (lyneyState && slotIdx === lyneyState.slotIndex) {
      const lc = slots[slotIdx].constellation;
      if (sh.hit.label.includes("プロップアロー")) {
        if (combatEngine.getCharHpPct(slotIdx) > 60) {
          combatEngine.applySelfDrain(sh.time, slotIdx, 20, 60, "リネ重撃自傷");
          lyneyState.propStacks = Math.min(5, lyneyState.propStacks + 1);
        }
        if (lc >= 4) lyneyState.c4EndAt = sh.time + 6.0;
      } else if (sh.hit.category === "burst") {
        lyneyState.propStacks = Math.min(5, lyneyState.propStacks + 1);
      } else if (sh.hit.category === "skill") {
        const consumed = lyneyState.propStacks;
        lyneyState.propStacks = 0;
        if (consumed > 0) {
          combatEngine.applyHeal(sh.time, slotIdx, optimizedStats[slotIdx].hp * (0.2 * consumed), "リネE回復");
        }
        effectiveHit = {
          ...effectiveHit,
          multiplier: effectiveHit.multiplier + consumed * 0.9568,
          label: `${effectiveHit.label} [プロップ${consumed}層]`,
        };
      }
      // A4: 敵に炎付着中のみ与ダメ+60%+他炎キャラ数×20%
      if (auraEngine.hasAura("pyro") || sh.hit.element === "pyro") {
        const otherPyro = Math.min(2, Math.max(0, partyElements.filter((e) => e === "pyro").length - 1));
        activeBuff.dmgBonus.all = (activeBuff.dmgBonus.all ?? 0) + 60 + otherPyro * 20;
      }
      // C2: 出場継続2s毎CD+20%(最大3層=+60%)
      if (lc >= 2) {
        const stay = getStayInfoAt(slotIdx, sh.time).currentStaySeconds;
        const c2Stacks = Math.min(3, Math.floor(stay / 2.0));
        if (c2Stacks > 0) activeBuff.cd += c2Stacks * 20;
      }
      if (lc >= 4 && sh.time <= lyneyState.c4EndAt + 1e-6) {
        activeBuff.resShred ??= {};
        activeBuff.resShred.pyro = (activeBuff.resShred.pyro ?? 0) + 20;
      }
    }
    // 夜蘭 A4: Q継続15s間、出場キャラへリアルタイム漸増与ダメバフ (+1% → 毎秒+3.5% → 最大+50%)
    if (yelanState) {
      if (slotIdx === yelanState.slotIndex && sh.hit.label === "爆発初撃") {
        yelanState.burstStartAt = sh.time;
        yelanState.burstEndAt = sh.time + 15.0;
      }
      if (
        realActiveSlot === slotIdx &&
        sh.time >= yelanState.burstStartAt - 1e-6 &&
        sh.time <= yelanState.burstEndAt + 1e-6
      ) {
        const elapsed = Math.max(0, sh.time - yelanState.burstStartAt);
        const yelanA4 = Math.min(50, 1 + Math.floor(elapsed) * 3.5);
        activeBuff.dmgBonus.all = (activeBuff.dmgBonus.all ?? 0) + yelanA4;
      }
    }
    // 胡桃 A4(実HP50%以下で炎ダメ+33%・Q低HP倍率) & C6(HP25%以下CR+100%)
    if (hutaoSlotIdx >= 0 && slotIdx === hutaoSlotIdx) {
      const hpPct = combatEngine.getCharHpPct(slotIdx);
      if (hpPct <= 50.01) {
        activeBuff.dmgBonus.pyro = (activeBuff.dmgBonus.pyro ?? 0) + 33;
      } else if (sh.hit.category === "burst") {
        // HP50%超では低HP倍率(617.44%)ではなく通常倍率(494.08%)
        effectiveHit = { ...effectiveHit, multiplier: 4.9408 };
      }
      if (slots[slotIdx].constellation >= 6 && hpPct <= 25.01) {
        activeBuff.cr += 100;
      }
    }
    // 胡桃(new) 啓導・顕陽 (v7.3.51): 大合儀CD+40% / C1蝶影 / C4爆発+450%ATK / C6小合儀(HP50%以下CR+100%&超過CR→CD)
    if (hutaoNewState && slotIdx === hutaoNewState.slotIndex) {
      const hc = hutaoNewState.cons;
      if (isDaigogiActive(sh.time)) {
        activeBuff.cd += 40;
      }
      if (sh.hit.label === "冥蝶の舞 起動") {
        hutaoNewState.eEndAt = sh.time + 9.0;
        hutaoNewState.butterflyStacks = 0;
        hutaoNewState.caCountInE = 0;
      }
      const inDance = sh.time <= hutaoNewState.eEndAt + 1e-6;
      const realAtk =
        optimizedStats[slotIdx].atk +
        optimizedStats[slotIdx].baseAtk * (activeBuff.atkPct / 100) +
        activeBuff.atkFlat;
      if (!activeBuff.flatDmg) activeBuff.flatDmg = {};
      if (partyHasShogogi && hc >= 1 && inDance) {
        const maxStacks = hutaoNewState.isV3 ? 3 : 4;
        const maxBonus = hutaoNewState.isV3 ? 3.1 : 3.8;
        if (sh.hit.category === "normal") {
          if (hutaoNewState.caCountInE < 3) {
            hutaoNewState.butterflyStacks = Math.min(maxStacks, hutaoNewState.butterflyStacks + 1);
          }
        } else if (sh.hit.category === "charged") {
          const stacks = hutaoNewState.butterflyStacks;
          hutaoNewState.butterflyStacks = 0;
          hutaoNewState.caCountInE += 1;
          if (stacks > 0) {
            const addMult = stacks * 0.3 + (stacks >= maxStacks ? maxBonus : 0);
            activeBuff.flatDmg.charged =
              (activeBuff.flatDmg.charged ?? 0) + realAtk * addMult;
          }
        }
      }
      if (hc >= 4 && sh.hit.category === "burst") {
        activeBuff.flatDmg.burst = (activeBuff.flatDmg.burst ?? 0) + realAtk * 4.5;
      }
      if (hc >= 6) {
        const hpPct = combatEngine.getCharHpPct(slotIdx);
        const thresh = partyHasShogogi ? 50.01 : 25.01;
        const cd = partyHasShogogi ? 30 : 60;
        if (hpPct <= thresh && sh.time >= hutaoNewState.c6NextReadyAt - 1e-6) {
          hutaoNewState.c6EndAt = sh.time + 10.0;
          hutaoNewState.c6NextReadyAt = sh.time + cd;
        }
        if (sh.time <= hutaoNewState.c6EndAt + 1e-6) {
          activeBuff.cr += 100;
          if (partyHasShogogi) {
            const totalCr = optimizedStats[slotIdx].cr + activeBuff.cr;
            const excessCr = Math.max(0, totalCr - 100);
            activeBuff.cd += Math.min(150, excessCr * 1.5);
          }
        }
      }
    }
    // 刻晴(new) 啓導・顕陽 (v7.3.51): 雷痕10s / 玄恩星斬280% / C1雷ダメ+15% / C2 Q初撃 / C4控えトリガー / 大合儀独立乗算
    if (keqingNewState) {
      if (
        slotIdx !== keqingNewState.slotIndex &&
        sh.activeSlot !== slotIdx &&
        keqingNewState.cons >= 4 &&
        sh.time <= keqingNewState.markEndAt + 1e-6
      ) {
        keqingNewState.c4OffFieldEndAt = sh.time + 10.0;
      }
      if (slotIdx === keqingNewState.slotIndex) {
        const kc = keqingNewState.cons;
        const applyMark = () => {
          keqingNewState.markEndAt = sh.time + 10.0;
          if (kc >= 1) keqingNewState.c1EndAt = sh.time + 10.0;
        };
        const triggerStarSlash = (srcTag: string) => {
          enqueueInjectedHit({
            time: sh.time + 0.05,
            rotationIndex: sh.rotationIndex,
            slotIndex: slotIdx,
            activeSlot: getActiveSlotAt(sh.time + 0.05),
            actionLabel: `玄恩星斬(${srcTag})`,
            hit: {
              offset: 0,
              label: `玄恩星斬(${srcTag})`,
              category: "skill",
              element: "electro",
              scaleStat: "atk",
              multiplier: 2.8,
              gauge: 1,
              icdGroup: "none",
            },
          });
        };
        if (partyHasShogogi) {
          if (sh.hit.label === "星辰帰位 雷楔") {
            applyMark();
          } else if (sh.hit.label === "重撃 1" && sh.time <= keqingNewState.markEndAt + 1e-6) {
            keqingNewState.markEndAt = -99;
            triggerStarSlash("重撃");
          } else if (sh.hit.label === "天街巡遊 最終撃") {
            if (sh.time <= keqingNewState.markEndAt + 1e-6) {
              triggerStarSlash("Q最終");
            } else {
              applyMark();
            }
          } else if (kc >= 2 && sh.hit.label === "天街巡遊 初撃") {
            if (sh.time <= keqingNewState.markEndAt + 1e-6) {
              triggerStarSlash("C2 Q初撃");
            } else {
              applyMark();
            }
          }
        }
        if (kc >= 1 && sh.time <= keqingNewState.c1EndAt + 1e-6) {
          activeBuff.dmgBonus.electro =
            (activeBuff.dmgBonus.electro ?? 0) + (keqingNewState.isV3 ? 30 : 15);
        }
        if (kc >= 4 && sh.time <= keqingNewState.c4OffFieldEndAt + 1e-6) {
          activeBuff.dmgBonus.normal = (activeBuff.dmgBonus.normal ?? 0) + 20;
          activeBuff.dmgBonus.charged = (activeBuff.dmgBonus.charged ?? 0) + 20;
        }
        if (isDaigogiActive(sh.time)) {
          if (sh.hit.category === "normal" || sh.hit.category === "charged") {
            const naMult = keqingNewState.isV3 ? 1.5 : 1.15;
            effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * naMult };
          } else if (sh.hit.category === "skill" || sh.hit.category === "burst") {
            effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.25 };
          }
        }
      }
    }
    // 甘雨(new) 啓導・顕陽 (v7.3.51): Q氷1/2+分岐 / A4啓導全元素+20% / 氷蓮消費300% / 玄霜章典200%追加開花 / C1〜C6 / 大合儀CD+40%
    if (ganyuNewState) {
      const gc = ganyuNewState.cons;
      // C1 氷耐性-15% (6s, チーム全体恩恵)
      if (gc >= 1 && sh.time <= ganyuNewState.c1ShredEndAt + 1e-6) {
        activeBuff.resShred.cryo = (activeBuff.resShred.cryo ?? 0) + 15;
      }
      // 甘雨自身の状態更新
      if (slotIdx === ganyuNewState.slotIndex) {
        if (sh.hit.label === "山沢麟跡") {
          ganyuNewState.lotusExpiries = ganyuNewState.lotusExpiries
            .filter((exp) => exp >= sh.time - 1e-6)
            .slice(-2);
          ganyuNewState.lotusExpiries.push(sh.time + 6.0);
          if (partyHasShogogi) {
            if (ganyuNewState.cryoCount >= 2) {
              const maxStacks = gc >= 2 ? 3 : 2;
              ganyuNewState.xuanShuangStacks = Math.min(maxStacks, ganyuNewState.xuanShuangStacks + 1);
            }
            if (gc >= 2) {
              ganyuNewState.c2AtkEndAt = sh.time + 10.0;
            }
          }
        } else if (sh.hit.label === "降衆天華 氷柱(初撃)") {
          ganyuNewState.qStartAt = sh.time;
          ganyuNewState.qEndAt = sh.time + 15.0;
        } else if (sh.hit.label.startsWith("霜華の矢・直撃")) {
          if (gc >= 1) {
            ganyuNewState.c1ShredEndAt = sh.time + 6.0;
          }
          const isC6Shot = sh.hit.label.includes("(C6)");
          if (isC6Shot && partyHasShogogi) {
            activeBuff.cd += ganyuNewState.isV3 ? 100 : 60;
          }
          if (partyHasShogogi) {
            if (ganyuNewState.cryoCount === 1) {
              ganyuNewState.lotusExpiries = ganyuNewState.lotusExpiries.filter(
                (exp) => exp >= sh.time - 1e-6,
              );
              if (ganyuNewState.lotusExpiries.length > 0) {
                ganyuNewState.lotusExpiries.shift();
                ganyuNewState.nextBloomTriple = true;
              }
            } else if (ganyuNewState.cryoCount >= 2 && ganyuNewState.xuanShuangStacks > 0) {
              ganyuNewState.xuanShuangStacks -= 1;
              const extraMult = ganyuNewState.isV3 ? 3.0 : 2.0;
              enqueueInjectedHit({
                time: sh.time + 0.35,
                rotationIndex: sh.rotationIndex,
                slotIndex: slotIdx,
                activeSlot: getActiveSlotAt(sh.time + 0.35),
                actionLabel: isC6Shot ? "玄霜章典・追加開花(C6)" : "玄霜章典・追加開花",
                hit: {
                  offset: 0,
                  label: isC6Shot ? "玄霜章典・追加開花(C6)" : "玄霜章典・追加開花",
                  category: "charged",
                  element: "cryo",
                  scaleStat: "atk",
                  multiplier: Number((3.9168 * extraMult).toFixed(4)),
                  gauge: 1,
                  icdGroup: "none",
                },
              });
            }
          }
        } else if (sh.hit.label.includes("開花")) {
          if (gc >= 1) {
            ganyuNewState.c1ShredEndAt = sh.time + 6.0;
          }
          if (sh.hit.label.includes("(C6)") && partyHasShogogi) {
            activeBuff.cd += ganyuNewState.isV3 ? 100 : 60;
          }
          if (
            sh.hit.label.startsWith("霜華の矢・開花") &&
            ganyuNewState.nextBloomTriple
          ) {
            ganyuNewState.nextBloomTriple = false;
            const soloBloomMult = ganyuNewState.isV3 ? 4.0 : 3.0;
            effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * soloBloomMult };
          }
          if (
            gc >= 1 &&
            sh.time >= ganyuNewState.qStartAt - 1e-6 &&
            sh.time <= ganyuNewState.qEndAt + 1e-6
          ) {
            activeBuff.dmgBonus.charged = (activeBuff.dmgBonus.charged ?? 0) + 60;
          }
        }
        // 氷2名以上: Q氷柱は3秒毎にダメージ+10%
        if (
          ganyuNewState.cryoCount >= 2 &&
          sh.hit.label.startsWith("降衆天華") &&
          sh.time >= ganyuNewState.qStartAt - 1e-6 &&
          sh.time <= ganyuNewState.qEndAt + 1e-6
        ) {
          const steps = Math.floor(Math.max(0, sh.time - ganyuNewState.qStartAt) / 3.0);
          if (steps > 0) {
            activeBuff.dmgBonus.burst = (activeBuff.dmgBonus.burst ?? 0) + steps * 10;
          }
        }
        // C2 小合儀 策明 攻撃力+50% (10s)
        if (gc >= 2 && sh.time <= ganyuNewState.c2AtkEndAt + 1e-6) {
          activeBuff.atkPct += 50;
        }
        // 大合儀: 会心ダメージ+40%
        if (isDaigogiActive(sh.time)) {
          activeBuff.cd += 40;
        }
      }
      // Q領域内バフ (A4: 全キャラ氷ダメ+20% & 全啓導キャラ全元素ダメ+20% / C4: 被ダメ+5%〜最大+50%)
      if (
        sh.time >= ganyuNewState.qStartAt - 1e-6 &&
        sh.time <= ganyuNewState.qEndAt + 1e-6
      ) {
        activeBuff.dmgBonus.cryo = (activeBuff.dmgBonus.cryo ?? 0) + 20;
        if (isKeidouCharId(char.id)) {
          activeBuff.dmgBonus.all = (activeBuff.dmgBonus.all ?? 0) + 20;
        }
        if (gc >= 4) {
          const c4Bonus = Math.min(
            50,
            5 + Math.floor(Math.max(0, sh.time - ganyuNewState.qStartAt) / 3.0) * 15,
          );
          activeBuff.dmgBonus.all = (activeBuff.dmgBonus.all ?? 0) + c4Bonus;
        }
      }
    }
    // 魈(new) 啓導・顕陽 (v7.3.51): A1即時積層 / A4スキル150% / 小合儀落下120% & 奮羽450%(C6全消費+180%/層) / C2被弾CD
    if (xiaoNewState) {
      while (
        xiaoNewState.burstIdx < xiaoNewBurstStarts.length &&
        xiaoNewBurstStarts[xiaoNewState.burstIdx] <= sh.time + 1e-6
      ) {
        const qt = xiaoNewBurstStarts[xiaoNewState.burstIdx++];
        xiaoNewState.burstStartAt = qt;
        xiaoNewState.burstEndAt = qt + 15.0;
        xiaoNewState.a1HitStacks = 0;
        if (partyHasShogogi) {
          xiaoNewState.featherExpiries = xiaoNewState.featherExpiries
            .filter((exp) => exp >= qt - 1e-6)
            .slice(-2);
          xiaoNewState.featherExpiries.push(qt + 12.0);
          if (xiaoNewState.isV3 && xiaoNewState.cons >= 1) {
            xiaoNewState.c1AtkEndAt = qt + 10.0;
          }
        }
      }
      if (slotIdx === xiaoNewState.slotIndex) {
        const xc = xiaoNewState.cons;
        const inBurst =
          sh.time >= xiaoNewState.burstStartAt - 1e-6 &&
          sh.time <= xiaoNewState.burstEndAt + 1e-6;
        if (sh.hit.label === "風輪両立") {
          // A4: Eは本来の150%(V3:180%) + E後7s Eダメ+15%(最大3層)
          const a4SkillMult = xiaoNewState.isV3 ? 1.8 : 1.5;
          effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * a4SkillMult };
          if (sh.time <= xiaoNewState.eStackEndAt + 1e-6 && xiaoNewState.eStackCount > 0) {
            activeBuff.dmgBonus.skill =
              (activeBuff.dmgBonus.skill ?? 0) + xiaoNewState.eStackCount * 15;
          } else {
            xiaoNewState.eStackCount = 0;
          }
          xiaoNewState.eStackCount = Math.min(3, xiaoNewState.eStackCount + 1);
          xiaoNewState.eStackEndAt = sh.time + 7.0;
          if (inBurst && sh.time - xiaoNewState.a1LastHitAt >= 0.1 - 1e-6) {
            xiaoNewState.a1HitStacks += 1;
            xiaoNewState.a1LastHitAt = sh.time;
          }
          if (partyHasShogogi) {
            xiaoNewState.featherExpiries = xiaoNewState.featherExpiries
              .filter((exp) => exp >= sh.time - 1e-6)
              .slice(-2);
            xiaoNewState.featherExpiries.push(sh.time + 12.0);
            if (xiaoNewState.isV3 && xc >= 1) {
              xiaoNewState.c1AtkEndAt = sh.time + 10.0;
            }
          }
        } else if (sh.hit.label === "靖妖高空落下") {
          if (inBurst && sh.time - xiaoNewState.a1LastHitAt >= 0.1 - 1e-6) {
            xiaoNewState.a1HitStacks += 1;
            xiaoNewState.a1LastHitAt = sh.time;
          }
          if (partyHasShogogi) {
            // 小合儀: 着地時落下攻撃が本来の120%
            effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.2 };
            xiaoNewState.featherExpiries = xiaoNewState.featherExpiries.filter(
              (exp) => exp >= sh.time - 1e-6,
            );
            if (xiaoNewState.featherExpiries.length > 0) {
              const consumed = xc >= 6 ? xiaoNewState.featherExpiries.length : 1;
              if (xc >= 6) {
                xiaoNewState.featherExpiries = [];
              } else {
                xiaoNewState.featherExpiries.shift();
              }
              const c6PerLayer = xiaoNewState.isV3 ? 2.5 : 1.8;
              const bonusMult = xc >= 6 ? 4.5 + c6PerLayer * consumed : 4.5;
              enqueueInjectedHit({
                time: sh.time + 0.05,
                rotationIndex: sh.rotationIndex,
                slotIndex: slotIdx,
                activeSlot: getActiveSlotAt(sh.time + 0.05),
                actionLabel:
                  xc >= 6
                    ? `奮羽・追撃(C6 ${consumed}層消費)`
                    : "奮羽・追撃(450%)",
                hit: {
                  offset: 0,
                  label:
                    xc >= 6
                      ? `奮羽・追撃(C6 ${consumed}層消費)`
                      : "奮羽・追撃(450%)",
                  category: "plunge",
                  element: "anemo",
                  scaleStat: "atk",
                  multiplier: Number(bonusMult.toFixed(4)),
                  gauge: 1,
                  icdGroup: "none",
                },
              });
            }
          }
        }
        if (inBurst) {
          const elapsed = Math.max(0, sh.time - xiaoNewState.burstStartAt);
          const xiaoA1 = Math.min(
            25,
            5 + Math.floor(elapsed / 3.0) * 5 + xiaoNewState.a1HitStacks * 5,
          );
          activeBuff.dmgBonus.all = (activeBuff.dmgBonus.all ?? 0) + xiaoA1;
        }
        // V3 C1: 奮羽獲得で10s攻撃力+50%
        if (xiaoNewState.isV3 && xc >= 1 && sh.time <= xiaoNewState.c1AtkEndAt + 1e-6) {
          activeBuff.atkPct += 50;
        }
        // C2: 爆発中の毎秒自傷(HP下限0ダメ判定含む)で1秒毎に1層、最大3層(V2:CD+75% / V3:CD+120%)・最終自傷から15s継続
        if (
          xc >= 2 &&
          xiaoNewState.burstStartAt > -50 &&
          sh.time >= xiaoNewState.burstStartAt + 1.0 - 1e-6 &&
          sh.time <= xiaoNewState.burstEndAt + 15.0 + 1e-6
        ) {
          const c2Stacks = Math.min(3, Math.floor(sh.time - xiaoNewState.burstStartAt + 1e-6));
          activeBuff.cd += c2Stacks * (xiaoNewState.isV3 ? 40 : 25);
        }
      }
    }
    // 申鶴(new) 啓導・洞陰 (v7.3.51): 氷翎回数管理(C1+2/+3, C6通常重撃非消費) / 小合儀啓導水ダメ対応 / 大合儀ATK+30% / C4霜霄訣
    if (shenheNewState) {
      const sc = shenheNewState.cons;
      if (slotIdx === shenheNewState.slotIndex) {
        if (isDaigogiActive(sh.time)) {
          activeBuff.atkPct += shenheNewState.isV3 ? 50 : 30;
        }
        const isTapE = sh.hit.label === "仰霊威召将役呪(一回)";
        const isHoldE = sh.hit.label === "仰霊威召将役呪(長押し)";
        if (isTapE || isHoldE) {
          if (sc >= 4 && sh.time <= shenheNewState.frostEndAt + 1e-6 && shenheNewState.frostStacks > 0) {
            activeBuff.dmgBonus.skill =
              (activeBuff.dmgBonus.skill ?? 0) + shenheNewState.frostStacks * 5;
            if (shenheNewState.frostStacks >= 10) {
              activeBuff.cr += 100;
            }
            shenheNewState.frostStacks = 0;
          }
          const quota = isTapE ? (sc >= 1 ? 7 : 5) : (sc >= 1 ? 10 : 7);
          const dur = isTapE ? 10.0 : 15.0;
          shenheNewState.quillEndAt = sh.time + dur;
          shenheNewState.quillsBySlot = slots.map(() => quota);
        }
      }
      // 氷翎の加算＆回数消費（氷ダメージ、または小合儀時の啓導キャラ水ダメージ）
      const quillElem = effectiveHit.element;
      const isValidCat =
        effectiveHit.category === "normal" ||
        effectiveHit.category === "charged" ||
        effectiveHit.category === "plunge" ||
        effectiveHit.category === "skill" ||
        effectiveHit.category === "burst";
      const isQuillEligible =
        isValidCat &&
        sh.time <= shenheNewState.quillEndAt + 1e-6 &&
        shenheNewState.quillsBySlot[slotIdx] > 0 &&
        (quillElem === "cryo" ||
          (partyHasShogogi && isKeidouCharId(char.id) && quillElem === "hydro"));
      if (isQuillEligible) {
        const sIdx = shenheNewState.slotIndex;
        const daigogiAtkPct = shenheNewState.isV3 ? 0.5 : 0.3;
        const daigogiAtk = isDaigogiActive(sh.time)
          ? optimizedStats[sIdx].baseAtk * daigogiAtkPct
          : 0;
        const shenheAtk = optimizedStats[sIdx].atk + daigogiAtk;
        const quillRatio = sc >= 3 ? 0.9702 : 0.8218;
        activeBuff.flatDmg = activeBuff.flatDmg ?? {};
        activeBuff.flatDmg[quillElem] =
          (activeBuff.flatDmg[quillElem] ?? 0) + shenheAtk * quillRatio;
        if (sc >= 6 && partyHasShogogi) {
          activeBuff.cd += shenheNewState.isV3 ? 80 : 70;
        }
        const isFreeC6 =
          sc >= 6 &&
          (effectiveHit.category === "normal" || effectiveHit.category === "charged");
        if (!isFreeC6) {
          shenheNewState.quillsBySlot[slotIdx] = Math.max(
            0,
            shenheNewState.quillsBySlot[slotIdx] - 1,
          );
        }
        if (sc >= 4) {
          if (sh.time > shenheNewState.frostEndAt + 1e-6) {
            shenheNewState.frostStacks = 0;
          }
          shenheNewState.frostStacks = Math.min(50, shenheNewState.frostStacks + 1);
          shenheNewState.frostEndAt = sh.time + 60.0;
        }
      }
    }
    // 夜蘭(new) 啓導・洞陰 (v7.3.51): 非打破4s自動獲得 / 小合儀 玲瓏打破の矢8%HP(爆発扱い) & A4待機60% / 大合儀+60% / C2・C4・C6
    if (yelanNewState) {
      const yc = yelanNewState.cons;
      if (!yelanNewState.hasBreakthrough && sh.time >= yelanNewState.nextBreakthroughAt - 1e-6) {
        yelanNewState.hasBreakthrough = true;
      }
      if (slotIdx === yelanNewState.slotIndex) {
        if (sh.hit.label === "爆発初撃") {
          yelanNewState.burstStartAt = sh.time;
          yelanNewState.burstEndAt = sh.time + 15.0;
          yelanNewState.c2Bonus = 0;
        } else if (sh.hit.label === "命の糸") {
          if (yc >= 4) {
            yelanNewState.c4Expiries = yelanNewState.c4Expiries
              .filter((exp) => exp >= sh.time - 1e-6)
              .slice(-3);
            yelanNewState.c4Expiries.push(sh.time + 25.0);
          }
        } else if (sh.hit.label === "玲瓏一擲") {
          if (partyHasShogogi && yelanNewState.hasBreakthrough) {
            yelanNewState.hasBreakthrough = false;
            yelanNewState.nextBreakthroughAt = sh.time + 4.0;
            enqueueInjectedHit({
              time: sh.time + 0.05,
              rotationIndex: sh.rotationIndex,
              slotIndex: slotIdx,
              activeSlot: getActiveSlotAt(sh.time + 0.05),
              actionLabel: "玲瓏打破の矢",
              hit: {
                offset: 0,
                label: "玲瓏打破の矢",
                category: "burst",
                element: "hydro",
                scaleStat: "hp",
                multiplier: 0.08,
                gauge: 1,
                icdGroup: "none",
              },
            });
          }
        } else if (sh.hit.label === "打破の矢") {
          yelanNewState.hasBreakthrough = false;
          yelanNewState.nextBreakthroughAt = sh.time + 4.0;
        }
        const isBreakthroughArrow =
          sh.hit.label.includes("打破の矢") ||
          (yc >= 2 && partyHasShogogi && sh.hit.label === "C2 追加水矢");
        if (isBreakthroughArrow) {
          if (isDaigogiActive(sh.time)) {
            activeBuff.dmgBonus.all = (activeBuff.dmgBonus.all ?? 0) + 60;
          }
          if (yc >= 6 && partyHasShogogi) {
            activeBuff.cd += 100;
          }
          if (yc >= 2 && partyHasShogogi) {
            yelanNewState.c2Bonus = Math.min(40, yelanNewState.c2Bonus + 4);
          }
        }
      }
      // C4 チームHP上限 (+15%/層, 最大+60%)
      if (yc >= 4 && yelanNewState.c4Expiries.length > 0) {
        yelanNewState.c4Expiries = yelanNewState.c4Expiries.filter(
          (exp) => exp >= sh.time - 1e-6,
        );
        const c4HpPct = Math.min(60, yelanNewState.c4Expiries.length * 15);
        if (c4HpPct > 0) {
          activeBuff.hpPct += c4HpPct;
        }
      }
      // A4 気随気儘: 出場キャラ100% / 小合儀時は待機キャラにも60%
      if (
        sh.time >= yelanNewState.burstStartAt - 1e-6 &&
        sh.time <= yelanNewState.burstEndAt + 1e-6
      ) {
        const elapsed = Math.max(0, sh.time - yelanNewState.burstStartAt);
        const rawA4 = Math.min(
          50 + yelanNewState.c2Bonus,
          1 + Math.floor(elapsed) * 3.5 + yelanNewState.c2Bonus,
        );
        if (slotIdx === sh.activeSlot) {
          activeBuff.dmgBonus.all = (activeBuff.dmgBonus.all ?? 0) + rawA4;
        } else if (partyHasShogogi) {
          activeBuff.dmgBonus.all = (activeBuff.dmgBonus.all ?? 0) + rawA4 * 0.6;
        }
      }
    }
    // 煙緋(new) 啓導・顕陽 (v7.3.51): 丹火の印 / 小合儀重撃240% & 蓋印論定+20% / 大合儀炎+30% / C6印0時+2枚 & 消費毎CR+5%
    if (yanfeiNewState && slotIdx === yanfeiNewState.slotIndex) {
      const yc = yanfeiNewState.cons;
      const maxSeals = yc >= 6 ? 4 : 3;
      // 灼灼による毎秒の丹火の印獲得
      while (
        yanfeiNewState.nextSealTickAt <= sh.time + 1e-6 &&
        yanfeiNewState.nextSealTickAt <= yanfeiNewState.qEndAt + 1e-6
      ) {
        const gain = yanfeiNewState.seals === 0 && yc >= 6 ? 2 : 1;
        yanfeiNewState.seals = Math.min(maxSeals, yanfeiNewState.seals + gain);
        if (partyHasShogogi && yanfeiNewState.seals >= maxSeals) {
          yanfeiNewState.hasGaiin = true;
        }
        yanfeiNewState.nextSealTickAt += 1.0;
      }
      if (sh.hit.category === "normal") {
        const gain = yanfeiNewState.seals === 0 && yc >= 6 ? 2 : 1;
        yanfeiNewState.seals = Math.min(maxSeals, yanfeiNewState.seals + gain);
        if (partyHasShogogi && yanfeiNewState.seals >= maxSeals) {
          yanfeiNewState.hasGaiin = true;
        }
      } else if (sh.hit.label === "丹書契約" || sh.hit.label === "契約成立") {
        yanfeiNewState.seals = maxSeals;
        if (partyHasShogogi) {
          yanfeiNewState.hasGaiin = true;
        }
        if (sh.hit.label === "契約成立") {
          yanfeiNewState.qEndAt = sh.time + 15.0;
          yanfeiNewState.nextSealTickAt = sh.time + 1.0;
        }
      } else if (sh.hit.label === "丹火重撃") {
        const used = yanfeiNewState.seals;
        yanfeiNewState.seals = 0;
        yanfeiNewState.lastUsedSeals = used;
        const caMultTable = [1.6, 1.882, 2.165, 2.447, 2.729];
        const baseCaMult = caMultTable[Math.min(4, used)] ?? 2.447;
        effectiveHit = {
          ...effectiveHit,
          multiplier: partyHasShogogi ? baseCaMult * 2.4 : baseCaMult,
        };
        if (used > 0) {
          yanfeiNewState.a1Bonus = used * 5;
          yanfeiNewState.a1EndAt = sh.time + 6.0;
        } else {
          yanfeiNewState.a1Bonus = 0;
        }
        if (partyHasShogogi && yanfeiNewState.hasGaiin) {
          yanfeiNewState.hasGaiin = false;
          yanfeiNewState.gaiinForCurrentCa = true;
          activeBuff.dmgBonus.pyro = (activeBuff.dmgBonus.pyro ?? 0) + 20;
        } else {
          yanfeiNewState.gaiinForCurrentCa = false;
        }
        if (yc >= 6 && used > 0) {
          activeBuff.cr += used * 5;
        }
      } else if (sh.hit.label === "A4 法獣の灼眼") {
        if (partyHasShogogi) {
          effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 2.4 };
        }
        if (yanfeiNewState.gaiinForCurrentCa) {
          activeBuff.dmgBonus.pyro = (activeBuff.dmgBonus.pyro ?? 0) + 20;
        }
        if (yc >= 6 && yanfeiNewState.lastUsedSeals > 0) {
          activeBuff.cr += yanfeiNewState.lastUsedSeals * 5;
        }
      }
      if (yanfeiNewState.a1Bonus > 0 && sh.time <= yanfeiNewState.a1EndAt + 1e-6) {
        activeBuff.dmgBonus.pyro = (activeBuff.dmgBonus.pyro ?? 0) + yanfeiNewState.a1Bonus;
      }
      if (isDaigogiActive(sh.time)) {
        activeBuff.dmgBonus.pyro = (activeBuff.dmgBonus.pyro ?? 0) + 30;
      }
    }
    // 鍾離(new) 啓導・顕陽＆洞陰 (v7.3.51): 天極共鳴25.9%HP(C1×1.3)&全耐性最大-10% / C2シールド中与ダメ+50% / C4天星+200%&HP+50% / C6岩槍59%HP
    if (zhongliNewState) {
      const zc = zhongliNewState.cons;
      if (slotIdx === zhongliNewState.slotIndex) {
        if (zc >= 4 && sh.time <= zhongliNewState.c4HpEndAt + 1e-6) {
          activeBuff.hpPct += 50;
        }
        if (sh.hit.label === "地心(一回)" || sh.hit.label === "地心(長押し)") {
          const maxPillars = zc >= 1 ? 2 : 1;
          zhongliNewState.pillarExpiries = zhongliNewState.pillarExpiries
            .filter((exp) => exp >= sh.time - 1e-6)
            .slice(-(maxPillars - 1));
          zhongliNewState.pillarExpiries.push(sh.time + 30.0);
          if (sh.hit.label === "地心(長押し)") {
            zhongliNewState.shieldEndAt = sh.time + 20.0;
          }
        } else if (sh.hit.label === "天星") {
          if (zhongliNewState.isV3 && partyHasShogogi) {
            const maxPillars = zc >= 1 ? 2 : 1;
            const addPillars = zc >= 2 ? 2 : 1;
            for (let p = 0; p < addPillars; p++) {
              zhongliNewState.pillarExpiries = zhongliNewState.pillarExpiries
                .filter((exp) => exp >= sh.time - 1e-6)
                .slice(-(maxPillars - 1));
              zhongliNewState.pillarExpiries.push(sh.time + 30.0);
            }
            const liyueRates = [0, 0.49, 0.59, 0.69];
            const extraHpRatio = liyueRates[Math.min(3, zhongliNewState.otherLiyueCount)] ?? 0;
            if (extraHpRatio > 0) {
              const zIdx = zhongliNewState.slotIndex;
              const daigogiHp = isDaigogiActive(sh.time) ? optimizedStats[zIdx].baseHp * 0.25 : 0;
              const c4ExtraHp =
                zc >= 4 && sh.time <= zhongliNewState.c4HpEndAt + 1e-6
                  ? optimizedStats[zIdx].baseHp * 0.5
                  : 0;
              const zHp = optimizedStats[zIdx].hp + daigogiHp + c4ExtraHp;
              activeBuff.flatDmg = activeBuff.flatDmg ?? {};
              activeBuff.flatDmg.burst = (activeBuff.flatDmg.burst ?? 0) + zHp * extraHpRatio;
            }
          }
          if (zc >= 2) {
            zhongliNewState.shieldEndAt = sh.time + 20.0;
          }
          if (zc >= 4) {
            activeBuff.dmgBonus.burst = (activeBuff.dmgBonus.burst ?? 0) + 200;
            zhongliNewState.c4HpEndAt = sh.time + 15.0;
          }
        } else if (sh.hit.label === "岩脊共鳴" && partyHasShogogi) {
          zhongliNewState.pillarExpiries = zhongliNewState.pillarExpiries.filter(
            (exp) => exp >= sh.time - 1e-6,
          );
          if (sh.time >= zhongliNewState.nextTenkyokuAt - 1e-6) {
            zhongliNewState.nextTenkyokuAt = sh.time + 1.8;
            const hasTwoPillars = zc >= 1 && zhongliNewState.pillarExpiries.length >= 2;
            const c1Mult = zhongliNewState.isV3 ? 1.39 : 1.3;
            const tkMult = hasTwoPillars ? 0.259 * c1Mult : 0.259;
            const zIdx = zhongliNewState.slotIndex;
            const daigogiHp =
              zhongliNewState.isV3 && isDaigogiActive(sh.time)
                ? optimizedStats[zIdx].baseHp * 0.25
                : 0;
            const c4ExtraHp =
              zc >= 4 && sh.time <= zhongliNewState.c4HpEndAt + 1e-6
                ? optimizedStats[zIdx].baseHp * 0.5
                : 0;
            const zHp = optimizedStats[zIdx].hp + daigogiHp + c4ExtraHp;
            zhongliNewState.tenkyokuShredPct = zhongliNewState.isV3
              ? Math.min(17.5, Math.floor(zHp / 1000) * 0.5)
              : Math.min(10, Math.floor(zHp / 1000) * 0.25);
            zhongliNewState.tenkyokuShredEndAt = sh.time + 6.0;
            enqueueInjectedHit({
              time: sh.time + 0.05,
              rotationIndex: sh.rotationIndex,
              slotIndex: zIdx,
              activeSlot: getActiveSlotAt(sh.time + 0.05),
              actionLabel: hasTwoPillars ? `天極共鳴(C1×${c1Mult})` : "天極共鳴",
              hit: {
                offset: 0,
                label: hasTwoPillars ? `天極共鳴(C1×${c1Mult})` : "天極共鳴",
                category: "skill",
                element: "geo",
                scaleStat: "hp",
                multiplier: Number(tkMult.toFixed(5)),
                gauge: 1,
                icdGroup: "none",
              },
            });
          }
          if (zc >= 6 && sh.time >= zhongliNewState.c6NextGainAt - 1e-6) {
            zhongliNewState.c6Ready = true;
            zhongliNewState.c6NextGainAt = sh.time + 3.8;
          }
        }
      }
      // チーム全体恩恵
      if (zhongliNewState.isV3 && isDaigogiActive(sh.time) && isKeidouCharId(char.id)) {
        activeBuff.hpPct += 25;
        // 動的HP+25%に伴う胡桃EのHP→ATK変換・護摩の杖のHP→ATK変換増分を反映
        const extraHp = optimizedStats[slotIdx].baseHp * 0.25;
        if (char.id === "hutao" || char.id === "hutao_new" || char.id === "hutao_v3") {
          const eRate = slots[slotIdx].constellation >= 3 ? 0.0715 : 0.0626;
          const prevConv = Math.min(optimizedStats[slotIdx].baseAtk * 4, optimizedStats[slotIdx].hp * eRate);
          const nextConv = Math.min(optimizedStats[slotIdx].baseAtk * 4, (optimizedStats[slotIdx].hp + extraHp) * eRate);
          activeBuff.atkFlat += Math.max(0, nextConv - prevConv);
        }
        if (weapons[slotIdx].id === "staffofhoma") {
          const r = slots[slotIdx].refinement;
          const baseRate = rScale(r, 0.8, 1.6) / 100;
          const isLowNow = combatEngine.getCharHpPct(slotIdx) < 50 - 1e-6;
          const lowRate = isLowNow ? rScale(r, 1.0, 1.8) / 100 : 0;
          activeBuff.atkFlat += extraHp * (baseRate + lowRate);
        }
      }
      if (
        zhongliNewState.tenkyokuShredPct > 0 &&
        sh.time <= zhongliNewState.tenkyokuShredEndAt + 1e-6
      ) {
        activeBuff.resShred.all =
          (activeBuff.resShred.all ?? 0) + zhongliNewState.tenkyokuShredPct;
      }
      if (
        zc >= 2 &&
        partyHasShogogi &&
        sh.time <= zhongliNewState.shieldEndAt + 1e-6
      ) {
        activeBuff.dmgBonus.all = (activeBuff.dmgBonus.all ?? 0) + 50;
        if (zhongliNewState.isV3 && zc >= 6) {
          activeBuff.cd += 80;
        }
      }
      if (
        zc >= 6 &&
        partyHasShogogi &&
        zhongliNewState.c6Ready &&
        sh.hit.label !== "天遒煌煌・岩槍"
      ) {
        zhongliNewState.c6Ready = false;
        enqueueInjectedHit({
          time: sh.time + 0.05,
          rotationIndex: sh.rotationIndex,
          slotIndex: zhongliNewState.slotIndex,
          activeSlot: getActiveSlotAt(sh.time + 0.05),
          actionLabel: "天遒煌煌・岩槍",
          hit: {
            offset: 0,
            label: "天遒煌煌・岩槍",
            category: "skill",
            element: "geo",
            scaleStat: "hp",
            multiplier: 0.59,
            gauge: 1,
            icdGroup: "none",
          },
        });
      }
    }
    // 重雲(new) 啓導・顕陽 (v7.3.51): 小合儀 E領域中通常/重撃で3s毎霊刃連携(E40%) / 大合儀 E領域中スキル+100% / C6 E・QでCD+60%(12s)
    if (chongyunNewState && slotIdx === chongyunNewState.slotIndex) {
      const cc = chongyunNewState.cons;
      if (sh.hit.label === "重華積霜") {
        chongyunNewState.fieldEndAt = sh.time + 10.0;
        if (cc >= 6 && partyHasShogogi) {
          chongyunNewState.c6CdEndAt = sh.time + 12.0;
        }
      } else if (sh.hit.label === "雲開星落") {
        if (cc >= 6 && partyHasShogogi) {
          chongyunNewState.c6CdEndAt = sh.time + 12.0;
        }
      } else if (
        partyHasShogogi &&
        (sh.hit.category === "normal" || sh.hit.category === "charged") &&
        sh.time <= chongyunNewState.fieldEndAt + 1e-6 &&
        sh.time >= chongyunNewState.nextBladeAt - 1e-6
      ) {
        chongyunNewState.nextBladeAt = sh.time + 3.0;
        const eMult = cc >= 5 ? 1.1806 : 1.0;
        enqueueInjectedHit({
          time: sh.time + 0.05,
          rotationIndex: sh.rotationIndex,
          slotIndex: slotIdx,
          activeSlot: getActiveSlotAt(sh.time + 0.05),
          actionLabel: "霊刃連携(小合儀)",
          hit: {
            offset: 0,
            label: "霊刃連携(小合儀)",
            category: "skill",
            element: "cryo",
            scaleStat: "atk",
            multiplier: Number((3.0967 * eMult * 0.4).toFixed(4)),
            gauge: 1,
            icdGroup: "none",
          },
        });
      }
      if (
        isDaigogiActive(sh.time) &&
        sh.time <= chongyunNewState.fieldEndAt + 0.8
      ) {
        activeBuff.dmgBonus.skill = (activeBuff.dmgBonus.skill ?? 0) + 100;
      }
      if (cc >= 6 && partyHasShogogi && sh.time <= chongyunNewState.c6CdEndAt + 1e-6) {
        activeBuff.cd += 60;
      }
    }
    // 閑雲(new) 啓導・洞陰 (v7.3.51): A1風翎CR+CD / A4落下加算0.4s毎最大2回&竹星追撃 / 小合儀Q20s / 大合儀対応耐性-40% / C1・C4・C6
    if (xianyunNewState) {
      const xc = xianyunNewState.cons;
      const xIdx = xianyunNewState.slotIndex;
      if (slotIdx === xIdx) {
        if (sh.hit.label === "夕集の竹星") {
          xianyunNewState.qEndAt = sh.time + (partyHasShogogi ? 20.0 : 16.0);
          xianyunNewState.stacks = 8;
          xianyunNewState.c4Recovered = 0;
        } else if (sh.hit.label.startsWith("閑雲衝撃波")) {
          const addFeathers = xc >= 1 ? 2 : 1;
          xianyunNewState.featherExpiries = xianyunNewState.featherExpiries.filter(
            (exp) => exp >= sh.time - 1e-6,
          );
          for (let f = 0; f < addFeathers; f++) {
            xianyunNewState.featherExpiries.push(sh.time + 20.0);
          }
          if (xianyunNewState.featherExpiries.length > 4) {
            xianyunNewState.featherExpiries = xianyunNewState.featherExpiries.slice(-4);
          }
          if (
            xc >= 4 &&
            sh.time <= xianyunNewState.qEndAt + 1e-6 &&
            xianyunNewState.c4Recovered < 2
          ) {
            xianyunNewState.stacks = Math.min(8, xianyunNewState.stacks + 1);
            xianyunNewState.c4Recovered += 1;
          }
          if (xc >= 6 && partyHasShogogi) {
            xianyunNewState.c6DefEndAt = sh.time + 16.0;
          }
        } else if (sh.hit.label === "竹星(追撃)") {
          if (isDaigogiActive(sh.time)) {
            const actElem = chars[sh.activeSlot]?.element;
            if (actElem) {
              xianyunNewState.daigogiShredUntil[actElem] = sh.time + 4.5;
            }
          }
        }
      }
      // A1 風翎 (全チーム落下CR+4/6/8/10% & 落下CD+28/32/36/40%)
      xianyunNewState.featherExpiries = xianyunNewState.featherExpiries.filter(
        (exp) => exp >= sh.time - 1e-6,
      );
      const fCount = Math.min(4, xianyunNewState.featherExpiries.length);
      if (fCount > 0) {
        const crTable = [0, 4, 6, 8, 10];
        const cdTable = [0, 28, 32, 36, 40];
        activeBuff.categoryCr = activeBuff.categoryCr ?? {};
        activeBuff.categoryCd = activeBuff.categoryCd ?? {};
        activeBuff.categoryCr.plunge = (activeBuff.categoryCr.plunge ?? 0) + crTable[fCount];
        activeBuff.categoryCd.plunge = (activeBuff.categoryCd.plunge ?? 0) + cdTable[fCount];
      }
      // C6 小合儀 敵防御力-30% (16s)
      if (xc >= 6 && partyHasShogogi && sh.time <= xianyunNewState.c6DefEndAt + 1e-6) {
        activeBuff.defShred += 30;
      }
      // 大合儀 竹星命中 対応元素耐性-40% (4.5s)
      for (const [elemKey, exp] of Object.entries(xianyunNewState.daigogiShredUntil)) {
        if (exp !== undefined && sh.time <= exp + 1e-6) {
          const eKey = elemKey as keyof typeof activeBuff.resShred;
          activeBuff.resShred[eKey] = (activeBuff.resShred[eKey] ?? 0) + 40;
        }
      }
      // A4 補助仙力消費: 着地落下攻撃(衝突ダメ除外)に0.4s毎最大2回 実数加算 + 竹星追撃
      if (
        effectiveHit.category === "plunge" &&
        !sh.hit.label.includes("衝突") &&
        sh.time <= xianyunNewState.qEndAt + 1e-6 &&
        xianyunNewState.stacks > 0
      ) {
        if (sh.time - xianyunNewState.plungeWinStart[slotIdx] > 0.4 + 1e-6) {
          xianyunNewState.plungeWinStart[slotIdx] = sh.time;
          xianyunNewState.plungeWinCount[slotIdx] = 0;
        }
        if (xianyunNewState.plungeWinCount[slotIdx] < 2) {
          xianyunNewState.plungeWinCount[slotIdx] += 1;
          xianyunNewState.stacks -= 1;
          const cap = xc >= 2 ? 18000 : 9000;
          const ratio = xc >= 2 ? 4.0 : 2.0;
          const flat = Math.min(cap, optimizedStats[xIdx].atk * ratio);
          activeBuff.flatDmg = activeBuff.flatDmg ?? {};
          activeBuff.flatDmg.plunge = (activeBuff.flatDmg.plunge ?? 0) + flat;
          const qMult = xc >= 3 ? 1.1806 : 1.0;
          enqueueInjectedHit({
            time: sh.time + 0.05,
            rotationIndex: sh.rotationIndex,
            slotIndex: xIdx,
            activeSlot: getActiveSlotAt(sh.time + 0.05),
            actionLabel: "竹星(追撃)",
            hit: {
              offset: 0,
              label: "竹星(追撃)",
              category: "burst",
              element: "anemo",
              scaleStat: "atk",
              multiplier: Number((0.706 * qMult).toFixed(4)),
              gauge: 0,
              icdGroup: "none",
            },
          });
        }
      }
    }
    // 萍末 (v7.3.51 新規 ★5 水/長柄 啓導・顕陽＆洞陰): 外景/外景縁覚 / 元虚顕現(池中荷・山中亭・樹下琴) / 滌塵加算 / 存服真景+40% / 大合儀ATK+30% / C1〜C6
    if (pingmoState) {
      const pc = pingmoState.cons;
      const pIdx = pingmoState.slotIndex;
      const qMult = pc >= 5 ? 1.1806 : 1.0;
      const eMult = pc >= 3 ? 1.1806 : 1.0;
      const grantDejin = (count: number, now: number) => {
        for (let s = 0; s < slots.length; s++) {
          const eligible =
            s === pIdx ||
            (partyHasShogogi && (pc >= 2 || isKeidouCharId(chars[s].id)));
          if (!eligible) continue;
          const arr = pingmoState.dejinBySlot[s].filter((exp) => exp >= now - 1e-6);
          for (let k = 0; k < count; k++) arr.push(now + 20.0);
          pingmoState.dejinBySlot[s] = arr.slice(-5);
          if (pc >= 6) {
            pingmoState.c6CdEndBySlot[s] = now + 3.0;
          }
        }
      };
      const manifestScene = (kind: "lotus" | "pavilion" | "zither", now: number) => {
        if (kind === "lotus") {
          pingmoState.lastLotusAt = now;
          if (pc >= 1) pingmoState.c1LotusEndAt = now + 6.0;
        } else if (kind === "pavilion") {
          pingmoState.lastPavilionAt = now;
          if (pc >= 1) pingmoState.c1PavilionEndAt = now + 6.0;
        } else {
          pingmoState.lastZitherAt = now;
          if (pc >= 1) pingmoState.c1ZitherEndAt = now + 6.0;
        }
        if (
          now - pingmoState.lastLotusAt <= 6.0 + 1e-6 &&
          now - pingmoState.lastPavilionAt <= 6.0 + 1e-6 &&
          now - pingmoState.lastZitherAt <= 6.0 + 1e-6
        ) {
          pingmoState.shinkeiEndAt = now + 10.0;
        }
        grantDejin(1, now);
        if (pc >= 4) {
          pingmoState.c4DefEndAt = now + 6.0;
        }
        if (pingmoState.domainUpgraded) {
          const mult = kind === "zither" ? 2.772 * qMult : 2.268 * qMult;
          const lbl =
            kind === "lotus" ? "池中荷(顕現)" : kind === "pavilion" ? "山中亭(顕現)" : "樹下琴(顕現)";
          enqueueInjectedHit({
            time: now + 0.05,
            rotationIndex: sh.rotationIndex,
            slotIndex: pIdx,
            activeSlot: getActiveSlotAt(now + 0.05),
            actionLabel: lbl,
            hit: {
              offset: 0,
              label: lbl,
              category: "burst",
              element: "hydro",
              scaleStat: "atk",
              multiplier: Number(mult.toFixed(4)),
              gauge: 1,
              icdGroup: "none",
            },
          });
        }
      };
      const genkyoInterval = Math.max(0.5, 3.2 - pingmoState.cdReduce);
      while (
        pingmoState.nextGenkyoAt <= sh.time + 1e-6 &&
        pingmoState.nextGenkyoAt <= pingmoState.domainEndAt + 1e-6
      ) {
        pingmoState.genkyoPool = Math.min(3, pingmoState.genkyoPool + 1);
        pingmoState.nextGenkyoAt += genkyoInterval;
      }
      const zitherInterval = Math.max(0.5, 3.4 - pingmoState.cdReduce);
      while (
        pingmoState.domainUpgraded &&
        pingmoState.nextZitherAt <= sh.time + 1e-6 &&
        pingmoState.nextZitherAt <= pingmoState.domainEndAt + 1e-6
      ) {
        const zt = pingmoState.nextZitherAt;
        pingmoState.nextZitherAt += zitherInterval;
        manifestScene("zither", zt);
      }
      if (slotIdx === pIdx) {
        if (sh.hit.label === "筝を奏で、穢れを祓う") {
          pingmoState.domainEndAt = sh.time + 20.0;
          pingmoState.genkyoPool = Math.min(3, pingmoState.genkyoPool + 1);
          pingmoState.nextGenkyoAt = sh.time + genkyoInterval;
        } else if (sh.hit.label === "琴心三畳") {
          pingmoState.domainEndAt = sh.time + 20.0;
          pingmoState.domainUpgraded = true;
          pingmoState.genkyoPool = Math.min(3, pingmoState.genkyoPool + 1);
          pingmoState.nextGenkyoAt = sh.time + genkyoInterval;
          pingmoState.nextZitherAt = sh.time + zitherInterval;
          pingmoState.shinkeiEndAt = sh.time + 10.0;
          grantDejin(3, sh.time);
          if (pc >= 6) {
            pingmoState.c6NaEndAt = sh.time + 8.0;
            pingmoState.c6NaLeft = 7;
          }
        }
        if (pc >= 1) {
          let c1Atk = 0;
          if (sh.time <= pingmoState.c1LotusEndAt + 1e-6) c1Atk += 10;
          if (sh.time <= pingmoState.c1PavilionEndAt + 1e-6) c1Atk += 10;
          if (sh.time <= pingmoState.c1ZitherEndAt + 1e-6) c1Atk += 10;
          if (sh.time <= pingmoState.shinkeiEndAt + 1e-6) c1Atk += 20;
          if (c1Atk > 0) activeBuff.atkPct += c1Atk;
        }
        if (
          pc >= 6 &&
          effectiveHit.category === "normal" &&
          pingmoState.c6NaLeft > 0 &&
          sh.time <= pingmoState.c6NaEndAt + 1e-6
        ) {
          pingmoState.c6NaLeft -= 1;
          effectiveHit = { ...effectiveHit, element: "hydro", gauge: 1 };
          const pAtk = optimizedStats[pIdx].atk;
          const c6NaRatio = pingmoState.isV3 ? 5.0 : 3.6;
          activeBuff.flatDmg = activeBuff.flatDmg ?? {};
          activeBuff.flatDmg.normal = (activeBuff.flatDmg.normal ?? 0) + pAtk * c6NaRatio;
        }
      }
      const isNotPingmoManifest = !sh.hit.label.endsWith("(顕現)");
      if (isNotPingmoManifest && sh.time <= pingmoState.domainEndAt + 1e-6 && pingmoState.genkyoPool > 0) {
        const lotusCd = Math.max(0.5, 3.0 - pingmoState.cdReduce);
        const pavCd = Math.max(0.5, 4.0 - pingmoState.cdReduce);
        if (
          slotIdx === sh.activeSlot &&
          (effectiveHit.category === "normal" ||
            effectiveHit.category === "charged" ||
            effectiveHit.category === "plunge") &&
          sh.time >= pingmoState.nextLotusAt - 1e-6
        ) {
          pingmoState.genkyoPool -= 1;
          pingmoState.nextLotusAt = sh.time + lotusCd;
          manifestScene("lotus", sh.time);
        } else if (
          (effectiveHit.category === "skill" || effectiveHit.category === "burst") &&
          sh.time >= pingmoState.nextPavilionAt - 1e-6
        ) {
          pingmoState.genkyoPool -= 1;
          pingmoState.nextPavilionAt = sh.time + pavCd;
          manifestScene("pavilion", sh.time);
        }
      }
      let pingmoExtraAtkPct = 0;
      if (isDaigogiActive(sh.time)) pingmoExtraAtkPct += 30;
      if (pc >= 1) {
        if (sh.time <= pingmoState.c1LotusEndAt + 1e-6) pingmoExtraAtkPct += 10;
        if (sh.time <= pingmoState.c1PavilionEndAt + 1e-6) pingmoExtraAtkPct += 10;
        if (sh.time <= pingmoState.c1ZitherEndAt + 1e-6) pingmoExtraAtkPct += 10;
        if (sh.time <= pingmoState.shinkeiEndAt + 1e-6) pingmoExtraAtkPct += 20;
      }
      const pingmoCurAtk =
        optimizedStats[pIdx].atk + optimizedStats[pIdx].baseAtk * (pingmoExtraAtkPct / 100);
      if (sh.time <= pingmoState.shinkeiEndAt + 1e-6) {
        const shinkeiDmg = Math.min(40, Math.floor(pingmoCurAtk / 100) * 1.6);
        if (shinkeiDmg > 0) {
          activeBuff.dmgBonus.all = (activeBuff.dmgBonus.all ?? 0) + shinkeiDmg;
        }
      }
      if (
        isDaigogiActive(sh.time) &&
        (slotIdx === pIdx || isKeidouCharId(char.id) || (pingmoState.isV3 && pc >= 2))
      ) {
        activeBuff.atkPct += 30;
      }
      if (pc >= 4 && sh.time <= pingmoState.c4DefEndAt + 1e-6) {
        activeBuff.defShred += 30;
      }
      if (pc >= 6 && sh.time <= pingmoState.c6CdEndBySlot[slotIdx] + 1e-6) {
        activeBuff.cd += 100;
      }
      pingmoState.dejinBySlot[slotIdx] = pingmoState.dejinBySlot[slotIdx].filter(
        (exp) => exp >= sh.time - 1e-6,
      );
      if (pingmoState.dejinBySlot[slotIdx].length > 0) {
        const isOnFieldBasic =
          slotIdx === sh.activeSlot &&
          (effectiveHit.category === "normal" ||
            effectiveHit.category === "charged" ||
            effectiveHit.category === "plunge");
        const isOffFieldEq =
          slotIdx !== sh.activeSlot &&
          (effectiveHit.category === "skill" || effectiveHit.category === "burst");
        if (isOnFieldBasic || isOffFieldEq) {
          pingmoState.dejinBySlot[slotIdx].shift();
          const atkCap = pc >= 1 ? 3000 : 2500;
          const refAtk = Math.min(atkCap, pingmoCurAtk);
          const c2Mult = pc >= 2 ? (pingmoState.isV3 ? 1.6 : 1.5) : 1.0;
          const offFieldRatio = pingmoState.isV3 ? 0.8755 : 0.583;
          const baseRatio = isOnFieldBasic ? 1.313 : offFieldRatio;
          const addDmg = refAtk * baseRatio * eMult * c2Mult;
          activeBuff.flatDmg = activeBuff.flatDmg ?? {};
          activeBuff.flatDmg[effectiveHit.category] =
            (activeBuff.flatDmg[effectiveHit.category] ?? 0) + addDmg;
        }
      }
    }
    // 青枰 (v7.3.51 新規 ★4 氷/法器 啓導・洞陰): 楸枰 / 白子4枚毎提子(黒子+403.2%) / A1知幾(小合儀6層,大合儀他啓導75%) / A4撃蒙+444%ATK / C1〜C6
    if (qingpingState) {
      const qc = qingpingState.cons;
      const qIdx = qingpingState.slotIndex;
      const eMult = qc >= 3 ? 1.1806 : 1.0;
      const maxChiki = partyHasShogogi ? 6 : 4;
      const dropWhiteStones = (count: number, now: number) => {
        for (let k = 0; k < count; k++) {
          for (let tries = 0; tries < 3; tries++) {
            const pick = (qingpingState.chikiCursor + tries) % 3;
            if (pick === 0 && qingpingState.chikiDmg < maxChiki) {
              qingpingState.chikiDmg += 1;
              qingpingState.chikiCursor = 1;
              break;
            } else if (pick === 1 && qingpingState.chikiCr < maxChiki) {
              qingpingState.chikiCr += 1;
              qingpingState.chikiCursor = 2;
              break;
            } else if (pick === 2 && qingpingState.chikiEr < maxChiki) {
              qingpingState.chikiEr += 1;
              qingpingState.chikiCursor = 0;
              break;
            }
          }
          qingpingState.whiteStones += 1;
          if (qingpingState.whiteStones >= 4) {
            qingpingState.whiteStones -= 4;
            const blackBonus = qingpingState.hasBlackStone ? 4.032 : 0;
            qingpingState.hasBlackStone = false;
            const mult = (2.16 + blackBonus) * eMult;
            if (qc >= 2) {
              qingpingState.c2Stacks = Math.min(3, qingpingState.c2Stacks + 1);
            }
            enqueueInjectedHit({
              time: now + 0.05,
              rotationIndex: sh.rotationIndex,
              slotIndex: qIdx,
              activeSlot: getActiveSlotAt(now + 0.05),
              actionLabel: blackBonus > 0 ? "提子(黒子強化)" : "提子",
              hit: {
                offset: 0,
                label: blackBonus > 0 ? "提子(黒子強化)" : "提子",
                category: "skill",
                element: "cryo",
                scaleStat: "atk",
                multiplier: Number(mult.toFixed(4)),
                gauge: 1,
                icdGroup: "none",
              },
            });
          }
        }
      };
      while (
        qc >= 1 &&
        qingpingState.nextC1StoneAt <= sh.time + 1e-6 &&
        qingpingState.nextC1StoneAt <= qingpingState.boardEndAt + 1e-6
      ) {
        const ct = qingpingState.nextC1StoneAt;
        qingpingState.nextC1StoneAt += 3.0;
        dropWhiteStones(1, ct);
      }
      if (slotIdx === qIdx) {
        if (sh.hit.label === "逐鹿合戦") {
          qingpingState.boardEndAt = sh.time + (qc >= 1 ? 21.0 : 15.0);
          qingpingState.whiteStones = 0;
          qingpingState.hasBlackStone = true;
          qingpingState.chikiDmg = 0;
          qingpingState.chikiCr = 0;
          qingpingState.chikiEr = 0;
          qingpingState.c2Stacks = 0;
          qingpingState.nextOnFieldStoneAt = sh.time;
          qingpingState.nextOffFieldStoneAt = sh.time;
          qingpingState.nextC1StoneAt = sh.time + 3.0;
        } else if (sh.hit.label === "鳳翼の勢") {
          qingpingState.a4Ready = true;
          if (sh.time <= qingpingState.boardEndAt + 1e-6) {
            dropWhiteStones(4, sh.time);
          }
        } else if (sh.hit.label.startsWith("提子")) {
          if (qingpingState.a4Ready) {
            qingpingState.a4Ready = false;
            const a4Ratio = qingpingState.isV3 ? 6.0 : 4.44;
            activeBuff.flatDmg = activeBuff.flatDmg ?? {};
            activeBuff.flatDmg.skill =
              (activeBuff.flatDmg.skill ?? 0) + optimizedStats[qIdx].atk * a4Ratio;
          }
        }
      }
      if (
        sh.time <= qingpingState.boardEndAt + 1e-6 &&
        !sh.hit.label.startsWith("提子") &&
        sh.hit.label !== "逐鹿合戦" &&
        sh.hit.label !== "鳳翼の勢"
      ) {
        if (slotIdx === sh.activeSlot && sh.time >= qingpingState.nextOnFieldStoneAt - 1e-6) {
          qingpingState.nextOnFieldStoneAt = sh.time + 1.5;
          dropWhiteStones(1, sh.time);
        } else if (slotIdx !== sh.activeSlot && sh.time >= qingpingState.nextOffFieldStoneAt - 1e-6) {
          qingpingState.nextOffFieldStoneAt = sh.time + 1.0;
          dropWhiteStones(1, sh.time);
        }
      }
      if (sh.time <= qingpingState.boardEndAt + 1e-6) {
        const basePerStack = qingpingState.isV3 ? 5 : 4;
        const perStack = qc >= 6 ? basePerStack * 1.5 : basePerStack;
        const shareRatio = qingpingState.isV3 ? 0.6 : 0.75;
        const dmgVal = qingpingState.chikiDmg * perStack;
        const crVal = qingpingState.chikiCr * perStack;
        const erVal = qingpingState.chikiEr * perStack;
        if (slotIdx === qIdx) {
          activeBuff.dmgBonus.all =
            (activeBuff.dmgBonus.all ?? 0) + dmgVal + qingpingState.c2Stacks * 25;
          activeBuff.cr += crVal;
          activeBuff.er += erVal;
        } else if (isDaigogiActive(sh.time) && isKeidouCharId(char.id)) {
          activeBuff.dmgBonus.all = (activeBuff.dmgBonus.all ?? 0) + dmgVal * shareRatio;
          activeBuff.cr += crVal * shareRatio;
          activeBuff.er += erVal * shareRatio;
        }
      }
    }
    // 嘉明 A4(実HP50%以上で落下ダメ+20%)
    if (gamingSlotIdx >= 0 && slotIdx === gamingSlotIdx) {
      if (combatEngine.getCharHpPct(slotIdx) >= 49.99) {
        activeBuff.dmgBonus.plunge = (activeBuff.dmgBonus.plunge ?? 0) + 20;
      }
    }
    // ヴァレサ 夜魂/猛烈パッション/マキシマムドライブ・A1・A4・C1〜C6 (LUNABASE準拠)
    if (varesaState && slotIdx === varesaState.slotIndex) {
      const vc = varesaState.cons;
      const c3BurstMult = vc >= 3 ? 1.18 : 1.0;
      const c5NaMult = vc >= 5 ? 1.18 : 1.0;

      // A4: 夜魂バースト攻撃+35% (12s, 最大2層)
      if (sh.time >= varesaState.nextNbAt - 1e-6) {
        const natlanCnt = chars.filter((c) => isNatlanCharId(c.id)).length;
        const nbInt = natlanCnt >= 3 ? 9 : natlanCnt === 2 ? 12 : 18;
        varesaState.a4Ends = varesaState.a4Ends.filter(
          (e) => e >= sh.time - 1e-6,
        );
        if (varesaState.a4Ends.length >= 2) varesaState.a4Ends.shift();
        varesaState.a4Ends.push(sh.time + 12.0);
        varesaState.nextNbAt = sh.time + nbInt;
      }
      varesaState.a4Ends = varesaState.a4Ends.filter(
        (e) => e >= sh.time - 1e-6,
      );
      if (varesaState.a4Ends.length > 0) {
        activeBuff.atkPct += Math.min(2, varesaState.a4Ends.length) * 35;
      }

      const vStats = optimizedStats[slotIdx];
      const vRealAtk =
        vStats.atk +
        vStats.baseAtk * (activeBuff.atkPct / 100) +
        activeBuff.atkFlat;
      const inPassion = sh.time <= varesaState.passionEndAt + 1e-6;
      const inApexDrive = sh.time <= varesaState.apexDriveEndAt + 1e-6;
      const lbl = effectiveHit.label;

      if (effectiveHit.category === "skill") {
        // ホッピング・ナイトレインボー: 突進134.06% / パッション191.52% + 夜魂+20 + A1レインボークラッシュ5s
        effectiveHit = {
          ...effectiveHit,
          label: inPassion ? "突進スキル (パッション)" : "突進スキル",
          multiplier: inPassion ? 1.9152 : 1.3406,
        };
        varesaState.nightsoul = Math.min(40, varesaState.nightsoul + 20);
        varesaState.rainbowEndAt = sh.time + 5.0;
        varesaState.apexDriveEndAt = -99;
      } else if (effectiveHit.category === "normal") {
        const pMap: Record<string, number> = {
          "通常1段": 0.9793,
          "通常2段": 0.9365,
          "通常3段": 1.3246,
        };
        const baseM =
          inPassion && pMap[lbl] !== undefined
            ? pMap[lbl]
            : effectiveHit.multiplier;
        effectiveHit = {
          ...effectiveHit,
          label: inPassion ? `${lbl} (パッション)` : lbl,
          multiplier: baseM * c5NaMult,
        };
      } else if (effectiveHit.category === "charged") {
        const baseM = inPassion ? 1.6675 : 1.607;
        effectiveHit = {
          ...effectiveHit,
          label: inPassion ? "重撃 (パッション)" : "ヴァレサ重撃",
          multiplier: baseM * c5NaMult,
        };
      } else if (lbl === "特殊爆発・大火山おろし") {
        // 特殊爆発「大火山おろし」(落下ダメ扱い): 724.75% × C3
        let extraDmgPct = 0;
        if (vc >= 4) {
          // マキシマムドライブ中の特殊爆発 → C4 与ダメ+100%
          extraDmgPct += 100;
        }
        effectiveHit = {
          ...effectiveHit,
          multiplier: 7.2475 * c3BurstMult,
          customBonus: {
            ...(effectiveHit.customBonus ?? {}),
            dmgPct: (effectiveHit.customBonus?.dmgPct ?? 0) + extraDmgPct,
          },
        };
        if (vc >= 1) {
          varesaState.rainbowEndAt = sh.time + 5.0;
        }
        varesaState.apexDriveEndAt = -99;
      } else if (effectiveHit.category === "plunge") {
        const isPassionPlunge =
          inPassion || lbl.includes("パッション");
        const baseM = isPassionPlunge ? 5.5237 : 3.6825;
        let flatAdd = 0;
        // A1 レインボークラッシュ消費 (通常+50%ATK / パッションorC1 +180%ATK)
        if (sh.time <= varesaState.rainbowEndAt + 1e-6) {
          const rate = isPassionPlunge || vc >= 1 ? 1.8 : 0.5;
          flatAdd += vRealAtk * rate;
          varesaState.rainbowEndAt = -99;
        }
        // C4 勇往邁進消費 (+500%ATK, 上限20000)
        if (vc >= 4 && sh.time <= varesaState.c4DiligentEndAt + 1e-6) {
          flatAdd += Math.min(20000, vRealAtk * 5.0);
          varesaState.c4DiligentEndAt = -99;
        }
        effectiveHit = {
          ...effectiveHit,
          label: isPassionPlunge ? "猛烈パッション落下" : "落下攻撃",
          multiplier: baseM * c5NaMult,
          customBonus:
            flatAdd > 0
              ? {
                  ...(effectiveHit.customBonus ?? {}),
                  flatDmg: (effectiveHit.customBonus?.flatDmg ?? 0) + flatAdd,
                }
              : effectiveHit.customBonus,
        };
        if (isPassionPlunge) {
          varesaState.nightsoul = 0;
          varesaState.passionEndAt = -99;
          varesaState.apexDriveEndAt = sh.time + 3.0;
        } else {
          varesaState.nightsoul = Math.min(40, varesaState.nightsoul + 25);
          if (varesaState.nightsoul >= 40) {
            varesaState.passionEndAt = sh.time + 15.0;
          }
          if (vc >= 2) {
            varesaState.apexDriveEndAt = sh.time + 3.0;
          }
        }
      } else if (effectiveHit.category === "burst") {
        // シャイニングヴェント！: 621.22% / パッション時1035.36% × C3
        const baseM = inPassion ? 10.3536 : 6.2122;
        let extraDmgPct = 0;
        if (vc >= 4) {
          if (inPassion || inApexDrive) {
            extraDmgPct += 100;
          } else {
            varesaState.c4DiligentEndAt = sh.time + 15.0;
          }
        }
        effectiveHit = {
          ...effectiveHit,
          label: inPassion
            ? "シャイニングヴェント (パッション)"
            : "シャイニングヴェント",
          multiplier: baseM * c3BurstMult,
          customBonus:
            extraDmgPct > 0
              ? {
                  ...(effectiveHit.customBonus ?? {}),
                  dmgPct: (effectiveHit.customBonus?.dmgPct ?? 0) + extraDmgPct,
                }
              : effectiveHit.customBonus,
        };
        varesaState.nightsoul = 40;
        varesaState.passionEndAt = sh.time + 15.0;
      }
    }
    // 宵宮 A1(通常命中ごとに炎ダメ+2%×最大10層=+20%, 3s持続)
    if (yoimiyaState && slotIdx === yoimiyaState.slotIndex) {
      if (sh.time > yoimiyaState.endAt + 1e-6) yoimiyaState.stacks = 0;
      if (sh.hit.category === "normal") {
        yoimiyaState.stacks = Math.min(10, yoimiyaState.stacks + 1);
        yoimiyaState.endAt = sh.time + 3.0;
      }
      if (yoimiyaState.stacks > 0) {
        activeBuff.dmgBonus.pyro = (activeBuff.dmgBonus.pyro ?? 0) + yoimiyaState.stacks * 2;
      }
    }
    // 魈 A1(Q継続15s間、初期+5%→3s毎に+5%→最大+25%のリアルタイム漸増)
    if (xiaoState && slotIdx === xiaoState.slotIndex) {
      if (sh.actionLabel === "Q 12落下" || sh.actionLabel === "Q") {
        if (sh.time > xiaoState.burstEndAt) {
          xiaoState.burstStartAt = sh.time - 1.0;
          xiaoState.burstEndAt = sh.time + 14.5;
        }
      }
      if (sh.time >= xiaoState.burstStartAt - 1e-6 && sh.time <= xiaoState.burstEndAt + 1e-6) {
        const elapsed = Math.max(0, sh.time - xiaoState.burstStartAt);
        const xiaoA1 = Math.min(25, 5 + Math.floor(elapsed / 3.0) * 5);
        activeBuff.dmgBonus.all = (activeBuff.dmgBonus.all ?? 0) + xiaoA1;
      }
    }
    // アルハイゼン 動的「琢光鏡(0〜3枚)」＆光幕攻撃の動的倍率(1〜3連)
    if (alhaithamState && slotIdx === alhaithamState.slotIndex) {
      while (alhaithamState.mirrors > 0 && sh.time >= alhaithamState.nextDecayAt - 1e-6) {
        alhaithamState.mirrors--;
        alhaithamState.nextDecayAt = alhaithamState.mirrors > 0 ? alhaithamState.nextDecayAt + 4.0 : Infinity;
      }
      if (sh.hit.label === "共相・イデア模写") {
        const gain = alhaithamState.mirrors === 0 ? 2 : 1;
        alhaithamState.mirrors = Math.min(3, alhaithamState.mirrors + gain);
        alhaithamState.nextDecayAt = sh.time + 4.0;
      } else if (sh.hit.label.startsWith("光幕攻撃")) {
        const m = Math.max(1, alhaithamState.mirrors);
        effectiveHit = {
          ...effectiveHit,
          multiplier: 1.2096 * m,
          emMultiplier: 2.4192 * m,
          label: `光幕攻撃 [鏡${m}枚]`,
        };
      } else if (sh.hit.category === "burst") {
        // 爆発終了後に (3 - 消費鏡数) 枚を生成 (同一Q連撃の初回のみ判定)
        if (alhaithamState.mirrors > 0 || alhaithamState.nextDecayAt === Infinity) {
          const consumed = alhaithamState.mirrors;
          alhaithamState.mirrors = Math.max(0, 3 - consumed);
          alhaithamState.nextDecayAt = alhaithamState.mirrors > 0 ? sh.time + 6.0 : Infinity;
        }
      }
    }
    // エウルア 動的「光臨の剣(0〜30層)」蓄積＆7秒後爆発倍率計算
    if (eulaState && slotIdx === eulaState.slotIndex) {
      const ec = slots[slotIdx].constellation;
      if (sh.hit.label === "氷浪の光剣 初撃") {
        eulaState.activeUntil = sh.time + 7.5;
        eulaState.stacks = ec >= 6 ? 5 : 0;
      } else if (sh.hit.label.startsWith("光臨の剣")) {
        const st = Math.min(30, Math.round(eulaState.stacks));
        effectiveHit = {
          ...effectiveHit,
          multiplier: 7.2556 + st * 1.4824,
          label: `光臨の剣 [${st}層]`,
        };
        eulaState.stacks = 0;
        eulaState.activeUntil = -99;
      } else if (sh.time <= eulaState.activeUntil + 1e-6) {
        eulaState.stacks = Math.min(30, eulaState.stacks + (ec >= 6 ? 1.5 : 1));
      }
    }
    // 神里綾人 動的「浪閃(0〜4層 / C2:5層)」＆C2(3層以上HP+50%)
    if (ayatoState && slotIdx === ayatoState.slotIndex) {
      const ac = slots[slotIdx].constellation;
      const maxLayers = ac >= 2 ? 5 : 4;
      if (sh.hit.category === "skill") {
        ayatoState.eEndAt = sh.time + 6.5;
        ayatoState.namisen = Math.min(maxLayers, 2); // A1: 発動時2層相当
      } else if (sh.hit.category === "normal" && sh.time <= ayatoState.eEndAt + 1e-6) {
        ayatoState.namisen = Math.min(maxLayers, ayatoState.namisen + 1);
        if (ac >= 2 && ayatoState.namisen >= 3) {
          activeBuff.hpPct += 50;
        }
        const curHp = optimizedStats[slotIdx].hp * (ac >= 2 && ayatoState.namisen >= 3 ? 1.35 : 1.0);
        activeBuff.flatDmg ??= {};
        activeBuff.flatDmg.normal = (activeBuff.flatDmg.normal ?? 0) + curHp * 0.0111 * ayatoState.namisen;
      }
    }
    // 煙緋 動的「丹火の印(0〜3枚 / C6:4枚)」＆A1炎ダメ(+5%×消費枚数, 6s)
    if (yanfeiState && slotIdx === yanfeiState.slotIndex) {
      const yc = slots[slotIdx].constellation;
      const maxSeals = yc >= 6 ? 4 : 3;
      if (sh.hit.category === "normal") {
        yanfeiState.seals = Math.min(maxSeals, yanfeiState.seals + 1);
      } else if (sh.hit.category === "skill" || sh.hit.category === "burst") {
        yanfeiState.seals = maxSeals;
      } else if (sh.hit.category === "charged") {
        const used = yanfeiState.seals;
        yanfeiState.seals = 0;
        if (used > 0) {
          yanfeiState.a1Bonus = used * 5;
          yanfeiState.a1EndAt = sh.time + 6.0;
        }
        effectiveHit = {
          ...effectiveHit,
          label: `${effectiveHit.label} [印${used}消費]`,
        };
      }
      if (yanfeiState.a1Bonus > 0 && sh.time <= yanfeiState.a1EndAt + 1e-6) {
        activeBuff.dmgBonus.pyro = (activeBuff.dmgBonus.pyro ?? 0) + yanfeiState.a1Bonus;
      }
    }
    // ダニカ: 塵払いの心得(0〜100)・護衛の意思(待機中100→キャラチェン発動)・掃討の意思(出場中100・5回で錨破壊)・A4掃討層・Q掃討強化・C2〜C6
    if (danikaState) {
      const anchorActive = sh.time <= danikaState.anchorEndAt + 1e-6;
      const danikaAtk = optimizedStats[danikaState.slotIndex]?.atk ?? 2000;

      // チーム全体への C2祝歌(星電導実数加算) & C6(錨存在中・星電導15%向上 / 護衛の侍女中・出場キャラ星電導ダメ最大+40%)
      if (anchorActive && effectiveHit.stellarType === "conduct") {
        if (danikaState.cons >= 2 && danikaState.c2OdeStacks[slotIdx] > 0) {
          const isSweepSelf =
            slotIdx === danikaState.slotIndex && danikaState.maidMode === "sweep";
          if (isSweepSelf) {
            const use = Math.min(2, danikaState.c2OdeStacks[slotIdx]);
            danikaState.c2OdeStacks[slotIdx] -= use;
            activeBuff.flatDmg ??= {};
            activeBuff.flatDmg.stellarConduct =
              (activeBuff.flatDmg.stellarConduct ?? 0) + danikaAtk * (use >= 2 ? 5.0 : 2.5);
          } else {
            danikaState.c2OdeStacks[slotIdx] -= 1;
            activeBuff.flatDmg ??= {};
            activeBuff.flatDmg.stellarConduct =
              (activeBuff.flatDmg.stellarConduct ?? 0) + danikaAtk * 0.8;
          }
        }
        if (danikaState.cons >= 6) {
          effectiveHit = {
            ...effectiveHit,
            specialMult: (effectiveHit.specialMult ?? 1) * 1.15,
          };
          if (danikaState.maidMode === "guard" && slotIdx === realActiveSlot) {
            activeBuff.stellarConductDmgBonus += Math.min(40, (danikaAtk / 1000) * 10);
          }
        }
      }

      if (slotIdx === danikaState.slotIndex) {
        if (sh.hit.label === "塵を払う錨") {
          // 通常E: 雷の錨を起動（既に存在する場合は継続時間リセットされない: LUNABASE準拠）
          if (!anchorActive) {
            danikaState.anchorEndAt = sh.time + DANIKA_ANCHOR_DURATION;
            danikaState.dustInsight = 0;
            danikaState.maidMode = "none";
            danikaState.sweepCount = 0;
            danikaState.a4SweepLayers = 0;
            resetDanikaC2Ode();
          }
        } else if (sh.hit.label === "世祓いの儀 1段") {
          danikaState.qBuffEndAt = sh.time + 20.0;
          if (danikaState.maidMode === "sweep") {
            // 掃討の侍女中: Q発動で塵払いの心得を上限(100)まで獲得
            danikaState.dustInsight = 100;
          }
        } else if (sh.hit.label.startsWith("護衛の意思")) {
          if (sh.actionLabel === "護衛の意思(自動)") {
            // キャラチェンジ自動発動で既に心得消費・護衛の侍女移行済み
          } else if (
            (anchorActive &&
              danikaState.dustInsight >= 100 &&
              danikaState.maidMode !== "sweep") ||
            danikaState.c2InstantGuardReady
          ) {
            const viaC2 = danikaState.c2InstantGuardReady && !(anchorActive && danikaState.dustInsight >= 100);
            danikaState.c2InstantGuardReady = false;
            danikaState.dustInsight = 0;
            danikaState.maidMode = "guard";
            danikaState.anchorEndAt = sh.time + DANIKA_ANCHOR_DURATION;
            grantDanikaGuardShield(sh.time);
            resetDanikaC2Ode();
            effectiveHit = {
              ...effectiveHit,
              label: viaC2 ? "護衛の意思 (星電導/C2即時発動)" : "護衛の意思 (星電導/心得100消費)",
            };
          } else {
            const reason = !anchorActive
              ? "雷の錨未展開"
              : danikaState.maidMode === "sweep"
                ? "掃討の侍女中は発動不可"
                : `塵払いの心得不足(${danikaState.dustInsight}/100)`;
            warnings.push({
              time: Number(sh.time.toFixed(2)),
              slotIndex: slotIdx,
              message: `ダニカの護衛の意思(sE)は不発でした（${reason}）`,
            });
            effectiveHit = {
              ...effectiveHit,
              multiplier: 0,
              gauge: 0,
              stellarType: undefined,
              label: `護衛の意思 (不発: ${reason})`,
            };
          }
        } else if (sh.hit.label.startsWith("掃討の意思")) {
          const isOnField = realActiveSlot === danikaState.slotIndex;
          if (
            anchorActive &&
            isOnField &&
            danikaState.dustInsight >= 100 &&
            danikaState.maidMode !== "guard"
          ) {
            danikaState.dustInsight = 0;
            danikaState.maidMode = "sweep";
            danikaState.sweepCount += 1;
            danikaState.a4SweepLayers = Math.min(3, danikaState.a4SweepLayers + 1);
            if (danikaState.cons >= 4) {
              grantDanikaGuardShield(sh.time);
            }
            // Q強化効果（掃討の侍女中20s: 掃討の意思ダメ+70.27% / C1で+120%分アップ=+154.59%）
            if (sh.time <= danikaState.qBuffEndAt + 1e-6) {
              const qSweepBonus = danikaState.cons >= 1 ? 70.27 * 2.2 : 70.27;
              activeBuff.stellarConductDmgBonus += qSweepBonus;
            }
            // C6(掃討の侍女中): 攻撃力500毎にCR+2.5%(最大10%)・CD+25%(最大100%)
            if (danikaState.cons >= 6) {
              activeBuff.cr += Math.min(10, (danikaAtk / 500) * 2.5);
              activeBuff.cd += Math.min(100, (danikaAtk / 500) * 25);
            }
            if (danikaState.sweepCount >= 5) {
              // 5回発動で雷の錨は破壊され「掃討の侍女」状態終了
              danikaState.anchorEndAt = sh.time;
              danikaState.maidMode = "none";
              danikaState.sweepCount = 0;
              danikaState.a4SweepLayers = 0;
              effectiveHit = {
                ...effectiveHit,
                label: "掃討の意思 (星電導/5回目・雷の錨破壊)",
              };
            } else {
              const skipStages = Math.min(3, danikaState.sweepCount);
              effectiveHit = {
                ...effectiveHit,
                label: `掃討の意思 (星電導/${danikaState.sweepCount}回目・通常${skipStages}段スキップ)`,
              };
            }
          } else {
            const reason = !anchorActive
              ? "雷の錨未展開"
              : !isOnField
                ? "待機中は発動不可"
                : danikaState.maidMode === "guard"
                  ? "護衛の侍女中は発動不可"
                  : `塵払いの心得不足(${danikaState.dustInsight}/100)`;
            warnings.push({
              time: Number(sh.time.toFixed(2)),
              slotIndex: slotIdx,
              message: `ダニカの掃討の意思は不発でした（${reason}）`,
            });
            effectiveHit = {
              ...effectiveHit,
              multiplier: 0,
              gauge: 0,
              stellarType: undefined,
              label: `掃討の意思 (不発: ${reason})`,
            };
          }
        } else if (sh.hit.label === "雷の錨 追加攻撃") {
          if (!anchorActive) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: 0,
              gauge: 0,
              label: "雷の錨 追加攻撃 (錨終了)",
            };
          }
        } else if (sh.hit.category === "normal") {
          if (anchorActive && realActiveSlot === danikaState.slotIndex) {
            // 掃討の侍女状態中: 発動回数分だけ通常攻撃の段をスキップ（最大1〜3段スキップ）
            if (danikaState.maidMode === "sweep" && danikaState.sweepCount > 0) {
              const m = sh.hit.label.match(/N(\d)/);
              if (m) {
                const baseStageIdx = Math.max(0, Math.min(3, Number(m[1]) - 1));
                const skip = Math.min(3, danikaState.sweepCount);
                const shiftedIdx = Math.min(3, baseStageIdx + skip);
                if (shiftedIdx !== baseStageIdx) {
                  effectiveHit = {
                    ...effectiveHit,
                    multiplier: DANIKA_NA_MULTS[shiftedIdx],
                    label: `雷の錨 N${shiftedIdx + 1} (${skip}段スキップ)`,
                  };
                }
              }
            }
            // 出場中・雷の錨による通常攻撃命中: 各段1回のみ心得+25 (+A4掃討層×25、護衛の侍女中は不可)
            if (
              danikaState.maidMode !== "guard" &&
              sh.time >= danikaState.lastNormalGainAt + 0.18 - 1e-6
            ) {
              const gain = 25 + danikaState.a4SweepLayers * 25;
              danikaState.dustInsight = Math.min(100, danikaState.dustInsight + gain);
              danikaState.lastNormalGainAt = sh.time;
            }
          } else if (!anchorActive) {
            // 雷の錨未展開時は物理通常攻撃扱い
            effectiveHit = {
              ...effectiveHit,
              element: "physical",
              gauge: 0,
            };
          }
        }

        // C3(爆発Lv+3: ×1.18) / C5(スキルLv+3: ×1.18)
        if (danikaState.cons >= 3 && effectiveHit.label.startsWith("世祓いの儀")) {
          effectiveHit = {
            ...effectiveHit,
            multiplier: effectiveHit.multiplier * 1.18,
          };
        }
        if (
          danikaState.cons >= 5 &&
          (effectiveHit.label === "塵を払う錨" ||
            effectiveHit.label.startsWith("護衛の意思") ||
            effectiveHit.label.startsWith("掃討の意思") ||
            effectiveHit.label.startsWith("雷の錨"))
        ) {
          effectiveHit = {
            ...effectiveHit,
            multiplier: effectiveHit.multiplier * 1.18,
          };
        }
      } else if (
        anchorActive &&
        realActiveSlot !== danikaState.slotIndex &&
        slotIdx === realActiveSlot &&
        danikaState.maidMode !== "sweep" &&
        effectiveHit.multiplier > 0 &&
        (effectiveHit.element === "electro" || effectiveHit.element === "cryo") &&
        sh.time >= danikaState.lastOffFieldGainAt + 0.1 - 1e-6
      ) {
        // ダニカ待機中: フィールド上の味方の雷/氷攻撃命中で塵払いの心得+50 (0.1s ICD)
        danikaState.dustInsight = Math.min(100, danikaState.dustInsight + 50);
        danikaState.lastOffFieldGainAt = sh.time;
      }
    }
    // サンドローネ・アナスターシャ・オデット: 星電導・星拡散の両方対応 (星電導なし＆星拡散あり時は星拡散モード・倍率1.5倍へ自動切替)
    if (
      (char.id === "sandrone" || char.id === "anastasia" || char.id === "odette") &&
      effectiveHit.stellarType === "conduct" &&
      !hasStellarConduct &&
      hasStellarSwirl
    ) {
      effectiveHit = {
        ...effectiveHit,
        category: "stellarSwirl",
        stellarType: "swirl",
        multiplier: effectiveHit.multiplier * 1.5,
        label: effectiveHit.label.replace("星電導", "星拡散"),
      };
    }
    // アナスターシャ: 加護・慈愛Q聖冠追撃(+20.16%/+30.24%)・封印解除(星反応+2pt)・A4(星拡散係数+10%)・C2/C3/C5/C6
    if (anastasiaState) {
      // チーム全体の星反応ヒット時: 封印解除+2pt ＆ A4(星拡散+10%) ＆ C2(+5%)/C6(+10% or 本人+20%) 向上
      const isStellarHit =
        effectiveHit.stellarType === "conduct" || effectiveHit.stellarType === "swirl";
      if (isStellarHit) {
        if (anastasiaState.sealed) {
          consumeAnastasiaUnsealPoints(2, sh.time);
        }
        // A4: 星拡散反応の基礎反応係数+10%
        if (effectiveHit.stellarType === "swirl") {
          effectiveHit = {
            ...effectiveHit,
            specialMult: (effectiveHit.specialMult ?? 1) * 1.1,
          };
        }
        // C2(+5%) + C6(慈愛:全員+10% / 栄光:本人のみ+20%) 向上（独立乗算）
        let elevation = 0;
        if (anastasiaState.cons >= 2) elevation += 0.05;
        if (anastasiaState.cons >= 6) {
          if (anastasiaState.blessing === "honor") {
            if (slotIdx === anastasiaState.slotIndex) elevation += 0.2;
          } else {
            elevation += 0.1;
          }
        }
        if (elevation > 0) {
          effectiveHit = {
            ...effectiveHit,
            specialMult: (effectiveHit.specialMult ?? 1) * (1 + elevation),
          };
        }
      }

      if (slotIdx === anastasiaState.slotIndex) {
        const lbl = effectiveHit.label;
        if (lbl === "極星の聖裁") {
          anastasiaState.blessing = "love";
          if (anastasiaState.cons >= 6 && sh.time >= anastasiaState.c6NextAt - 1e-6) {
            anastasiaState.c6LoveReady = true;
            anastasiaState.c6NextAt = sh.time + 15.0;
          }
        } else if (lbl === "極星の聖裁 (長押し)") {
          anastasiaState.blessing = "honor";
          if (anastasiaState.cons >= 2) {
            anastasiaState.c2HonorEndAt = sh.time + 15.0;
          }
        } else if (lbl.startsWith("明けゆく極夜")) {
          anastasiaState.blessing = "honor";
          anastasiaState.honorSealCdEndAt = sh.time + 16.0;
        } else if (lbl === "新世界へ 初撃") {
          anastasiaState.blessing = "love";
          anastasiaState.burstLoveEndAt = sh.time + 20.0;
          anastasiaState.burstLoveToSeal = true;
        } else if (lbl.startsWith("蒼星の聖冠 (星")) {
          // 慈愛Q継続中は蒼星の聖冠に追加星電導(+20.16%) / 星拡散(+30.24%) を加算
          if (sh.time <= anastasiaState.burstLoveEndAt + 1e-6) {
            const extra = effectiveHit.stellarType === "swirl" ? 0.3024 : 0.2016;
            const c3Mult = anastasiaState.cons >= 3 ? 1.18 : 1.0;
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier + extra * c3Mult,
              label: `${lbl}+Q追撃`,
            };
          }
        }

        // C6(栄光): 殲滅3段(C6)発動時は味方全員4名分のA1/C1/C4バフ(CD/氷ATK%/非氷EM)を本人に全合算
        if (anastasiaState.cons >= 6 && lbl.startsWith("殲滅3段 (C6")) {
          const c4 = 1.3;
          const hasSealCd = sh.time <= anastasiaState.honorSealCdEndAt + 1e-6;
          if (!hasSealCd) {
            for (let oi = 0; oi < chars.length; oi++) {
              if (oi === anastasiaState.slotIndex) continue;
              activeBuff.cd += 12 * c4;
              if (chars[oi].element === "cryo") {
                activeBuff.atkPct += 15 * c4;
              } else {
                activeBuff.em += 60 * c4;
              }
            }
          }
        }

        // C2(栄光): 15s間、通常攻撃・明けゆく極夜・殲滅が本来の130%ダメージ
        if (
          anastasiaState.cons >= 2 &&
          sh.time <= anastasiaState.c2HonorEndAt + 1e-6 &&
          (lbl.startsWith("栄光N") || lbl.startsWith("明けゆく極夜") || lbl.startsWith("殲滅"))
        ) {
          effectiveHit = {
            ...effectiveHit,
            specialMult: (effectiveHit.specialMult ?? 1) * 1.3,
          };
        }

        // C3(爆発Lv+3: ×1.18) / C5(スキルLv+3: ×1.18)
        if (
          anastasiaState.cons >= 3 &&
          (lbl.startsWith("新世界へ") ||
            lbl.startsWith("明けゆく極夜") ||
            lbl.startsWith("蒼星の聖勅・凱旋") ||
            lbl.startsWith("殲滅"))
        ) {
          effectiveHit = {
            ...effectiveHit,
            multiplier: effectiveHit.multiplier * 1.18,
          };
        }
        if (
          anastasiaState.cons >= 5 &&
          (lbl.startsWith("極星の聖裁") ||
            lbl.startsWith("蒼星の聖冠") ||
            lbl.startsWith("栄光N"))
        ) {
          effectiveHit = {
            ...effectiveHit,
            multiplier: effectiveHit.multiplier * 1.18,
          };
        }
      }
    }
    // ヴェスナ: 風巡りの臨戦・A1粛正(最大6層)・C1(星拡散+20%＆Lv3 4回目)・C2(即6層＆攻撃+40%)・C3/C5・C6(飛翔の剣・変＆星拡散20%向上)
    if (vesnaState && slotIdx === vesnaState.slotIndex) {
      const lbl = effectiveHit.label;
      if (lbl === "勝利の術") {
        vesnaState.modeEndAt = sh.time + 15.0;
        vesnaState.lv3CountInMode = 0;
        vesnaState.c1BonusQueuedInMode = false;
        vesnaState.purgationStacks = vesnaState.cons >= 2 ? 6 : 0;
      }
      const inMode = sh.time <= vesnaState.modeEndAt + 1e-6;
      if (inMode) {
        if (vesnaState.cons >= 1) {
          activeBuff.stellarSwirlDmgBonus += 20;
        }
        if (vesnaState.cons >= 2 && vesnaState.purgationStacks >= 6) {
          activeBuff.atkPct += 40;
        }
      }
      // A1粛正(C2は常時6層=1.6x, C0/C1はコンボ固定倍率を維持しつつC2上振れを正確に反映)
      if (
        vesnaState.cons >= 2 &&
        inMode &&
        effectiveHit.stellarType === "swirl" &&
        (effectiveHit.specialMult ?? 1) < 1.6
      ) {
        effectiveHit = {
          ...effectiveHit,
          specialMult: 1.6,
        };
      }
      // C1(4回目Lv3追撃) & C6(飛翔の剣・変: 風150% + 霊剣星拡散200%)
      if (lbl === "風翔剣Lv3終撃 (星拡散)") {
        vesnaState.lv3CountInMode += 1;
        if (vesnaState.cons >= 6) {
          const rotIndex = getRotIdxByTime(sh.time);
          const multA1 = vesnaState.cons >= 2 ? 1.6 : 1.5;
          enqueueInjectedHit({
            time: sh.time + 0.18,
            rotationIndex: rotIndex,
            slotIndex: vesnaState.slotIndex,
            activeSlot: vesnaState.slotIndex,
            actionLabel: "飛翔の剣・変(C6)",
            hit: {
              offset: 0,
              label: "飛翔の剣・変 C6 (風)",
              category: "skill",
              element: "anemo",
              scaleStat: "atk",
              multiplier: 1.5,
              gauge: 1,
              icdGroup: "none",
            },
          });
          enqueueInjectedHit({
            time: sh.time + 0.25,
            rotationIndex: rotIndex,
            slotIndex: vesnaState.slotIndex,
            activeSlot: vesnaState.slotIndex,
            actionLabel: "飛翔の剣・変(C6)",
            hit: {
              offset: 0,
              label: "飛翔の剣・変 C6 霊剣 (星拡散)",
              category: "stellarSwirl",
              element: "anemo",
              scaleStat: "atk",
              multiplier: 2.0,
              specialMult: multA1,
              gauge: 0,
              icdGroup: "none",
              stellarType: "swirl",
            },
          });
        }
        if (vesnaState.cons >= 1 && vesnaState.lv3CountInMode === 3 && !vesnaState.c1BonusQueuedInMode) {
          vesnaState.c1BonusQueuedInMode = true;
          const rotIndex = getRotIdxByTime(sh.time);
          const multA1 = vesnaState.cons >= 2 ? 1.6 : 1.55;
          for (let k = 0; k < 4; k++) {
            enqueueInjectedHit({
              time: sh.time + 0.35 + k * 0.14,
              rotationIndex: rotIndex,
              slotIndex: vesnaState.slotIndex,
              activeSlot: vesnaState.slotIndex,
              actionLabel: "C1追加Lv3",
              hit: {
                offset: 0,
                label: "風翔剣Lv3連撃 C1 (星拡散)",
                category: "stellarSwirl",
                element: "anemo",
                scaleStat: "atk",
                multiplier: 0.8064,
                specialMult: multA1,
                gauge: 0,
                icdGroup: "vesna-e",
                stellarType: "swirl",
              },
            });
          }
          enqueueInjectedHit({
            time: sh.time + 0.95,
            rotationIndex: rotIndex,
            slotIndex: vesnaState.slotIndex,
            activeSlot: vesnaState.slotIndex,
            actionLabel: "C1追加Lv3",
            hit: {
              offset: 0,
              label: "風翔剣Lv3終撃 (星拡散)",
              category: "stellarSwirl",
              element: "anemo",
              scaleStat: "atk",
              multiplier: 2.8224,
              specialMult: multA1,
              gauge: 0,
              icdGroup: "none",
              stellarType: "swirl",
            },
          });
        }
      }
      // C6: ヴェスナの星拡散反応ダメージ20%向上（独立乗算）
      if (vesnaState.cons >= 6 && effectiveHit.stellarType === "swirl") {
        effectiveHit = {
          ...effectiveHit,
          specialMult: (effectiveHit.specialMult ?? 1) * 1.2,
        };
      }
      // C3(スキルLv+3: ×1.18) / C5(爆発Lv+3: ×1.18)
      if (
        vesnaState.cons >= 3 &&
        (lbl === "勝利の術" || lbl.startsWith("風翔剣") || lbl === "羽根追撃")
      ) {
        effectiveHit = {
          ...effectiveHit,
          multiplier: effectiveHit.multiplier * 1.18,
        };
      }
      if (vesnaState.cons >= 5 && lbl === "爆発 (星拡散)") {
        effectiveHit = {
          ...effectiveHit,
          multiplier: effectiveHit.multiplier * 1.18,
        };
      }
    }
    // ヴォジャニーツァ: 悠久の歌(16s/C2:25s)・A4メロディ25層/コーラス10層・Q悠久の歌ボーナス・C2デュエット・C3/C4/C5/C6
    if (vodyanitsaState) {
      const vCons = vodyanitsaState.cons;
      if (slotIdx === vodyanitsaState.slotIndex) {
        if (effectiveHit.label === "スキル初撃") {
          vodyanitsaState.songEndAt = sh.time + (vCons >= 2 ? 25.0 : 16.0);
          vodyanitsaState.a4EndAt = sh.time + 30.0;
          vodyanitsaState.melodyStacks = 25;
          vodyanitsaState.chorusStacks = 10;
          if (vCons >= 4) {
            vodyanitsaState.c4HpStacks = 3; // 悠久の歌1.5s毎回復により速やかに3層(+60%HP)到達
          }
        } else if (effectiveHit.label === "春を呼ぶ角笛") {
          if (vCons >= 2) {
            vodyanitsaState.duetEndAt = sh.time + 5.0;
          }
        } else if (effectiveHit.label === "共に沈みゆくコーダ") {
          if (sh.time <= vodyanitsaState.songEndAt + 1e-6) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier + 0.864,
              label: "共に沈みゆくコーダ (悠久の歌+86.4%HP)",
            };
          }
        }
        if (vCons >= 4 && vodyanitsaState.c4HpStacks > 0 && sh.time <= vodyanitsaState.songEndAt + 1e-6) {
          activeBuff.hpPct += vodyanitsaState.c4HpStacks * 20;
        }
        // C3(スキルLv+3: ×1.18) / C5(爆発Lv+3: ×1.18)
        if (vCons >= 3 && (effectiveHit.label === "スキル初撃" || effectiveHit.label === "春を呼ぶ角笛")) {
          effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.18 };
        }
        if (vCons >= 5 && effectiveHit.label.startsWith("共に沈みゆくコーダ")) {
          effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.18 };
        }
      }

      const songActive = sh.time <= vodyanitsaState.songEndAt + 1e-6;
      const a4Active = sh.time <= vodyanitsaState.a4EndAt + 1e-6;
      const vBaseStats = optimizedStats[vodyanitsaState.slotIndex];
      const vEffHp =
        vBaseStats.hp +
        (vCons >= 4 && songActive ? vBaseStats.baseHp * 0.2 * vodyanitsaState.c4HpStacks : 0);

      // A4 メロディ(出場25層) / コーラス(待機10層): 星拡散編成時は星拡散ダメのみ消費(+260/1000HP 最大6500)、非星拡散時は水/氷ダメで消費(+140/1000HP 最大3500)
      if (a4Active && effectiveHit.multiplier > 0) {
        const isOnFieldActor = slotIdx === realActiveSlot;
        const canConsume = isOnFieldActor
          ? vodyanitsaState.melodyStacks > 0
          : vodyanitsaState.chorusStacks > 0;
        if (canConsume) {
          if (hasStellarSwirl) {
            if (effectiveHit.stellarType === "swirl") {
              if (isOnFieldActor) vodyanitsaState.melodyStacks -= 1;
              else vodyanitsaState.chorusStacks -= 1;
              const flatSSw = Math.max(0, Math.min(6500, ((vEffHp - 40000) * 260) / 1000));
              activeBuff.flatDmg ??= {};
              activeBuff.flatDmg.stellarSwirl = (activeBuff.flatDmg.stellarSwirl ?? 0) + flatSSw;
            }
          } else if (effectiveHit.element === "hydro" || effectiveHit.element === "cryo") {
            if (isOnFieldActor) vodyanitsaState.melodyStacks -= 1;
            else vodyanitsaState.chorusStacks -= 1;
            const flat = Math.max(0, Math.min(3500, ((vEffHp - 40000) * 140) / 1000));
            activeBuff.flatDmg ??= {};
            activeBuff.flatDmg[effectiveHit.element] =
              (activeBuff.flatDmg[effectiveHit.element] ?? 0) + flat;
          }
        }
      }

      // C2「黒と白のデュエット」(C2は出場キャラのみ / C6は全員): 星拡散時 星拡散CD+60% / 非星拡散時 水・氷CD+50%
      if (
        vCons >= 2 &&
        (sh.time <= vodyanitsaState.duetEndAt + 1e-6 || songActive) &&
        (vCons >= 6 || slotIdx === realActiveSlot)
      ) {
        if (hasStellarSwirl) {
          activeBuff.stellarCdBonus += 60;
        } else if (effectiveHit.element === "hydro" || effectiveHit.element === "cryo") {
          activeBuff.cd += 50;
        }
      }

      // C6: 悠久の歌継続中、チーム全員の星拡散反応ダメージ25%向上（独立乗算）
      if (vCons >= 6 && songActive && effectiveHit.stellarType === "swirl") {
        effectiveHit = {
          ...effectiveHit,
          specialMult: (effectiveHit.specialMult ?? 1) * 1.25,
        };
      }
    }
    // サンドローネ: C2(冷却ビームCD+40%+20%×層)・C3/C5・C4(星反応命中で共振砲連携CT4s)・C6(3回目ビームで集束×4＆星反応20%向上)
    if (sandroneState && slotIdx === sandroneState.slotIndex) {
      const sCons = sandroneState.cons;
      const lbl = effectiveHit.label;
      const isSwirlMode = !hasStellarConduct && hasStellarSwirl;
      if (lbl.startsWith("冷却ビーム")) {
        if (sh.time - sandroneState.lastBeamAt > 1.8) {
          sandroneState.beamShotInCast = 0;
        }
        sandroneState.beamShotInCast += 1;
        sandroneState.lastBeamAt = sh.time;
        if (sCons >= 2) {
          const extraLayers = Math.min(3, sandroneState.beamShotInCast - 1);
          activeBuff.stellarCdBonus += 40 + extraLayers * 20;
        }
        // C6: 3回目の冷却ビーム発射時、集束型冷却ビーム4段追加（星電導80% / 星拡散120%）
        if (sCons >= 6 && sandroneState.beamShotInCast === 3) {
          const rotIndex = getRotIdxByTime(sh.time);
          for (let k = 0; k < 4; k++) {
            enqueueInjectedHit({
              time: sh.time + 0.12 + k * 0.12,
              rotationIndex: rotIndex,
              slotIndex: sandroneState.slotIndex,
              activeSlot: sandroneState.slotIndex,
              actionLabel: "C6集束ビーム",
              hit: {
                offset: 0,
                label: `集束型冷却ビーム C6 (${isSwirlMode ? "星拡散" : "星電導"})`,
                category: isSwirlMode ? "stellarSwirl" : "stellarConduct",
                element: "cryo",
                scaleStat: "atk",
                multiplier: isSwirlMode ? 1.2 : 0.8,
                gauge: 0,
                icdGroup: "none",
                stellarType: isSwirlMode ? "swirl" : "conduct",
              },
            });
          }
        }
      }
      // C4: サンドローネの星反応ダメ命中時、プリズム共振砲連携(星電導125% / 星拡散187.5%、CT4s)
      if (
        sCons >= 4 &&
        (effectiveHit.stellarType === "conduct" || effectiveHit.stellarType === "swirl") &&
        !lbl.includes("C4") &&
        sh.time >= sandroneState.c4NextAt - 1e-6
      ) {
        sandroneState.c4NextAt = sh.time + 4.0;
        enqueueInjectedHit({
          time: sh.time + 0.08,
          rotationIndex: getRotIdxByTime(sh.time),
          slotIndex: sandroneState.slotIndex,
          activeSlot: getActiveSlotAt(sh.time + 0.08),
          actionLabel: "C4共振砲",
          hit: {
            offset: 0,
            label: `プリズム共振砲 C4 (${isSwirlMode ? "星拡散" : "星電導"})`,
            category: isSwirlMode ? "stellarSwirl" : "stellarConduct",
            element: "cryo",
            scaleStat: "atk",
            multiplier: isSwirlMode ? 1.875 : 1.25,
            gauge: 0,
            icdGroup: "none",
            stellarType: isSwirlMode ? "swirl" : "conduct",
          },
        });
      }
      // C6: サンドローネの全星反応ダメージ20%向上（独立乗算）
      if (sCons >= 6 && (effectiveHit.stellarType === "conduct" || effectiveHit.stellarType === "swirl")) {
        effectiveHit = {
          ...effectiveHit,
          specialMult: (effectiveHit.specialMult ?? 1) * 1.2,
        };
      }
      // C3(通常・重撃Lv+3: ×1.18) / C5(爆発Lv+3: ×1.18)
      if (
        sCons >= 3 &&
        (effectiveHit.category === "normal" ||
          effectiveHit.category === "charged" ||
          lbl.startsWith("冷却ビーム"))
      ) {
        effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.18 };
      }
      if (sCons >= 5 && (lbl === "爆発砲撃" || lbl.startsWith("爆発光線"))) {
        effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.18 };
      }
    }
    // オデット: 独舞者・A4実ATK連動(最大1.3x)・C1(払暁追加300%/450%)・C3/C5・C4(星反応追撃CT3.5s)・C6(全員+25%/本人+45%向上)
    if (odetteState) {
      const oCons = odetteState.cons;
      const isSwirlMode = !hasStellarConduct && hasStellarSwirl;
      if (slotIdx === odetteState.slotIndex) {
        const lbl = effectiveHit.label;
        if (lbl === "元素スキル" || lbl === "元素爆発 斬撃") {
          odetteState.doubleEndAt = sh.time + 20.0;
        }
        // A4: 実攻撃力(バフ込み)で星反応独立乗算を正確計算 (1000超過分×1.5%/100ATK, 最大1.3x)
        if (effectiveHit.stellarType === "conduct" || effectiveHit.stellarType === "swirl") {
          const effAtk = stats.baseAtk * (1 + (stats.atk / stats.baseAtk - 1) + activeBuff.atkPct / 100) + activeBuff.atkFlat;
          const realA4 = 1 + Math.min(0.3, (Math.max(0, effAtk - 1000) / 100) * 0.015);
          effectiveHit = {
            ...effectiveHit,
            specialMult: realA4,
          };
        }
        // C1: 払暁のコーダ終了時、星電導300% / 星拡散450% の追加範囲ダメージ
        if (oCons >= 1 && lbl.startsWith("払暁のコーダ (星")) {
          enqueueInjectedHit({
            time: sh.time + 0.12,
            rotationIndex: getRotIdxByTime(sh.time),
            slotIndex: odetteState.slotIndex,
            activeSlot: getActiveSlotAt(sh.time + 0.12),
            actionLabel: "C1払暁追撃",
            hit: {
              offset: 0,
              label: `払暁のコーダ追加 C1 (${isSwirlMode ? "星拡散" : "星電導"})`,
              category: isSwirlMode ? "stellarSwirl" : "stellarConduct",
              element: "cryo",
              scaleStat: "atk",
              multiplier: isSwirlMode ? 4.5 : 3.0,
              gauge: 0,
              icdGroup: "none",
              stellarType: isSwirlMode ? "swirl" : "conduct",
            },
          });
        }
        // C3(スキルLv+3: ×1.18) / C5(爆発Lv+3: ×1.18)
        if (
          oCons >= 3 &&
          (lbl === "元素スキル" ||
            lbl.startsWith("払暁のコーダ") && !lbl.includes("C1") ||
            lbl.startsWith("ブルーム攻撃") ||
            lbl.startsWith("ウィング攻撃"))
        ) {
          effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.18 };
        }
        if (oCons >= 5 && lbl.startsWith("元素爆発")) {
          effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.18 };
        }
      }

      const doubleActive = sh.time <= odetteState.doubleEndAt + 1e-6;
      const isStellarHit =
        effectiveHit.stellarType === "conduct" || effectiveHit.stellarType === "swirl";

      // C4: チームキャラの星反応ダメ命中でオデット追加攻撃(星電導66% / 星拡散99%、CT3.5s)
      if (
        oCons >= 4 &&
        isStellarHit &&
        !effectiveHit.label.includes("C4") &&
        sh.time >= odetteState.c4NextAt - 1e-6
      ) {
        odetteState.c4NextAt = sh.time + 3.5;
        enqueueInjectedHit({
          time: sh.time + 0.1,
          rotationIndex: getRotIdxByTime(sh.time),
          slotIndex: odetteState.slotIndex,
          activeSlot: getActiveSlotAt(sh.time + 0.1),
          actionLabel: "C4星追撃",
          hit: {
            offset: 0,
            label: `雪鳥の追撃 C4 (${isSwirlMode ? "星拡散" : "星電導"})`,
            category: isSwirlMode ? "stellarSwirl" : "stellarConduct",
            element: "cryo",
            scaleStat: "atk",
            multiplier: isSwirlMode ? 0.99 : 0.66,
            gauge: 0,
            icdGroup: "none",
            stellarType: isSwirlMode ? "swirl" : "conduct",
          },
        });
      }

      // C6: 春の華影響下のキャラ星反応ダメ+25%向上、オデット本人はさらに+20%向上(計+45%向上)
      if (oCons >= 6 && doubleActive && isStellarHit) {
        const elev = slotIdx === odetteState.slotIndex ? 1.45 : 1.25;
        effectiveHit = {
          ...effectiveHit,
          specialMult: (effectiveHit.specialMult ?? 1) * elev,
        };
      }
    }
    // ローエン: C1(闘争心上限300%→1.4xから2.2xへ強化)・C2(破邪の刃500%氷, CT4s)・C3/C5・C6(CD+175%＆追加魂を穿つ痛み)
    if (lohenState && slotIdx === lohenState.slotIndex) {
      const lCons = lohenState.cons;
      const lbl = effectiveHit.label;
      const isSoulPain = lbl.startsWith("魂を穿つ痛み");
      const isBurst = lbl === "制裁の刻";

      // C1: 闘争心上限300% (100×0.4%=+40% -> 300×0.4%=+120% -> 2.2/1.4倍)
      if (lCons >= 1 && (isSoulPain || isBurst)) {
        effectiveHit = {
          ...effectiveHit,
          specialMult: (effectiveHit.specialMult ?? 1) * (2.2 / 1.4),
        };
      }
      // C2: 魂を穿つ痛み or Q後に4s間「破邪の刃」準備 → 次の通常/重撃で500%氷範囲ダメ(CT4s)
      if (lCons >= 2) {
        if ((isSoulPain || isBurst) && sh.time >= lohenState.c2NextAt - 1e-6) {
          lohenState.c2ReadyEndAt = sh.time + 4.0;
        } else if (
          (effectiveHit.category === "normal" || effectiveHit.category === "charged") &&
          sh.time <= lohenState.c2ReadyEndAt + 1e-6 &&
          sh.time >= lohenState.c2NextAt - 1e-6
        ) {
          lohenState.c2ReadyEndAt = -99;
          lohenState.c2NextAt = sh.time + 4.0;
          enqueueInjectedHit({
            time: sh.time + 0.05,
            rotationIndex: getRotIdxByTime(sh.time),
            slotIndex: lohenState.slotIndex,
            activeSlot: lohenState.slotIndex,
            actionLabel: "C2破邪の刃",
            hit: {
              offset: 0,
              label: "破邪の刃 C2",
              category: "skill",
              element: "cryo",
              scaleStat: "atk",
              multiplier: 5.0,
              gauge: 1,
              icdGroup: "none",
            },
          });
        }
      }
      // C6: 魂を穿つ痛み・Qの会心ダメ+175% ＆ 7s毎に追撃の魂を穿つ痛み(+4hit)
      if (lCons >= 6 && (isSoulPain || isBurst)) {
        activeBuff.cd += 175;
        if (isSoulPain && !lbl.includes("C6") && sh.time >= lohenState.c6ExtraNextAt - 1e-6) {
          lohenState.c6ExtraNextAt = sh.time + 7.0;
          const rotIndex = getRotIdxByTime(sh.time);
          for (let k = 0; k < 4; k++) {
            enqueueInjectedHit({
              time: sh.time + 0.65 + k * 0.12,
              rotationIndex: rotIndex,
              slotIndex: lohenState.slotIndex,
              activeSlot: lohenState.slotIndex,
              actionLabel: "C6追加sE",
              hit: {
                offset: 0,
                label: "魂を穿つ痛み C6",
                category: "skill",
                element: "cryo",
                scaleStat: "atk",
                multiplier: 1.596,
                gauge: 1,
                icdGroup: "lohen-e",
              },
            });
          }
        }
      }
      // C3(スキルLv+3: ×1.18) / C5(爆発Lv+3: ×1.18)
      if (
        lCons >= 3 &&
        (lbl === "掟破りの奇兵" ||
          lbl.startsWith("氷刃") ||
          lbl.startsWith("奇策") ||
          isSoulPain)
      ) {
        effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.18 };
      }
      if (lCons >= 5 && isBurst) {
        effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.18 };
      }
    }
    // ニコ: 魔導秘儀(ミステリウムの影+300%ニコATK)・C1(ミステリウムの影・合性600%, CT6s)・C3/C5・C4(各キャラ8回×70%ニコATK)
    if (nicoleState) {
      const nCons = nicoleState.cons;
      const nicoleAtk = optimizedStats[nicoleState.slotIndex]?.atk ?? 2500;
      if (slotIdx === nicoleState.slotIndex) {
        if (effectiveHit.label === "ニコ E") {
          nicoleState.eEndAt = sh.time + 20.0;
          if (nCons >= 4) {
            for (let i = 0; i < nicoleState.c4Charges.length; i++) {
              nicoleState.c4Charges[i] = 8;
            }
          }
        } else if (effectiveHit.label === "ニコ投影" && nicoleState.hasHexerei) {
          // 魔導秘儀: 魔導キャラ2名以上でミステリウムの影がニコの攻撃力300%分アップ
          activeBuff.flatDmg ??= {};
          activeBuff.flatDmg.burst = (activeBuff.flatDmg.burst ?? 0) + nicoleAtk * 3.0;
        }
        // C3(スキルLv+3: ×1.18) / C5(爆発Lv+3: ×1.18)
        if (nCons >= 3 && effectiveHit.label === "ニコ E") {
          effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.18 };
        }
        if (nCons >= 5 && (effectiveHit.label === "ニコ Q初撃" || effectiveHit.label === "ニコ投影")) {
          effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.18 };
        }
      }
      // C1: 出場キャラの攻撃命中時、6秒毎に出場キャラ攻撃力600%・対応元素範囲ダメージ
      if (
        nCons >= 1 &&
        slotIdx === realActiveSlot &&
        effectiveHit.multiplier > 0 &&
        !effectiveHit.label.includes("ミステリウムの影・合性") &&
        sh.time >= nicoleState.c1NextAt - 1e-6
      ) {
        nicoleState.c1NextAt = sh.time + 6.0;
        enqueueInjectedHit({
          time: sh.time + 0.08,
          rotationIndex: getRotIdxByTime(sh.time),
          slotIndex: realActiveSlot,
          activeSlot: realActiveSlot,
          actionLabel: "ニコC1合性",
          hit: {
            offset: 0,
            label: "ミステリウムの影・合性 C1",
            category: "burst",
            element: chars[realActiveSlot].element,
            scaleStat: "atk",
            multiplier: 6.0,
            gauge: 0,
            icdGroup: "none",
          },
        });
      }
      // C4: 「導きの加護」各キャラ最大8ヒットまでニコ攻撃力70%分の実数加算
      if (
        nCons >= 4 &&
        sh.time <= nicoleState.eEndAt + 1e-6 &&
        nicoleState.c4Charges[slotIdx] > 0 &&
        effectiveHit.multiplier > 0 &&
        (effectiveHit.category === "normal" ||
          effectiveHit.category === "charged" ||
          effectiveHit.category === "plunge" ||
          effectiveHit.category === "skill" ||
          effectiveHit.category === "burst")
      ) {
        nicoleState.c4Charges[slotIdx] -= 1;
        activeBuff.flatDmg ??= {};
        activeBuff.flatDmg.all = (activeBuff.flatDmg.all ?? 0) + nicoleAtk * 0.7;
      }
    }
    // リンネア: C1文献調査(最大18層)・C2(100万トンCD+150%)・C3(スキルLv+3)・C6(即18層・150%効果・満照時月結晶25%向上)
    if (linneaState) {
      const lCons = linneaState.cons;
      const lDef = optimizedStats[linneaState.slotIndex]?.def ?? 2500;
      if (slotIdx === linneaState.slotIndex) {
        const lbl = effectiveHit.label;
        if (lbl === "ルミ召喚" || lbl.startsWith("ルミの100万トンハンマー")) {
          if (lCons >= 1) {
            linneaState.stacks = lCons >= 6 ? 18 : Math.min(18, linneaState.stacks + 6);
            linneaState.stacksEndAt = sh.time + 10.0;
          }
        }
        if (lCons >= 2 && lbl.startsWith("ルミの100万トンハンマー")) {
          activeBuff.cd += 150;
        }
        if (
          lCons >= 3 &&
          (lbl.startsWith("ルミのポコポコハンマー") ||
            lbl.startsWith("ルミのパワーハンマー") ||
            lbl.startsWith("ルミの100万トンハンマー"))
        ) {
          effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.18 };
        }
      }
      // チーム全体の月結晶ダメ: C1文献調査消費 & C6満照25%向上
      if (effectiveHit.lunarType === "crystallize" && effectiveHit.multiplier > 0) {
        if (lCons >= 1 && linneaState.stacks > 0 && sh.time <= linneaState.stacksEndAt + 1e-6) {
          const isMillion = slotIdx === linneaState.slotIndex && effectiveHit.label.startsWith("ルミの100万トンハンマー");
          const c6Mult = lCons >= 6 ? 1.5 : 1.0;
          const consumeFactor = lCons >= 6 ? 2 : 1;
          if (isMillion) {
            const baseUse = Math.min(5, Math.ceil(linneaState.stacks / consumeFactor));
            linneaState.stacks = Math.max(0, linneaState.stacks - baseUse * consumeFactor);
            activeBuff.flatDmg ??= {};
            activeBuff.flatDmg.lunar = (activeBuff.flatDmg.lunar ?? 0) + lDef * 1.5 * baseUse * c6Mult;
          } else {
            linneaState.stacks = Math.max(0, linneaState.stacks - consumeFactor);
            activeBuff.flatDmg ??= {};
            activeBuff.flatDmg.lunar = (activeBuff.flatDmg.lunar ?? 0) + lDef * 0.75 * c6Mult;
          }
        }
        if (lCons >= 6 && linneaState.isAscendant) {
          effectiveHit = {
            ...effectiveHit,
            specialMult: (effectiveHit.specialMult ?? 1) * 1.25,
          };
        }
      }
    }
    // ファルカ: 優先元素変換(炎>水>雷>氷)・C1(初回出づる四風/蒼牙200%)・C2(800%風追撃)・C3/C5・C6(無料蒼牙追撃)
    if (varkaState && slotIdx === varkaState.slotIndex) {
      const vCons = varkaState.cons;
      const lbl = effectiveHit.label;
      // 優先元素変換(炎>水>雷>氷)
      if (lbl.includes("(変換)")) {
        effectiveHit = { ...effectiveHit, element: varkaState.phecEl };
      }
      if (lbl === "堕ちる烈風" || lbl === "スキル初撃") {
        if (vCons >= 1) {
          varkaState.c1WineReady = true;
        }
      }
      const isFourWindsOrFang =
        (lbl.startsWith("出づる四風") || lbl.startsWith("蒼牙")) && !lbl.includes("C6");
      if (isFourWindsOrFang) {
        // C1「謳われる美酒」: 疾風怒濤突入後の初回「出づる四風」または「蒼牙」(風+変換ペア)を200%化
        if (vCons >= 1 && (varkaState.c1WineReady || sh.time <= varkaState.c1WineWindowEndAt + 1e-6)) {
          if (varkaState.c1WineReady) {
            varkaState.c1WineReady = false;
            varkaState.c1WineWindowEndAt = sh.time + 0.3;
          }
          effectiveHit = {
            ...effectiveHit,
            specialMult: (effectiveHit.specialMult ?? 1) * 2.0,
          };
        }
        // C2(800%風追撃) & C6(無料蒼牙追撃) — 風側ヒットをトリガーに1回ずつ発火
        if (lbl === "出づる四風(風)" || lbl === "蒼牙(風)") {
          const rotIndex = getRotIdxByTime(sh.time);
          if (vCons >= 2) {
            enqueueInjectedHit({
              time: sh.time + 0.1,
              rotationIndex: rotIndex,
              slotIndex: varkaState.slotIndex,
              activeSlot: varkaState.slotIndex,
              actionLabel: "ファルカC2",
              hit: {
                offset: 0,
                label: "暁の旅路 C2 (風800%)",
                category: "skill",
                element: "anemo",
                scaleStat: "atk",
                multiplier: 8.0,
                gauge: 1,
                icdGroup: "none",
              },
            });
          }
          if (vCons >= 6 && lbl === "出づる四風(風)") {
            // C6: 出づる四風発動後に無料の特殊重撃「蒼牙」を追撃
            enqueueInjectedHit({
              time: sh.time + 0.25,
              rotationIndex: rotIndex,
              slotIndex: varkaState.slotIndex,
              activeSlot: varkaState.slotIndex,
              actionLabel: "ファルカC6蒼牙",
              hit: {
                offset: 0,
                label: "蒼牙 C6 (変換×2)",
                category: "charged",
                element: varkaState.phecEl,
                scaleStat: "atk",
                multiplier: 1.6848 * 2,
                gauge: 1,
                icdGroup: "none",
              },
            });
            enqueueInjectedHit({
              time: sh.time + 0.35,
              rotationIndex: rotIndex,
              slotIndex: varkaState.slotIndex,
              activeSlot: varkaState.slotIndex,
              actionLabel: "ファルカC6蒼牙",
              hit: {
                offset: 0,
                label: "蒼牙 C6 (風×2)",
                category: "charged",
                element: "anemo",
                scaleStat: "atk",
                multiplier: 0.9072 * 2,
                gauge: 1,
                icdGroup: "none",
              },
            });
          }
        }
      }
      // C3(スキルLv+3: ×1.18) / C5(爆発Lv+3: ×1.18)
      if (
        vCons >= 3 &&
        (lbl === "堕ちる烈風" ||
          lbl === "スキル初撃" ||
          lbl.startsWith("出づる四風") ||
          lbl.startsWith("蒼牙") ||
          lbl.startsWith("疾風"))
      ) {
        effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.18 };
      }
      if (vCons >= 5 && lbl.startsWith("爆発")) {
        effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.18 };
      }
    }
    // 茲白: A1太陰降(+60%DEF)・満照N4追加・C1(5回目翔ける霊駒＆初回2段+220%)・C2(満照時+550%DEF)・C3/C5・C4(N4追加250%)・C6(+48%向上)
    if (zibaiState && slotIdx === zibaiState.slotIndex) {
      const zCons = zibaiState.cons;
      const lbl = effectiveHit.label;
      const zDef = optimizedStats[zibaiState.slotIndex]?.def ?? 2500;

      if (lbl === "隙を過ぐる月 N4追加 (月結晶)") {
        if (!zibaiState.isAscendant) {
          effectiveHit = { ...effectiveHit, multiplier: 0 };
        } else if (zCons >= 4 && zibaiState.c4MoonFlowerReady) {
          zibaiState.c4MoonFlowerReady = false;
          effectiveHit = { ...effectiveHit, specialMult: (effectiveHit.specialMult ?? 1) * 2.5 };
        }
      } else if (lbl.startsWith("翔ける霊駒 2段")) {
        if (sh.time - zibaiState.lastSteedAt > 5.0) {
          zibaiState.steedCountInRot = 0;
        }
        zibaiState.steedCountInRot += 1;
        zibaiState.lastSteedAt = sh.time;
        zibaiState.c4MoonFlowerReady = true;

        // A1太陰降: 防御力60%加算 / C2(満照時): さらに防御力550%加算
        activeBuff.flatDmg ??= {};
        activeBuff.flatDmg.lunar =
          (activeBuff.flatDmg.lunar ?? 0) + zDef * (0.6 + (zCons >= 2 && zibaiState.isAscendant ? 5.5 : 0));

        // C1: 初回の翔ける霊駒2段目の月結晶反応ダメ+220%
        if (zCons >= 1 && zibaiState.steedCountInRot === 1) {
          activeBuff.reactionDmgBonus.lunarCrystallize =
            (activeBuff.reactionDmgBonus.lunarCrystallize ?? 0) + 220;
        }
        // C1: 4回目の翔ける霊駒後に5回目を自動追撃
        if (zCons >= 1 && zibaiState.steedCountInRot === 4 && !lbl.includes("C1")) {
          const rotIndex = getRotIdxByTime(sh.time);
          enqueueInjectedHit({
            time: sh.time + 0.9,
            rotationIndex: rotIndex,
            slotIndex: zibaiState.slotIndex,
            activeSlot: zibaiState.slotIndex,
            actionLabel: "C1 5回目霊駒",
            hit: {
              offset: 0,
              label: "翔ける霊駒 1段 C1",
              category: "skill",
              element: "geo",
              scaleStat: "def",
              multiplier: 3.1055,
              gauge: 1,
              icdGroup: "none",
            },
          });
          enqueueInjectedHit({
            time: sh.time + 1.02,
            rotationIndex: rotIndex,
            slotIndex: zibaiState.slotIndex,
            activeSlot: zibaiState.slotIndex,
            actionLabel: "C1 5回目霊駒",
            hit: {
              offset: 0,
              label: "翔ける霊駒 2段 C1 (月結晶)",
              category: "lunar",
              element: "geo",
              scaleStat: "def",
              multiplier: 2.5374,
              gauge: 0,
              icdGroup: "none",
              lunarType: "crystallize",
            },
          });
        }
        // C6: 超過30×1.6%=+48%向上を3秒間適用
        if (zCons >= 6) {
          zibaiState.c6ElevEndAt = sh.time + 3.0;
        }
      }

      if (zCons >= 6 && effectiveHit.lunarType === "crystallize" && sh.time <= zibaiState.c6ElevEndAt + 1e-6) {
        effectiveHit = {
          ...effectiveHit,
          specialMult: (effectiveHit.specialMult ?? 1) * 1.48,
        };
      }
      // C3(スキルLv+3: ×1.18) / C5(爆発Lv+3: ×1.18)
      if (zCons >= 3 && (lbl.startsWith("隙を過ぐる月") || lbl.startsWith("翔ける霊駒"))) {
        effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.18 };
      }
      if (zCons >= 5 && lbl.startsWith("三垣の威儀法")) {
        effectiveHit = { ...effectiveHit, multiplier: effectiveHit.multiplier * 1.18 };
      }
    }
    // キィニチ A4狩人の心得・C1砲撃CD+100%・C2チーム草耐性-30%＆初回砲撃+100%・C3/C5・C6バウンド 動的適用
    if (kinichState) {
      // 夜魂バーストで狩人の心得蓄積 (15s, 最大2層)
      if (sh.time >= kinichState.nextNbAt - 1e-6) {
        const natlanCnt = chars.filter((c) => isNatlanCharId(c.id)).length;
        const nbInt = natlanCnt >= 3 ? 9 : natlanCnt === 2 ? 12 : 18;
        kinichState.a4Ends = kinichState.a4Ends.filter(
          (e) => e >= sh.time - 1e-6,
        );
        if (kinichState.a4Ends.length >= 2) kinichState.a4Ends.shift();
        kinichState.a4Ends.push(sh.time + 15.0);
        kinichState.nextNbAt = sh.time + nbInt;
      }

      // キィニチ本人固有
      if (slotIdx === kinichState.slotIndex) {
        const lbl = effectiveHit.label;
        const c3SkillMult = kinichState.cons >= 3 ? 1.18 : 1.0;
        const c5BurstMult = kinichState.cons >= 5 ? 1.18 : 1.0;

        if (effectiveHit.category === "skill" && kinichState.cons >= 2) {
          kinichState.c2ShredEndAt = sh.time + 6.0;
        }

        if (lbl === "円軌道射撃") {
          if (c3SkillMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c3SkillMult,
            };
          }
        } else if (lbl.startsWith("廻狩貫鱗砲")) {
          kinichState.a4Ends = kinichState.a4Ends.filter(
            (e) => e >= sh.time - 1e-6,
          );
          const consumedA4 = kinichState.a4Ends.length;
          kinichState.a4Ends = [];
          const kStats = optimizedStats[slotIdx];
          const kRealAtk =
            kStats.atk +
            kStats.baseAtk * (activeBuff.atkPct / 100) +
            activeBuff.atkFlat;
          const a4Flat = consumedA4 > 0 ? kRealAtk * 3.2 * consumedA4 : 0;
          const isFirstCannon = lbl === "廻狩貫鱗砲(1)";
          const c2DmgPct = kinichState.cons >= 2 && isFirstCannon ? 100 : 0;
          const c1Cd = kinichState.cons >= 1 ? 100 : 0;

          effectiveHit = {
            ...effectiveHit,
            label: `${lbl}${consumedA4 > 0 ? ` [A4×${consumedA4}]` : ""}`,
            multiplier: effectiveHit.multiplier * c3SkillMult,
            customBonus: {
              ...(effectiveHit.customBonus ?? {}),
              flatDmg: (effectiveHit.customBonus?.flatDmg ?? 0) + a4Flat,
              dmgPct: (effectiveHit.customBonus?.dmgPct ?? 0) + c2DmgPct,
              cd: (effectiveHit.customBonus?.cd ?? 0) + c1Cd,
            },
          };

          // C6(瑞獣の姿): 廻狩貫鱗砲命中後に1回バウンドし700%ATK草スキルダメージ (A4/C2/C1強化を引き継ぎ)
          if (kinichState.cons >= 6) {
            enqueueInjectedHit({
              time: sh.time + 0.15,
              rotationIndex: sh.rotationIndex,
              slotIndex: slotIdx,
              activeSlot: getActiveSlotAt(sh.time + 0.15),
              actionLabel: "キィニチC6",
              hit: {
                offset: 0,
                label: `C6 瑞獣バウンド (700%)${consumedA4 > 0 ? ` [A4×${consumedA4}]` : ""}`,
                category: "skill",
                element: "dendro",
                scaleStat: "atk",
                multiplier: 7.0,
                gauge: 1,
                icdGroup: "none",
                customBonus: {
                  flatDmg: a4Flat,
                  dmgPct: c2DmgPct,
                  cd: c1Cd,
                },
              },
            });
          }
        } else if (lbl === "アハウ召喚" || lbl === "龍の息") {
          if (c5BurstMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c5BurstMult,
            };
          }
        }
      }

      // C2(星虎の掌): スキル命中後6s、敵の草耐性-30% (チーム全員)
      if (
        kinichState.cons >= 2 &&
        sh.time <= kinichState.c2ShredEndAt + 1e-6
      ) {
        activeBuff.resShred.dendro = (activeBuff.resShred.dendro ?? 0) + 30;
      }
    }
    // シロネン サンプル音源・ブレードハント・A1/A4・Q追加ビート・C2/C3/C4/C5/C6 動的適用
    if (xilonenState) {
      // A4: 夜魂バーストで15s間 DEF+20%
      if (sh.time >= xilonenState.nextNbAt - 1e-6) {
        const natlanCnt = chars.filter((c) => isNatlanCharId(c.id)).length;
        const nbInt = natlanCnt >= 3 ? 9 : natlanCnt === 2 ? 12 : 18;
        xilonenState.a4DefEndAt = sh.time + 15.0;
        xilonenState.nextNbAt = sh.time + nbInt;
      }

      const xStats = optimizedStats[xilonenState.slotIndex];
      const xiloRealDef =
        slotIdx === xilonenState.slotIndex
          ? xStats.def +
            xStats.baseDef *
              ((activeBuff.defPct +
                (sh.time <= xilonenState.a4DefEndAt + 1e-6 ? 20 : 0)) /
                100) +
            activeBuff.defFlat
          : xStats.def +
            (sh.time <= xilonenState.a4DefEndAt + 1e-6
              ? xStats.baseDef * 0.2
              : 0);

      // シロネン本人固有
      if (slotIdx === xilonenState.slotIndex) {
        const lbl = effectiveHit.label;
        const c3SkillMult = xilonenState.cons >= 3 ? 1.18 : 1.0;
        const c5BurstMult = xilonenState.cons >= 5 ? 1.18 : 1.0;

        if (sh.time <= xilonenState.a4DefEndAt + 1e-6) {
          activeBuff.defPct += 20;
        }
        if (xilonenState.phecCount < 2) {
          activeBuff.dmgBonus.normal = (activeBuff.dmgBonus.normal ?? 0) + 30;
          activeBuff.dmgBonus.plunge = (activeBuff.dmgBonus.plunge ?? 0) + 30;
        }

        if (lbl === "ヨワル・スクラッチ 突進") {
          xilonenState.nightsoul = 45;
          xilonenState.blessingEndAt = sh.time + 9.0;
          if (xilonenState.cons >= 4) {
            xilonenState.c4EndAt = sh.time + 15.0;
            for (let i = 0; i < slots.length; i++) {
              xilonenState.c4StacksBySlot[i] = 6;
            }
          }
          if (c3SkillMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c3SkillMult,
            };
          }
        } else if (effectiveHit.category === "normal") {
          const inBlessing = sh.time <= xilonenState.blessingEndAt + 1e-6;
          if (inBlessing) {
            const bhMap: Record<string, { label: string; m: number }> = {
              "通常1段": { label: "ブレードハント1段", m: 1.1074 },
              "通常2段-1": { label: "ブレードハント2段", m: 1.0882 },
              "通常3段": { label: "ブレードハント3段", m: 1.301 },
            };
            if (bhMap[lbl]) {
              effectiveHit = {
                ...effectiveHit,
                label: bhMap[lbl].label,
                element: "geo",
                scaleStat: "def",
                multiplier: bhMap[lbl].m,
                gauge: 1,
              };
            }
            // C6(永夜カーニバル): 5s間 +300%DEF & 全体回復 (15s CD)
            if (
              xilonenState.cons >= 6 &&
              sh.time >= xilonenState.c6NextAt - 1e-6
            ) {
              xilonenState.c6EndAt = sh.time + 5.0;
              xilonenState.c6NextAt = sh.time + 15.0;
              combatEngine.applyHeal(
                sh.time,
                -1,
                xiloRealDef * 1.2,
                "シロネンC6全体回復",
              );
            }
            if (sh.time <= xilonenState.c6EndAt + 1e-6) {
              effectiveHit = {
                ...effectiveHit,
                customBonus: {
                  ...(effectiveHit.customBonus ?? {}),
                  flatDmg:
                    (effectiveHit.customBonus?.flatDmg ?? 0) +
                    xiloRealDef * 3.0,
                },
              };
            }
            // A1: PHEC2名以上時、通常命中で夜魂+35 → 90到達でサンプル音源15s起動
            if (xilonenState.phecCount >= 2) {
              xilonenState.nightsoul += 35;
              if (xilonenState.nightsoul >= 90) {
                xilonenState.nightsoul = 0;
                xilonenState.samplerEndAt = sh.time + 15.0;
                xilonenState.a4DefEndAt = sh.time + 15.0;
                if (sh.time > xilonenState.c6EndAt + 1e-6) {
                  xilonenState.blessingEndAt = -99;
                }
              }
            }
          }
        } else if (lbl === "オセロット・キューポイント") {
          if (c5BurstMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c5BurstMult,
            };
          }
          if (xilonenState.phecCount >= 2) {
            combatEngine.applyHeal(
              sh.time,
              sh.activeSlot,
              xiloRealDef * 1.872 + 1101.71,
              "オセロット継続回復",
            );
          } else {
            // PHEC2名未満: 熱烈のビート (追加2回 506.3%DEF岩爆発)
            for (const [idx, d] of [
              [1, 0.4],
              [2, 0.8],
            ] as const) {
              enqueueInjectedHit({
                time: sh.time + d,
                rotationIndex: sh.rotationIndex,
                slotIndex: slotIdx,
                activeSlot: getActiveSlotAt(sh.time + d),
                actionLabel: sh.actionLabel,
                hit: {
                  offset: 0,
                  label: `オセロット・追加ビート #${idx}`,
                  category: "burst",
                  element: "geo",
                  scaleStat: "def",
                  multiplier: 5.063 * c5BurstMult,
                  gauge: 1,
                  icdGroup: "xilonen-q",
                },
              });
            }
          }
        }
      }

      // チーム全体適用
      const samplerActive = sh.time <= xilonenState.samplerEndAt + 1e-6;
      const geoActive =
        samplerActive ||
        sh.time <= xilonenState.blessingEndAt + 1e-6 ||
        xilonenState.cons >= 2;
      const shredVal = xilonenState.cons >= 3 ? 45 : 36;
      if (geoActive) {
        activeBuff.resShred.geo = (activeBuff.resShred.geo ?? 0) + shredVal;
      }
      if (samplerActive && xilonenState.phecCount >= 2) {
        for (const el of ["pyro", "hydro", "cryo", "electro"] as const) {
          if (partyElements.includes(el)) {
            activeBuff.resShred[el] = (activeBuff.resShred[el] ?? 0) + shredVal;
          }
        }
      }

      // C2 元素別バフ
      if (xilonenState.cons >= 2) {
        const tEl = chars[slotIdx].element;
        if (tEl === "geo" && geoActive) {
          activeBuff.dmgBonus.geo = (activeBuff.dmgBonus.geo ?? 0) + 50;
        }
        if (samplerActive && xilonenState.phecCount >= 2) {
          if (tEl === "pyro") activeBuff.atkPct += 45;
          if (tEl === "hydro") activeBuff.hpPct += 45;
          if (tEl === "cryo") activeBuff.cd += 60;
        }
      }

      // C4(栄華の恵み): 15s・各キャラ6回制限・通常/重撃/落下に +65%DEF
      if (
        xilonenState.cons >= 4 &&
        sh.time <= xilonenState.c4EndAt + 1e-6 &&
        xilonenState.c4StacksBySlot[slotIdx] > 0 &&
        (effectiveHit.category === "normal" ||
          effectiveHit.category === "charged" ||
          effectiveHit.category === "plunge")
      ) {
        xilonenState.c4StacksBySlot[slotIdx] -= 1;
        effectiveHit = {
          ...effectiveHit,
          customBonus: {
            ...(effectiveHit.customBonus ?? {}),
            flatDmg:
              (effectiveHit.customBonus?.flatDmg ?? 0) + xiloRealDef * 0.65,
          },
        };
      }
    }
    // チャスカ A4(夜魂バースト流紅弾)・Q分裂6発＆C4・C3/C5 動的適用
    if (chascaState) {
      // A4(援護の気持ち): 夜魂バースト時に流紅弾 (光輝弾150% or 風弾150%, 重撃扱い)
      if (sh.time >= chascaState.nextNbAt - 1e-6) {
        const natlanCnt = chars.filter((c) => isNatlanCharId(c.id)).length;
        const nbInt = natlanCnt >= 3 ? 9 : natlanCnt === 2 ? 12 : 18;
        chascaState.nextNbAt = sh.time + nbInt;
        const c3SkillMult = chascaState.cons >= 3 ? 1.18 : 1.0;
        const hasPhec = chascaState.phecAllies.length > 0;
        const el: ElementType = hasPhec
          ? chascaState.phecAllies[
              chascaState.shotCounter % chascaState.phecAllies.length
            ]
          : "anemo";
        if (hasPhec) chascaState.shotCounter += 1;
        enqueueInjectedHit({
          time: sh.time + 0.2,
          rotationIndex: sh.rotationIndex,
          slotIndex: chascaState.slotIndex,
          activeSlot: getActiveSlotAt(sh.time + 0.2),
          actionLabel: "チャスカA4",
          hit: {
            offset: 0,
            label: `A4 シャドウチェイサー弾・流紅(${el})`,
            category: "charged",
            element: el,
            scaleStat: "atk",
            multiplier: (hasPhec ? 2.9983 : 0.8784) * 1.5 * c3SkillMult,
            gauge: 1,
            icdGroup: "none",
          },
        });
      }

      if (slotIdx === chascaState.slotIndex) {
        const lbl = effectiveHit.label;
        const c3SkillMult = chascaState.cons >= 3 ? 1.18 : 1.0;
        const c5BurstMult = chascaState.cons >= 5 ? 1.18 : 1.0;

        if (lbl === "スピリット・レインズ 共鳴" && c3SkillMult !== 1.0) {
          effectiveHit = {
            ...effectiveHit,
            multiplier: effectiveHit.multiplier * c3SkillMult,
          };
        } else if (lbl === "ソウルリーパー弾・裂風") {
          if (c5BurstMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c5BurstMult,
            };
          }
          // Q分裂6発: PHEC味方1名につき2発が光溢弾(372.24%), 残りは風弾(186.12%)
          const radCnt = Math.min(6, chascaState.phecAllies.length * 2);
          const windCnt = 6 - radCnt;
          let firstRadEl: ElementType = "anemo";
          for (let i = 0; i < radCnt; i++) {
            const el = chascaState.phecAllies[i % chascaState.phecAllies.length];
            if (i === 0) firstRadEl = el;
            enqueueInjectedHit({
              time: sh.time + 0.35 + i * 0.08,
              rotationIndex: sh.rotationIndex,
              slotIndex: slotIdx,
              activeSlot: getActiveSlotAt(sh.time + 0.35 + i * 0.08),
              actionLabel: sh.actionLabel,
              hit: {
                offset: 0,
                label: `ソウルリーパー弾・光溢(${el})`,
                category: "burst",
                element: el,
                scaleStat: "atk",
                multiplier: 3.7224 * c5BurstMult,
                gauge: 1,
                icdGroup: "chasca-q",
              },
            });
          }
          for (let i = 0; i < windCnt; i++) {
            enqueueInjectedHit({
              time: sh.time + 0.35 + (radCnt + i) * 0.08,
              rotationIndex: sh.rotationIndex,
              slotIndex: slotIdx,
              activeSlot: getActiveSlotAt(sh.time + 0.35 + (radCnt + i) * 0.08),
              actionLabel: sh.actionLabel,
              hit: {
                offset: 0,
                label: "ソウルリーパー弾(風)",
                category: "burst",
                element: "anemo",
                scaleStat: "atk",
                multiplier: 1.8612 * c5BurstMult,
                gauge: 1,
                icdGroup: "chasca-q",
              },
            });
          }
          // C4: Q毎に400%ATK同一元素範囲ダメージ (重撃扱い)
          if (chascaState.cons >= 4 && radCnt > 0) {
            enqueueInjectedHit({
              time: sh.time + 0.55,
              rotationIndex: sh.rotationIndex,
              slotIndex: slotIdx,
              activeSlot: getActiveSlotAt(sh.time + 0.55),
              actionLabel: "チャスカC4",
              hit: {
                offset: 0,
                label: `C4 火花・刹那のショット(${firstRadEl})`,
                category: "charged",
                element: firstRadEl,
                scaleStat: "atk",
                multiplier: 4.0,
                gauge: 1,
                icdGroup: "none",
              },
            });
          }
        }
      }
    }
    // 炎主人公 流火の剣(夜魂の加護12s)・異邦の星炎(重撃・咬炎)・C1〜C6 動的適用
    if (pyroTravelerState) {
      // 夜魂バーストで聖火の刃蓄積 (最大2層)
      if (sh.time >= pyroTravelerState.nextNbAt - 1e-6) {
        const natlanCnt = chars.filter((c) => isNatlanCharId(c.id)).length;
        const nbInt = natlanCnt >= 3 ? 9 : natlanCnt === 2 ? 12 : 18;
        pyroTravelerState.bladeStacks = Math.min(
          2,
          pyroTravelerState.bladeStacks + 1,
        );
        pyroTravelerState.nextNbAt = sh.time + nbInt;
      }

      // 炎主人公本人固有
      if (slotIdx === pyroTravelerState.slotIndex) {
        const lbl = effectiveHit.label;
        const c3SkillMult = pyroTravelerState.cons >= 3 ? 1.18 : 1.0;
        const c5BurstMult = pyroTravelerState.cons >= 5 ? 1.18 : 1.0;

        if (
          lbl === "ブレイジング・ロック 初撃" ||
          lbl === "流火の剣 長押し"
        ) {
          pyroTravelerState.skillEndAt = sh.time + 12.0;
          if (c3SkillMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c3SkillMult,
            };
          }
        } else if (
          lbl === "ブレイジング・ロック" ||
          lbl === "バーニング・ロック"
        ) {
          if (c3SkillMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c3SkillMult,
            };
          }
        } else if (lbl === "燎原の灼炎") {
          if (c5BurstMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c5BurstMult,
            };
          }
        }

        // C6(永燃の聖火): 夜魂の加護中、通常/重撃/落下が炎元素付与 & 会心ダメージ+40%
        if (
          pyroTravelerState.cons >= 6 &&
          sh.time <= pyroTravelerState.skillEndAt + 1e-6 &&
          (effectiveHit.category === "normal" ||
            effectiveHit.category === "charged" ||
            effectiveHit.category === "plunge")
        ) {
          effectiveHit = {
            ...effectiveHit,
            element: "pyro",
            gauge: Math.max(1, effectiveHit.gauge),
            customBonus: {
              ...(effectiveHit.customBonus ?? {}),
              cd: (effectiveHit.customBonus?.cd ?? 0) + 40,
            },
          };
        }

        // 異邦の星炎: 聖火の刃2層消費で重撃・咬炎 (+200%ATK炎重撃, 15s CD)
        if (
          lbl === "重撃1段" &&
          pyroTravelerState.bladeStacks >= 2 &&
          sh.time >= pyroTravelerState.biteNextAt - 1e-6
        ) {
          pyroTravelerState.bladeStacks = 0;
          pyroTravelerState.biteNextAt = sh.time + 15.0;
          const pStats = optimizedStats[slotIdx];
          const pRealAtk =
            pStats.atk +
            pStats.baseAtk * (activeBuff.atkPct / 100) +
            activeBuff.atkFlat;
          effectiveHit = {
            ...effectiveHit,
            label: "重撃・咬炎 (+200%ATK)",
            element: "pyro",
            gauge: 1,
            customBonus: {
              ...(effectiveHit.customBonus ?? {}),
              flatDmg:
                (effectiveHit.customBonus?.flatDmg ?? 0) + pRealAtk * 2.0,
            },
          };
        }
      }

      // C1(流光の星火): ロック存在中、出場キャラ与ダメ+6% (夜魂の加護/ナタキャラはさらに+9%=+15%)
      if (
        pyroTravelerState.cons >= 1 &&
        sh.time <= pyroTravelerState.skillEndAt + 1e-6 &&
        slotIdx === sh.activeSlot
      ) {
        activeBuff.dmgBonus.all =
          (activeBuff.dmgBonus.all ?? 0) +
          6 +
          (isNatlanCharId(chars[slotIdx].id) ? 9 : 0);
      }
    }
    // シトラリ イツパパ・白曜シールド・A1炎水耐性ダウン・C1星の刃・C2・C3/C5・C4黒星スカル・C6秘律カウント 動的適用
    if (citlaliState) {
      const cStats = optimizedStats[citlaliState.slotIndex];
      const citRealEm =
        slotIdx === citlaliState.slotIndex
          ? cStats.em + activeBuff.em
          : cStats.em;
      const inItzpapa = sh.time <= citlaliState.itzpapaEndAt + 1e-6;

      // イツパパ存在中の凍結/溶解検出 → A1/C2耐性ダウン(12s)・C1星の刃+3層(8s CD)・C6秘律カウント+16
      if (inItzpapa) {
        const isFreezeOrMelt =
          auraRes.reaction === "melt" ||
          auraRes.reaction === "freeze" ||
          (effectiveHit.element === "pyro" && preHitHasAura.cryo) ||
          (effectiveHit.element === "hydro" && preHitHasAura.cryo) ||
          (effectiveHit.element === "cryo" &&
            (preHitHasAura.pyro || preHitHasAura.hydro));
        if (isFreezeOrMelt) {
          citlaliState.shredEndAt = sh.time + 12.0;
          if (
            citlaliState.cons >= 1 &&
            sh.time >= citlaliState.c1RefillNextAt - 1e-6
          ) {
            citlaliState.c1RefillNextAt = sh.time + 8.0;
            citlaliState.c1Stacks += 3;
          }
          if (citlaliState.cons >= 6) {
            citlaliState.c6Count = Math.min(40, citlaliState.c6Count + 16);
          }
        }
      }

      // シトラリ本人固有
      if (slotIdx === citlaliState.slotIndex) {
        const lbl = effectiveHit.label;
        const c3SkillMult = citlaliState.cons >= 3 ? 1.18 : 1.0;
        const c5BurstMult = citlaliState.cons >= 5 ? 1.18 : 1.0;

        if (lbl === "黒曜のツィツィミトル") {
          citlaliState.itzpapaEndAt = sh.time + 20.0;
          combatEngine.addShield(
            sh.time,
            citRealEm * 10.368 + 3050.92,
            20,
            "白曜シールド",
          );
          if (citlaliState.cons >= 1) {
            citlaliState.c1Stacks = 10;
          }
          if (citlaliState.cons >= 6) {
            citlaliState.c6Count = 24;
          }
          if (c3SkillMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c3SkillMult,
            };
          }
        } else if (lbl === "イツパパ霜落") {
          if (c3SkillMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c3SkillMult,
            };
          }
          // C4: 霜落の嵐命中時 8s CDで憑霊のスカル・黒星 (1800% EM 氷, 爆発ダメ扱いではない)
          if (
            citlaliState.cons >= 4 &&
            sh.time >= citlaliState.c4NextAt - 1e-6
          ) {
            citlaliState.c4NextAt = sh.time + 8.0;
            if (citlaliState.cons >= 6) {
              citlaliState.c6Count = Math.min(40, citlaliState.c6Count + 16);
            }
            enqueueInjectedHit({
              time: sh.time + 0.5,
              rotationIndex: sh.rotationIndex,
              slotIndex: slotIdx,
              activeSlot: getActiveSlotAt(sh.time + 0.5),
              actionLabel: "シトラリC4",
              hit: {
                offset: 0,
                label: "C4 憑霊のスカル・黒星 (1800%EM)",
                category: "skill",
                element: "cryo",
                scaleStat: "em",
                multiplier: 18.0,
                gauge: 1,
                icdGroup: "none",
              },
            });
          }
        } else if (lbl === "氷嵐 (A4+1200%EM)" || lbl === "霊骸の頭蓋") {
          if (citlaliState.cons >= 6 && lbl === "氷嵐 (A4+1200%EM)") {
            citlaliState.c6Count = Math.min(40, citlaliState.c6Count + 24);
          }
          if (c5BurstMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c5BurstMult,
            };
          }
        }
      }

      // チーム全体適用
      // A1 / C2: 炎・水耐性ダウン (-20% / C2: -40%)
      if (sh.time <= citlaliState.shredEndAt + 1e-6) {
        const shred = citlaliState.cons >= 2 ? 40 : 20;
        activeBuff.resShred.pyro = (activeBuff.resShred.pyro ?? 0) + shred;
        activeBuff.resShred.hydro = (activeBuff.resShred.hydro ?? 0) + shred;
      }

      // C2: 白曜シールド/イツパパ付随の他出場キャラに EM+250
      if (
        citlaliState.cons >= 2 &&
        sh.time <= citlaliState.itzpapaEndAt + 1e-6 &&
        slotIdx !== citlaliState.slotIndex &&
        slotIdx === sh.activeSlot
      ) {
        activeBuff.em += 250;
      }

      // C1(星の刃): 10層(+凍結/溶解8s毎3層)、他出場キャラ攻撃に +200%EM 実数加算
      if (
        citlaliState.cons >= 1 &&
        sh.time <= citlaliState.itzpapaEndAt + 1e-6 &&
        slotIdx !== citlaliState.slotIndex &&
        slotIdx === sh.activeSlot &&
        citlaliState.c1Stacks > 0 &&
        (effectiveHit.category === "normal" ||
          effectiveHit.category === "charged" ||
          effectiveHit.category === "plunge" ||
          effectiveHit.category === "skill" ||
          effectiveHit.category === "burst")
      ) {
        citlaliState.c1Stacks -= 1;
        effectiveHit = {
          ...effectiveHit,
          customBonus: {
            ...(effectiveHit.customBonus ?? {}),
            flatDmg:
              (effectiveHit.customBonus?.flatDmg ?? 0) + citRealEm * 2.0,
          },
        };
      }

      // C6(秘律カウント): チーム炎・水ダメ +1.5%/層(最大+60%) & シトラリ本人全ダメ +2.5%/層(最大+100%)
      if (
        citlaliState.cons >= 6 &&
        sh.time <= citlaliState.itzpapaEndAt + 1e-6 &&
        citlaliState.c6Count > 0
      ) {
        activeBuff.dmgBonus.pyro =
          (activeBuff.dmgBonus.pyro ?? 0) + citlaliState.c6Count * 1.5;
        activeBuff.dmgBonus.hydro =
          (activeBuff.dmgBonus.hydro ?? 0) + citlaliState.c6Count * 1.5;
        if (slotIdx === citlaliState.slotIndex) {
          activeBuff.dmgBonus.all =
            (activeBuff.dmgBonus.all ?? 0) + citlaliState.c6Count * 2.5;
        }
      }
    }
    // 夢見月瑞希 夢浮かみ・A4昼想夜夢・廓然夢生(2.5s CD 1000%EM)・C1〜C6 動的適用
    if (mizukiState) {
      const inFloat = sh.time <= mizukiState.floatEndAt + 1e-6;
      const c3SkillMult = mizukiState.cons >= 3 ? 1.18 : 1.0;
      const c5BurstMult = mizukiState.cons >= 5 ? 1.18 : 1.0;

      // 他キャラのPHEC命中でA4昼想夜夢 (4s間 瑞希EM+100)
      if (
        inFloat &&
        slotIdx !== mizukiState.slotIndex &&
        (effectiveHit.element === "pyro" ||
          effectiveHit.element === "hydro" ||
          effectiveHit.element === "cryo" ||
          effectiveHit.element === "electro")
      ) {
        mizukiState.a4EmEndAt = sh.time + 4.0;
      }

      // 星拡散反応検出 → 輝映・星拡散 (8s)
      const isStellarSwirlEvent =
        effectiveHit.stellarType === "swirl" ||
        auraRes.reaction === "stellarSwirl" ||
        ((auraRes.reaction === "swirl" || auraRes.transformative === "swirl") &&
          auraRes.swirlElement === "cryo");
      if (isStellarSwirlEvent) {
        mizukiState.radiantSwirlEndAt = sh.time + 8.0;
      }

      // 瑞希本人のA4適用＆実効EM算出
      if (
        slotIdx === mizukiState.slotIndex &&
        sh.time <= mizukiState.a4EmEndAt + 1e-6
      ) {
        activeBuff.em += 100;
      }
      const mStats = optimizedStats[mizukiState.slotIndex];
      const mizRealEm =
        slotIdx === mizukiState.slotIndex
          ? mStats.em + activeBuff.em
          : mStats.em + (sh.time <= mizukiState.a4EmEndAt + 1e-6 ? 100 : 0);

      // 夢浮かみ中のチームバフ (拡散/星拡散UP・廓然夢生チームEM+10%・C2ダメバフ＆耐性-20%・C6星拡散会心)
      if (inFloat) {
        activeBuff.reactionDmgBonus.swirl =
          (activeBuff.reactionDmgBonus.swirl ?? 0) +
          mizRealEm * 0.45 * c3SkillMult;
        activeBuff.stellarSwirlDmgBonus += mizRealEm * 0.045 * c3SkillMult;
        activeBuff.em += mizRealEm * 0.1;

        if (mizukiState.cons >= 2) {
          for (const el of [
            "pyro",
            "hydro",
            "cryo",
            "electro",
            "anemo",
          ] as const) {
            activeBuff.resShred[el] = (activeBuff.resShred[el] ?? 0) + 20;
          }
          if (slotIdx !== mizukiState.slotIndex) {
            for (const el of ["pyro", "hydro", "cryo", "electro"] as const) {
              activeBuff.dmgBonus[el] =
                (activeBuff.dmgBonus[el] ?? 0) + mizRealEm * 0.04;
            }
          }
        }

        if (mizukiState.cons >= 6 && effectiveHit.stellarType === "swirl") {
          effectiveHit = {
            ...effectiveHit,
            customBonus: {
              ...(effectiveHit.customBonus ?? {}),
              cr: (effectiveHit.customBonus?.cr ?? 0) + 10,
              cd: (effectiveHit.customBonus?.cd ?? 0) + 20,
            },
          };
        }
      }

      // 瑞希本人固有
      if (slotIdx === mizukiState.slotIndex) {
        const lbl = effectiveHit.label;
        // C6: EM500超過分1につき CR+0.04%(最大20%) / CD+0.16%(最大80%)
        if (mizukiState.cons >= 6) {
          const over = Math.max(0, mizRealEm - 500);
          activeBuff.cr += Math.min(20, over * 0.04);
          activeBuff.cd += Math.min(80, over * 0.16);
        }

        if (lbl === "秋沙歌枕巡り 初撃") {
          mizukiState.floatEndAt = sh.time + 10.0;
          mizukiState.proudReady = false;
          if (c3SkillMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c3SkillMult,
            };
          }
        } else if (lbl === "夢浮かみ風波") {
          if (c3SkillMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c3SkillMult,
            };
          }
          // 廓然夢生: 拡散/星拡散後、2.5s CDで継続風波に+1000%EM実数加算 + 輝映・星拡散時は追加1000%EM星拡散反応ダメ
          if (mizukiState.proudReady && sh.time >= mizukiState.proudNextAt - 1e-6) {
            mizukiState.proudReady = false;
            mizukiState.proudNextAt = sh.time + 2.5;
            effectiveHit = {
              ...effectiveHit,
              label: "夢浮かみ風波 (廓然夢生+1000%EM)",
              customBonus: {
                ...(effectiveHit.customBonus ?? {}),
                flatDmg:
                  (effectiveHit.customBonus?.flatDmg ?? 0) + mizRealEm * 10.0,
              },
            };
            if (
              sh.time <= mizukiState.radiantSwirlEndAt + 1e-6 ||
              mizukiState.hasCryoPartner
            ) {
              enqueueInjectedHit({
                time: sh.time + 0.08,
                rotationIndex: sh.rotationIndex,
                slotIndex: slotIdx,
                activeSlot: getActiveSlotAt(sh.time + 0.08),
                actionLabel: "廓然夢生",
                hit: {
                  offset: 0,
                  label: "廓然夢生・星拡散追撃 (1000%EM)",
                  category: "stellarSwirl",
                  element: "anemo",
                  scaleStat: "em",
                  multiplier: 10.0,
                  gauge: 0,
                  icdGroup: "none",
                  stellarType: "swirl",
                },
              });
            }
          }
        } else if (
          lbl === "極楽秘湯療法 初撃" ||
          lbl === "夢念の衝撃波"
        ) {
          if (c5BurstMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c5BurstMult,
            };
          }
        }

        // 夢浮かみ中に拡散/星拡散を起こした時 → 廓然夢生武装 & C1二十三夜待ち (3.5s CD)
        const didSwirl =
          auraRes.reaction === "swirl" ||
          auraRes.transformative === "swirl" ||
          auraRes.reaction === "stellarSwirl" ||
          (effectiveHit.element === "anemo" &&
            effectiveHit.gauge > 0 &&
            (preHitHasAura.pyro ||
              preHitHasAura.hydro ||
              preHitHasAura.cryo ||
              preHitHasAura.electro));
        if (sh.time <= mizukiState.floatEndAt + 1e-6 && didSwirl) {
          if (sh.time >= mizukiState.proudNextAt - 1e-6) {
            mizukiState.proudReady = true;
          }
          if (mizukiState.cons >= 1 && sh.time >= mizukiState.c1NextAt - 1e-6) {
            mizukiState.c1NextAt = sh.time + 3.5;
            const isRadiant =
              sh.time <= mizukiState.radiantSwirlEndAt + 1e-6 ||
              mizukiState.hasCryoPartner;
            enqueueInjectedHit({
              time: sh.time + 0.12,
              rotationIndex: sh.rotationIndex,
              slotIndex: slotIdx,
              activeSlot: getActiveSlotAt(sh.time + 0.12),
              actionLabel: "瑞希C1",
              hit: isRadiant
                ? {
                    offset: 0,
                    label: "C1 二十三夜待ち (星拡散400%EM)",
                    category: "stellarSwirl",
                    element: "anemo",
                    scaleStat: "em",
                    multiplier: 4.0,
                    gauge: 0,
                    icdGroup: "none",
                    stellarType: "swirl",
                  }
                : {
                    offset: 0,
                    label: "C1 二十三夜待ち (風1000%EM)",
                    category: "skill",
                    element: "anemo",
                    scaleStat: "em",
                    multiplier: 10.0,
                    gauge: 1,
                    icdGroup: "none",
                  },
            });
          }
        }
      }
    }
    // エスコフィエ A1/A4水氷耐性ダウン・ウーシア・C1氷CD+60%・C2冷製料理5層・C3/C5・C6スペシャルパフェ 動的適用
    if (escoffierState) {
      const eStats = optimizedStats[escoffierState.slotIndex];
      const escRealAtk =
        slotIdx === escoffierState.slotIndex
          ? eStats.atk +
            eStats.baseAtk * (activeBuff.atkPct / 100) +
            activeBuff.atkFlat
          : eStats.atk;

      // エスコフィエ本人固有 (状態起動・ウーシア・C3/C5・全体回復)
      if (slotIdx === escoffierState.slotIndex) {
        const lbl = effectiveHit.label;
        const c3SkillMult = escoffierState.cons >= 3 ? 1.18 : 1.0;
        const c5BurstMult = escoffierState.cons >= 5 ? 1.18 : 1.0;

        if (lbl === "低温調理 初撃") {
          escoffierState.shredEndAt = sh.time + 12.0;
          escoffierState.chilledEndAt = sh.time + 20.0;
          escoffierState.c6Procs = 0;
          if (escoffierState.cons >= 1) {
            escoffierState.c1EndAt = sh.time + 15.0;
          }
          if (escoffierState.cons >= 2) {
            escoffierState.c2Stacks = 5;
            escoffierState.c2EndAt = sh.time + 15.0;
          }
          if (sh.time >= escoffierState.ousiaNextAt - 1e-6) {
            escoffierState.ousiaNextAt = sh.time + 10.0;
            enqueueInjectedHit({
              time: sh.time + 0.15,
              rotationIndex: sh.rotationIndex,
              slotIndex: slotIdx,
              activeSlot: getActiveSlotAt(sh.time + 0.15),
              actionLabel: sh.actionLabel,
              hit: {
                offset: 0,
                label: "迸発の刃 (ウーシア)",
                category: "skill",
                element: "cryo",
                scaleStat: "atk",
                multiplier: 0.6048,
                gauge: 0,
                icdGroup: "none",
              },
            });
          }
          if (c3SkillMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c3SkillMult,
            };
          }
        } else if (lbl === "冷製パフェ" || lbl === "迸発の刃 (ウーシア)") {
          escoffierState.shredEndAt = Math.max(
            escoffierState.shredEndAt,
            sh.time + 12.0,
          );
          if (c3SkillMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c3SkillMult,
            };
          }
        } else if (lbl === "花刀の冴え") {
          escoffierState.shredEndAt = Math.max(
            escoffierState.shredEndAt,
            sh.time + 12.0,
          );
          if (escoffierState.cons >= 1) {
            escoffierState.c1EndAt = sh.time + 15.0;
          }
          if (c5BurstMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c5BurstMult,
            };
          }
          // Q全体回復 (309.66%ATK+2372.94)
          combatEngine.applyHeal(
            sh.time,
            -1,
            escRealAtk * 3.0966 + 2372.94,
            "デコ・デコパージュ全体回復",
          );
        }
      }

      // チーム全体適用
      // A4(シーズニングの中の閃き): 水/氷1/2/3/4名時、12s水・氷耐性-5/10/15/55%
      if (sh.time <= escoffierState.shredEndAt + 1e-6) {
        const shred = [0, 5, 10, 15, 55][escoffierState.hydroCryoCount] ?? 0;
        if (shred > 0) {
          activeBuff.resShred.cryo = (activeBuff.resShred.cryo ?? 0) + shred;
          activeBuff.resShred.hydro = (activeBuff.resShred.hydro ?? 0) + shred;
        }
      }

      // C1: 水氷4名時、E/Q後15s チーム全員の氷元素ダメージ会心ダメ+60%
      if (
        escoffierState.cons >= 1 &&
        escoffierState.hydroCryoCount >= 4 &&
        sh.time <= escoffierState.c1EndAt + 1e-6 &&
        effectiveHit.element === "cryo"
      ) {
        effectiveHit = {
          ...effectiveHit,
          customBonus: {
            ...(effectiveHit.customBonus ?? {}),
            cd: (effectiveHit.customBonus?.cd ?? 0) + 60,
          },
        };
      }

      // C2(冷製料理): 5層制限・エスコフィエ以外の出場キャラの氷ダメ命中時 +240%ATK
      if (
        escoffierState.cons >= 2 &&
        slotIdx !== escoffierState.slotIndex &&
        slotIdx === sh.activeSlot &&
        sh.time <= escoffierState.c2EndAt + 1e-6 &&
        escoffierState.c2Stacks > 0 &&
        effectiveHit.element === "cryo" &&
        (effectiveHit.category === "normal" ||
          effectiveHit.category === "charged" ||
          effectiveHit.category === "plunge" ||
          effectiveHit.category === "skill" ||
          effectiveHit.category === "burst")
      ) {
        escoffierState.c2Stacks -= 1;
        effectiveHit = {
          ...effectiveHit,
          customBonus: {
            ...(effectiveHit.customBonus ?? {}),
            flatDmg:
              (effectiveHit.customBonus?.flatDmg ?? 0) + escRealAtk * 2.4,
          },
        };
      }

      // C6(スペシャル・フローズンパフェ): チルドモード中、出場キャラ通常/重撃/落下命中で500%ATK氷スキル追撃 (0.5s CD, 最大6回)
      if (
        escoffierState.cons >= 6 &&
        slotIdx === sh.activeSlot &&
        sh.time <= escoffierState.chilledEndAt + 1e-6 &&
        escoffierState.c6Procs < 6 &&
        sh.time >= escoffierState.c6NextAt - 1e-6 &&
        (effectiveHit.category === "normal" ||
          effectiveHit.category === "charged" ||
          effectiveHit.category === "plunge")
      ) {
        escoffierState.c6Procs += 1;
        escoffierState.c6NextAt = sh.time + 0.5;
        enqueueInjectedHit({
          time: sh.time + 0.1,
          rotationIndex: sh.rotationIndex,
          slotIndex: escoffierState.slotIndex,
          activeSlot: getActiveSlotAt(sh.time + 0.1),
          actionLabel: "エスコフィエC6",
          hit: {
            offset: 0,
            label: `C6 スペシャル・フローズンパフェ #${escoffierState.c6Procs}`,
            category: "skill",
            element: "cryo",
            scaleStat: "atk",
            multiplier: 5.0,
            gauge: 1,
            icdGroup: "escoffier-c6",
          },
        });
      }
    }
    // イネファ 月兆祝福(常時チーム月感電基礎ダメ+14%)・A1過電流・A4(本人＆出場EM+6%ATK)・C1〜C6 動的適用
    if (ineffaState) {
      const iStats = optimizedStats[ineffaState.slotIndex];
      const inRealAtk =
        slotIdx === ineffaState.slotIndex
          ? iStats.atk +
            iStats.baseAtk * (activeBuff.atkPct / 100) +
            activeBuff.atkFlat
          : iStats.atk;

      // 月兆祝福(疑似中継): ATK100毎にチーム月感電基礎ダメ+0.7% (最大+14%)
      if (
        effectiveHit.lunarType === "charged" ||
        auraRes.transformative === "lunarCharged"
      ) {
        activeBuff.stellarBaseDmgBonus += Math.min(14, (inRealAtk / 100) * 0.7);
      }

      // A4(再構築プロトコル): Q後20s、イネファ本人と出場キャラのEM + 6% ATK
      if (
        sh.time <= ineffaState.a4EndAt + 1e-6 &&
        (slotIdx === ineffaState.slotIndex || slotIdx === sh.activeSlot)
      ) {
        activeBuff.em += inRealAtk * 0.06;
      }

      // C1(循環整流器): キャリア再結合20s、チーム全員の月感電ダメ +2.5%/100ATK (最大+50%)
      if (ineffaState.cons >= 1 && sh.time <= ineffaState.c1EndAt + 1e-6) {
        activeBuff.reactionDmgBonus.lunarCharged =
          (activeBuff.reactionDmgBonus.lunarCharged ?? 0) +
          Math.min(50, (inRealAtk / 100) * 2.5);
      }

      // C6(貴方に捧げる暁): キャリア再結合中、雷雲雷撃後に135% ATK月感電追撃 (3.5s CD)
      if (
        ineffaState.cons >= 6 &&
        sh.time <= ineffaState.c1EndAt + 1e-6 &&
        sh.time >= ineffaState.c6NextAt - 1e-6 &&
        (auraRes.transformative === "lunarCharged" ||
          effectiveHit.lunarType === "charged")
      ) {
        ineffaState.c6NextAt = sh.time + 3.5;
        enqueueInjectedHit({
          time: sh.time + 0.1,
          rotationIndex: sh.rotationIndex,
          slotIndex: ineffaState.slotIndex,
          activeSlot: getActiveSlotAt(sh.time + 0.1),
          actionLabel: "イネファC6",
          hit: {
            offset: 0,
            label: "C6 貴方に捧げる暁 (月感電)",
            category: "lunar",
            element: "electro",
            scaleStat: "atk",
            multiplier: 1.35,
            gauge: 0,
            icdGroup: "none",
            lunarType: "charged",
          },
        });
      }

      // イネファ本人固有
      if (slotIdx === ineffaState.slotIndex) {
        const lbl = effectiveHit.label;
        const c3SkillMult = ineffaState.cons >= 3 ? 1.18 : 1.0;
        const c5BurstMult = ineffaState.cons >= 5 ? 1.18 : 1.0;

        if (lbl === "スキル初撃") {
          combatEngine.addShield(
            sh.time,
            inRealAtk * 3.9813 + 3050.92,
            20,
            "オプティカルフローシールド",
          );
          if (ineffaState.cons >= 1) {
            ineffaState.c1EndAt = sh.time + 20.0;
          }
          if (c3SkillMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c3SkillMult,
            };
          }
        } else if (lbl === "ビルギッタ雷撃") {
          if (c3SkillMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c3SkillMult,
            };
          }
          // A1(オーバークロック): 雷雲存在(水キャラ在籍)時、追加65% ATK月感電ダメージ
          if (ineffaState.hasHydroPartner) {
            enqueueInjectedHit({
              time: sh.time + 0.1,
              rotationIndex: sh.rotationIndex,
              slotIndex: slotIdx,
              activeSlot: getActiveSlotAt(sh.time + 0.1),
              actionLabel: "A1 過電流",
              hit: {
                offset: 0,
                label: "A1 過電流 (月感電)",
                category: "lunar",
                element: "electro",
                scaleStat: "atk",
                multiplier: 0.65,
                gauge: 0,
                icdGroup: "none",
                lunarType: "charged",
              },
            });
          }
        } else if (lbl === "爆発雷撃") {
          ineffaState.a4EndAt = sh.time + 20.0;
          if (c5BurstMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c5BurstMult,
            };
          }
          // C2: Q命中後「懲戒訓示」(300% ATK月感電) & シールド展開(=C1キャリア再結合起動)
          if (ineffaState.cons >= 2) {
            combatEngine.addShield(
              sh.time,
              inRealAtk * 3.9813 + 3050.92,
              20,
              "オプティカルフローシールド(C2)",
            );
            ineffaState.c1EndAt = sh.time + 20.0;
            enqueueInjectedHit({
              time: sh.time + 1.5,
              rotationIndex: sh.rotationIndex,
              slotIndex: slotIdx,
              activeSlot: getActiveSlotAt(sh.time + 1.5),
              actionLabel: "イネファC2",
              hit: {
                offset: 0,
                label: "C2 懲戒訓示 (月感電)",
                category: "lunar",
                element: "electro",
                scaleStat: "atk",
                multiplier: 3.0,
                gauge: 0,
                icdGroup: "none",
                lunarType: "charged",
              },
            });
          }
        }
      }
    }
    // フリンズ 月兆祝福(常時チーム月感電基礎ダメ+14%)・A1・A4・幽炎の露顕・C1〜C6 動的適用
    if (flinsState) {
      const fStats = optimizedStats[flinsState.slotIndex];
      const flinsRealAtk =
        slotIdx === flinsState.slotIndex
          ? fStats.atk +
            fStats.baseAtk * (activeBuff.atkPct / 100) +
            activeBuff.atkFlat
          : fStats.atk;

      // 月兆祝福(旧世の秘奥): ATK100毎にチーム月感電基礎ダメ+0.7% (最大+14%)
      if (
        effectiveHit.lunarType === "charged" ||
        auraRes.transformative === "lunarCharged"
      ) {
        activeBuff.stellarBaseDmgBonus += Math.min(
          14,
          (flinsRealAtk / 100) * 0.7,
        );
      }

      // C2満照: 出場雷攻撃命中後7s間、敵の雷耐性-25% (チーム全員)
      if (
        flinsState.cons >= 2 &&
        flinsState.isAscendant &&
        sh.time <= flinsState.c2ShredEndAt + 1e-6
      ) {
        activeBuff.resShred.electro =
          (activeBuff.resShred.electro ?? 0) + 25;
      }

      // C6: フリンズ月感電+35%向上 + 満照時チーム全員月感電+10%向上
      if (flinsState.cons >= 6 && effectiveHit.lunarType === "charged") {
        const elev =
          (slotIdx === flinsState.slotIndex ? 0.35 : 0) +
          (flinsState.isAscendant ? 0.1 : 0);
        if (elev > 0) {
          effectiveHit = {
            ...effectiveHit,
            specialMult: (effectiveHit.specialMult ?? 1) * (1 + elev),
          };
        }
      }

      // フリンズ本人固有
      if (slotIdx === flinsState.slotIndex) {
        const lbl = effectiveHit.label;
        const c3BurstMult = flinsState.cons >= 3 ? 1.18 : 1.0;
        const c5SkillMult = flinsState.cons >= 5 ? 1.18 : 1.0;

        // A1(厳冬の響き): 満照時、自身の月感電ダメ+20%
        if (flinsState.isAscendant) {
          activeBuff.reactionDmgBonus.lunarCharged =
            (activeBuff.reactionDmgBonus.lunarCharged ?? 0) + 20;
        }
        // A4(幽炎の囁き): EM + ATKの8%(最大160) / C4で ATKの10%(最大220)
        const a4Em =
          flinsState.cons >= 4
            ? Math.min(220, flinsRealAtk * 0.1)
            : Math.min(160, flinsRealAtk * 0.08);
        activeBuff.em += a4Em;

        // 幽炎の露顕中の通常/重撃(nx/ca)を雷強化倍率へ自動変換
        if (sh.time <= flinsState.infusionEndAt + 1e-6) {
          const infMap: Record<string, number> = {
            "通常1段": 1.0485,
            "通常2段": 1.0584,
            "通常3段": 1.3109,
            "通常4段-1": 0.7511,
            "通常4段-2": 0.7511,
            "通常5段": 1.8002,
            "重撃": 2.0693,
          };
          if (infMap[lbl] !== undefined) {
            effectiveHit = {
              ...effectiveHit,
              label: lbl === "重撃" ? "強化重撃" : `強化${lbl}`,
              element: "electro",
              multiplier: infMap[lbl],
              gauge: 1,
            };
          }
        }

        const effLbl = effectiveHit.label;

        // C2満照トリガー: 出場時の雷攻撃命中で7s間 雷耐性-25%
        if (
          flinsState.cons >= 2 &&
          flinsState.isAscendant &&
          slotIdx === sh.activeSlot &&
          effectiveHit.element === "electro"
        ) {
          const wasShred = sh.time <= flinsState.c2ShredEndAt + 1e-6;
          flinsState.c2ShredEndAt = sh.time + 7.0;
          if (!wasShred) {
            activeBuff.resShred.electro =
              (activeBuff.resShred.electro ?? 0) + 25;
          }
        }

        // 北国の嵐槍発動: 幽炎状態維持 & C2次の通常攻撃追撃武装(6s)
        if (effLbl === "北国の嵐槍" || effLbl === "北国の嵐槍 (C1)") {
          flinsState.infusionEndAt = Math.max(
            flinsState.infusionEndAt,
            sh.time + 10.0,
          );
          if (flinsState.cons >= 2) {
            flinsState.c2NextNaEndAt = sh.time + 6.0;
          }
        }

        // C2: 北国の嵐槍後6s間の次通常攻撃命中時、ATK50%の月感電追加ダメージ
        if (
          flinsState.cons >= 2 &&
          sh.time <= flinsState.c2NextNaEndAt + 1e-6 &&
          effectiveHit.category === "normal"
        ) {
          flinsState.c2NextNaEndAt = -99;
          enqueueInjectedHit({
            time: sh.time + 0.08,
            rotationIndex: sh.rotationIndex,
            slotIndex: slotIdx,
            activeSlot: getActiveSlotAt(sh.time + 0.08),
            actionLabel: sh.actionLabel,
            hit: {
              offset: 0,
              label: "北国の嵐槍・C2追撃 (月感電)",
              category: "lunar",
              element: "electro",
              scaleStat: "atk",
              multiplier: 0.5,
              gauge: 0,
              icdGroup: "none",
              lunarType: "charged",
            },
          });
        }

        // 満照＆雷雲あり時の追加月感電ヒット動的展開
        if (flinsState.isAscendant && flinsState.hasHydroPartner) {
          if (
            effLbl === "雷霆のシンフォニー" ||
            effLbl === "雷霆のシンフォニー (C1)"
          ) {
            enqueueInjectedHit({
              time: sh.time + 0.25,
              rotationIndex: sh.rotationIndex,
              slotIndex: slotIdx,
              activeSlot: getActiveSlotAt(sh.time + 0.25),
              actionLabel: sh.actionLabel,
              hit: {
                offset: 0,
                label: "雷霆のシンフォニー・追加 (月感電)",
                category: "lunar",
                element: "electro",
                scaleStat: "atk",
                multiplier: 1.8708,
                gauge: 0,
                icdGroup: "none",
                lunarType: "charged",
              },
            });
          } else if (effLbl === "旧儀・夜の賓客 初撃") {
            for (const [idx, d] of [
              [3, 0.35],
              [4, 0.5],
            ] as const) {
              enqueueInjectedHit({
                time: sh.time + d,
                rotationIndex: sh.rotationIndex,
                slotIndex: slotIdx,
                activeSlot: getActiveSlotAt(sh.time + d),
                actionLabel: sh.actionLabel,
                hit: {
                  offset: 0,
                  label: `旧儀・夜の賓客 中段${idx} (満照)`,
                  category: "lunar",
                  element: "electro",
                  scaleStat: "atk",
                  multiplier: 0.2923,
                  gauge: 0,
                  icdGroup: "none",
                  lunarType: "charged",
                },
              });
            }
          }
        }

        // C3(爆発Lv+3: ×1.18) / C5(スキルLv+3: ×1.18)
        if (
          c3BurstMult !== 1.0 &&
          (effLbl.startsWith("旧儀・夜の賓客") ||
            effLbl.startsWith("雷霆のシンフォニー"))
        ) {
          effectiveHit = {
            ...effectiveHit,
            multiplier: effectiveHit.multiplier * c3BurstMult,
          };
        }
        if (
          c5SkillMult !== 1.0 &&
          (effLbl.startsWith("北国の嵐槍") && !effLbl.includes("C2追撃") ||
            effLbl.startsWith("強化通常") ||
            effLbl === "強化重撃")
        ) {
          effectiveHit = {
            ...effectiveHit,
            multiplier: effectiveHit.multiplier * c5SkillMult,
          };
        }
      }
    }
    // ドゥリン 本質変転(黒蝕3連変換)・白/黒龍倍率切替・A1・A4・C1〜C6 動的適用
    if (durinState) {
      const dStats = optimizedStats[durinState.slotIndex];
      const durinRealAtk =
        slotIdx === durinState.slotIndex
          ? dStats.atk +
            dStats.baseAtk * (activeBuff.atkPct / 100) +
            activeBuff.atkFlat
          : dStats.atk;

      // A1 白焔の龍: 炎+関与元素耐性ダウン (-20% / 魔導2名以上 -35%)
      if (
        (durinState.a1ShredEndAt[effectiveHit.element] ?? -99) >=
        sh.time - 1e-6
      ) {
        const shred = durinState.hexCount >= 2 ? 35 : 20;
        activeBuff.resShred[effectiveHit.element] =
          (activeBuff.resShred[effectiveHit.element] ?? 0) + shred;
      }

      // C2: 炎+反応関与元素ダメージ+50% (チーム全員)
      if (
        durinState.cons >= 2 &&
        (durinState.c2DmgEndAt[effectiveHit.element] ?? -99) >= sh.time - 1e-6
      ) {
        activeBuff.dmgBonus[effectiveHit.element] =
          (activeBuff.dmgBonus[effectiveHit.element] ?? 0) + 50;
      }

      // C6 白焔: 敵防御-30% (他キャラ向け。ドゥリン本人の爆発は下記で防御無視30%と合成適用)
      if (
        durinState.cons >= 6 &&
        sh.time <= durinState.c6WhiteDefEndAt + 1e-6 &&
        !(
          slotIdx === durinState.slotIndex &&
          effectiveHit.category === "burst"
        )
      ) {
        activeBuff.defShred += 30;
      }

      // C1 白焔「輪廻啓発」: ドゥリン以外の出場キャラの攻撃へ +60%ATK (各キャラ20層 / C4期待値29層)
      if (
        durinState.cons >= 1 &&
        durinState.burstMode === "white" &&
        sh.time <= durinState.c1EndAt + 1e-6 &&
        slotIdx !== durinState.slotIndex &&
        slotIdx === sh.activeSlot &&
        durinState.c1StacksBySlot[slotIdx] > 0 &&
        (effectiveHit.category === "normal" ||
          effectiveHit.category === "charged" ||
          effectiveHit.category === "plunge" ||
          effectiveHit.category === "skill" ||
          effectiveHit.category === "burst")
      ) {
        durinState.c1StacksBySlot[slotIdx] -= 1;
        effectiveHit = {
          ...effectiveHit,
          customBonus: {
            ...(effectiveHit.customBonus ?? {}),
            flatDmg:
              (effectiveHit.customBonus?.flatDmg ?? 0) + durinRealAtk * 0.6,
          },
        };
      }

      // ドゥリン本人固有
      if (slotIdx === durinState.slotIndex) {
        const lbl = effectiveHit.label;
        const c3BurstMult = durinState.cons >= 3 ? 1.18 : 1.0;
        const c5SkillMult = durinState.cons >= 5 ? 1.18 : 1.0;

        // 自動E(白炎スキル)の水/氷編成時 → 変転・漆黒の否 3連ヒット変換
        if (lbl === "白炎スキル" && durinState.defaultMode === "black") {
          effectiveHit = {
            ...effectiveHit,
            label: "変転・漆黒の否 #1",
            multiplier: 1.3003 * c5SkillMult,
          };
          for (const [idx, d, m] of [
            [2, 0.2, 0.9576],
            [3, 0.4, 1.1635],
          ] as const) {
            enqueueInjectedHit({
              time: sh.time + d,
              rotationIndex: sh.rotationIndex,
              slotIndex: slotIdx,
              activeSlot: getActiveSlotAt(sh.time + d),
              actionLabel: sh.actionLabel,
              hit: {
                offset: 0,
                label: `変転・漆黒の否 #${idx}`,
                category: "skill",
                element: "pyro",
                scaleStat: "atk",
                multiplier: m,
                gauge: 1,
                icdGroup: "durin-e",
              },
            });
          }
        } else if (
          lbl === "白炎スキル" ||
          lbl === "変転・純白の正" ||
          lbl.startsWith("変転・漆黒の否")
        ) {
          if (c5SkillMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c5SkillMult,
            };
          }
        }

        // A1 黒蝕の龍: 自身の蒸発・溶解反応ダメ+40% (魔導2名以上+70%)
        if (
          durinState.burstMode === "black" ||
          (sh.time <= durinState.formEndAt + 1e-6 &&
            durinState.formMode === "black")
        ) {
          const ampB = durinState.hexCount >= 2 ? 70 : 40;
          activeBuff.reactionDmgBonus.vaporize =
            (activeBuff.reactionDmgBonus.vaporize ?? 0) + ampB;
          activeBuff.reactionDmgBonus.melt =
            (activeBuff.reactionDmgBonus.melt ?? 0) + ampB;
        }

        // 爆発初撃3段: 白焔 / 黒蝕倍率切替 + C3
        if (lbl === "ドゥリン爆発 1段") {
          const m = durinState.burstMode === "black" ? 2.2579 : 2.1413;
          effectiveHit = {
            ...effectiveHit,
            label:
              durinState.burstMode === "black"
                ? "漆黒の法則 1段"
                : "純白の法則 1段",
            multiplier: m * c3BurstMult,
          };
        } else if (lbl === "ドゥリン爆発 2段") {
          const m = durinState.burstMode === "black" ? 1.8317 : 1.7352;
          effectiveHit = {
            ...effectiveHit,
            label:
              durinState.burstMode === "black"
                ? "漆黒の法則 2段"
                : "純白の法則 2段",
            multiplier: m * c3BurstMult,
          };
        } else if (lbl === "ドゥリン爆発 3段") {
          const m = 2.0131;
          effectiveHit = {
            ...effectiveHit,
            label:
              durinState.burstMode === "black"
                ? "漆黒の法則 3段"
                : "純白の法則 3段",
            multiplier: m * c3BurstMult,
          };
        } else if (lbl === "ドゥリン龍追撃") {
          const isBlack = durinState.burstMode === "black";
          if (isBlack) durinState.blackDragonTickCount += 1;
          const m = isBlack ? 2.3371 : 1.7035;
          let a4Mult = 1.0;
          let a4Tag = "";
          if (durinState.a4Stacks > 0) {
            durinState.a4Stacks -= 1;
            a4Mult = 1 + Math.min(0.75, (durinRealAtk / 100) * 0.03);
            a4Tag = ` (A4 ${a4Mult.toFixed(2)}x)`;
          }
          effectiveHit = {
            ...effectiveHit,
            label: `${isBlack ? "黒蝕の龍" : "白焔の龍"}${a4Tag}`,
            multiplier: m * c3BurstMult,
            specialMult: (effectiveHit.specialMult ?? 1) * a4Mult,
          };
        }

        // C1 黒蝕「輪廻啓発」: 爆発ヒット時に2層消費して +150%ATK
        if (
          durinState.cons >= 1 &&
          durinState.burstMode === "black" &&
          sh.time <= durinState.c1EndAt + 1e-6 &&
          effectiveHit.category === "burst" &&
          durinState.c1StacksBySlot[slotIdx] >= 2
        ) {
          durinState.c1StacksBySlot[slotIdx] -= 2;
          effectiveHit = {
            ...effectiveHit,
            customBonus: {
              ...(effectiveHit.customBonus ?? {}),
              flatDmg:
                (effectiveHit.customBonus?.flatDmg ?? 0) + durinRealAtk * 1.5,
            },
          };
        }

        // C6: 爆発防御無視30% (+黒蝕追加40%=70% / +白焔敵防御-30%と合成51%)
        if (durinState.cons >= 6 && effectiveHit.category === "burst") {
          if (durinState.burstMode === "black") {
            activeBuff.defShred += 70;
          } else {
            const hasWhiteDebuff =
              sh.time <= durinState.c6WhiteDefEndAt + 1e-6;
            activeBuff.defShred += hasWhiteDebuff ? 51 : 30;
          }
        }
      }
    }
    // コロンビーナ 月兆の祝福(常時チーム月反応基礎ダメ+7%)・A1・A4・C1〜C6・月露浄化重撃
    if (columbinaState) {
      const colStats = optimizedStats[columbinaState.slotIndex];
      const inC2Bright = sh.time <= columbinaState.c2HpEndAt + 1e-6;
      const colRealHp =
        colStats.hp + (inC2Bright ? colStats.baseHp * 0.4 : 0);

      // 月兆の祝福: HP上限1000毎にチーム月反応基礎ダメ+0.2% (最大+7%)
      activeBuff.stellarBaseDmgBonus += Math.min(7, (colRealHp / 1000) * 0.2);

      // C2満照: 明照継続中(8s)、重力干渉の月反応タイプに応じて出場キャラへバフ
      if (
        columbinaState.cons >= 2 &&
        columbinaState.isAscendant &&
        inC2Bright &&
        slotIdx === sh.activeSlot &&
        columbinaState.c2ActiveType
      ) {
        if (columbinaState.c2ActiveType === "charged") {
          activeBuff.atkFlat += colRealHp * 0.01;
        } else if (columbinaState.c2ActiveType === "bloom") {
          activeBuff.em += colRealHp * 0.0035;
        } else if (columbinaState.c2ActiveType === "crystallize") {
          activeBuff.defFlat += colRealHp * 0.01;
        }
      }

      // C6: 月の領域中の月反応後8s間、関与元素のチーム全員会心ダメージ+80%
      if (
        columbinaState.cons >= 6 &&
        (columbinaState.c6ElemCdEndAt[effectiveHit.element] ?? -99) >=
          sh.time - 1e-6
      ) {
        activeBuff.cd += 80;
      }

      // C1〜C6: チーム全員の月反応ダメージ向上（独立乗算: 最大+20%）
      if (effectiveHit.lunarType && columbinaState.elevationBonus > 0) {
        effectiveHit = {
          ...effectiveHit,
          specialMult:
            (effectiveHit.specialMult ?? 1) *
            (1 + columbinaState.elevationBonus),
        };
      }

      // A4(新月の法則): 月の領域中の月籠共鳴に33%確率追加攻撃（期待値×1.33）
      if (
        sh.time <= columbinaState.burstEndAt + 1e-6 &&
        effectiveHit.lunarType === "crystallize" &&
        effectiveHit.label.includes("月籠")
      ) {
        effectiveHit = {
          ...effectiveHit,
          specialMult: (effectiveHit.specialMult ?? 1) * 1.33,
        };
      }

      // コロンビーナ本人固有
      if (slotIdx === columbinaState.slotIndex) {
        if (
          columbinaState.a1Stacks > 0 &&
          sh.time <= columbinaState.a1EndAt + 1e-6
        ) {
          activeBuff.cr += columbinaState.a1Stacks * 5;
        }
        if (inC2Bright) {
          activeBuff.hpPct += 40;
        }
        // C3(スキルLv+3: ×1.18) / C5(爆発Lv+3: ×1.18) ※重力干渉は生成時に×1.18済み
        if (
          columbinaState.cons >= 3 &&
          (sh.hit.label === "引力初撃" || sh.hit.label === "潮汐水波")
        ) {
          effectiveHit = {
            ...effectiveHit,
            multiplier: effectiveHit.multiplier * 1.18,
          };
        }
        if (columbinaState.cons >= 5 && sh.hit.label === "月の領域") {
          effectiveHit = {
            ...effectiveHit,
            multiplier: effectiveHit.multiplier * 1.18,
          };
        }
        if (sh.hit.label === "コロンビーナ重撃") {
          if (consumeOneDew()) {
            const remDew = dewState ? dewState.dew + dewState.moonridgeDew : 0;
            effectiveHit = {
              ...sh.hit,
              label: `月露浄化 #1 (月開花/残露${remDew})`,
              category: "lunar",
              element: "dendro",
              scaleStat: "hp",
              multiplier: 0.0272,
              lunarType: "bloom",
              specialMult:
                (sh.hit.specialMult ?? 1) *
                (1 + columbinaState.elevationBonus),
            };
            for (const [idx, d] of [
              [2, 0.15],
              [3, 0.3],
            ] as const) {
              enqueueInjectedHit({
                time: sh.time + d,
                rotationIndex: sh.rotationIndex,
                slotIndex: slotIdx,
                activeSlot: getActiveSlotAt(sh.time + d),
                actionLabel: sh.actionLabel,
                hit: {
                  offset: 0,
                  label: `月露浄化 #${idx} (月開花/残露${remDew})`,
                  category: "lunar",
                  element: "dendro",
                  scaleStat: "hp",
                  multiplier: 0.0272,
                  gauge: 0,
                  icdGroup: "none",
                  lunarType: "bloom",
                },
              });
            }
          }
        }
      }
    }
    // ネフェル 月兆祝福(常時チーム月開花基礎ダメ最大+14%)
    if (
      dewState &&
      dewState.neferSlotIndex >= 0 &&
      effectiveHit.lunarType === "bloom"
    ) {
      const nefIdx = dewState.neferSlotIndex;
      const nefEm =
        slotIdx === nefIdx
          ? optimizedStats[nefIdx].em + activeBuff.em
          : optimizedStats[nefIdx].em +
            (sh.time <= dewState.a1EmEndAt + 1e-6
              ? slots[nefIdx].constellation >= 2
                ? 200
                : 100
              : 0);
      activeBuff.stellarBaseDmgBonus += Math.min(14, nefEm * 0.0175);
    }
    // ネフェル 幻の戯 (草露1消費で本体2段＋残影月開花3段展開 & 偽りの帳 独立乗算+8%/層・3層EM+100/C2 5層EM+200) & 爆発 (偽りの帳消費+40%/層) & C1〜C6
    if (dewState && dewState.neferSlotIndex === slotIdx) {
      const cons = slots[slotIdx].constellation;
      const isAscendant = slotPartyFlags[slotIdx].moonsignCount >= 2;
      const maxVeil = cons >= 2 ? 5 : 3;
      const emBonusAmount = cons >= 2 ? 200 : 100;
      const emThreshold = cons >= 2 ? 5 : 3;
      const c3SkillMult = cons >= 3 ? 1.18 : 1.0;
      const c5BurstMult = cons >= 5 ? 1.18 : 1.0;
      // A1 / C2: 上限層到達後8秒間 EM+100 (C2: 5層でEM+200)
      if (isAscendant && sh.time <= dewState.a1EmEndAt + 1e-6) {
        activeBuff.em += emBonusAmount;
      }
      // C6: 満照時、ネフェルの月開花ダメージが15%向上 (独立乗算 ×1.15)
      const c6Elevation = cons >= 6 && isAscendant ? 1.15 : 1.0;

      if (sh.hit.label === "スキル展開" && c3SkillMult !== 1.0) {
        effectiveHit = {
          ...effectiveHit,
          multiplier: effectiveHit.multiplier * c3SkillMult,
          emMultiplier: (effectiveHit.emMultiplier ?? 0) * c3SkillMult,
        };
      } else if (sh.hit.label === "ネフェル重撃") {
        const inShadowDance =
          sh.time <= dewState.shadowDanceEndAt + 1e-6 &&
          dewState.shadowDanceCharges > 0;
        if (inShadowDance && consumeOneDew()) {
          dewState.shadowDanceCharges -= 1;
          if (isAscendant) {
            dewState.veilStacks = Math.min(maxVeil, dewState.veilStacks + 1);
            if (dewState.veilStacks >= emThreshold) {
              const wasActive = sh.time <= dewState.a1EmEndAt + 1e-6;
              dewState.a1EmEndAt = sh.time + 8.0;
              if (!wasActive) {
                activeBuff.em += emBonusAmount;
              }
            }
          }
          // LUNABASE: 偽りの帳 1層につき元の8%アップ (3層=1.24x, C2 5層=1.40x)
          const veilMult = 1 + dewState.veilStacks * 0.08;
          // C1: 幻の戯による月開花反応ダメージの基礎ダメージがEMの60%分アップ (偽りの帳と合わせて計算)
          const c1Add = cons >= 1 ? 0.6 : 0;
          const remDew = dewState.dew + dewState.moonridgeDew;
          // 1) 残影1段目(月開花 172.8% EM × C3)を本撃ヒットとして適用し、本体2段(スキル)＋残影2・3段(月開花)を動的挿入
          effectiveHit = {
            ...sh.hit,
            label: `幻影重撃・本撃 (残影1 / 残露${remDew})`,
            category: "lunar",
            element: "dendro",
            scaleStat: "em",
            multiplier: 1.728 * c3SkillMult + c1Add,
            specialMult: veilMult * c6Elevation,
            lunarType: "bloom",
          };
          // 本体1段目 (スキルダメ: 44.35%ATK+88.70%EM × C3)
          enqueueInjectedHit({
            time: sh.time + 0.05,
            rotationIndex: sh.rotationIndex,
            slotIndex: slotIdx,
            activeSlot: getActiveSlotAt(sh.time + 0.05),
            actionLabel: sh.actionLabel,
            hit: {
              offset: 0,
              label: "幻の戯・本体1段",
              category: "skill",
              element: "dendro",
              scaleStat: "atk",
              multiplier: 0.4435 * c3SkillMult,
              emMultiplier: 0.887 * c3SkillMult,
              specialMult: veilMult,
              gauge: 0,
              icdGroup: "none",
            },
          });
          // 本体2段目 (C6時は月開花 85% EM へ変化、通常時はスキル 57.66%ATK+115.32%EM × C3)
          enqueueInjectedHit({
            time: sh.time + 0.12,
            rotationIndex: sh.rotationIndex,
            slotIndex: slotIdx,
            activeSlot: getActiveSlotAt(sh.time + 0.12),
            actionLabel: sh.actionLabel,
            hit:
              cons >= 6
                ? {
                    offset: 0,
                    label: "幻の戯・本体2段 (C6月開花)",
                    category: "lunar",
                    element: "dendro",
                    scaleStat: "em",
                    multiplier: 0.85 + c1Add,
                    specialMult: veilMult * c6Elevation,
                    gauge: 0,
                    icdGroup: "none",
                    lunarType: "bloom",
                  }
                : {
                    offset: 0,
                    label: "幻の戯・本体2段",
                    category: "skill",
                    element: "dendro",
                    scaleStat: "atk",
                    multiplier: 0.5766 * c3SkillMult,
                    emMultiplier: 1.1532 * c3SkillMult,
                    specialMult: veilMult,
                    gauge: 0,
                    icdGroup: "none",
                  },
          });
          // 残影2段目 (月開花 172.8% EM × C3)
          enqueueInjectedHit({
            time: sh.time + 0.22,
            rotationIndex: sh.rotationIndex,
            slotIndex: slotIdx,
            activeSlot: getActiveSlotAt(sh.time + 0.22),
            actionLabel: sh.actionLabel,
            hit: {
              offset: 0,
              label: `幻影重撃・追撃1 (残影2 / 残露${remDew})`,
              category: "lunar",
              element: "dendro",
              scaleStat: "em",
              multiplier: 1.728 * c3SkillMult + c1Add,
              specialMult: veilMult * c6Elevation,
              gauge: 0,
              icdGroup: "none",
              lunarType: "bloom",
            },
          });
          // 残影3段目 (月開花 230.4% EM × C3)
          enqueueInjectedHit({
            time: sh.time + 0.4,
            rotationIndex: sh.rotationIndex,
            slotIndex: slotIdx,
            activeSlot: getActiveSlotAt(sh.time + 0.4),
            actionLabel: sh.actionLabel,
            hit: {
              offset: 0,
              label: `幻影重撃・追撃2 (残影3 / 残露${remDew})`,
              category: "lunar",
              element: "dendro",
              scaleStat: "em",
              multiplier: 2.304 * c3SkillMult + c1Add,
              specialMult: veilMult * c6Elevation,
              gauge: 0,
              icdGroup: "none",
              lunarType: "bloom",
            },
          });
          // C6追加攻撃: 幻の戯終了時、月開花 120% EM
          if (cons >= 6) {
            enqueueInjectedHit({
              time: sh.time + 0.52,
              rotationIndex: sh.rotationIndex,
              slotIndex: slotIdx,
              activeSlot: getActiveSlotAt(sh.time + 0.52),
              actionLabel: sh.actionLabel,
              hit: {
                offset: 0,
                label: "幻の戯・C6追撃 (月開花)",
                category: "lunar",
                element: "dendro",
                scaleStat: "em",
                multiplier: 1.2 + c1Add,
                specialMult: veilMult * c6Elevation,
                gauge: 0,
                icdGroup: "none",
                lunarType: "bloom",
              },
            });
          }
        } else {
          // 影の舞外または草露0 → 通常重撃(Lv10: 235.58% ATK)
          effectiveHit = {
            ...sh.hit,
            label: "通常重撃 (草露不足/影舞外)",
            category: "charged",
            scaleStat: "atk",
            multiplier: 2.3558,
            lunarType: undefined,
          };
        }
      } else if (sh.hit.category === "burst") {
        // 爆発Q: 1段目発動時に偽りの帳を全消費し、1段目・2段目双方に +40%/層 (C5: ×1.18) のダメバフを適用
        const perVeilBonus = 40 * c5BurstMult;
        if (sh.hit.label === "爆発1段") {
          const consumed = dewState.veilStacks;
          dewState.veilStacks = 0;
          (artifactHitStates[slotIdx].data as Record<string, unknown>).neferQVeil = consumed;
          if (consumed > 0) {
            activeBuff.dmgBonus.burst =
              (activeBuff.dmgBonus.burst ?? 0) + consumed * perVeilBonus;
          }
          effectiveHit = {
            ...effectiveHit,
            multiplier: effectiveHit.multiplier * c5BurstMult,
            emMultiplier: (effectiveHit.emMultiplier ?? 0) * c5BurstMult,
            label:
              consumed > 0
                ? `爆発1段 (${consumed}層消費/+${Math.round(consumed * perVeilBonus)}%)`
                : "爆発1段",
          };
        } else if (sh.hit.label === "爆発2段") {
          const consumed =
            ((artifactHitStates[slotIdx].data as Record<string, unknown>).neferQVeil as number | undefined) ?? 0;
          if (consumed > 0) {
            activeBuff.dmgBonus.burst =
              (activeBuff.dmgBonus.burst ?? 0) + consumed * perVeilBonus;
          }
          effectiveHit = {
            ...effectiveHit,
            multiplier: effectiveHit.multiplier * c5BurstMult,
            emMultiplier: (effectiveHit.emMultiplier ?? 0) * c5BurstMult,
            label:
              consumed > 0
                ? `爆発2段 (${consumed}層消費/+${Math.round(consumed * perVeilBonus)}%)`
                : "爆発2段",
          };
        }
      }
    }
    // ラウマ 月兆祝福(常時チーム月開花基礎ダメ+14%)・耐性ダウン・A1(満照月開花CR+10/CD+20)・A4・蒼の讃歌・C1〜C6 動的適用
    if (laumaState) {
      const lStats = optimizedStats[laumaState.slotIndex];
      const laumaRealEm =
        slotIdx === laumaState.slotIndex
          ? lStats.em + activeBuff.em
          : lStats.em;
      const c3BurstMult = laumaState.cons >= 3 ? 1.18 : 1.0;
      const c5SkillMult = laumaState.cons >= 5 ? 1.18 : 1.0;

      // ラウマ本人固有 (耐性ダウン・A1・C6聖域追撃・C6通常変換・hE月開花倍率・C5スキルLv+3)
      if (slotIdx === laumaState.slotIndex) {
        const lbl = effectiveHit.label;
        // A4(甘泉に捧ぐ禊): EM1毎スキルダメ+0.04% (最大+32%)
        activeBuff.dmgBonus.skill =
          (activeBuff.dmgBonus.skill ?? 0) + Math.min(32, laumaRealEm * 0.04);

        if (
          lbl === "霜林一回押し" ||
          lbl === "霜林長押し初撃" ||
          lbl === "霜林長押し月開花" ||
          lbl === "霜林追撃"
        ) {
          laumaState.shredEndAt = sh.time + 10.0;
          if (lbl === "霜林一回押し" || lbl === "霜林長押し初撃") {
            laumaState.a1EndAt = sh.time + 20.0;
            laumaState.c6SanctuaryProcs = 0;
            if (laumaState.cons >= 1) {
              laumaState.c1HealEndAt = sh.time + 20.0;
            }
          }
          if (lbl === "霜林長押し月開花") {
            const consumed = Math.max(1, laumaState.lastHoldDewConsumed);
            effectiveHit = {
              ...effectiveHit,
              label: `霜林長押し (月開花×${consumed}滴)`,
              multiplier: 2.736 * consumed * c5SkillMult,
            };
          } else if (c5SkillMult !== 1.0) {
            effectiveHit = {
              ...effectiveHit,
              multiplier: effectiveHit.multiplier * c5SkillMult,
              emMultiplier: effectiveHit.emMultiplier
                ? effectiveHit.emMultiplier * c5SkillMult
                : undefined,
            };
          }
        }

        // C6: 霜林の聖域追撃時、追加で185% EM月開花ダメージ(最大8回) & 蒼の讃歌+2層
        if (
          laumaState.cons >= 6 &&
          lbl === "霜林追撃" &&
          laumaState.c6SanctuaryProcs < 8
        ) {
          laumaState.c6SanctuaryProcs += 1;
          laumaState.paleHymnStacks += 2;
          laumaState.paleHymnEndAt = sh.time + 15.0;
          enqueueInjectedHit({
            time: sh.time + 0.05,
            rotationIndex: sh.rotationIndex,
            slotIndex: slotIdx,
            activeSlot: getActiveSlotAt(sh.time + 0.05),
            actionLabel: sh.actionLabel,
            hit: {
              offset: 0,
              label: "霜林の聖域・C6聖域 (月開花)",
              category: "lunar",
              element: "dendro",
              scaleStat: "em",
              multiplier: 1.85,
              gauge: 0,
              icdGroup: "none",
              lunarType: "bloom",
            },
          });
        }

        // C6: 蒼の讃歌所持中の通常攻撃 → 1層消費し150% EM月開花へ変換
        if (
          laumaState.cons >= 6 &&
          lbl.startsWith("通常") &&
          laumaState.paleHymnStacks > 0 &&
          sh.time <= laumaState.paleHymnEndAt + 1e-6
        ) {
          laumaState.paleHymnStacks -= 1;
          effectiveHit = {
            ...effectiveHit,
            label: `${lbl} (C6月開花)`,
            category: "lunar",
            element: "dendro",
            scaleStat: "em",
            multiplier: 1.5,
            gauge: 0,
            lunarType: "bloom",
          };
        }
      }

      // チーム全体適用
      // 草・水耐性-25% (10s)
      if (sh.time <= laumaState.shredEndAt + 1e-6) {
        activeBuff.resShred.dendro = (activeBuff.resShred.dendro ?? 0) + 25;
        activeBuff.resShred.hydro = (activeBuff.resShred.hydro ?? 0) + 25;
      }

      // 月兆祝福(千響の恩寵): 常時チーム月開花基礎ダメ+0.0175%*EM (最大+14%)
      if (effectiveHit.lunarType === "bloom") {
        activeBuff.stellarBaseDmgBonus += Math.min(14, laumaRealEm * 0.0175);
      }

      // A1(満照): E後20s、チーム月開花反応のCR+10% / CD+20%
      if (
        laumaState.isAscendant &&
        sh.time <= laumaState.a1EndAt + 1e-6 &&
        effectiveHit.lunarType === "bloom"
      ) {
        effectiveHit = {
          ...effectiveHit,
          customBonus: {
            ...(effectiveHit.customBonus ?? {}),
            cr: (effectiveHit.customBonus?.cr ?? 0) + 10,
            cd: (effectiveHit.customBonus?.cd ?? 0) + 20,
          },
        };
      }

      // C2(満照): チーム全員の月開花反応ダメ+40%
      if (laumaState.cons >= 2 && laumaState.isAscendant) {
        activeBuff.reactionDmgBonus.lunarBloom =
          (activeBuff.reactionDmgBonus.lunarBloom ?? 0) + 40;
      }

      // C6(満照): チーム全員の月開花反応ダメ+25%向上 (独立乗算)
      if (
        laumaState.cons >= 6 &&
        laumaState.isAscendant &&
        effectiveHit.lunarType === "bloom"
      ) {
        effectiveHit = {
          ...effectiveHit,
          specialMult: (effectiveHit.specialMult ?? 1) * 1.25,
        };
      }

      // 蒼の讃歌 消費＆実数加算 (開花/超開花/烈開花 +499.97%EM[×C3]+C2:+500%EM / 月開花 +400.03%EM[×C3]+C2:+400%EM)
      if (
        laumaState.paleHymnStacks > 0 &&
        sh.time <= laumaState.paleHymnEndAt + 1e-6
      ) {
        const isLaumaC6Sanctuary =
          slotIdx === laumaState.slotIndex &&
          effectiveHit.label.includes("C6聖域");
        if (effectiveHit.lunarType === "bloom" && !isLaumaC6Sanctuary) {
          laumaState.paleHymnStacks -= 1;
          const flatAdd =
            laumaRealEm *
            (4.0003 * c3BurstMult + (laumaState.cons >= 2 ? 4.0 : 0));
          effectiveHit = {
            ...effectiveHit,
            customBonus: {
              ...(effectiveHit.customBonus ?? {}),
              flatDmg: (effectiveHit.customBonus?.flatDmg ?? 0) + flatAdd,
            },
          };
        } else if (
          auraRes.transformative === "bloom" ||
          auraRes.transformative === "hyperbloom" ||
          auraRes.transformative === "burgeon"
        ) {
          laumaState.paleHymnStacks -= 1;
          const flatAdd =
            laumaRealEm *
            (4.9997 * c3BurstMult + (laumaState.cons >= 2 ? 5.0 : 0));
          if (!activeBuff.flatDmg) activeBuff.flatDmg = {};
          activeBuff.flatDmg[auraRes.transformative] =
            (activeBuff.flatDmg[auraRes.transformative] ?? 0) + flatAdd;
        }
      }

      // C1: E/Q後20s間、チーム月開花反応で出場キャラをEM500%回復 (1.9s CD)
      if (
        laumaState.cons >= 1 &&
        sh.time <= laumaState.c1HealEndAt + 1e-6 &&
        sh.time >= laumaState.c1NextHealAt - 1e-6 &&
        (effectiveHit.lunarType === "bloom" ||
          auraRes.reaction === "bloom" ||
          auraRes.reaction === "lunarBloom")
      ) {
        laumaState.c1NextHealAt = sh.time + 1.9;
        combatEngine.applyHeal(
          sh.time,
          sh.activeSlot,
          laumaRealEm * 5.0,
          "ラウマC1回復",
        );
      }
    }
    // 八重神子 レベレーション: 殺生櫻の強化ヒット (+0.8*ATK 実数加算, 2.5s毎)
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

    // 月兆・満照 (ナド・クライ2名以上): 非ナドキャラの元素別ステータスに応じたチーム月反応ダメージアップ (最大+36%)
    if (effectiveHit.lunarType && (slotPartyFlags[0]?.moonsignCount ?? 0) >= 2) {
      const moonsignCharSet = new Set([
        "columbina", "flins", "ineffa", "nefer", "lauma", "zibai", "linnea", "jahoda", "aino", "illuga",
      ]);
      let nonMoonsignLunarBonus = 0;
      for (let mIdx = 0; mIdx < chars.length; mIdx++) {
        if (moonsignCharSet.has(chars[mIdx].id)) continue;
        const mSt = optimizedStats[mIdx];
        const mEl = chars[mIdx].element;
        const val =
          mEl === "pyro" || mEl === "electro" || mEl === "cryo"
            ? (mSt.atk / 100) * 0.9
            : mEl === "hydro"
              ? (mSt.hp / 1000) * 0.6
              : mEl === "geo"
                ? (mSt.def / 100) * 1.0
                : mEl === "anemo" || mEl === "dendro"
                  ? (mSt.em / 100) * 2.25
                  : 0;
        if (val > nonMoonsignLunarBonus) nonMoonsignLunarBonus = val;
      }
      const cappedBonus = Math.min(36, nonMoonsignLunarBonus);
      if (cappedBonus > 0) {
        const lKey =
          effectiveHit.lunarType === "bloom"
            ? "lunarBloom"
            : effectiveHit.lunarType === "charged"
              ? "lunarCharged"
              : "lunarCrystallize";
        activeBuff.reactionDmgBonus[lKey] = (activeBuff.reactionDmgBonus[lKey] ?? 0) + cappedBonus;
      }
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
      stellarConductStacks:
        auraEngine.stellarConductStacks +
        (anastasiaState && auraEngine.isPolestarActive() ? 1 : 0),
      stellarSwirlStacks: auraEngine.stellarSwirlStacks,
      skipLunarChargedInline: true,
    });

    charTotalDpr[slotIdx] += out.expectedDmg;
    combatEngine.applyDamageToEnemy(sh.time, out.expectedDmg);
    if (rotIdx < charPerRotDpr[slotIdx].length) {
      charPerRotDpr[slotIdx][rotIdx] += out.expectedDmg;
    }
    charByCategory[slotIdx][effectiveHit.category] =
      (charByCategory[slotIdx][effectiveHit.category] ?? 0) + out.expectedDmg;
    elementalTotals[effectiveHit.element] =
      (elementalTotals[effectiveHit.element] ?? 0) + out.expectedDmg;

    damageLogs.push({
      time: Number(sh.time.toFixed(2)),
      rotationIndex: rotIdx,
      slotIndex: slotIdx,
      charId: char.id,
      charName: char.name,
      actionLabel: sh.actionLabel,
      hitLabel: effectiveHit.label,
      element: effectiveHit.element,
      category: effectiveHit.category,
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

    // 武器追加ダメージヒット（例: 天空の刃の衝天の勢い 物理追加ダメージ）
    if (weaponProcHit) {
      const procOut = computeHitDamage({
        hit: { ...weaponProcHit, offset: 0 },
        stats,
        activeBuff,
        auraRes: { applied: false },
        charLevel: slots[slotIdx].level,
        enemyLevel: settings.enemyLevel,
        enemyBaseRes: settings.enemyBaseRes,
        superconductActive: auraEngine.isSuperconductActive(),
        polestarActive: auraEngine.isPolestarActive(),
        stellarConductStacks: auraEngine.stellarConductStacks,
        stellarSwirlStacks: auraEngine.stellarSwirlStacks,
      });
      charTotalDpr[slotIdx] += procOut.expectedDmg;
      combatEngine.applyDamageToEnemy(sh.time, procOut.expectedDmg);
      if (rotIdx < charPerRotDpr[slotIdx].length) {
        charPerRotDpr[slotIdx][rotIdx] += procOut.expectedDmg;
      }
      charByCategory[slotIdx][weaponProcHit.category] =
        (charByCategory[slotIdx][weaponProcHit.category] ?? 0) + procOut.expectedDmg;
      elementalTotals[weaponProcHit.element] =
        (elementalTotals[weaponProcHit.element] ?? 0) + procOut.expectedDmg;
      damageLogs.push({
        time: Number(sh.time.toFixed(2)),
        rotationIndex: rotIdx,
        slotIndex: slotIdx,
        charId: char.id,
        charName: char.name,
        actionLabel: hitWeapon.name,
        hitLabel: weaponProcHit.label,
        element: weaponProcHit.element,
        category: weaponProcHit.category,
        expectedDmg: Math.round(procOut.expectedDmg),
        minDmg: Math.round(procOut.minDmg),
        maxDmg: Math.round(procOut.maxDmg),
        critRate: Number(procOut.critRate.toFixed(1)),
        critDmg: Number(procOut.critDmg.toFixed(1)),
        atk: Math.round(stats.atk + stats.baseAtk * (activeBuff.atkPct / 100) + activeBuff.atkFlat),
        hp: Math.round(stats.hp + stats.baseHp * (activeBuff.hpPct / 100) + activeBuff.hpFlat),
        def: Math.round(stats.def + stats.baseDef * (activeBuff.defPct / 100) + activeBuff.defFlat),
        em: Math.round(stats.em + activeBuff.em),
        dmgBonusPct: Number(procOut.dmgBonusPct.toFixed(1)),
        resMult: Number(procOut.resMult.toFixed(3)),
        defMult: Number(procOut.defMult.toFixed(3)),
        formulaNote: procOut.formulaNote,
      });
    }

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
        // 滅浄三業 (スキル命中) で深林4セットの草耐性-30%(8s)を更新
        if (artifacts[nahidaSlotIdx].id === "deepwoodmemories") {
          dynamicRuntimeBuffs.push({
            id: `art4-dyn:${nahidaSlotIdx}:deepwoodmemories:${sh.time.toFixed(2)}`,
            sourceSlot: nahidaSlotIdx,
            target: "party",
            start: sh.time,
            end: sh.time + 8,
            spec: {
              id: "art4:deepwoodmemories",
              label: "深林4 (草耐性-30%)",
              target: "party",
              startOffset: 0,
              duration: 8,
              stats: { resShred: { dendro: 30 } },
            },
          });
        }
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
        combatEngine.applyDamageToEnemy(sh.time, triOut.expectedDmg);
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

    // =========================================================================
    // 原神 Wiki* 準拠: 月反応(月感電/月結晶)・星反応(星拡散風/星拡散氷) 関与キャラ合算
    // =========================================================================
    if (auraRes.applied && sh.hit.element !== "physical") {
      recordElemApplier(sh.hit.element, slotIdx, sh.time);
    }

    const emitTeamReaction = (
      kind: TeamReactionKind,
      atTime: number,
      rIdx: number,
      actSlot: number,
      participantIndices: number[],
      coefOverride?: number,
    ) => {
      if (participantIndices.length === 0) return;
      const participants: TeamReactionParticipant[] = participantIndices.map((pIdx) => {
        const pBuff = createEmptyStatBlock();
        const pApplied = new Set<string>();
        for (let bi = allBuffs.length - 1; bi >= 0; bi--) {
          const ob = allBuffs[bi];
          if (atTime < ob.start || atTime > ob.end) continue;
          if (ob.target === "self" && ob.sourceSlot !== pIdx) continue;
          if (ob.target === "active" && actSlot !== pIdx) continue;
          const isGlobalUnique = ob.spec.id.startsWith("art4:") || ob.spec.id.startsWith("vv-");
          const dKey = isGlobalUnique ? ob.spec.id : `${ob.sourceSlot}:${ob.spec.id}`;
          if (pApplied.has(dKey)) continue;
          pApplied.add(dKey);
          if (ob.spec.stats) mergeStatBlock(pBuff, ob.spec.stats);
          if (ob.spec.dynamic) {
            mergeStatBlock(
              pBuff,
              ob.spec.dynamic({
                sourceChar: chars[ob.sourceSlot],
                sourceSlot: slots[ob.sourceSlot],
                sourceStats: getEffectiveSourceStats(ob.sourceSlot, ob.spec.id),
                targetSlot: slots[pIdx],
                partySlots: slots,
                partyElements,
                stellarConductStacks: auraEngine.stellarConductStacks,
                stellarSwirlStacks: auraEngine.stellarSwirlStacks,
              }),
            );
          }
        }
        let extraElevationPct = 0;
        let extraMult = 1.0;
        if (kind === "lunarCharged" || kind === "lunarCrystallize") {
          if (columbinaState) {
            const cSt = optimizedStats[columbinaState.slotIndex];
            const cHp = cSt.hp + (columbinaState.cons >= 2 ? cSt.baseHp * 0.4 : 0);
            pBuff.stellarBaseDmgBonus += Math.min(7, (cHp / 1000) * 0.2);
            extraElevationPct += columbinaState.elevationBonus * 100;
            if (kind === "lunarCharged" && atTime <= columbinaState.burstEndAt + 1e-6) {
              extraMult *= 1.33;
            }
          }
          if (kind === "lunarCharged") {
            if (ineffaState) {
              const iSt = optimizedStats[ineffaState.slotIndex];
              pBuff.stellarBaseDmgBonus += Math.min(14, (iSt.atk / 100) * 0.7);
            }
            if (flinsState) {
              const fSt = optimizedStats[flinsState.slotIndex];
              pBuff.stellarBaseDmgBonus += Math.min(14, (fSt.atk / 100) * 0.7);
              if (flinsState.cons >= 6) {
                extraElevationPct +=
                  (pIdx === flinsState.slotIndex ? 35 : 0) + (flinsState.isAscendant ? 10 : 0);
              }
            }
          }
          if ((slotPartyFlags[0]?.moonsignCount ?? 0) >= 2) {
            const moonsignCharSet = new Set([
              "columbina", "flins", "ineffa", "nefer", "lauma", "zibai", "linnea", "jahoda", "aino", "illuga",
            ]);
            let nonMsBonus = 0;
            for (let mIdx = 0; mIdx < chars.length; mIdx++) {
              if (moonsignCharSet.has(chars[mIdx].id)) continue;
              const mSt = optimizedStats[mIdx];
              const mEl = chars[mIdx].element;
              const val =
                mEl === "pyro" || mEl === "electro" || mEl === "cryo"
                  ? (mSt.atk / 100) * 0.9
                  : mEl === "hydro"
                    ? (mSt.hp / 1000) * 0.6
                    : mEl === "geo"
                      ? (mSt.def / 100) * 1.0
                      : mEl === "anemo" || mEl === "dendro"
                        ? (mSt.em / 100) * 2.25
                        : 0;
              if (val > nonMsBonus) nonMsBonus = val;
            }
            const capped = Math.min(36, nonMsBonus);
            if (capped > 0) {
              pBuff.reactionDmgBonus[kind] = (pBuff.reactionDmgBonus[kind] ?? 0) + capped;
            }
          }
        } else {
          // 星拡散: アナスターシャ固有天賦「果たすべき追悼」(星拡散の基礎反応係数+10%)
          if (anastasiaState) {
            extraMult *= 1.1;
          }
        }
        return {
          slotIndex: pIdx,
          stats: optimizedStats[pIdx],
          activeBuff: pBuff,
          extraElevationPct,
          extraMult,
        };
      });

      const teamRes = computeTeamReactionDamage({
        kind,
        coefOverride,
        participants,
        enemyBaseRes: settings.enemyBaseRes,
      });

      const catKey =
        kind === "lunarCharged" || kind === "lunarCrystallize" ? "lunar" : "stellarSwirl";
      for (const contrib of teamRes.contributions) {
        if (contrib.expectedDmg <= 0) continue;
        const cIdx = contrib.slotIndex;
        charTotalDpr[cIdx] += contrib.expectedDmg;
        combatEngine.applyDamageToEnemy(atTime, contrib.expectedDmg);
        if (rIdx < charPerRotDpr[cIdx].length) {
          charPerRotDpr[cIdx][rIdx] += contrib.expectedDmg;
        }
        charByCategory[cIdx][catKey] =
          (charByCategory[cIdx][catKey] ?? 0) + contrib.expectedDmg;
        elementalTotals[teamRes.element] =
          (elementalTotals[teamRes.element] ?? 0) + contrib.expectedDmg;
        damageLogs.push({
          time: Number(atTime.toFixed(2)),
          rotationIndex: rIdx,
          slotIndex: cIdx,
          charId: chars[cIdx].id,
          charName: chars[cIdx].name,
          actionLabel: teamRes.label,
          hitLabel: teamRes.label,
          element: teamRes.element,
          category: catKey,
          reaction: teamRes.reactionType,
          expectedDmg: Math.round(contrib.expectedDmg),
          minDmg: Math.round(contrib.minDmg),
          maxDmg: Math.round(contrib.maxDmg),
          critRate: Number(contrib.critRate.toFixed(1)),
          critDmg: Number(contrib.critDmg.toFixed(1)),
          atk: Math.round(optimizedStats[cIdx].atk),
          hp: Math.round(optimizedStats[cIdx].hp),
          def: Math.round(optimizedStats[cIdx].def),
          em: Math.round(optimizedStats[cIdx].em),
          dmgBonusPct: 0,
          resMult: Number(contrib.resMult.toFixed(3)),
          defMult: 1,
          formulaNote: contrib.formulaNote,
        });
      }
    };

    // 星の嵐 3秒経過時の爆発チェック (星拡散・氷: 3秒内3回 or アナスターシャありで係数1.8、通常1.2)
    if (stellarStormExplodeAt >= 0 && sh.time >= stellarStormExplodeAt - 1e-6) {
      const stormCoef = stellarStormSwirls >= 3 || anastasiaState ? 1.8 : 1.2;
      const pList = getReactionParticipants(["cryo", "anemo"], stellarStormExplodeAt, stellarStormTriggerSlot);
      emitTeamReaction("stellarSwirlCryo", stellarStormExplodeAt, stellarStormRotIdx, stellarStormActiveSlot, pList, stormCoef);
      stellarStormExplodeAt = -1;
      stellarStormSwirls = 0;
    }

    if (auraRes.transformative === "lunarCharged") {
      const pList = getReactionParticipants(["hydro", "electro"], sh.time, slotIdx);
      emitTeamReaction("lunarCharged", sh.time, rotIdx, sh.activeSlot, pList);
    }

    if (auraRes.lunarCrystallizeCageTriggered) {
      // 月結晶・月籠共鳴: 3基の月籠がそれぞれ1回ずつ攻撃 (計3ヒット)
      const pList = getReactionParticipants(["hydro", "geo"], sh.time, slotIdx);
      for (let cageIdx = 0; cageIdx < 3; cageIdx++) {
        emitTeamReaction("lunarCrystallize", sh.time, rotIdx, sh.activeSlot, pList);
      }
    }

    if (auraRes.stellarSwirlTriggered) {
      const pList = getReactionParticipants(["cryo", "anemo"], sh.time, slotIdx);
      emitTeamReaction("stellarSwirlAnemo", sh.time, rotIdx, sh.activeSlot, pList);
      if (stellarStormExplodeAt < 0) {
        stellarStormExplodeAt = sh.time + 3.0;
        stellarStormSwirls = 1;
        stellarStormRotIdx = rotIdx;
        stellarStormActiveSlot = sh.activeSlot;
        stellarStormTriggerSlot = slotIdx;
      } else {
        stellarStormSwirls += 1;
      }
    }
  }

  advanceCombatStateTo(totalDuration);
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
    resolvedMains: optimizedStats[idx].resolvedMains ?? slots[idx].mains,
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
    combatSummary: combatEngine.buildSummary(),
  };
}
