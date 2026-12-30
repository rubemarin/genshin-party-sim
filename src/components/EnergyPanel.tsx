import { Zap } from "lucide-react";
import { getCharacterById } from "../data/characters";
import { assetUrl, CHAR_SLOT_COLORS } from "../engine/constants";
import type { CharEnergySummary } from "../types/sim";

interface Props {
  energySummaries: CharEnergySummary[];
  totalDuration: number;
  enemyParticlesEnabled: boolean;
  onToggleEnemyParticles: (enabled: boolean) => void;
}

export function EnergyPanel({
  energySummaries,
  totalDuration,
  enemyParticlesEnabled,
  onToggleEnemyParticles,
}: Props) {
  const maxT = Math.max(1, totalDuration);

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 shadow-lg">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-amber-400" />
          <h2 className="text-sm font-bold text-slate-100">必要エネルギー & 推移</h2>
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-300">
          <input
            type="checkbox"
            checked={enemyParticlesEnabled}
            onChange={(e) => onToggleEnemyParticles(e.target.checked)}
            className="h-3.5 w-3.5 rounded accent-sky-500"
          />
          <span>敵が出す粒子を考慮</span>
        </label>
      </div>

      {/* 4キャラ分の必要チャージカード */}
      <div className="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        {energySummaries.map((es, idx) => {
          const char = getCharacterById(es.charId);
          const color = CHAR_SLOT_COLORS[idx];
          const erHigh = es.requiredEr >= 200;
          return (
            <div
              key={idx}
              className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/75 p-2.5"
              style={{ borderLeft: `3px solid ${color}` }}
            >
              <div className="flex items-center gap-2">
                <img
                  src={assetUrl(char.icon)}
                  alt={char.name}
                  className="h-9 w-9 rounded-md object-cover"
                />
                <div>
                  <div className="text-xs font-bold text-slate-100">
                    {es.charName}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    必要E {es.energyCost} / 生成粒子 {es.particlesGenerated}
                  </div>
                </div>
              </div>
              <div
                className={`text-sm font-extrabold tabular-nums ${
                  erHigh ? "text-amber-400" : "text-sky-400"
                }`}
              >
                {es.requiredEr.toFixed(1)}%
              </div>
            </div>
          );
        })}
      </div>

      {/* 4キャラ分エネルギー推移ミニ折れ線グラフ */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {energySummaries.map((es, idx) => {
          const color = CHAR_SLOT_COLORS[idx];
          const W = 440;
          const H = 100;
          const padL = 32;
          const padR = 10;
          const padT = 10;
          const padB = 20;
          const plotW = W - padL - padR;
          const plotH = H - padT - padB;

          const points = es.timeline
            .map((p) => {
              const x = padL + (p.time / maxT) * plotW;
              const y = padT + (1 - Math.min(100, Math.max(0, p.pct)) / 100) * plotH;
              return `${x.toFixed(1)},${y.toFixed(1)}`;
            })
            .join(" ");

          const ticks = [0, 0.25, 0.5, 0.75, 1];

          return (
            <div
              key={idx}
              className="rounded-lg border border-slate-800 bg-slate-950/70 p-2.5"
            >
              <div className="mb-1 flex items-center justify-between text-[11px]">
                <span className="font-semibold" style={{ color }}>
                  ● {es.charName}
                </span>
                <span className="text-slate-400">
                  要求ER {es.requiredEr.toFixed(1)}% (必要E {es.energyCost})
                </span>
              </div>
              <svg viewBox={`0 0 ${W} ${H}`} className="h-24 w-full">
                {[0, 50, 100].map((pct) => {
                  const y = padT + (1 - pct / 100) * plotH;
                  return (
                    <g key={pct}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={W - padR}
                        y2={y}
                        stroke="#1e293b"
                        strokeWidth="1"
                      />
                      <text
                        x={padL - 4}
                        y={y + 3}
                        textAnchor="end"
                        fill="#64748b"
                        fontSize="9"
                      >
                        {pct}%
                      </text>
                    </g>
                  );
                })}
                {ticks.map((frac) => {
                  const x = padL + frac * plotW;
                  return (
                    <text
                      key={frac}
                      x={x}
                      y={H - 4}
                      textAnchor="middle"
                      fill="#64748b"
                      fontSize="9"
                    >
                      {(maxT * frac).toFixed(0)}s
                    </text>
                  );
                })}
                {points && (
                  <polyline
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    points={points}
                  />
                )}
              </svg>
            </div>
          );
        })}
      </div>
    </section>
  );
}
