import { AlertTriangle, Clock, Copy, GripVertical, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { getCharacterById } from "../data/characters";
import { assetUrl, CHAR_SLOT_COLORS } from "../engine/constants";
import {
  DASH_COMBO_ID,
  JUMP_COMBO_ID,
  MOVE_CANCEL_META,
  WAIT_COMBO_ID,
  WALK_COMBO_ID,
} from "../types/sim";
import type {
  PartySlotConfig,
  RotationMode,
  RotationStep,
  TimelineWarning,
} from "../types/sim";

interface Props {
  slots: PartySlotConfig[];
  rotations: RotationStep[][];
  mode: RotationMode;
  rotationCount: number;
  warnings: TimelineWarning[];
  perRotationDuration: number[];
  onChangeMode: (mode: RotationMode) => void;
  onChangeRotationCount: (count: number) => void;
  onChangeRotations: (next: RotationStep[][]) => void;
}

type WaitUnit = "sec" | "frame";

const QUICK_WAITS_SEC = [0.2, 0.5, 1.0, 2.0];
const QUICK_WAITS_FRAME = [6, 12, 21, 30, 60];

function formatDurationSec(sec: number): string {
  return String(Number(sec.toFixed(3)));
}

export function RotationBuilder({
  slots,
  rotations,
  mode,
  rotationCount,
  warnings,
  perRotationDuration,
  onChangeMode,
  onChangeRotationCount,
  onChangeRotations,
}: Props) {
  const [activeRotIdx, setActiveRotIdx] = useState(0);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [waitUnit, setWaitUnit] = useState<WaitUnit>("frame");
  const [waitInputSec, setWaitInputSec] = useState<number>(0.5);
  const [waitInputFrames, setWaitInputFrames] = useState<number>(12);

  const safeIdx = Math.min(activeRotIdx, rotationCount - 1);
  const currentSteps = rotations[safeIdx] ?? [];
  const maxRotations = mode === "spiral" ? 4 : 6;

  const updateCurrentSteps = (nextSteps: RotationStep[]) => {
    const copy = Array.from({ length: Math.max(rotations.length, rotationCount) }, (_, i) =>
      i === safeIdx ? nextSteps : rotations[i] ?? [],
    );
    onChangeRotations(copy);
  };

  const addCombo = (
    slotIndex: number,
    comboId: string,
    normalFollowUp?: "c" | "d" | "cd",
  ) => {
    const slot = slots[slotIndex];
    const char = slot ? getCharacterById(slot.charId) : undefined;
    const charCombos = char ? (char.getCombos ? char.getCombos(slot.constellation) : char.combos) : [];
    const combo = charCombos.find((c) => c.id === comboId);

    // 直前ステップが同一キャラの N(x) で間に wait がなく、今回が重撃なら N(x)C に自動で1括り化
    const last = currentSteps[currentSteps.length - 1];
    if (
      !normalFollowUp &&
      combo?.kind === "charged" &&
      last &&
      last.slotIndex === slotIndex &&
      !last.normalFollowUp
    ) {
      const lastCombo = charCombos.find((c) => c.id === last.comboId);
      if (lastCombo?.normalSequence && lastCombo.normalSequence.length > 0) {
        const next = [...currentSteps];
        next[next.length - 1] = { ...last, normalFollowUp: "c" };
        updateCurrentSteps(next);
        return;
      }
    }

    // 片手剣・長柄武器キャラは直前に通常攻撃がない単独Cボタン押下時、自動でN1C(1括り)として追加
    const NO_AUTO_N1_CHAR_IDS = new Set(["iansan", "arlecchino", "skirk"]);
    if (
      !normalFollowUp &&
      char &&
      (char.weaponType === "sword" || char.weaponType === "polearm") &&
      !NO_AUTO_N1_CHAR_IDS.has(char.id) &&
      (comboId === "c" || comboId === "ca") &&
      combo?.kind === "charged" &&
      !combo.hits.some((h) => h.category === "normal")
    ) {
      const prevIsSameNormal =
        last != null &&
        last.slotIndex === slotIndex &&
        charCombos.find((c) => c.id === last.comboId)?.kind === "normal";
      const nxCombo = charCombos.find((c) => c.normalSequence && c.normalSequence.length > 0);
      if (!prevIsSameNormal && nxCombo) {
        const step: RotationStep = {
          uid: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          slotIndex,
          comboId: nxCombo.id,
          normalCount: 1,
          normalFollowUp: "c",
        };
        updateCurrentSteps([...currentSteps, step]);
        return;
      }
    }

    const step: RotationStep = {
      uid: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      slotIndex,
      comboId,
      ...(combo?.normalSequence ? { normalCount: 1 } : {}),
      ...(normalFollowUp ? { normalFollowUp } : {}),
      ...(combo?.customWaitMeta ? { waitFrames: combo.customWaitMeta.defaultFrames } : {}),
    };
    updateCurrentSteps([...currentSteps, step]);
  };

  const updateNormalCount = (index: number, rawVal: number, maxN: number) => {
    const target = currentSteps[index];
    if (!target) return;
    const clamped = Math.max(
      1,
      Math.min(maxN, Math.round(Number.isFinite(rawVal) ? rawVal : 1)),
    );
    const next = [...currentSteps];
    next[index] = { ...target, normalCount: clamped };
    updateCurrentSteps(next);
  };

  const updateComboWaitFrames = (index: number, rawVal: number, maxF: number) => {
    const target = currentSteps[index];
    if (!target) return;
    const clamped = Math.max(
      0,
      Math.min(maxF, Math.round(Number.isFinite(rawVal) ? rawVal : 0)),
    );
    const next = [...currentSteps];
    next[index] = { ...target, waitFrames: clamped };
    updateCurrentSteps(next);
  };

  const addMoveStep = (slotIndex: number, moveComboId: string) => {
    // 直前ステップが同一キャラの N(x) / N(x)C で間に wait がなく、今回がダッシュ(D)なら N(x)d / N(x)Cd に1括り化
    const last = currentSteps[currentSteps.length - 1];
    if (
      moveComboId === DASH_COMBO_ID &&
      last &&
      last.slotIndex >= 0 &&
      (slotIndex < 0 || slotIndex === last.slotIndex) &&
      (!last.normalFollowUp || last.normalFollowUp === "c")
    ) {
      const slot = slots[last.slotIndex];
      const char = slot ? getCharacterById(slot.charId) : undefined;
      const charCombos = char ? (char.getCombos ? char.getCombos(slot.constellation) : char.combos) : [];
      const lastCombo = charCombos.find((c) => c.id === last.comboId);
      if (lastCombo?.normalSequence && lastCombo.normalSequence.length > 0) {
        const next = [...currentSteps];
        next[next.length - 1] = {
          ...last,
          normalFollowUp: last.normalFollowUp === "c" ? "cd" : "d",
        };
        updateCurrentSteps(next);
        return;
      }
    }

    const step: RotationStep = {
      uid: `mv-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      slotIndex,
      comboId: moveComboId,
    };
    updateCurrentSteps([...currentSteps, step]);
  };

  const addWaitStep = (
    slotIndex: number,
    opts?: { sec?: number; frames?: number },
  ) => {
    let step: RotationStep;
    if (opts?.frames != null) {
      const f = Math.max(1, Math.round(opts.frames));
      step = {
        uid: `wait-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        slotIndex,
        comboId: WAIT_COMBO_ID,
        waitFrames: f,
        waitSec: Number((f / 60).toFixed(4)),
      };
    } else if (opts?.sec != null) {
      const s = Math.max(0.01, Number(opts.sec.toFixed(2)));
      step = {
        uid: `wait-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        slotIndex,
        comboId: WAIT_COMBO_ID,
        waitSec: s,
      };
    } else if (waitUnit === "frame") {
      const f = Math.max(1, Math.round(waitInputFrames || 1));
      step = {
        uid: `wait-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        slotIndex,
        comboId: WAIT_COMBO_ID,
        waitFrames: f,
        waitSec: Number((f / 60).toFixed(4)),
      };
    } else {
      const s = Math.max(0.01, Number((waitInputSec || 0.1).toFixed(2)));
      step = {
        uid: `wait-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        slotIndex,
        comboId: WAIT_COMBO_ID,
        waitSec: s,
      };
    }
    updateCurrentSteps([...currentSteps, step]);
  };

  const updateWaitStepValue = (index: number, rawVal: number) => {
    const target = currentSteps[index];
    if (!target || target.comboId !== WAIT_COMBO_ID) return;
    const val = Number.isFinite(rawVal) ? rawVal : 0;
    const next = [...currentSteps];
    if (target.waitFrames != null) {
      const f = Math.max(0, Math.round(val));
      next[index] = { ...target, waitFrames: f, waitSec: Number((f / 60).toFixed(4)) };
    } else {
      const s = Math.max(0, Number(val.toFixed(2)));
      next[index] = { ...target, waitSec: s };
    }
    updateCurrentSteps(next);
  };

  const toggleWaitStepUnit = (index: number) => {
    const target = currentSteps[index];
    if (!target || target.comboId !== WAIT_COMBO_ID) return;
    const next = [...currentSteps];
    if (target.waitFrames != null) {
      const sec = Number((target.waitFrames / 60).toFixed(2));
      const { waitFrames: _removed, ...rest } = target;
      next[index] = { ...rest, waitSec: sec };
    } else {
      const sec = target.waitSec ?? 0.5;
      const frames = Math.max(1, Math.round(sec * 60));
      next[index] = {
        ...target,
        waitFrames: frames,
        waitSec: Number((frames / 60).toFixed(4)),
      };
    }
    updateCurrentSteps(next);
  };

  const removeStep = (index: number) => {
    updateCurrentSteps(currentSteps.filter((_, i) => i !== index));
  };

  const handleDropStep = (targetIndex: number) => {
    if (dragIndex === null || dragIndex === targetIndex) return;
    const next = [...currentSteps];
    const [moved] = next.splice(dragIndex, 1);
    next.splice(targetIndex, 0, moved);
    updateCurrentSteps(next);
    setDragIndex(null);
  };

  const copyFirstRotation = () => {
    const first = rotations[0] ?? [];
    const cloned = first.map((s, i) => ({
      ...s,
      uid: `cp-${safeIdx}-${i}-${Date.now()}`,
    }));
    updateCurrentSteps(cloned);
  };

  // 直前の実出場キャラ（共通waitを飛ばして判定）
  const findPrevActiveSlot = (index: number): number => {
    for (let j = index - 1; j >= 0; j--) {
      const prev = currentSteps[j];
      if (prev && prev.slotIndex >= 0) return prev.slotIndex;
    }
    return -1;
  };

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 shadow-lg">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <h2 className="text-sm font-bold text-slate-100">ローテ回し</h2>
          <div className="flex rounded-lg border border-slate-700 bg-slate-950 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => {
                onChangeMode("spiral");
                if (rotationCount > 4) onChangeRotationCount(4);
              }}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                mode === "spiral"
                  ? "bg-sky-500 text-slate-950"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              螺旋モード
            </button>
            <button
              type="button"
              onClick={() => onChangeMode("yukai")}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                mode === "yukai"
                  ? "bg-indigo-500 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              幽境モード (初期E0)
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">ローテ数:</span>
          <select
            value={rotationCount}
            onChange={(e) => {
              const next = Number(e.target.value);
              onChangeRotationCount(next);
              if (activeRotIdx >= next) setActiveRotIdx(next - 1);
            }}
            className="rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-100"
          >
            {Array.from({ length: maxRotations }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} ローテ
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ローテ番号タブ */}
      <div className="mb-3 flex flex-wrap items-center gap-1.5">
        {Array.from({ length: rotationCount }, (_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveRotIdx(idx)}
            className={`rounded-lg border px-3 py-1 text-xs font-medium transition ${
              safeIdx === idx
                ? "border-sky-500 bg-sky-500/20 text-sky-300"
                : "border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200"
            }`}
          >
            {idx + 1}ローテ目
            {perRotationDuration[idx] != null && (
              <span className="ml-1.5 text-[10px] opacity-75">
                ({perRotationDuration[idx].toFixed(1)}s)
              </span>
            )}
          </button>
        ))}

        {safeIdx > 0 && (
          <button
            type="button"
            onClick={copyFirstRotation}
            className="ml-auto flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-slate-200 hover:bg-slate-700"
          >
            <Copy className="h-3.5 w-3.5" />
            1ローテ目をコピー
          </button>
        )}

        <button
          type="button"
          onClick={() => updateCurrentSteps([])}
          className={`${safeIdx > 0 ? "" : "ml-auto"} flex items-center gap-1 rounded-lg border border-rose-900/60 bg-rose-950/40 px-2.5 py-1 text-xs text-rose-300 hover:bg-rose-900/50`}
        >
          <Trash2 className="h-3.5 w-3.5" />
          クリア
        </button>
      </div>

      {/* キャラ別コンボボタンパレット */}
      <div className="mb-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {slots.map((slot, slotIdx) => {
          const char = getCharacterById(slot.charId);
          const slotColor = CHAR_SLOT_COLORS[slotIdx];
          return (
            <div
              key={slotIdx}
              className="rounded-lg border border-slate-800 bg-slate-950/70 p-2"
            >
              <div className="mb-2 flex items-center gap-2">
                <img
                  src={assetUrl(char.icon)}
                  alt={char.name}
                  className="h-7 w-7 rounded-md object-cover"
                  style={{ border: `1.5px solid ${slotColor}` }}
                />
                <span className="truncate text-xs font-semibold text-slate-200">
                  {char.name}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(() => {
                  const charCombos = (
                    char.getCombos ? char.getCombos(slot.constellation) : char.combos
                  ).filter((combo) => !combo.hidden);
                  const chargedCombo = charCombos.find((c) => c.kind === "charged");
                  const dashDur = MOVE_CANCEL_META[DASH_COMBO_ID].duration;
                  return charCombos.flatMap((combo) => {
                    const buttons = [
                      <button
                        key={combo.id}
                        type="button"
                        title={`${combo.name} (${formatDurationSec(combo.duration)}s${combo.cooldown ? ` / CT ${combo.cooldown}s` : ""})`}
                        onClick={() => addCombo(slotIdx, combo.id)}
                        className="rounded-md border border-slate-700 bg-slate-800/90 px-2 py-1 text-xs font-semibold text-slate-100 transition hover:border-sky-400 hover:bg-sky-500/20 hover:text-sky-200 active:scale-95"
                      >
                        {combo.shortLabel}
                        <span className="ml-1 text-[9px] font-normal text-slate-400">
                          {formatDurationSec(combo.duration)}s
                        </span>
                      </button>,
                    ];
                    if (combo.normalSequence && combo.normalSequence.length > 0) {
                      const n1Dur = combo.normalSequence[0]?.stepDuration ?? combo.duration;
                      if (chargedCombo) {
                        buttons.push(
                          <button
                            key={`${combo.id}-c`}
                            type="button"
                            title={`通常N(x)＋重撃を1括りで追加（例: N1C, N3C / 段数変更可）`}
                            onClick={() => addCombo(slotIdx, combo.id, "c")}
                            className="rounded-md border border-sky-700/70 bg-sky-950/50 px-2 py-1 text-xs font-semibold text-sky-100 transition hover:border-sky-400 hover:bg-sky-500/25 active:scale-95"
                          >
                            N(x)C
                            <span className="ml-1 text-[9px] font-normal text-sky-300/80">
                              {formatDurationSec(n1Dur + chargedCombo.duration)}s
                            </span>
                          </button>,
                        );
                      }
                      buttons.push(
                        <button
                          key={`${combo.id}-d`}
                          type="button"
                          title={`通常N(x)＋ダッシュキャンセルを1括りで追加（例: N4d / 段数変更可）`}
                          onClick={() => addCombo(slotIdx, combo.id, "d")}
                          className="rounded-md border border-teal-700/70 bg-teal-950/50 px-2 py-1 text-xs font-semibold text-teal-100 transition hover:border-teal-400 hover:bg-teal-500/25 active:scale-95"
                        >
                          N(x)d
                          <span className="ml-1 text-[9px] font-normal text-teal-300/80">
                            {formatDurationSec(n1Dur + dashDur)}s
                          </span>
                        </button>,
                      );
                      if (chargedCombo) {
                        buttons.push(
                          <button
                            key={`${combo.id}-cd`}
                            type="button"
                            title={`通常N(x)＋重撃＋ダッシュキャンセルを1括りで追加（例: N2Cd / 段数変更可）`}
                            onClick={() => addCombo(slotIdx, combo.id, "cd")}
                            className="rounded-md border border-indigo-700/70 bg-indigo-950/50 px-2 py-1 text-xs font-semibold text-indigo-100 transition hover:border-indigo-400 hover:bg-indigo-500/25 active:scale-95"
                          >
                            N(x)Cd
                            <span className="ml-1 text-[9px] font-normal text-indigo-300/80">
                              {formatDurationSec(n1Dur + chargedCombo.duration + dashDur)}s
                            </span>
                          </button>,
                        );
                      }
                    }
                    return buttons;
                  });
                })()}
              </div>
            </div>
          );
        })}
      </div>

      {/* 待機アクション wait() 設定＆クイック追加バー */}
      <div className="mb-3 flex flex-wrap items-center gap-2 rounded-lg border border-amber-500/25 bg-amber-950/15 px-3 py-2 text-xs">
        <div className="flex items-center gap-1.5 font-semibold text-amber-300">
          <Clock className="h-3.5 w-3.5" />
          <span>待機 wait()</span>
        </div>

        <div className="flex rounded-md border border-slate-700 bg-slate-950 p-0.5 text-[11px]">
          <button
            type="button"
            onClick={() => setWaitUnit("frame")}
            className={`rounded px-2 py-0.5 font-medium transition ${
              waitUnit === "frame"
                ? "bg-amber-500 text-slate-950"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            フレーム (f)
          </button>
          <button
            type="button"
            onClick={() => setWaitUnit("sec")}
            className={`rounded px-2 py-0.5 font-medium transition ${
              waitUnit === "sec"
                ? "bg-amber-500 text-slate-950"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            秒 (s)
          </button>
        </div>

        <div className="flex items-center gap-1">
          {waitUnit === "frame" ? (
            <>
              <input
                type="number"
                min={1}
                max={600}
                step={1}
                value={waitInputFrames}
                onChange={(e) => setWaitInputFrames(Math.max(1, Number(e.target.value) || 1))}
                className="w-16 rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-right font-mono text-xs text-amber-200 focus:border-amber-400 focus:outline-none"
                aria-label="待機フレーム数"
              />
              <span className="font-mono text-[11px] text-slate-400">
                f ({(waitInputFrames / 60).toFixed(2)}s)
              </span>
            </>
          ) : (
            <>
              <input
                type="number"
                min={0.05}
                max={15}
                step={0.05}
                value={waitInputSec}
                onChange={(e) => setWaitInputSec(Math.max(0.01, Number(e.target.value) || 0.05))}
                className="w-16 rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-right font-mono text-xs text-amber-200 focus:border-amber-400 focus:outline-none"
                aria-label="待機秒数"
              />
              <span className="font-mono text-[11px] text-slate-400">
                s ({Math.round(waitInputSec * 60)}f)
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => addWaitStep(-1)}
          title="現在の出場キャラのまま待機を追加（キャラ切替なし）"
          className="inline-flex items-center gap-1 rounded-md border border-amber-500/60 bg-amber-500/20 px-2.5 py-1 font-semibold text-amber-200 transition hover:bg-amber-500/35 active:scale-95"
        >
          <Plus className="h-3.5 w-3.5" />
          wait() 追加
        </button>

        <div className="flex items-center gap-1 border-l border-slate-700/80 pl-2">
          <span className="text-[10px] text-emerald-300/90">キャンセル:</span>
          {([DASH_COMBO_ID, JUMP_COMBO_ID, WALK_COMBO_ID] as const).map((mvId) => {
            const meta = MOVE_CANCEL_META[mvId];
            return (
              <button
                key={mvId}
                type="button"
                onClick={() => addMoveStep(-1, mvId)}
                title={`現在の出場キャラで ${meta.name} (${meta.frames}f / ${meta.duration.toFixed(2)}s) を追加`}
                className="rounded border border-emerald-500/50 bg-emerald-950/50 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-200 transition hover:border-emerald-400 hover:bg-emerald-500/25 active:scale-95"
              >
                {meta.shortLabel}
                <span className="ml-0.5 text-[9px] font-normal text-emerald-400/80">
                  {meta.frames}f
                </span>
              </button>
            );
          })}
        </div>

        <div className="ml-auto flex flex-wrap items-center gap-1">
          <span className="mr-1 text-[10px] text-slate-400">クイック:</span>
          {waitUnit === "frame"
            ? QUICK_WAITS_FRAME.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => addWaitStep(-1, { frames: f })}
                  className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] text-slate-300 transition hover:border-amber-400 hover:text-amber-200"
                >
                  {f}f
                </button>
              ))
            : QUICK_WAITS_SEC.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => addWaitStep(-1, { sec: s })}
                  className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] text-slate-300 transition hover:border-amber-400 hover:text-amber-200"
                >
                  {s}s
                </button>
              ))}
        </div>
      </div>

      {/* 並んだローテチップ（ドラッグ並び替え＆クリック削除） */}
      <div className="min-h-16 rounded-lg border border-slate-800 bg-slate-950/90 p-2.5">
        {currentSteps.length === 0 ? (
          <div className="py-3 text-center text-xs text-slate-500">
            上のキャラ別コンボボタンや wait() ボタンを押して、ローテーションを並べてください（チップはドラッグで並び替え、×で削除できます）
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            {currentSteps.map((step, i) => {
              const isWait = step.comboId === WAIT_COMBO_ID;
              const moveMeta = MOVE_CANCEL_META[step.comboId];
              const prevActiveSlot = findPrevActiveSlot(i);

              if (moveMeta) {
                const assignedSlot =
                  step.slotIndex >= 0 ? slots[step.slotIndex] : undefined;
                const assignedChar = assignedSlot
                  ? getCharacterById(assignedSlot.charId)
                  : undefined;
                const slotColor =
                  step.slotIndex >= 0 ? CHAR_SLOT_COLORS[step.slotIndex] : "#10b981";
                const isSwap =
                  step.slotIndex >= 0 &&
                  prevActiveSlot >= 0 &&
                  prevActiveSlot !== step.slotIndex;
                const prevStep = i > 0 ? currentSteps[i - 1] : undefined;
                const isCancelingPrev =
                  !!prevStep &&
                  prevStep.comboId !== WAIT_COMBO_ID &&
                  !MOVE_CANCEL_META[prevStep.comboId] &&
                  (step.slotIndex < 0 || prevStep.slotIndex === step.slotIndex);

                return (
                  <div key={step.uid} className="flex items-center gap-1.5">
                    {isSwap && (
                      <span
                        title="キャラチェンジ時間 (+0.20s / 12f・切替CT 1.0s適用)"
                        className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono text-[9px] text-slate-400"
                      >
                        ⇄切替
                      </span>
                    )}
                    <div
                      draggable
                      onDragStart={() => setDragIndex(i)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleDropStep(i)}
                      className={`group flex cursor-grab items-center gap-1 rounded-lg border bg-emerald-950/45 px-2 py-1 text-xs shadow-xs transition active:cursor-grabbing ${
                        dragIndex === i
                          ? "border-emerald-400 opacity-50"
                          : "border-emerald-500/45 hover:border-emerald-400"
                      }`}
                      style={{ borderLeft: `3px solid ${slotColor}` }}
                      title={`${moveMeta.name} (${moveMeta.frames}f / ${moveMeta.duration.toFixed(2)}s)${isCancelingPrev ? " — 直前の攻撃をキャンセル" : ""}`}
                    >
                      <GripVertical className="h-3 w-3 text-emerald-500/70" />
                      {assignedChar && (
                        <img
                          src={assetUrl(assignedChar.icon)}
                          alt={assignedChar.name}
                          className="h-4 w-4 rounded-sm object-cover"
                        />
                      )}
                      <span className="font-mono text-xs font-bold text-emerald-200">
                        {isCancelingPrev ? `⚡${moveMeta.shortLabel}` : moveMeta.shortLabel}
                      </span>
                      <span className="font-mono text-[9px] text-emerald-400/80">
                        {moveMeta.frames}f
                      </span>
                      <button
                        type="button"
                        onClick={() => removeStep(i)}
                        className="ml-0.5 rounded p-0.5 text-emerald-400/70 hover:bg-slate-800 hover:text-rose-400"
                        aria-label="削除"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                );
              }

              if (isWait) {
                const assignedSlot =
                  step.slotIndex >= 0 ? slots[step.slotIndex] : undefined;
                const assignedChar = assignedSlot
                  ? getCharacterById(assignedSlot.charId)
                  : undefined;
                const slotColor =
                  step.slotIndex >= 0 ? CHAR_SLOT_COLORS[step.slotIndex] : "#f59e0b";
                const isSwap =
                  step.slotIndex >= 0 &&
                  prevActiveSlot >= 0 &&
                  prevActiveSlot !== step.slotIndex;
                const isFrame = step.waitFrames != null;
                const displayVal = isFrame
                  ? step.waitFrames ?? 12
                  : step.waitSec ?? 0.5;
                const approxSec = isFrame
                  ? ((step.waitFrames ?? 0) / 60).toFixed(2)
                  : (step.waitSec ?? 0.5).toFixed(2);

                return (
                  <div key={step.uid} className="flex items-center gap-1.5">
                    {isSwap && (
                      <span
                        title="キャラチェンジ時間 (+0.20s / 12f・切替CT 1.0s適用)"
                        className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono text-[9px] text-slate-400"
                      >
                        ⇄切替
                      </span>
                    )}
                    <div
                      draggable
                      onDragStart={() => setDragIndex(i)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleDropStep(i)}
                      className={`group flex cursor-grab items-center gap-1 rounded-lg border bg-amber-950/40 px-2 py-1 text-xs shadow-xs transition active:cursor-grabbing ${
                        dragIndex === i
                          ? "border-amber-400 opacity-50"
                          : "border-amber-500/45 hover:border-amber-400"
                      }`}
                      style={{ borderLeft: `3px solid ${slotColor}` }}
                      title={`待機アクション (${approxSec}s / ${Math.round(Number(approxSec) * 60)}f) — 数値を直接変更できます`}
                    >
                      <GripVertical className="h-3 w-3 text-amber-500/70" />
                      {assignedChar ? (
                        <img
                          src={assetUrl(assignedChar.icon)}
                          alt={assignedChar.name}
                          className="h-4 w-4 rounded-sm object-cover"
                        />
                      ) : (
                        <Clock className="h-3.5 w-3.5 text-amber-400" />
                      )}
                      <span className="font-mono text-[11px] font-bold text-amber-200">
                        wait(
                      </span>
                      <input
                        type="number"
                        min={isFrame ? 1 : 0.01}
                        max={isFrame ? 600 : 15}
                        step={isFrame ? 1 : 0.05}
                        value={displayVal}
                        onClick={(e) => e.stopPropagation()}
                        onMouseDown={(e) => e.stopPropagation()}
                        onChange={(e) => updateWaitStepValue(i, Number(e.target.value))}
                        className="w-12 rounded border border-amber-500/40 bg-slate-950/90 px-1 py-0 text-right font-mono text-[11px] font-semibold text-amber-100 focus:border-amber-300 focus:outline-none"
                        aria-label="待機時間を編集"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWaitStepUnit(i);
                        }}
                        title="クリックで フレーム(f) ⇔ 秒(s) を切替"
                        className="rounded bg-amber-500/20 px-1 py-0 font-mono text-[10px] font-bold text-amber-300 hover:bg-amber-500/35"
                      >
                        {isFrame ? "f" : "s"}
                      </button>
                      <span className="font-mono text-[11px] font-bold text-amber-200">
                        )
                      </span>
                      {isFrame && (
                        <span className="font-mono text-[9px] text-amber-300/70">
                          {approxSec}s
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => removeStep(i)}
                        className="ml-0.5 rounded p-0.5 text-amber-400/70 hover:bg-slate-800 hover:text-rose-400"
                        aria-label="削除"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                );
              }

              const slot = slots[step.slotIndex];
              if (!slot) return null;
              const char = getCharacterById(slot.charId);
              const charCombos = char.getCombos ? char.getCombos(slot.constellation) : char.combos;
              const combo = charCombos.find((c) => c.id === step.comboId);
              const slotColor = CHAR_SLOT_COLORS[step.slotIndex];
              const isSwap = prevActiveSlot >= 0 && prevActiveSlot !== step.slotIndex;
              const normalSeq = combo?.normalSequence;
              const maxN = normalSeq?.length ?? 0;
              const clampedN =
                maxN > 0
                  ? Math.max(1, Math.min(maxN, Math.round(step.normalCount ?? 1)))
                  : 0;
              const customWait = combo?.customWaitMeta;
              const customWaitF = customWait
                ? Math.max(
                    0,
                    Math.min(
                      customWait.maxFrames ?? 120,
                      Math.round(step.waitFrames ?? customWait.defaultFrames),
                    ),
                  )
                : 0;
              const chargedForStep = charCombos.find((c) => c.kind === "charged" && !c.hidden);
              const followUpDur =
                step.normalFollowUp === "c"
                  ? (chargedForStep?.duration ?? 0)
                  : step.normalFollowUp === "d"
                    ? MOVE_CANCEL_META[DASH_COMBO_ID].duration
                    : step.normalFollowUp === "cd"
                      ? (chargedForStep?.duration ?? 0) + MOVE_CANCEL_META[DASH_COMBO_ID].duration
                      : 0;
              const followUpSuffix =
                step.normalFollowUp === "c"
                  ? "C"
                  : step.normalFollowUp === "d"
                    ? "d"
                    : step.normalFollowUp === "cd"
                      ? "Cd"
                      : "";
              const displayDur =
                normalSeq && clampedN > 0
                  ? formatDurationSec(
                      normalSeq
                        .slice(0, clampedN)
                        .reduce((sum, seg) => sum + seg.stepDuration, 0) + followUpDur,
                    )
                  : customWait && combo
                    ? formatDurationSec(combo.duration + customWaitF / 60)
                    : combo != null
                      ? formatDurationSec(combo.duration)
                      : null;
              return (
                <div key={step.uid} className="flex items-center gap-1.5">
                  {isSwap && (
                    <span
                      title="キャラチェンジ時間 (+0.20s / 12f・切替CT 1.0s適用)"
                      className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono text-[9px] text-slate-400"
                    >
                      ⇄切替
                    </span>
                  )}
                  <div
                    draggable
                    onDragStart={() => setDragIndex(i)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDropStep(i)}
                    className={`group flex cursor-grab items-center gap-1.5 rounded-lg border bg-slate-900 px-2 py-1 text-xs shadow-xs transition active:cursor-grabbing ${
                      dragIndex === i
                        ? "border-sky-400 opacity-50"
                        : "border-slate-700 hover:border-slate-500"
                    }`}
                    style={{ borderLeft: `3px solid ${slotColor}` }}
                  >
                    <GripVertical className="h-3 w-3 text-slate-500" />
                    <img
                      src={assetUrl(char.icon)}
                      alt={char.name}
                      className="h-5 w-5 rounded-sm object-cover"
                    />
                    {maxN > 0 ? (
                      <div className="flex items-center gap-0.5 font-mono text-xs font-bold text-sky-200">
                        <span>N</span>
                        <input
                          type="number"
                          min={1}
                          max={maxN}
                          step={1}
                          value={clampedN}
                          onClick={(e) => e.stopPropagation()}
                          onMouseDown={(e) => e.stopPropagation()}
                          onChange={(e) =>
                            updateNormalCount(i, Number(e.target.value), maxN)
                          }
                          title={`通常攻撃回数 (1〜${maxN}、上限超過時は自動で${maxN})`}
                          className="w-8 rounded border border-sky-500/50 bg-slate-950 px-1 py-0 text-center font-mono text-[11px] font-bold text-sky-100 focus:border-sky-300 focus:outline-none"
                          aria-label="通常攻撃回数"
                        />
                        {followUpSuffix && (
                          <span className="text-sky-300">{followUpSuffix}</span>
                        )}
                      </div>
                    ) : customWait ? (
                      <div className="flex items-center gap-0.5 font-mono text-xs font-bold text-amber-200">
                        <span>{customWait.prefix}</span>
                        <input
                          type="number"
                          min={0}
                          max={customWait.maxFrames ?? 120}
                          step={1}
                          value={customWaitF}
                          onClick={(e) => e.stopPropagation()}
                          onMouseDown={(e) => e.stopPropagation()}
                          onChange={(e) =>
                            updateComboWaitFrames(i, Number(e.target.value), customWait.maxFrames ?? 120)
                          }
                          title={`スキル→落下の待機フレーム (0〜${customWait.maxFrames ?? 120}F)`}
                          className="w-10 rounded border border-amber-500/50 bg-slate-950 px-1 py-0 text-center font-mono text-[11px] font-bold text-amber-100 focus:border-amber-300 focus:outline-none"
                          aria-label="待機フレーム"
                        />
                        <span>{customWait.suffix}</span>
                      </div>
                    ) : (
                      <span className="font-bold text-slate-100">
                        {combo?.shortLabel ?? step.comboId}
                      </span>
                    )}
                    {displayDur != null && (
                      <span className="font-mono text-[9px] text-slate-400">
                        {displayDur}s
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => removeStep(i)}
                      className="ml-0.5 rounded p-0.5 text-slate-500 hover:bg-slate-800 hover:text-rose-400"
                      aria-label="削除"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* CT 自動待機警告 */}
      {warnings.length > 0 && (
        <div className="mt-2.5 space-y-1 rounded-lg border border-amber-500/30 bg-amber-950/25 p-2.5 text-xs text-amber-200">
          {warnings.slice(0, 6).map((w, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span>
                [{w.time.toFixed(1)}s] {w.message}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
