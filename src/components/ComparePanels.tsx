import {
  ArrowDown,
  ArrowDownWideNarrow,
  ArrowUp,
  Download,
  GripVertical,
  ImageDown,
  Play,
  Trash2,
  Upload,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getArtifactById } from "../data/artifacts";
import {
  compareTeamsByYoungest,
  getTeamReleaseInfo,
} from "../data/characterReleaseDates";
import { getCharacterById } from "../data/characters";
import { getWeaponById, WEAPONS } from "../data/weapons";
import { assetUrl, CHAR_SLOT_COLORS } from "../engine/constants";
import { runSimulation } from "../engine/simulator";
import { exportTeamComparePng } from "../utils/exportTeamComparePng";
import type {
  PartySlotConfig,
  RotationStep,
  SavedTeam,
  SimSettings,
  WeaponDef,
} from "../types/sim";

interface WeaponCompareRow {
  weapon: WeaponDef;
  refinement: number;
  teamDps: number;
  personalDps: number;
  requiredEr: number;
}

// モジュールレベルキャッシュ（タブ切替後の再表示を0ms化）
const weaponCompareCache = new Map<string, WeaponCompareRow[]>();
const teamDpsCache = new Map<string, number>();

function makeSettingsKey(settings: SimSettings): string {
  return JSON.stringify({
    s: settings.standard,
    f: settings.freeRolls,
    el: settings.enemyLevel,
    er: settings.enemyBaseRes,
    ep: settings.enemyParticlesEnabled,
    bm: settings.bossMode,
    sh: settings.compareSecondHalfOnly,
    ao: settings.autoOptimizeMains,
  });
}

function makeTeamCacheKey(team: SavedTeam, settingsKey: string): string {
  return `${team.id}|${team.updatedAt}|${team.mode}|${team.rotations.length}|${settingsKey}`;
}

function extractCompareDps(
  perRotDps: number[],
  totalDps: number,
  secondHalfOnly: boolean,
): number {
  if (!secondHalfOnly || perRotDps.length < 2) return totalDps;
  if (perRotDps.length === 2) return perRotDps[1];
  const half = Math.floor(perRotDps.length / 2);
  const tail = perRotDps.slice(half);
  return Math.round(tail.reduce((a, b) => a + b, 0) / tail.length);
}

/* ============================================================================
 * 1. 武器比較パネル
 * ============================================================================ */
export function WeaponComparePanel({
  slots,
  rotations,
  settings,
}: {
  slots: PartySlotConfig[];
  rotations: RotationStep[][];
  settings: SimSettings;
}) {
  const [targetSlotIdx, setTargetSlotIdx] = useState(0);
  const [baselineWeaponId, setBaselineWeaponId] = useState<string>("");

  const targetSlot = slots[targetSlotIdx] ?? slots[0];
  const targetChar = getCharacterById(targetSlot.charId);
  const candidateWeapons = useMemo(
    () => WEAPONS.filter((w) => w.category === targetChar.weaponType),
    [targetChar.weaponType],
  );

  const cacheKey = useMemo(
    () =>
      JSON.stringify({
        idx: targetSlotIdx,
        slots,
        rotations,
        settings,
      }),
    [targetSlotIdx, slots, rotations, settings],
  );

  const [results, setResults] = useState<WeaponCompareRow[]>(
    () => weaponCompareCache.get(cacheKey) ?? [],
  );
  const [progress, setProgress] = useState<{ done: number; total: number }>(() => {
    const cached = weaponCompareCache.get(cacheKey);
    return {
      done: cached ? candidateWeapons.length : 0,
      total: candidateWeapons.length,
    };
  });

  useEffect(() => {
    const cached = weaponCompareCache.get(cacheKey);
    if (cached) {
      setResults(cached);
      setProgress({ done: candidateWeapons.length, total: candidateWeapons.length });
      return;
    }

    let cancelled = false;
    const total = candidateWeapons.length;
    const acc: WeaponCompareRow[] = [];
    let cursor = 0;
    const CHUNK_SIZE = 4;

    setResults([]);
    setProgress({ done: 0, total });

    const runChunk = () => {
      if (cancelled) return;
      const end = Math.min(total, cursor + CHUNK_SIZE);
      for (let i = cursor; i < end; i++) {
        const w = candidateWeapons[i];
        const ref = w.id === "exaiphanesblade" ? 5 : w.rarity === 5 ? 1 : 5;
        const modSlots = slots.map((s, idx) =>
          idx === targetSlotIdx ? { ...s, weaponId: w.id, refinement: ref } : s,
        );
        const sim = runSimulation({
          slots: modSlots,
          rotations,
          settings,
          getChar: getCharacterById,
          getWeapon: getWeaponById,
          getArtifact: getArtifactById,
        });
        const teamDps = extractCompareDps(
          sim.perRotationDps,
          sim.teamDps,
          settings.compareSecondHalfOnly,
        );
        const charSum = sim.charSummaries[targetSlotIdx];
        const personalDps = extractCompareDps(
          charSum.perRotationDps,
          charSum.dps,
          settings.compareSecondHalfOnly,
        );
        acc.push({
          weapon: w,
          refinement: ref,
          teamDps,
          personalDps,
          requiredEr: charSum.requiredEr,
        });
      }
      cursor = end;
      const sorted = [...acc].sort((a, b) => b.personalDps - a.personalDps);
      setResults(sorted);
      setProgress({ done: cursor, total });

      if (cursor < total) {
        setTimeout(runChunk, 0);
      } else {
        if (weaponCompareCache.size >= 30) {
          const oldestKey = weaponCompareCache.keys().next().value;
          if (oldestKey !== undefined) weaponCompareCache.delete(oldestKey);
        }
        weaponCompareCache.set(cacheKey, sorted);
      }
    };

    const timer = setTimeout(runChunk, 0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [cacheKey, candidateWeapons, slots, targetSlotIdx, rotations, settings]);

  const effectiveBaseId =
    baselineWeaponId && results.some((r) => r.weapon.id === baselineWeaponId)
      ? baselineWeaponId
      : targetSlot.weaponId;
  const baseRow =
    results.find((r) => r.weapon.id === effectiveBaseId) ?? results[0];
  const maxPersonal = Math.max(1, ...results.map((r) => r.personalDps));

  return (
    <section className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/80 p-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-100">武器比較</h2>
          <p className="text-xs text-slate-400">
            現在の編成で対象キャラの武器を入れ替えて自動比較します（★5=R1 / ★4=R5 基準）
          </p>
        </div>

        <div className="flex flex-wrap gap-3 text-xs">
          <label className="flex flex-col gap-1">
            <span className="text-slate-400">対象キャラ</span>
            <select
              value={targetSlotIdx}
              onChange={(e) => {
                setTargetSlotIdx(Number(e.target.value));
                setBaselineWeaponId("");
              }}
              className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-slate-100"
            >
              {slots.map((s, idx) => (
                <option key={idx} value={idx}>
                  Party {idx + 1}: {getCharacterById(s.charId).name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-slate-400">100% 基準武器</span>
            <select
              value={effectiveBaseId}
              onChange={(e) => setBaselineWeaponId(e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-slate-100"
            >
              {results.map((r) => (
                <option key={r.weapon.id} value={r.weapon.id}>
                  {r.weapon.name} (R{r.refinement})
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {progress.done < progress.total && (
        <div className="space-y-1.5 rounded-lg border border-sky-500/30 bg-sky-950/20 px-3 py-2">
          <div className="flex items-center justify-between text-xs text-sky-300">
            <span>武器比較を計算中...</span>
            <span className="font-mono tabular-nums">
              {progress.done} / {progress.total} 本
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full bg-sky-400 transition-all duration-150"
              style={{
                width: `${Math.round((progress.done / Math.max(1, progress.total)) * 100)}%`,
              }}
            />
          </div>
        </div>
      )}

      <div className="space-y-2">
        {results.map((r) => {
          const personalPct = baseRow?.personalDps
            ? (r.personalDps / baseRow.personalDps) * 100
            : 100;
          const teamPct = baseRow?.teamDps
            ? (r.teamDps / baseRow.teamDps) * 100
            : 100;
          const barWidth = (r.personalDps / maxPersonal) * 100;
          const isBase = r.weapon.id === effectiveBaseId;

          return (
            <div
              key={r.weapon.id}
              className={`rounded-xl border p-3 ${
                isBase
                  ? "border-sky-500/60 bg-sky-950/20"
                  : "border-slate-800 bg-slate-950/70"
              }`}
            >
              <div className="flex flex-wrap items-center gap-3">
                <img
                  src={assetUrl(r.weapon.icon)}
                  alt={r.weapon.name}
                  className="h-10 w-10 rounded-lg object-contain"
                />
                <div className="min-w-44 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-100">
                      {r.weapon.name}
                    </span>
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-amber-300">
                      ★{r.weapon.rarity} R{r.refinement}
                    </span>
                    {isBase && (
                      <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-sky-300">
                        基準
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-400"
                      style={{ width: `${barWidth.toFixed(1)}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-right text-xs tabular-nums">
                  <div>
                    <div className="text-[10px] text-slate-400">個人DPS</div>
                    <div className="font-bold text-slate-100">
                      {r.personalDps.toLocaleString()}
                    </div>
                    <div className="text-[11px] font-semibold text-sky-400">
                      {personalPct.toFixed(1)}%
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400">編成DPS</div>
                    <div className="font-bold text-slate-100">
                      {r.teamDps.toLocaleString()}
                    </div>
                    <div className="text-[11px] text-emerald-400">
                      {teamPct.toFixed(1)}%
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400">要求ER</div>
                    <div className="font-semibold text-slate-300">
                      {r.requiredEr.toFixed(1)}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ============================================================================
 * 2. 凸比較パネル (C0〜C6)
 * ============================================================================ */
export function ConstellationComparePanel({
  slots,
  rotations,
  settings,
}: {
  slots: PartySlotConfig[];
  rotations: RotationStep[][];
  settings: SimSettings;
}) {
  const [targetSlotIdx, setTargetSlotIdx] = useState(0);

  const rows = useMemo(() => {
    return [0, 1, 2, 3, 4, 5, 6].map((c) => {
      const modSlots = slots.map((s, idx) =>
        idx === targetSlotIdx ? { ...s, constellation: c } : s,
      );
      const sim = runSimulation({
        slots: modSlots,
        rotations,
        settings,
        getChar: getCharacterById,
        getWeapon: getWeaponById,
        getArtifact: getArtifactById,
      });
      const teamDps = extractCompareDps(
        sim.perRotationDps,
        sim.teamDps,
        settings.compareSecondHalfOnly,
      );
      const charSum = sim.charSummaries[targetSlotIdx];
      const personalDps = extractCompareDps(
        charSum.perRotationDps,
        charSum.dps,
        settings.compareSecondHalfOnly,
      );
      return {
        cons: c,
        teamDps,
        personalDps,
        requiredEr: charSum.requiredEr,
      };
    });
  }, [slots, targetSlotIdx, rotations, settings]);

  const c0 = rows[0];
  const maxTeam = Math.max(1, ...rows.map((r) => r.teamDps));

  return (
    <section className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/80 p-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-100">凸比較 (C0〜C6)</h2>
          <p className="text-xs text-slate-400">
            指定キャラの無凸〜完凸までの伸び率（個人DPS・編成DPS・要求ER）を比較します
          </p>
        </div>

        <label className="flex flex-col gap-1 text-xs">
          <span className="text-slate-400">対象キャラ</span>
          <select
            value={targetSlotIdx}
            onChange={(e) => setTargetSlotIdx(Number(e.target.value))}
            className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-slate-100"
          >
            {slots.map((s, idx) => (
              <option key={idx} value={idx}>
                Party {idx + 1}: {getCharacterById(s.charId).name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="space-y-2">
        {rows.map((r) => {
          const teamPct = c0.teamDps > 0 ? (r.teamDps / c0.teamDps) * 100 : 100;
          const personalPct =
            c0.personalDps > 0 ? (r.personalDps / c0.personalDps) * 100 : 100;
          const barW = (r.teamDps / maxTeam) * 100;
          return (
            <div
              key={r.cons}
              className="rounded-xl border border-slate-800 bg-slate-950/70 p-3"
            >
              <div className="flex flex-wrap items-center gap-4">
                <div className="w-16 text-center">
                  <span className="rounded-lg bg-indigo-500/20 px-2.5 py-1 text-sm font-black text-indigo-300">
                    C{r.cons}
                  </span>
                </div>
                <div className="min-w-44 flex-1">
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-400"
                      style={{ width: `${barW.toFixed(1)}%` }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-right text-xs tabular-nums">
                  <div>
                    <div className="text-[10px] text-slate-400">編成DPS</div>
                    <div className="font-bold text-slate-100">
                      {r.teamDps.toLocaleString()}
                    </div>
                    <div className="text-[11px] font-semibold text-indigo-300">
                      {teamPct.toFixed(1)}%
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400">個人DPS</div>
                    <div className="font-bold text-slate-100">
                      {r.personalDps.toLocaleString()}
                    </div>
                    <div className="text-[11px] text-sky-400">
                      {personalPct.toFixed(1)}%
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400">要求ER</div>
                    <div className="font-semibold text-slate-300">
                      {r.requiredEr.toFixed(1)}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ============================================================================
 * 3. 編成比較 & 編成データベースパネル
 * ============================================================================ */
export function TeamComparePanel({
  teams,
  settings,
  onLoadTeam,
}: {
  teams: SavedTeam[];
  settings: SimSettings;
  onLoadTeam: (team: SavedTeam) => void;
}) {
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | "mutotsu-mochi" | "mutotsu-nonmochi" | "newver-8gold" | "newver-4gold" | "custom"
  >("mutotsu-mochi");
  const [sortOrder, setSortOrder] = useState<
    "youngest" | "oldest" | "dps-desc" | "dps-asc"
  >("dps-desc");
  const [dpsSortOrder, setDpsSortOrder] = useState<"desc" | "asc" | "manual">("desc");
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [exportingPng, setExportingPng] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    teams.slice(0, 6).map((t) => t.id),
  );

  const settingsKey = useMemo(() => makeSettingsKey(settings), [settings]);
  const [teamDpsMap, setTeamDpsMap] = useState<Map<string, number>>(() => {
    const initial = new Map<string, number>();
    for (const t of teams) {
      const val = teamDpsCache.get(makeTeamCacheKey(t, settingsKey));
      if (val !== undefined) initial.set(t.id, val);
    }
    return initial;
  });
  const [calcProgress, setCalcProgress] = useState<{ done: number; total: number }>({
    done: 0,
    total: teams.length,
  });

  useEffect(() => {
    const currentMap = new Map<string, number>();
    const pendingPriority: SavedTeam[] = [];
    const pendingRest: SavedTeam[] = [];

    for (const team of teams) {
      const key = makeTeamCacheKey(team, settingsKey);
      const cached = teamDpsCache.get(key);
      if (cached !== undefined) {
        currentMap.set(team.id, cached);
      } else {
        const cat = team.category ?? "custom";
        const isVisibleGroup = categoryFilter === "all" || cat === categoryFilter;
        if (isVisibleGroup) pendingPriority.push(team);
        else pendingRest.push(team);
      }
    }

    const pending = [...pendingPriority, ...pendingRest];
    const total = teams.length;
    setTeamDpsMap(new Map(currentMap));
    setCalcProgress({ done: total - pending.length, total });

    if (pending.length === 0) return;

    let cancelled = false;
    let cursor = 0;
    const CHUNK_SIZE = 5;

    const runChunk = () => {
      if (cancelled) return;
      const end = Math.min(pending.length, cursor + CHUNK_SIZE);
      for (let i = cursor; i < end; i++) {
        const team = pending[i];
        const sim = runSimulation({
          slots: team.slots,
          rotations: team.rotations,
          settings: {
            ...settings,
            rotationMode: team.mode,
            rotationCount: Math.max(1, team.rotations.length),
          },
          getChar: getCharacterById,
          getWeapon: getWeaponById,
          getArtifact: getArtifactById,
        });
        const dps = extractCompareDps(
          sim.perRotationDps,
          sim.teamDps,
          settings.compareSecondHalfOnly,
        );
        teamDpsCache.set(makeTeamCacheKey(team, settingsKey), dps);
        currentMap.set(team.id, dps);
      }
      cursor = end;
      setTeamDpsMap(new Map(currentMap));
      setCalcProgress({ done: total - (pending.length - cursor), total });

      if (cursor < pending.length) {
        setTimeout(runChunk, 0);
      }
    };

    const timer = setTimeout(runChunk, 0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [teams, settings, settingsKey, categoryFilter]);

  const visibleTeams = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = teams.filter((t) => {
      const cat = t.category ?? "custom";
      if (categoryFilter !== "all" && cat !== categoryFilter) return false;
      if (!q) return true;
      const charText = t.slots
        .map((s) => {
          const c = getCharacterById(s.charId);
          return `${c.name} ${c.enName}`;
        })
        .join(" ")
        .toLowerCase();
      return t.name.toLowerCase().includes(q) || charText.includes(q);
    });
    if (sortOrder === "dps-desc") {
      return filtered.sort((a, b) => (teamDpsMap.get(b.id) ?? 0) - (teamDpsMap.get(a.id) ?? 0));
    }
    if (sortOrder === "dps-asc") {
      return filtered.sort((a, b) => (teamDpsMap.get(a.id) ?? 0) - (teamDpsMap.get(b.id) ?? 0));
    }
    return filtered.sort((a, b) => compareTeamsByYoungest(a.slots, b.slots, sortOrder));
  }, [teams, categoryFilter, search, sortOrder, teamDpsMap]);

  const toggleId = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const compared = useMemo(() => {
    const teamById = new Map(teams.map((t) => [t.id, t]));
    const orderedTeams = selectedIds
      .map((id) => teamById.get(id))
      .filter((t): t is SavedTeam => Boolean(t));
    const rows = orderedTeams.map((team) => {
      const sim = runSimulation({
        slots: team.slots,
        rotations: team.rotations,
        settings: {
          ...settings,
          rotationMode: team.mode,
          rotationCount: Math.max(1, team.rotations.length),
        },
        getChar: getCharacterById,
        getWeapon: getWeaponById,
        getArtifact: getArtifactById,
      });
      const dps = extractCompareDps(
        sim.perRotationDps,
        sim.teamDps,
        settings.compareSecondHalfOnly,
      );
      return { team, sim, dps };
    });
    if (dpsSortOrder === "manual") return rows;
    return rows.sort((a, b) => (dpsSortOrder === "desc" ? b.dps - a.dps : a.dps - b.dps));
  }, [teams, selectedIds, settings, dpsSortOrder]);

  const moveCompared = (fromIdx: number, toIdx: number) => {
    if (
      fromIdx === toIdx ||
      fromIdx < 0 ||
      toIdx < 0 ||
      fromIdx >= compared.length ||
      toIdx >= compared.length
    ) {
      return;
    }
    const nextIds = compared.map((c) => c.team.id);
    const [moved] = nextIds.splice(fromIdx, 1);
    nextIds.splice(toIdx, 0, moved);
    setSelectedIds(nextIds);
    setDpsSortOrder("manual");
  };

  const maxDps = Math.max(1, ...compared.map((c) => c.dps));

  const handleExportPng = async () => {
    if (compared.length === 0 || exportingPng) return;
    setExportingPng(true);
    try {
      await exportTeamComparePng(compared, settings);
    } finally {
      setExportingPng(false);
    }
  };

  return (
    <section className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/80 p-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-slate-100">
              編成比較 ({selectedIds.length}件選択中)
            </h2>
            {calcProgress.done < calcProgress.total && (
              <span className="rounded border border-sky-500/30 bg-sky-950/30 px-2 py-0.5 font-mono text-[10px] text-sky-300 tabular-nums">
                DPS計算中 {calcProgress.done}/{calcProgress.total}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400">
            編成を絞り込んでチェックを入れると、DPSとキャラ別内訳を横並びで比較します
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {(
            [
              ["mutotsu-mochi", "無凸餅"],
              ["mutotsu-nonmochi", "無凸餅なし"],
              ["newver-8gold", "新ver.8金"],
              ["newver-4gold", "新ver.4金"],
              ["custom", "保存済み"],
              ["all", "すべて"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setCategoryFilter(k)}
              className={`rounded-lg border px-2.5 py-1 font-semibold transition ${
                categoryFilter === k
                  ? "border-sky-500 bg-sky-500/20 text-sky-300"
                  : "border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="キャラ名・編成名で絞り込み（例: サンドローネ, スカーク, マーヴィカ）..."
          className="min-w-56 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none"
        />
        <div className="flex items-center gap-1" title="編成選択リストの並び順">
          {(
            [
              ["dps-desc", "DPS高い順"],
              ["dps-asc", "DPS低い順"],
              ["youngest", "新しい順"],
              ["oldest", "古い順"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setSortOrder(k)}
              className={`rounded-lg border px-2 py-1.5 font-semibold transition ${
                sortOrder === k
                  ? "border-sky-500 bg-sky-500/20 text-sky-300"
                  : "border-slate-700 bg-slate-900 text-slate-400 hover:text-slate-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() =>
            setDpsSortOrder((o) =>
              o === "desc" ? "asc" : o === "asc" ? "manual" : "desc",
            )
          }
          className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-semibold transition ${
            dpsSortOrder === "manual"
              ? "border-amber-500/50 bg-amber-950/40 text-amber-300 hover:bg-amber-900/50"
              : "border-sky-500/40 bg-sky-950/40 text-sky-300 hover:bg-sky-900/50"
          }`}
          title="比較結果カードの並び順を切り替え（ドラッグまたは↑↓で自動的に自由順へ切替）"
        >
          <ArrowDownWideNarrow className="h-3.5 w-3.5" />
          <span>
            {dpsSortOrder === "desc"
              ? "結果: DPS高い順"
              : dpsSortOrder === "asc"
                ? "結果: DPS低い順"
                : "結果: 自由順(手動)"}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setSelectedIds(visibleTeams.slice(0, 12).map((t) => t.id))}
          className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-slate-200 hover:bg-slate-700"
        >
          表示中をまとめて選択(最大12)
        </button>
        <button
          type="button"
          onClick={() => setSelectedIds([])}
          className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-slate-400 hover:text-slate-200"
        >
          選択解除
        </button>
        <button
          type="button"
          onClick={handleExportPng}
          disabled={compared.length === 0 || exportingPng}
          className="flex items-center gap-1.5 rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-3 py-1.5 font-semibold text-emerald-300 transition hover:bg-emerald-500/25 disabled:cursor-not-allowed disabled:opacity-40"
          title="選択中の比較結果をLunnoa風の比較画像(PNG)として保存"
        >
          <ImageDown className="h-3.5 w-3.5" />
          <span>{exportingPng ? "PNG生成中..." : "PNG出力"}</span>
        </button>
      </div>

      <div className="max-h-56 space-y-2.5 overflow-y-auto rounded-lg border border-slate-800/80 bg-slate-950/50 p-2">
        {(categoryFilter === "all"
          ? ([
              {
                key: "mutotsu-mochi",
                label: "無凸餅",
                color: "text-sky-400",
                items: visibleTeams.filter((t) => t.category === "mutotsu-mochi"),
              },
              {
                key: "mutotsu-nonmochi",
                label: "無凸餅なし",
                color: "text-emerald-400",
                items: visibleTeams.filter((t) => t.category === "mutotsu-nonmochi"),
              },
              {
                key: "newver-8gold",
                label: "新ver.8金",
                color: "text-violet-400",
                items: visibleTeams.filter((t) => t.category === "newver-8gold"),
              },
              {
                key: "newver-4gold",
                label: "新ver.4金",
                color: "text-rose-400",
                items: visibleTeams.filter((t) => t.category === "newver-4gold"),
              },
              {
                key: "custom",
                label: "保存済み",
                color: "text-amber-400",
                items: visibleTeams.filter(
                  (t) =>
                    t.category !== "mutotsu-mochi" &&
                    t.category !== "mutotsu-nonmochi" &&
                    t.category !== "newver-8gold" &&
                    t.category !== "newver-4gold",
                ),
              },
            ] as const).filter((g) => g.items.length > 0)
          : [{ key: "single", label: "", color: "", items: visibleTeams }]
        ).map((group, gIdx) => (
          <div
            key={group.key}
            className={gIdx > 0 ? "border-t border-slate-800 pt-2" : ""}
          >
            {group.label && (
              <div className={`mb-1.5 text-[11px] font-bold ${group.color}`}>
                {group.label} ({group.items.length})
              </div>
            )}
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((t) => {
                const checked = selectedIds.includes(t.id);
                const rel = getTeamReleaseInfo(t.slots);
                const cachedDps = teamDpsMap.get(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleId(t.id)}
                    title={`PT登録日: ${rel.date} (最若キャラ: ${rel.youngestCharName})${cachedDps !== undefined ? ` / DPS: ${cachedDps.toLocaleString()}` : ""}`}
                    className={`flex items-center gap-2 rounded-lg border px-2 py-1 text-xs transition ${
                      checked
                        ? "border-sky-500 bg-sky-500/20 text-sky-200"
                        : "border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex -space-x-1.5">
                      {t.slots.map((s, i) => (
                        <img
                          key={i}
                          src={assetUrl(getCharacterById(s.charId).icon)}
                          alt=""
                          className="h-5 w-5 rounded-full border border-slate-900 object-cover"
                        />
                      ))}
                    </div>
                    <span className="font-medium">{t.name}</span>
                    {cachedDps !== undefined && (
                      <span className="font-mono text-[10px] font-semibold text-sky-400 tabular-nums">
                        {cachedDps.toLocaleString()}
                      </span>
                    )}
                    <span className="font-mono text-[10px] text-slate-500">{rel.date}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {compared.map(({ team, sim, dps }, rowIdx) => {
          const totalPct = (dps / maxDps) * 100;
          const isDragging = dragIdx === rowIdx;
          const isDragOver = dragOverIdx === rowIdx && dragIdx !== null && dragIdx !== rowIdx;
          return (
            <div
              key={team.id}
              draggable
              onDragStart={(e) => {
                setDragIdx(rowIdx);
                e.dataTransfer.effectAllowed = "move";
              }}
              onDragOver={(e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = "move";
                if (dragOverIdx !== rowIdx) setDragOverIdx(rowIdx);
              }}
              onDrop={(e) => {
                e.preventDefault();
                if (dragIdx !== null) moveCompared(dragIdx, rowIdx);
                setDragIdx(null);
                setDragOverIdx(null);
              }}
              onDragEnd={() => {
                setDragIdx(null);
                setDragOverIdx(null);
              }}
              className={`rounded-xl border bg-slate-950/75 p-3.5 transition ${
                isDragOver
                  ? "border-sky-400 ring-1 ring-sky-400/50"
                  : "border-slate-800"
              } ${isDragging ? "opacity-50" : ""}`}
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1">
                    <span
                      className="cursor-grab text-slate-500 hover:text-slate-300 active:cursor-grabbing"
                      title="ドラッグして順番を入れ替え"
                    >
                      <GripVertical className="h-4 w-4" />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <button
                        type="button"
                        disabled={rowIdx === 0}
                        onClick={() => moveCompared(rowIdx, rowIdx - 1)}
                        className="rounded border border-slate-800 bg-slate-900 p-0.5 text-slate-400 hover:border-slate-600 hover:text-slate-100 disabled:cursor-not-allowed disabled:opacity-30"
                        title="上へ移動"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        disabled={rowIdx === compared.length - 1}
                        onClick={() => moveCompared(rowIdx, rowIdx + 1)}
                        className="rounded border border-slate-800 bg-slate-900 p-0.5 text-slate-400 hover:border-slate-600 hover:text-slate-100 disabled:cursor-not-allowed disabled:opacity-30"
                        title="下へ移動"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  <div className="flex -space-x-1.5">
                    {team.slots.map((s, i) => (
                      <img
                        key={i}
                        src={assetUrl(getCharacterById(s.charId).icon)}
                        alt=""
                        className="h-8 w-8 rounded-full border-2 border-slate-900 object-cover"
                      />
                    ))}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-100">
                      {team.name}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      時間 {sim.totalDuration.toFixed(1)}s ・ DPR{" "}
                      {sim.totalDpr.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-xl font-black tabular-nums text-sky-400">
                      {dps.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-slate-400">DPS</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onLoadTeam(team)}
                    className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-200 hover:bg-slate-700"
                  >
                    <Play className="h-3 w-3" />
                    開く
                  </button>
                </div>
              </div>

              {/* キャラ別積み上げ横バー */}
              <div className="h-4 w-full overflow-hidden rounded-full bg-slate-900">
                <div
                  className="flex h-full overflow-hidden rounded-full"
                  style={{ width: `${totalPct.toFixed(1)}%` }}
                >
                  {sim.charSummaries.map((c, idx) => (
                    <div
                      key={idx}
                      style={{
                        width: `${c.sharePct}%`,
                        backgroundColor: CHAR_SLOT_COLORS[idx],
                      }}
                      title={`${c.charName}: ${c.dps.toLocaleString()} DPS (${c.sharePct.toFixed(1)}%)`}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-1.5 flex flex-wrap gap-3 text-[11px] text-slate-400">
                {sim.charSummaries.map((c, idx) => (
                  <span key={idx} className="flex items-center gap-1">
                    <span
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: CHAR_SLOT_COLORS[idx] }}
                    />
                    {c.charName} {c.dps.toLocaleString()} ({c.sharePct.toFixed(1)}%)
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function TeamDatabasePanel({
  savedTeams,
  presetTeams,
  settings,
  onLoadTeam,
  onDeleteTeam,
  onImportTeams,
}: {
  savedTeams: SavedTeam[];
  presetTeams: SavedTeam[];
  settings: SimSettings;
  onLoadTeam: (team: SavedTeam) => void;
  onDeleteTeam: (id: string) => void;
  onImportTeams: (teams: SavedTeam[]) => void;
}) {
  const [dbFilter, setDbFilter] = useState<
    "mutotsu-mochi" | "mutotsu-nonmochi" | "newver-8gold" | "newver-4gold" | "custom" | "all"
  >("mutotsu-mochi");
  const [sortOrder, setSortOrder] = useState<
    "youngest" | "oldest" | "dps-desc" | "dps-asc"
  >("dps-desc");
  const [dbQuery, setDbQuery] = useState("");

  const settingsKey = useMemo(() => makeSettingsKey(settings), [settings]);
  const allTeams = useMemo(
    () => [...savedTeams, ...presetTeams],
    [savedTeams, presetTeams],
  );

  const [teamDpsMap, setTeamDpsMap] = useState<Map<string, number>>(() => {
    const initial = new Map<string, number>();
    for (const t of allTeams) {
      const val = teamDpsCache.get(makeTeamCacheKey(t, settingsKey));
      if (val !== undefined) initial.set(t.id, val);
    }
    return initial;
  });
  const [calcProgress, setCalcProgress] = useState<{ done: number; total: number }>({
    done: 0,
    total: allTeams.length,
  });

  useEffect(() => {
    // 1. キャッシュ済みの値を即座に反映
    const currentMap = new Map<string, number>();
    const pendingPriority: SavedTeam[] = [];
    const pendingRest: SavedTeam[] = [];

    for (const team of allTeams) {
      const key = makeTeamCacheKey(team, settingsKey);
      const cached = teamDpsCache.get(key);
      if (cached !== undefined) {
        currentMap.set(team.id, cached);
      } else {
        const isVisibleGroup =
          dbFilter === "all" ||
          (dbFilter === "custom" && !team.category) ||
          team.category === dbFilter;
        if (isVisibleGroup) pendingPriority.push(team);
        else pendingRest.push(team);
      }
    }

    const pending = [...pendingPriority, ...pendingRest];
    const total = allTeams.length;
    setTeamDpsMap(new Map(currentMap));
    setCalcProgress({ done: total - pending.length, total });

    if (pending.length === 0) return;

    let cancelled = false;
    let cursor = 0;
    const CHUNK_SIZE = 5;

    const runChunk = () => {
      if (cancelled) return;
      const end = Math.min(pending.length, cursor + CHUNK_SIZE);
      for (let i = cursor; i < end; i++) {
        const team = pending[i];
        const sim = runSimulation({
          slots: team.slots,
          rotations: team.rotations,
          settings: {
            ...settings,
            rotationMode: team.mode,
            rotationCount: Math.max(1, team.rotations.length),
          },
          getChar: getCharacterById,
          getWeapon: getWeaponById,
          getArtifact: getArtifactById,
        });
        const dps = extractCompareDps(
          sim.perRotationDps,
          sim.teamDps,
          settings.compareSecondHalfOnly,
        );
        teamDpsCache.set(makeTeamCacheKey(team, settingsKey), dps);
        currentMap.set(team.id, dps);
      }
      cursor = end;
      setTeamDpsMap(new Map(currentMap));
      setCalcProgress({ done: total - (pending.length - cursor), total });

      if (cursor < pending.length) {
        setTimeout(runChunk, 0);
      }
    };

    const timer = setTimeout(runChunk, 0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [allTeams, settings, settingsKey, dbFilter]);

  const mochiTeams = useMemo(
    () => presetTeams.filter((t) => t.category === "mutotsu-mochi"),
    [presetTeams],
  );
  const nonMochiTeams = useMemo(
    () => presetTeams.filter((t) => t.category === "mutotsu-nonmochi"),
    [presetTeams],
  );
  const newVer8Teams = useMemo(
    () => presetTeams.filter((t) => t.category === "newver-8gold"),
    [presetTeams],
  );
  const newVer4Teams = useMemo(
    () => presetTeams.filter((t) => t.category === "newver-4gold"),
    [presetTeams],
  );

  const filterList = (list: SavedTeam[]) => {
    const q = dbQuery.trim().toLowerCase();
    const filtered = !q
      ? [...list]
      : list.filter((t) => {
          const chars = t.slots
            .map((s) => `${getCharacterById(s.charId).name} ${getCharacterById(s.charId).enName}`)
            .join(" ")
            .toLowerCase();
          return t.name.toLowerCase().includes(q) || chars.includes(q);
        });
    if (sortOrder === "dps-desc") {
      return filtered.sort((a, b) => (teamDpsMap.get(b.id) ?? 0) - (teamDpsMap.get(a.id) ?? 0));
    }
    if (sortOrder === "dps-asc") {
      return filtered.sort((a, b) => (teamDpsMap.get(a.id) ?? 0) - (teamDpsMap.get(b.id) ?? 0));
    }
    return filtered.sort((a, b) => compareTeamsByYoungest(a.slots, b.slots, sortOrder));
  };
  const handleExportAll = () => {
    const blob = new Blob([JSON.stringify(savedTeams, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "genshin-party-sim-teams.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const list = Array.isArray(parsed) ? parsed : [parsed];
      onImportTeams(list);
    } catch {
      alert("JSON の読み込みに失敗しました。");
    }
    e.target.value = "";
  };

  const renderCard = (team: SavedTeam, isPreset: boolean) => {
    const rel = getTeamReleaseInfo(team.slots);
    return (
      <div
        key={team.id}
        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/75 p-3"
      >
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {team.slots.map((s, idx) => (
              <img
                key={idx}
                src={assetUrl(getCharacterById(s.charId).icon)}
                alt=""
                className="h-10 w-10 rounded-full border-2 border-slate-900 object-cover"
              />
            ))}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-slate-100">{team.name}</span>
              {isPreset && (
                <span className="rounded bg-indigo-500/20 px-1.5 py-0.5 text-[10px] text-indigo-300">
                  プリセット
                </span>
              )}
              <span
                className="rounded border border-slate-700/80 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-sky-300"
                title={`PT内4人で一番若いキャラ: ${rel.youngestCharName}`}
              >
                登録日 {rel.date} ({rel.youngestCharName})
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              {team.slots
                .map(
                  (s) =>
                    `${getCharacterById(s.charId).name}(C${s.constellation})`,
                )
                .join(" / ")}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-sm font-black tabular-nums text-sky-400">
              {teamDpsMap.has(team.id)
                ? Math.round(teamDpsMap.get(team.id) ?? 0).toLocaleString()
                : "..."}
            </div>
            <div className="text-[10px] text-slate-500">DPS</div>
          </div>
          <button
            type="button"
            onClick={() => onLoadTeam(team)}
            className="flex items-center gap-1 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-sky-400"
          >
            <Play className="h-3.5 w-3.5" />
            読み込み
          </button>
          {!isPreset && (
            <button
              type="button"
              onClick={() => onDeleteTeam(team.id)}
              className="rounded-lg border border-rose-900/60 bg-rose-950/40 p-1.5 text-rose-300 hover:bg-rose-900/50"
              aria-label="削除"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <section className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/80 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-bold text-slate-100">編成データベース</h2>
          <p className="text-xs text-slate-400">
            ブラウザに保存した編成とプリセットを管理できます（JSON 書き出し/読み込み対応）
          </p>
        </div>
        {calcProgress.done < calcProgress.total && (
          <div className="flex items-center gap-2 rounded-lg border border-sky-500/30 bg-sky-950/25 px-3 py-1 text-xs text-sky-300">
            <span>DPS計算中</span>
            <span className="font-mono tabular-nums">
              {calcProgress.done} / {calcProgress.total}
            </span>
          </div>
        )}

        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={handleExportAll}
            className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-slate-200 hover:bg-slate-700"
          >
            <Download className="h-3.5 w-3.5" />
            JSON書き出し
          </button>
          <label className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-slate-200 hover:bg-slate-700">
            <Upload className="h-3.5 w-3.5" />
            JSON読み込み
            <input
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="hidden"
            />
          </label>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        {(
          [
            ["mutotsu-mochi", `無凸餅 (${mochiTeams.length})`],
            ["mutotsu-nonmochi", `無凸餅なし (${nonMochiTeams.length})`],
            ["newver-8gold", `新ver.8金 (${newVer8Teams.length})`],
            ["newver-4gold", `新ver.4金 (${newVer4Teams.length})`],
            ["custom", `保存済み (${savedTeams.length})`],
            ["all", `すべて (${savedTeams.length + presetTeams.length})`],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setDbFilter(k)}
            className={`rounded-lg border px-2.5 py-1.5 font-semibold transition ${
              dbFilter === k
                ? "border-sky-500 bg-sky-500/20 text-sky-300"
                : "border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-200"
            }`}
          >
            {label}
          </button>
        ))}
        <input
          type="text"
          value={dbQuery}
          onChange={(e) => setDbQuery(e.target.value)}
          placeholder="キャラ名で検索..."
          className="min-w-44 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none"
        />
        <div className="flex items-center gap-1">
          {(
            [
              ["dps-desc", "DPS高い順"],
              ["dps-asc", "DPS低い順"],
              ["youngest", "新しい順"],
              ["oldest", "古い順"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setSortOrder(k)}
              className={`rounded-lg border px-2 py-1.5 font-semibold transition ${
                sortOrder === k
                  ? "border-sky-500 bg-sky-500/20 text-sky-300"
                  : "border-slate-700 bg-slate-900 text-slate-400 hover:text-slate-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {(dbFilter === "custom" || dbFilter === "all") && (
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-400">
            保存済み編成 ({filterList(savedTeams).length})
          </h3>
          {filterList(savedTeams).length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-800 p-4 text-center text-xs text-slate-500">
              該当する保存済み編成はありません。
            </div>
          ) : (
            filterList(savedTeams).map((t) => renderCard(t, false))
          )}
        </div>
      )}

      {(dbFilter === "mutotsu-mochi" || dbFilter === "all") && (
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-sky-400">
            無凸餅 編成 ({filterList(mochiTeams).length})
          </h3>
          {filterList(mochiTeams).map((t) => renderCard(t, true))}
        </div>
      )}

      {(dbFilter === "mutotsu-nonmochi" || dbFilter === "all") && (
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-emerald-400">
            無凸餅なし 編成 ({filterList(nonMochiTeams).length})
          </h3>
          {filterList(nonMochiTeams).map((t) => renderCard(t, true))}
        </div>
      )}

      {(dbFilter === "newver-8gold" || dbFilter === "all") && (
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-violet-400">
            新ver.8金 編成 ({filterList(newVer8Teams).length})
          </h3>
          {filterList(newVer8Teams).map((t) => renderCard(t, true))}
        </div>
      )}

      {(dbFilter === "newver-4gold" || dbFilter === "all") && (
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-rose-400">
            新ver.4金 編成 ({filterList(newVer4Teams).length})
          </h3>
          {filterList(newVer4Teams).map((t) => renderCard(t, true))}
        </div>
      )}
    </section>
  );
}
