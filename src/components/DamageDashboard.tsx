import { Check, Copy, Download } from "lucide-react";
import { useState } from "react";
import { getArtifactById } from "../data/artifacts";
import { getCharacterById } from "../data/characters";
import { getWeaponById } from "../data/weapons";
import {
  assetUrl,
  CALC_STANDARDS,
  CHAR_SLOT_COLORS,
  ELEMENT_COLORS,
  ELEMENT_LABELS,
  MAIN_STAT_LABELS,
  SUB_STAT_LABELS,
} from "../engine/constants";
import type {
  ElementType,
  PartySlotConfig,
  SimSettings,
  SimulationResult,
  SubStatKey,
} from "../types/sim";

interface Props {
  slots: PartySlotConfig[];
  settings: SimSettings;
  result: SimulationResult;
  teamName: string;
}

function PieChart({
  slices,
}: {
  slices: { label: string; value: number; color: string }[];
}) {
  const total = slices.reduce((a, b) => a + b.value, 0);
  if (total <= 0) {
    return (
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-slate-800 text-[10px] text-slate-500">
        No Data
      </div>
    );
  }
  let acc = 0;
  const radius = 40;
  const cx = 50;
  const cy = 50;

  return (
    <svg viewBox="0 0 100 100" className="h-24 w-24 shrink-0">
      {slices.map((s, idx) => {
        const frac = s.value / total;
        if (frac <= 0.0001) return null;
        if (frac >= 0.9999) {
          return <circle key={idx} cx={cx} cy={cy} r={radius} fill={s.color} />;
        }
        const startAngle = acc * 2 * Math.PI - Math.PI / 2;
        acc += frac;
        const endAngle = acc * 2 * Math.PI - Math.PI / 2;
        const x1 = cx + radius * Math.cos(startAngle);
        const y1 = cy + radius * Math.sin(startAngle);
        const x2 = cx + radius * Math.cos(endAngle);
        const y2 = cy + radius * Math.sin(endAngle);
        const largeArc = frac > 0.5 ? 1 : 0;
        const d = `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
        return <path key={idx} d={d} fill={s.color} />;
      })}
    </svg>
  );
}

/**
 * 外部ライブラリなしで確実に高画質な横長サマリーPNGを生成してダウンロードする
 */
async function exportSummaryPng(
  slots: PartySlotConfig[],
  settings: SimSettings,
  result: SimulationResult,
  teamName: string,
) {
  const W = 1440;
  const H = 820;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // 背景
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#0b1120");
  grad.addColorStop(1, "#111827");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // ヘッダー
  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 28px sans-serif";
  ctx.fillText(teamName || "原神 パーティDPSシミュレーション結果", 36, 52);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "16px sans-serif";
  ctx.fillText(
    `基準: ${settings.standard.toUpperCase()} / モード: ${
      settings.rotationMode === "spiral" ? "螺旋" : "幽境"
    } (${settings.rotationCount}R) / 敵Lv.${settings.enemyLevel} (基礎耐性${settings.enemyBaseRes}%)`,
    36,
    82,
  );

  // 画像ロードヘルパー
  const loadImg = (url: string) =>
    new Promise<HTMLImageElement | null>((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });

  // 4キャラカード (左側 2x2)
  const cardW = 440;
  const cardH = 310;
  for (let i = 0; i < 4; i++) {
    const slot = slots[i];
    const sum = result.charSummaries[i];
    if (!slot || !sum) continue;
    const char = getCharacterById(slot.charId);
    const weapon = getWeaponById(slot.weaponId);
    const artifact = getArtifactById(slot.artifactSetId);

    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 36 + col * (cardW + 20);
    const y = 112 + row * (cardH + 20);

    ctx.fillStyle = "#161f33";
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 16);
    ctx.fill();
    ctx.stroke();

    // 上部アクセントライン
    ctx.fillStyle = CHAR_SLOT_COLORS[i];
    ctx.fillRect(x + 16, y, cardW - 32, 4);

    // キャラアイコン
    const img = await loadImg(assetUrl(char.icon));
    if (img) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x + 18, y + 20, 74, 74, 12);
      ctx.clip();
      ctx.drawImage(img, x + 18, y + 20, 74, 74);
      ctx.restore();
    }

    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText(char.name, x + 106, y + 44);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "14px sans-serif";
    ctx.fillText(
      `C${slot.constellation} / Lv.${slot.level}  |  要求ER ${sum.requiredEr.toFixed(1)}%`,
      x + 106,
      y + 68,
    );
    ctx.fillStyle = "#cbd5e1";
    ctx.fillText(
      `${weapon.name} R${slot.refinement}  /  ${artifact.name}`,
      x + 106,
      y + 92,
    );

    // メインステ
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.roundRect(x + 18, y + 110, cardW - 36, 34, 8);
    ctx.fill();
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "13px sans-serif";
    const effMains = sum.resolvedMains ?? slot.mains;
    ctx.fillText(
      `時計: ${MAIN_STAT_LABELS[effMains.sands]}  |  杯: ${MAIN_STAT_LABELS[effMains.goblet]}  |  冠: ${MAIN_STAT_LABELS[effMains.circlet]}`,
      x + 28,
      y + 132,
    );

    // 最適化ステータス
    ctx.fillStyle = "#94a3b8";
    ctx.font = "13px sans-serif";
    ctx.fillText(
      `ATK ${Math.round(sum.stats.atk)} / HP ${Math.round(sum.stats.hp)} / EM ${Math.round(sum.stats.em)} / 率${sum.stats.cr.toFixed(1)}% 傷${sum.stats.cd.toFixed(1)}%`,
      x + 18,
      y + 170,
    );

    // DPR / DPS ボックス
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.roundRect(x + 18, y + 190, 195, 100, 12);
    ctx.roundRect(x + 227, y + 190, 195, 100, 12);
    ctx.fill();

    ctx.fillStyle = "#94a3b8";
    ctx.font = "13px sans-serif";
    ctx.fillText("DPR", x + 32, y + 214);
    ctx.fillText(`DPS (${sum.sharePct.toFixed(1)}%)`, x + 241, y + 214);

    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 28px sans-serif";
    ctx.fillText(sum.totalDpr.toLocaleString(), x + 32, y + 252);
    ctx.fillStyle = CHAR_SLOT_COLORS[i];
    ctx.fillText(sum.dps.toLocaleString(), x + 241, y + 252);

    ctx.fillStyle = "#64748b";
    ctx.font = "12px sans-serif";
    const rTextDpr = sum.perRotationDpr
      .slice(0, 2)
      .map((v, r) => `${r + 1}R ${v.toLocaleString()}`)
      .join(" / ");
    const rTextDps = sum.perRotationDps
      .slice(0, 2)
      .map((v, r) => `${r + 1}R ${v.toLocaleString()}`)
      .join(" / ");
    ctx.fillText(rTextDpr, x + 32, y + 276);
    ctx.fillText(rTextDps, x + 241, y + 276);
  }

  // 右側サマリー列
  const rx = 956;
  const rw = 448;
  const drawStatBox = (y: number, label: string, value: string, sub: string, color = "#f8fafc") => {
    ctx.fillStyle = "#161f33";
    ctx.strokeStyle = "#334155";
    ctx.beginPath();
    ctx.roundRect(rx, y, rw, 118, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#94a3b8";
    ctx.font = "15px sans-serif";
    ctx.fillText(label, rx + 24, y + 32);

    ctx.fillStyle = color;
    ctx.font = "bold 46px sans-serif";
    ctx.fillText(value, rx + 24, y + 82);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "14px sans-serif";
    ctx.fillText(sub, rx + 24, y + 106);
  };

  drawStatBox(
    112,
    "編成DPS",
    result.teamDps.toLocaleString(),
    result.perRotationDps
      .map((v, r) => `${r + 1}R ${v.toLocaleString()}`)
      .join(" / "),
    "#38bdf8",
  );
  drawStatBox(
    246,
    "編成DPR",
    result.totalDpr.toLocaleString(),
    result.perRotationDpr
      .map((v, r) => `${r + 1}R ${v.toLocaleString()}`)
      .join(" / "),
  );
  drawStatBox(
    380,
    "ローテ合計時間",
    `${result.totalDuration.toFixed(2)}s`,
    result.perRotationDuration
      .map((v, r) => `${r + 1}R ${v.toFixed(2)}s`)
      .join(" / "),
  );

  // ローテーション表記ボックス
  ctx.fillStyle = "#161f33";
  ctx.strokeStyle = "#334155";
  ctx.beginPath();
  ctx.roundRect(rx, 514, rw, 238, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 14px sans-serif";
  ctx.fillText("ROTATION", rx + 20, 544);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "14px sans-serif";
  const words = result.rotationText.split(" ");
  let line = "";
  let ly = 574;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > rw - 40) {
      ctx.fillText(line, rx + 20, ly);
      line = w;
      ly += 24;
      if (ly > 736) break;
    } else {
      line = test;
    }
  }
  if (line && ly <= 736) ctx.fillText(line, rx + 20, ly);

  const link = document.createElement("a");
  link.download = `party-sim-${Date.now()}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export function DamageDashboard({ slots, settings, result, teamName }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopyTsv = async () => {
    const header = [
      "キャラ",
      "凸",
      "武器",
      "精錬",
      "聖遺物",
      "要求ER%",
      "DPR",
      "DPS",
      "割合%",
      "ATK",
      "HP",
      "EM",
      "会心率%",
      "会心ダメ%",
    ].join("\t");
    const rows = result.charSummaries.map((sum, idx) => {
      const slot = slots[idx];
      const w = getWeaponById(slot.weaponId);
      const a = getArtifactById(slot.artifactSetId);
      return [
        sum.charName,
        `C${slot.constellation}`,
        w.name,
        `R${slot.refinement}`,
        a.name,
        sum.requiredEr.toFixed(1),
        sum.totalDpr,
        sum.dps,
        sum.sharePct.toFixed(2),
        Math.round(sum.stats.atk),
        Math.round(sum.stats.hp),
        Math.round(sum.stats.em),
        sum.stats.cr.toFixed(1),
        sum.stats.cd.toFixed(1),
      ].join("\t");
    });
    const totalRow = `合計\t\t\t\t\t\t${result.totalDpr}\t${result.teamDps}\t100.00\t時間:${result.totalDuration}s`;
    await navigator.clipboard.writeText([header, ...rows, totalRow].join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // --- 時間別ダメージ（0.5秒ビン） & 累積ダメージ & DPS推移 ---
  const binSize = 0.5;
  const numBins = Math.max(1, Math.ceil(result.totalDuration / binSize));
  const bins = Array.from({ length: numBins }, () => [0, 0, 0, 0]);
  for (const log of result.damageLogs) {
    const b = Math.min(numBins - 1, Math.floor(log.time / binSize));
    bins[b][log.slotIndex] += log.expectedDmg;
  }
  const maxBinTotal = Math.max(
    1,
    ...bins.map((b) => b[0] + b[1] + b[2] + b[3]),
  );

  // 累積ダメージ曲線 (期待値 / Min / Max)
  const cumPoints: { time: number; exp: number; min: number; max: number; dps: number }[] = [
    { time: 0, exp: 0, min: 0, max: 0, dps: 0 },
  ];
  let accExp = 0;
  let accMin = 0;
  let accMax = 0;
  for (const log of result.damageLogs) {
    accExp += log.expectedDmg;
    accMin += log.minDmg;
    accMax += log.maxDmg;
    const t = Math.max(0.1, log.time);
    cumPoints.push({
      time: log.time,
      exp: accExp,
      min: accMin,
      max: accMax,
      dps: accExp / t,
    });
  }
  const maxCum = Math.max(1, accMax);
  const maxDpsVal = Math.max(1, ...cumPoints.map((p) => p.dps));
  const maxT = Math.max(1, result.totalDuration);

  const charPieSlices = result.charSummaries.map((c, idx) => ({
    label: c.charName,
    value: c.totalDpr,
    color: CHAR_SLOT_COLORS[idx],
  }));

  const elemPieSlices = (Object.entries(result.elementalShare) as [ElementType, number][])
    .filter(([, pct]) => pct > 0)
    .map(([el, pct]) => ({
      label: ELEMENT_LABELS[el],
      value: pct,
      color: ELEMENT_COLORS[el],
    }));

  const subKeys: SubStatKey[] = [
    "cr",
    "cd",
    "atkPct",
    "hpPct",
    "defPct",
    "em",
    "er",
    "atkFlat",
    "hpFlat",
    "defFlat",
  ];
  const activeFreeRolls = settings.freeRolls ?? CALC_STANDARDS[settings.standard].freeRolls;

  return (
    <section className="space-y-4">
      {/* アクションバー */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <h2 className="text-sm font-bold text-slate-100">ダメージ計算サマリー</h2>
          <p className="text-[11px] text-slate-400">
            {settings.standard.toUpperCase()}基準 (固定2×10 + 自由{activeFreeRolls}) ・ 敵Lv.{settings.enemyLevel} ・ 基礎耐性 {settings.enemyBaseRes}%
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyTsv}
            className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-700"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copied ? "コピー完了" : "Excel用コピー"}
          </button>
          <button
            type="button"
            onClick={() => exportSummaryPng(slots, settings, result, teamName)}
            className="flex items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-sky-400"
          >
            <Download className="h-3.5 w-3.5" />
            横長サマリーPNG保存
          </button>
        </div>
      </div>

      {/* 戦闘フィールド状況サマリー（位置座標・敵HP・被弾/シールド） */}
      {result.combatSummary && (
        <div className="grid grid-cols-1 gap-2 rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-xs sm:grid-cols-3">
          <div className="rounded-lg bg-slate-950/70 px-3 py-2">
            <div className="text-[10px] font-semibold text-slate-400">戦闘距離 / 2D座標</div>
            <div className="mt-0.5 font-mono text-sm font-bold text-sky-300">
              {result.combatSummary.distanceToEnemy.toFixed(1)}m
              <span className="ml-2 text-[10px] font-normal text-slate-400">
                自({result.combatSummary.playerPos.x},{result.combatSummary.playerPos.y}) → 敵(
                {result.combatSummary.enemyPos.x},{result.combatSummary.enemyPos.y})
              </span>
            </div>
          </div>
          <div className="rounded-lg bg-slate-950/70 px-3 py-2">
            <div className="text-[10px] font-semibold text-slate-400">敵HP状況</div>
            <div className="mt-0.5 font-mono text-sm font-bold text-rose-300">
              {result.combatSummary.enemyMaxHp > 0 ? (
                <>
                  残 {result.combatSummary.enemyFinalHpPct.toFixed(1)}%
                  <span className="ml-2 text-[10px] font-normal text-slate-400">
                    {result.combatSummary.timeToKillSec !== undefined
                      ? `初回討伐 ${result.combatSummary.timeToKillSec.toFixed(1)}s / ${result.combatSummary.enemyWavesCleared}体撃破`
                      : `最大 ${(result.combatSummary.enemyMaxHp / 10000).toFixed(0)}万`}
                  </span>
                </>
              ) : (
                <span className="text-slate-300">無限HPモード</span>
              )}
            </div>
          </div>
          <div className="rounded-lg bg-slate-950/70 px-3 py-2">
            <div className="text-[10px] font-semibold text-slate-400">被弾・シールド状況</div>
            <div className="mt-0.5 font-mono text-sm font-bold text-emerald-300">
              {result.combatSummary.enemyAttackEnabled ? (
                <>
                  被弾 {result.combatSummary.damageTakenCount}回
                  <span className="ml-2 text-[10px] font-normal text-slate-400">
                    盾吸収 {result.combatSummary.shieldAbsorbedCount} / 回避{" "}
                    {result.combatSummary.dodgedCount}
                  </span>
                </>
              ) : (
                <span className="text-slate-400">敵攻撃 OFF（無被弾）</span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 横長サマリーメイングリッド (左: 4キャラ2×2 / 右: 編成DPS & 円グラフ & ローテ) */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* 左側: 4キャラカード */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:col-span-8">
          {result.charSummaries.map((sum, idx) => {
            const slot = slots[idx];
            const char = getCharacterById(slot.charId);
            const weapon = getWeaponById(slot.weaponId);
            const artifact = getArtifactById(slot.artifactSetId);
            const slotColor = CHAR_SLOT_COLORS[idx];

            return (
              <div
                key={idx}
                className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5 shadow-md"
                style={{ borderTop: `3px solid ${slotColor}` }}
              >
                <div className="flex items-start gap-3">
                  <img
                    src={assetUrl(char.icon)}
                    alt={char.name}
                    className="h-14 w-14 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="truncate text-base font-bold text-slate-100">
                        {char.name}
                      </h3>
                      <span className="text-xs font-semibold text-sky-400">
                        要求ER {sum.requiredEr.toFixed(1)}%
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      C{slot.constellation} / Lv.{slot.level} ・ {weapon.name} R
                      {slot.refinement} ・ {artifact.name}
                    </div>
                    <div className="mt-1 flex flex-wrap gap-1 text-[10px]">
                      <span className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-300">
                        時計 {MAIN_STAT_LABELS[(sum.resolvedMains ?? slot.mains).sands]}
                      </span>
                      <span className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-300">
                        杯 {MAIN_STAT_LABELS[(sum.resolvedMains ?? slot.mains).goblet]}
                      </span>
                      <span className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-300">
                        冠 {MAIN_STAT_LABELS[(sum.resolvedMains ?? slot.mains).circlet]}
                      </span>
                    </div>
                  </div>
                </div>

                {/* DPR / DPS */}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-slate-950/80 p-2.5">
                    <div className="text-[10px] text-slate-400">DPR</div>
                    <div className="text-xl font-extrabold tabular-nums text-slate-100">
                      {sum.totalDpr.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      {sum.perRotationDpr
                        .slice(0, 2)
                        .map((v, r) => `${r + 1}R ${v.toLocaleString()}`)
                        .join(" / ")}
                    </div>
                  </div>
                  <div className="rounded-lg bg-slate-950/80 p-2.5">
                    <div className="flex items-center justify-between text-[10px] text-slate-400">
                      <span>DPS</span>
                      <span style={{ color: slotColor }} className="font-bold">
                        {sum.sharePct.toFixed(1)}%
                      </span>
                    </div>
                    <div
                      className="text-xl font-extrabold tabular-nums"
                      style={{ color: slotColor }}
                    >
                      {sum.dps.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      {sum.perRotationDps
                        .slice(0, 2)
                        .map((v, r) => `${r + 1}R ${v.toLocaleString()}`)
                        .join(" / ")}
                    </div>
                  </div>
                </div>

                {/* 自動最適化後のステータス＆ロール配分 */}
                <div className="mt-2.5 rounded-lg border border-slate-800/80 bg-slate-950/50 px-2.5 py-1.5 text-[11px]">
                  <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-slate-300">
                    <span>ATK {Math.round(sum.stats.atk)}</span>
                    <span>HP {Math.round(sum.stats.hp)}</span>
                    <span>熟知 {Math.round(sum.stats.em)}</span>
                    <span>
                      会心 {sum.stats.cr.toFixed(1)}% : {sum.stats.cd.toFixed(1)}%
                    </span>
                    <span>ER {sum.stats.er.toFixed(1)}%</span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1 text-[10px] text-slate-500">
                    <span>ロール(固定2×10+自由{activeFreeRolls}):</span>
                    {subKeys.map((k) => {
                      const cnt = sum.stats.subRolls[k];
                      const isAllocated = cnt > 2;
                      return (
                        <span
                          key={k}
                          className={`rounded px-1 ${
                            isAllocated
                              ? "bg-sky-950/70 font-semibold text-sky-300"
                              : "bg-slate-900 text-slate-500"
                          }`}
                        >
                          {SUB_STAT_LABELS[k]}:{cnt}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 右側: 編成DPS / DPR / 時間 / 円グラフ / ローテ */}
        <div className="flex flex-col gap-3 xl:col-span-4">
          <div className="rounded-xl border border-sky-500/30 bg-gradient-to-br from-slate-900 to-slate-950 p-4 shadow-md">
            <div className="text-xs font-medium text-slate-400">編成DPS</div>
            <div className="text-4xl font-black tracking-tight tabular-nums text-sky-400">
              {result.teamDps.toLocaleString()}
            </div>
            <div className="mt-1 text-xs text-slate-400">
              {result.perRotationDps
                .map((v, r) => `${r + 1}R ${v.toLocaleString()}`)
                .join(" / ")}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5">
              <div className="text-xs text-slate-400">編成DPR</div>
              <div className="text-2xl font-extrabold tabular-nums text-slate-100">
                {result.totalDpr.toLocaleString()}
              </div>
              <div className="mt-0.5 text-[10px] text-slate-500">
                {result.perRotationDpr
                  .slice(0, 2)
                  .map((v, r) => `${r + 1}R ${v.toLocaleString()}`)
                  .join(" / ")}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5">
              <div className="text-xs text-slate-400">ローテ時間</div>
              <div className="text-2xl font-extrabold tabular-nums text-slate-100">
                {result.totalDuration.toFixed(2)}s
              </div>
              <div className="mt-0.5 text-[10px] text-slate-500">
                {result.perRotationDuration
                  .map((d, r) => `${r + 1}R ${d.toFixed(1)}s`)
                  .join(" / ")}
              </div>
            </div>
          </div>

          {/* 円グラフ 2つ */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900/90 p-3">
              <div className="mb-1.5 self-start text-[11px] font-bold text-slate-300">
                DPS内訳
              </div>
              <PieChart slices={charPieSlices} />
              <div className="mt-2 w-full space-y-0.5 text-[10px]">
                {result.charSummaries.map((c, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="flex items-center gap-1 truncate text-slate-300">
                      <span
                        className="inline-block h-2 w-2 rounded-full"
                        style={{ backgroundColor: CHAR_SLOT_COLORS[idx] }}
                      />
                      {c.charName}
                    </span>
                    <span className="tabular-nums text-slate-400">
                      {c.sharePct.toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900/90 p-3">
              <div className="mb-1.5 self-start text-[11px] font-bold text-slate-300">
                元素別ダメージ
              </div>
              <PieChart slices={elemPieSlices} />
              <div className="mt-2 w-full space-y-0.5 text-[10px]">
                {elemPieSlices.map((s) => (
                  <div key={s.label} className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-slate-300">
                      <span
                        className="inline-block h-2 w-2 rounded-full"
                        style={{ backgroundColor: s.color }}
                      />
                      {s.label}
                    </span>
                    <span className="tabular-nums text-slate-400">
                      {s.value.toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ローテーションテキスト */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
            <div className="mb-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Rotation
            </div>
            <div className="text-xs leading-relaxed text-slate-200">
              {result.rotationText || "未設定"}
            </div>
          </div>
        </div>
      </div>

      {/* 時間別ダメージ (積み上げ棒グラフ) & 累積ダメージ / DPS推移 */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* 時間別ダメージ棒グラフ */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-200">
              時間別ダメージ (0.5秒刻み)
            </h3>
            <span className="text-[10px] text-slate-400">
              最大 {Math.round(maxBinTotal).toLocaleString()}
            </span>
          </div>
          <svg viewBox="0 0 600 180" className="h-44 w-full">
            {[0, 0.5, 1].map((f) => {
              const y = 14 + (1 - f) * 140;
              return (
                <g key={f}>
                  <line x1={48} y1={y} x2={590} y2={y} stroke="#1e293b" strokeWidth="1" />
                  <text x={44} y={y + 3} textAnchor="end" fill="#64748b" fontSize="9">
                    {Math.round((maxBinTotal * f) / 1000)}k
                  </text>
                </g>
              );
            })}
            {bins.map((bin, bIdx) => {
              const barW = Math.max(2, (542 / numBins) * 0.78);
              const x = 48 + (bIdx / numBins) * 542;
              let yCursor = 154;
              return (
                <g key={bIdx}>
                  {bin.map((val, sIdx) => {
                    if (val <= 0) return null;
                    const h = (val / maxBinTotal) * 140;
                    yCursor -= h;
                    return (
                      <rect
                        key={sIdx}
                        x={x}
                        y={yCursor}
                        width={barW}
                        height={Math.max(1, h)}
                        fill={CHAR_SLOT_COLORS[sIdx]}
                        opacity={0.9}
                      />
                    );
                  })}
                </g>
              );
            })}
            {[0, 0.25, 0.5, 0.75, 1].map((f) => (
              <text
                key={f}
                x={48 + f * 542}
                y={172}
                textAnchor="middle"
                fill="#64748b"
                fontSize="9"
              >
                {(maxT * f).toFixed(0)}s
              </text>
            ))}
          </svg>
        </div>

        {/* 累積ダメージ (期待値 / Min / Max) */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-200">
              累積ダメージ (期待値 / 非会心Min / 全会心Max)
            </h3>
            <div className="flex gap-2 text-[10px]">
              <span className="text-sky-400">━ 期待値</span>
              <span className="text-emerald-400">┄ Max</span>
              <span className="text-rose-400">┄ Min</span>
            </div>
          </div>
          <svg viewBox="0 0 600 180" className="h-44 w-full">
            {[0, 0.5, 1].map((f) => {
              const y = 14 + (1 - f) * 140;
              return (
                <g key={f}>
                  <line x1={48} y1={y} x2={590} y2={y} stroke="#1e293b" strokeWidth="1" />
                  <text x={44} y={y + 3} textAnchor="end" fill="#64748b" fontSize="9">
                    {((maxCum * f) / 1000000).toFixed(1)}M
                  </text>
                </g>
              );
            })}
            {(["max", "exp", "min"] as const).map((key) => {
              const pts = cumPoints
                .map((p) => {
                  const x = 48 + (p.time / maxT) * 542;
                  const y = 14 + (1 - p[key] / maxCum) * 140;
                  return `${x.toFixed(1)},${y.toFixed(1)}`;
                })
                .join(" ");
              return (
                <polyline
                  key={key}
                  fill="none"
                  stroke={
                    key === "exp"
                      ? "#38bdf8"
                      : key === "max"
                        ? "#4ade80"
                        : "#fb7185"
                  }
                  strokeWidth={key === "exp" ? "2.2" : "1.4"}
                  strokeDasharray={key === "exp" ? undefined : "4 3"}
                  points={pts}
                />
              );
            })}
            {[0, 0.25, 0.5, 0.75, 1].map((f) => (
              <text
                key={f}
                x={48 + f * 542}
                y={172}
                textAnchor="middle"
                fill="#64748b"
                fontSize="9"
              >
                {(maxT * f).toFixed(0)}s
              </text>
            ))}
          </svg>
        </div>
      </div>

      {/* DPS 推移 */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-200">DPS 推移 (瞬間累積平均)</h3>
          <span className="text-[10px] text-sky-400">
            最終DPS: {result.teamDps.toLocaleString()}
          </span>
        </div>
        <svg viewBox="0 0 900 140" className="h-36 w-full">
          {[0, 0.5, 1].map((f) => {
            const y = 12 + (1 - f) * 104;
            return (
              <g key={f}>
                <line x1={52} y1={y} x2={890} y2={y} stroke="#1e293b" strokeWidth="1" />
                <text x={48} y={y + 3} textAnchor="end" fill="#64748b" fontSize="9">
                  {Math.round((maxDpsVal * f) / 1000)}k
                </text>
              </g>
            );
          })}
          <polyline
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2"
            points={cumPoints
              .map((p) => {
                const x = 52 + (p.time / maxT) * 838;
                const y = 12 + (1 - p.dps / maxDpsVal) * 104;
                return `${x.toFixed(1)},${y.toFixed(1)}`;
              })
              .join(" ")}
          />
          {[0, 0.2, 0.4, 0.6, 0.8, 1].map((f) => (
            <text
              key={f}
              x={52 + f * 838}
              y={132}
              textAnchor="middle"
              fill="#64748b"
              fontSize="9"
            >
              {(maxT * f).toFixed(0)}s
            </text>
          ))}
        </svg>
      </div>
    </section>
  );
}
