import { X } from "lucide-react";
import type { CalcStandard, SimSettings } from "../types/sim";

interface Props {
  open: boolean;
  settings: SimSettings;
  onChange: (next: SimSettings) => void;
  onClose: () => void;
}

export function SettingsModal({ open, settings, onChange, onClose }: Props) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <div className="text-[10px] font-bold tracking-wider text-sky-400 uppercase">
              Simulator Settings
            </div>
            <h2 className="text-base font-bold text-slate-100">計算設定</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 text-xs">
          <label className="flex flex-col gap-1.5">
            <span className="font-semibold text-slate-200">
              聖遺物サブステ配分基準
            </span>
            <select
              value={settings.standard}
              onChange={(e) =>
                onChange({
                  ...settings,
                  standard: e.target.value as CalcStandard,
                })
              }
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100"
            >
              <option value="kqm">KQM基準 (固定2×10 + 自由20ロール / 1部位上限2)</option>
              <option value="lbs">LBS基準 (固定2×10 + 自由20ロール / ER優先緩和)</option>
            </select>
            <span className="text-[11px] text-slate-400">
              実数値3種（攻撃実数・HP実数・防御実数）を含む全10サブステに固定2ロール（計20ロール）を割り当てた上で、自由ロールを必要ER優先→期待値最大で自動配分します。
            </span>
          </label>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-200">
                自由ロール総数（全キャラ共通）
              </span>
              <div className="flex gap-1">
                {[18, 20, 22, 24].map((r) => {
                  const cur = settings.freeRolls ?? 20;
                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => onChange({ ...settings, freeRolls: r })}
                      className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold transition ${
                        cur === r
                          ? "border-sky-500 bg-sky-500/20 text-sky-300"
                          : "border-slate-700 bg-slate-950 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {r}
                    </button>
                  );
                })}
              </div>
            </div>
            <input
              type="number"
              min={0}
              max={35}
              step={1}
              value={settings.freeRolls ?? 20}
              onChange={(e) =>
                onChange({
                  ...settings,
                  freeRolls: Math.max(0, Math.min(35, Math.round(Number(e.target.value) || 0))),
                })
              }
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-slate-100"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-200">敵レベル プリセット</span>
              <div className="flex gap-1">
                {[
                  { label: "標準 Lv.90", lv: 90 },
                  { label: "螺旋 Lv.100", lv: 100 },
                  { label: "幽境 Lv.110", lv: 110 },
                ].map((p) => (
                  <button
                    key={p.lv}
                    type="button"
                    onClick={() => onChange({ ...settings, enemyLevel: p.lv })}
                    className={`rounded-md border px-2 py-1 text-[10px] font-semibold transition ${
                      settings.enemyLevel === p.lv
                        ? "border-sky-500 bg-sky-500/20 text-sky-300"
                        : "border-slate-700 bg-slate-950 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-semibold text-slate-200">敵レベル</span>
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={settings.enemyLevel}
                  onChange={(e) =>
                    onChange({ ...settings, enemyLevel: Number(e.target.value) || 90 })
                  }
                  className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-semibold text-slate-200">敵 基礎耐性 (%)</span>
                <input
                  type="number"
                  min={-50}
                  max={90}
                  value={settings.enemyBaseRes}
                  onChange={(e) =>
                    onChange({ ...settings, enemyBaseRes: Number(e.target.value) })
                  }
                  className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100"
                />
              </label>
            </div>
          </div>

          <label className="flex cursor-pointer items-start justify-between gap-3 rounded-lg border border-slate-800 bg-slate-950/60 p-3">
            <div>
              <div className="font-semibold text-slate-200">ボス想定</div>
              <div className="text-[11px] text-slate-400">
                凍結反応は発生しますが、敵に凍結オーラは残りません。
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.bossMode}
              onChange={(e) =>
                onChange({ ...settings, bossMode: e.target.checked })
              }
              className="mt-1 h-4 w-4 accent-sky-500"
            />
          </label>

          <label className="flex cursor-pointer items-start justify-between gap-3 rounded-lg border border-slate-800 bg-slate-950/60 p-3">
            <div>
              <div className="font-semibold text-slate-200">
                比較DPSを後半ローテで集計
              </div>
              <div className="text-[11px] text-slate-400">
                武器比較・凸比較・編成比較で、2R時は2Rのみ、4R時は3R+4Rの平均DPSで比較します。
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.compareSecondHalfOnly}
              onChange={(e) =>
                onChange({
                  ...settings,
                  compareSecondHalfOnly: e.target.checked,
                })
              }
              className="mt-1 h-4 w-4 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
