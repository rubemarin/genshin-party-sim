import { Activity, ChevronDown, ChevronRight, Sparkles } from "lucide-react";
import { useState } from "react";
import {
  CHAR_SLOT_COLORS,
  ELEMENT_COLORS,
  ELEMENT_LABELS,
  REACTION_LABELS,
} from "../engine/constants";
import type { ElementType, SimulationResult } from "../types/sim";

interface Props {
  result: SimulationResult;
}

export function AuraTimeline({ result }: Props) {
  const [showLogs, setShowLogs] = useState(false);
  const [filterSlot, setFilterSlot] = useState<number | "all">("all");

  const maxT = Math.max(1, result.totalDuration);
  const auraElements: ElementType[] = [
    "cryo",
    "electro",
    "hydro",
    "pyro",
    "dendro",
  ];

  // 実際にタイムラインに登場した元素だけ描画
  const presentElements = auraElements.filter((el) =>
    result.auraTimeline.some((s) => (s.auras[el] ?? 0) > 0.01),
  );

  const filteredLogs =
    filterSlot === "all"
      ? result.damageLogs
      : result.damageLogs.filter((l) => l.slotIndex === filterSlot);

  return (
    <section className="space-y-4">
      {/* 元素付着量タイムライン (0U ~ 2U) */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-sky-400" />
            <h3 className="text-sm font-bold text-slate-100">
              元素付着量 & 反応タイムライン (0U〜2U)
            </h3>
          </div>
          <div className="flex flex-wrap gap-2 text-[11px]">
            {presentElements.map((el) => (
              <span key={el} className="flex items-center gap-1 text-slate-300">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-xs"
                  style={{ backgroundColor: ELEMENT_COLORS[el] }}
                />
                {ELEMENT_LABELS[el]}
              </span>
            ))}
            <span className="flex items-center gap-1 text-amber-300">
              ● 反応発生 ({result.reactionLogs.length}回)
            </span>
          </div>
        </div>

        <svg viewBox="0 0 900 160" className="h-40 w-full">
          {[0, 1, 2].map((u) => {
            const y = 16 + (1 - u / 2) * 116;
            return (
              <g key={u}>
                <line x1={38} y1={y} x2={890} y2={y} stroke="#1e293b" strokeWidth="1" />
                <text x={32} y={y + 3} textAnchor="end" fill="#64748b" fontSize="9">
                  {u}U
                </text>
              </g>
            );
          })}

          {presentElements.map((el) => {
            const pts = result.auraTimeline
              .map((s) => {
                const x = 38 + (s.time / maxT) * 852;
                const val = Math.min(2, s.auras[el] ?? 0);
                const y = 16 + (1 - val / 2) * 116;
                return `${x.toFixed(1)},${y.toFixed(1)}`;
              })
              .join(" ");
            return (
              <polyline
                key={el}
                fill="none"
                stroke={ELEMENT_COLORS[el]}
                strokeWidth="1.8"
                points={pts}
              />
            );
          })}

          {/* 反応マーカー (上部にピン表示) */}
          {result.reactionLogs.map((r, i) => {
            const x = 38 + (r.time / maxT) * 852;
            return (
              <g key={i}>
                <line
                  x1={x}
                  y1={18}
                  x2={x}
                  y2={36}
                  stroke="#fbbf24"
                  strokeWidth="1.2"
                  opacity={0.75}
                />
                <circle cx={x} cy={38} r="3" fill="#fbbf24">
                  <title>{`${r.time.toFixed(2)}s ${REACTION_LABELS[r.type] ?? r.type}: ${r.detail}`}</title>
                </circle>
              </g>
            );
          })}

          {[0, 0.2, 0.4, 0.6, 0.8, 1].map((f) => (
            <text
              key={f}
              x={38 + f * 852}
              y={150}
              textAnchor="middle"
              fill="#64748b"
              fontSize="9"
            >
              {(maxT * f).toFixed(0)}s
            </text>
          ))}
        </svg>
      </div>

      {/* 星電導スタック推移グラフ (星電導パーティ時のみ自動表示) */}
      {result.hasStellarConduct && (
        <div className="rounded-xl border border-indigo-500/30 bg-slate-900/80 p-4">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-purple-400" />
              <h3 className="text-sm font-bold text-slate-100">
                星電導 スタック数推移 (極星領域 / 4秒毎更新・最大12層)
              </h3>
            </div>
            <span className="text-[11px] text-purple-300">
              反応係数: 1.40 + 0.05 × 層数
            </span>
          </div>
          <svg viewBox="0 0 900 130" className="h-32 w-full">
            {[0, 4, 8, 12].map((st) => {
              const y = 12 + (1 - st / 12) * 94;
              return (
                <g key={st}>
                  <line x1={38} y1={y} x2={890} y2={y} stroke="#1e293b" strokeWidth="1" />
                  <text x={32} y={y + 3} textAnchor="end" fill="#64748b" fontSize="9">
                    {st}
                  </text>
                </g>
              );
            })}
            <polyline
              fill="none"
              stroke="#c084fc"
              strokeWidth="2.2"
              points={result.auraTimeline
                .map((s) => {
                  const x = 38 + (s.time / maxT) * 852;
                  const y = 12 + (1 - s.stellarConductStacks / 12) * 94;
                  return `${x.toFixed(1)},${y.toFixed(1)}`;
                })
                .join(" ")}
            />
            {[0, 0.2, 0.4, 0.6, 0.8, 1].map((f) => (
              <text
                key={f}
                x={38 + f * 852}
                y={122}
                textAnchor="middle"
                fill="#64748b"
                fontSize="9"
              >
                {(maxT * f).toFixed(0)}s
              </text>
            ))}
          </svg>
        </div>
      )}

      {/* 攻撃詳細ログテーブル */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowLogs((v) => !v)}
            className="flex items-center gap-1.5 text-sm font-bold text-slate-100 hover:text-sky-300"
          >
            {showLogs ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
            攻撃詳細ログ・計算式内訳 ({result.damageLogs.length}ヒット)
          </button>

          {showLogs && (
            <div className="flex flex-wrap gap-1 text-xs">
              <button
                type="button"
                onClick={() => setFilterSlot("all")}
                className={`rounded-md px-2 py-1 ${
                  filterSlot === "all"
                    ? "bg-sky-500 font-bold text-slate-950"
                    : "bg-slate-800 text-slate-300"
                }`}
              >
                全員
              </button>
              {result.charSummaries.map((c, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setFilterSlot(idx)}
                  className={`rounded-md px-2 py-1 ${
                    filterSlot === idx
                      ? "font-bold text-slate-950"
                      : "bg-slate-800 text-slate-300"
                  }`}
                  style={
                    filterSlot === idx
                      ? { backgroundColor: CHAR_SLOT_COLORS[idx] }
                      : undefined
                  }
                >
                  {c.charName}
                </button>
              ))}
            </div>
          )}
        </div>

        {showLogs && (
          <div className="mt-3 max-h-96 overflow-auto rounded-lg border border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="sticky top-0 bg-slate-950 text-[11px] text-slate-400">
                <tr>
                  <th className="px-2.5 py-2">時刻</th>
                  <th className="px-2.5 py-2">キャラ</th>
                  <th className="px-2.5 py-2">攻撃</th>
                  <th className="px-2.5 py-2">反応</th>
                  <th className="px-2.5 py-2 text-right">期待値</th>
                  <th className="px-2.5 py-2 text-right">Min / Max</th>
                  <th className="px-2.5 py-2">計算式内訳</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 bg-slate-900/50">
                {filteredLogs.map((l, i) => (
                  <tr key={i} className="hover:bg-slate-800/50">
                    <td className="px-2.5 py-1.5 font-mono text-slate-400">
                      {l.time.toFixed(2)}s
                    </td>
                    <td
                      className="px-2.5 py-1.5 font-semibold"
                      style={{ color: CHAR_SLOT_COLORS[l.slotIndex] }}
                    >
                      {l.charName}
                    </td>
                    <td className="px-2.5 py-1.5 text-slate-200">
                      {l.hitLabel}
                    </td>
                    <td className="px-2.5 py-1.5">
                      {l.reaction ? (
                        <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300">
                          {REACTION_LABELS[l.reaction] ?? l.reaction}
                        </span>
                      ) : (
                        <span className="text-slate-600">-</span>
                      )}
                    </td>
                    <td className="px-2.5 py-1.5 text-right font-bold tabular-nums text-slate-100">
                      {l.expectedDmg.toLocaleString()}
                    </td>
                    <td className="px-2.5 py-1.5 text-right font-mono text-[10px] text-slate-400">
                      {l.minDmg.toLocaleString()} / {l.maxDmg.toLocaleString()}
                    </td>
                    <td className="max-w-md truncate px-2.5 py-1.5 font-mono text-[10px] text-slate-400" title={l.formulaNote}>
                      {l.formulaNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
