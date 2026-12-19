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
        className="max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-2xl"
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
              <div className="font-semibold text-slate-200">
                メインOP自動最適化
              </div>
              <div className="text-[11px] text-slate-400">
                時計・杯・冠のメインステータスを必要ERと実戦バフ込みで自動最適化します。OFFにすると手動指定できます。
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.autoOptimizeMains !== false}
              onChange={(e) =>
                onChange({
                  ...settings,
                  autoOptimizeMains: e.target.checked,
                })
              }
              className="mt-1 h-4 w-4 accent-emerald-500"
            />
          </label>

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

          {/* 戦闘フィールド設定（2D座標・敵HP・被弾判定） */}
          <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-sky-300">戦闘フィールド設定（座標・敵HP・被弾）</span>
              <span className="font-mono text-[10px] text-slate-400">
                距離{" "}
                {Math.hypot(
                  (settings.enemyPos?.x ?? 0) - (settings.playerPos?.x ?? 0),
                  (settings.enemyPos?.y ?? 8) - (settings.playerPos?.y ?? 0),
                ).toFixed(1)}
                m
              </span>
            </div>

            {/* 距離プリセット & 2D座標 */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-200">戦闘距離 / 2D座標 (m)</span>
                <div className="flex gap-1">
                  {[
                    { label: "近接 3m", y: 3 },
                    { label: "中距離 8m", y: 8 },
                    { label: "遠距離 16m", y: 16 },
                    { label: "長距離 22m", y: 22 },
                  ].map((p) => (
                    <button
                      key={p.y}
                      type="button"
                      onClick={() =>
                        onChange({
                          ...settings,
                          playerPos: { x: 0, y: 0 },
                          enemyPos: { x: 0, y: p.y },
                        })
                      }
                      className={`rounded-md border px-1.5 py-0.5 text-[10px] font-semibold transition ${
                        Math.abs((settings.enemyPos?.y ?? 8) - p.y) < 0.01 &&
                        (settings.enemyPos?.x ?? 0) === 0
                          ? "border-sky-500 bg-sky-500/20 text-sky-300"
                          : "border-slate-700 bg-slate-900 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <label className="flex flex-col gap-0.5">
                  <span className="text-[10px] text-slate-400">自X</span>
                  <input
                    type="number"
                    step={0.5}
                    value={settings.playerPos?.x ?? 0}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        playerPos: { x: Number(e.target.value) || 0, y: settings.playerPos?.y ?? 0 },
                      })
                    }
                    className="rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-slate-100"
                  />
                </label>
                <label className="flex flex-col gap-0.5">
                  <span className="text-[10px] text-slate-400">自Y</span>
                  <input
                    type="number"
                    step={0.5}
                    value={settings.playerPos?.y ?? 0}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        playerPos: { x: settings.playerPos?.x ?? 0, y: Number(e.target.value) || 0 },
                      })
                    }
                    className="rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-slate-100"
                  />
                </label>
                <label className="flex flex-col gap-0.5">
                  <span className="text-[10px] text-slate-400">敵X</span>
                  <input
                    type="number"
                    step={0.5}
                    value={settings.enemyPos?.x ?? 0}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        enemyPos: { x: Number(e.target.value) || 0, y: settings.enemyPos?.y ?? 8 },
                      })
                    }
                    className="rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-slate-100"
                  />
                </label>
                <label className="flex flex-col gap-0.5">
                  <span className="text-[10px] text-slate-400">敵Y</span>
                  <input
                    type="number"
                    step={0.5}
                    value={settings.enemyPos?.y ?? 8}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        enemyPos: { x: settings.enemyPos?.x ?? 0, y: Number(e.target.value) || 0 },
                      })
                    }
                    className="rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-slate-100"
                  />
                </label>
              </div>
              <div className="text-[10px] text-slate-400">
                アモスの弓・弾弓（0.3秒判定）・霜契の金枝（月籠16m判定）にリアルタイム反映されます。
              </div>
            </div>

            {/* 敵HP設定 */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-200">敵 最大HP（0=無限）</span>
                <div className="flex gap-1">
                  {[
                    { label: "無限", hp: 0 },
                    { label: "150万", hp: 1_500_000 },
                    { label: "300万", hp: 3_000_000 },
                    { label: "600万", hp: 6_000_000 },
                  ].map((p) => (
                    <button
                      key={p.hp}
                      type="button"
                      onClick={() => onChange({ ...settings, enemyMaxHp: p.hp })}
                      className={`rounded-md border px-1.5 py-0.5 text-[10px] font-semibold transition ${
                        (settings.enemyMaxHp ?? 3_000_000) === p.hp
                          ? "border-sky-500 bg-sky-500/20 text-sky-300"
                          : "border-slate-700 bg-slate-900 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  step={100000}
                  value={settings.enemyMaxHp ?? 3_000_000}
                  onChange={(e) =>
                    onChange({ ...settings, enemyMaxHp: Math.max(0, Number(e.target.value) || 0) })
                  }
                  className="w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-slate-100"
                />
                <label className="flex shrink-0 cursor-pointer items-center gap-1.5 text-[11px] text-slate-300">
                  <input
                    type="checkbox"
                    checked={settings.enemyRespawnOnDeath ?? true}
                    onChange={(e) =>
                      onChange({ ...settings, enemyRespawnOnDeath: e.target.checked })
                    }
                    className="h-3.5 w-3.5 accent-sky-500"
                  />
                  次ウェーブ湧き
                </label>
              </div>
            </div>

            {/* 敵攻撃・被弾・初期HP */}
            <div className="space-y-2 border-t border-slate-800 pt-2">
              <label className="flex cursor-pointer items-center justify-between gap-2">
                <div>
                  <div className="font-semibold text-slate-200">敵の攻撃・被弾判定を有効化</div>
                  <div className="text-[10px] text-slate-400">
                    シールド吸収や被弾によるHP減少・螭龍の剣スタック減少・黎明/護摩のHP閾値をシミュレートします。
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.enemyAttackEnabled ?? false}
                  onChange={(e) =>
                    onChange({ ...settings, enemyAttackEnabled: e.target.checked })
                  }
                  className="h-4 w-4 accent-sky-500"
                />
              </label>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <label className="flex flex-col gap-0.5">
                  <span className="text-[10px] text-slate-400">攻撃間隔(秒)</span>
                  <input
                    type="number"
                    min={0.5}
                    step={0.5}
                    disabled={!(settings.enemyAttackEnabled ?? false)}
                    value={settings.enemyAttackInterval ?? 5}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        enemyAttackInterval: Math.max(0.5, Number(e.target.value) || 5),
                      })
                    }
                    className="rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-slate-100 disabled:opacity-40"
                  />
                </label>
                <label className="flex flex-col gap-0.5">
                  <span className="text-[10px] text-slate-400">被ダメ</span>
                  <input
                    type="number"
                    min={0}
                    step={500}
                    disabled={!(settings.enemyAttackEnabled ?? false)}
                    value={settings.enemyAttackDamage ?? 3000}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        enemyAttackDamage: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-slate-100 disabled:opacity-40"
                  />
                </label>
                <label className="flex flex-col gap-0.5">
                  <span className="text-[10px] text-slate-400">回避率(%)</span>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    step={10}
                    disabled={!(settings.enemyAttackEnabled ?? false)}
                    value={settings.dodgeRate ?? 50}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        dodgeRate: Math.max(0, Math.min(100, Number(e.target.value) || 0)),
                      })
                    }
                    className="rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-slate-100 disabled:opacity-40"
                  />
                </label>
                <label className="flex flex-col gap-0.5">
                  <span className="text-[10px] text-slate-400">開幕HP(%)</span>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    step={10}
                    value={settings.initialHpPct ?? 100}
                    onChange={(e) =>
                      onChange({
                        ...settings,
                        initialHpPct: Math.max(1, Math.min(100, Number(e.target.value) || 100)),
                      })
                    }
                    className="rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-slate-100"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
