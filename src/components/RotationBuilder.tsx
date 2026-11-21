import { AlertTriangle, Copy, GripVertical, Trash2, X } from "lucide-react";
import { useState } from "react";
import { getCharacterById } from "../data/characters";
import { assetUrl, CHAR_SLOT_COLORS } from "../engine/constants";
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

  const safeIdx = Math.min(activeRotIdx, rotationCount - 1);
  const currentSteps = rotations[safeIdx] ?? [];
  const maxRotations = mode === "spiral" ? 4 : 6;

  const updateCurrentSteps = (nextSteps: RotationStep[]) => {
    const copy = Array.from({ length: Math.max(rotations.length, rotationCount) }, (_, i) =>
      i === safeIdx ? nextSteps : rotations[i] ?? [],
    );
    onChangeRotations(copy);
  };

  const addCombo = (slotIndex: number, comboId: string) => {
    const step: RotationStep = {
      uid: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      slotIndex,
      comboId,
    };
    updateCurrentSteps([...currentSteps, step]);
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
      <div className="mb-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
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
                {char.combos.map((combo) => (
                  <button
                    key={combo.id}
                    type="button"
                    title={`${combo.name} (${combo.duration}s${combo.cooldown ? ` / CT ${combo.cooldown}s` : ""})`}
                    onClick={() => addCombo(slotIdx, combo.id)}
                    className="rounded-md border border-slate-700 bg-slate-800/90 px-2 py-1 text-xs font-semibold text-slate-100 transition hover:border-sky-400 hover:bg-sky-500/20 hover:text-sky-200 active:scale-95"
                  >
                    {combo.shortLabel}
                    <span className="ml-1 text-[9px] font-normal text-slate-400">
                      {combo.duration}s
                    </span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* 並んだローテチップ（ドラッグ並び替え＆クリック削除） */}
      <div className="min-h-16 rounded-lg border border-slate-800 bg-slate-950/90 p-2.5">
        {currentSteps.length === 0 ? (
          <div className="py-3 text-center text-xs text-slate-500">
            上のキャラ別コンボボタンを押して、ローテーションを並べてください（チップはドラッグで並び替え、×で削除できます）
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            {currentSteps.map((step, i) => {
              const slot = slots[step.slotIndex];
              if (!slot) return null;
              const char = getCharacterById(slot.charId);
              const combo = char.combos.find((c) => c.id === step.comboId);
              const slotColor = CHAR_SLOT_COLORS[step.slotIndex];
              const isSwap = i > 0 && currentSteps[i - 1]?.slotIndex !== step.slotIndex;
              return (
                <div key={step.uid} className="flex items-center gap-1.5">
                  {isSwap && (
                    <span
                      title="キャラチェンジ時間 (+0.15s / 切替CT 1.0s適用)"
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
                    <span className="font-bold text-slate-100">
                      {combo?.shortLabel ?? step.comboId}
                    </span>
                    {combo && (
                      <span className="font-mono text-[9px] text-slate-400">
                        {combo.duration}s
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
