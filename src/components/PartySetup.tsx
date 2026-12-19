import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ARTIFACT_SETS, getArtifactById } from "../data/artifacts";
import { CHARACTERS, getCharacterById } from "../data/characters";
import { getWeaponById, WEAPONS } from "../data/weapons";
import { HEXEREI_CHAR_IDS, isNatlanCharId } from "../data/weapons/utils";
import {
  assetUrl,
  CHAR_SLOT_COLORS,
  CIRCLET_OPTIONS,
  ELEMENT_COLORS,
  ELEMENT_LABELS,
  GOBLET_OPTIONS,
  MAIN_STAT_LABELS,
  SANDS_OPTIONS,
} from "../engine/constants";
import type { CharacterDef, ElementType, MainStatType, PartySlotConfig } from "../types/sim";

interface CharFeatureBadge {
  label: string;
  className: string;
}

const STELLAR_ALL_EXTRA_IDS = new Set(["qiqi", "diona"]);
const STELLAR_CONDUCT_EXTRA_IDS = new Set(["cyno", "yaemiko", "beidou", "wriothesley"]);

const MOONSIGN_CHAR_IDS = new Set([
  "jahoda",
  "aino",
  "illuga",
  "columbina",
  "flins",
  "ineffa",
  "nefer",
  "lauma",
  "zibai",
  "linnea",
]);
const LUNAR_ALL_IDS = new Set(["columbina"]);
const LUNAR_CHARGED_IDS = new Set(["flins", "ineffa"]);
const LUNAR_BLOOM_IDS = new Set(["nefer", "lauma"]);
const LUNAR_CRYSTALLIZE_IDS = new Set(["zibai", "linnea"]);

function getCharFeatureBadges(c: CharacterDef): CharFeatureBadge[] {
  const badges: CharFeatureBadge[] = [];
  // 星反応系
  if (
    STELLAR_ALL_EXTRA_IDS.has(c.id) ||
    (c.enablesStellarConduct && c.enablesStellarSwirl)
  ) {
    badges.push({ label: "星反応", className: "bg-cyan-500/20 text-cyan-200" });
  } else if (c.enablesStellarConduct || STELLAR_CONDUCT_EXTRA_IDS.has(c.id)) {
    badges.push({ label: "星電導", className: "bg-indigo-500/20 text-indigo-300" });
  } else if (c.enablesStellarSwirl) {
    badges.push({ label: "星拡散", className: "bg-teal-500/20 text-teal-300" });
  }
  // 魔導系
  if (HEXEREI_CHAR_IDS.has(c.id)) {
    badges.push({ label: "魔導", className: "bg-rose-500/20 text-rose-300" });
  }
  // ナタ（夜魂）系
  if (isNatlanCharId(c.id)) {
    badges.push({ label: "夜魂", className: "bg-orange-500/20 text-orange-300" });
  }
  // 月反応系
  let hasAnyLunar = false;
  if (LUNAR_ALL_IDS.has(c.id)) {
    hasAnyLunar = true;
    badges.push({ label: "月反応", className: "bg-violet-500/25 text-violet-200" });
  } else {
    const hasCharged =
      LUNAR_CHARGED_IDS.has(c.id) ||
      c.combos.some((cb) => cb.hits.some((h) => h.lunarType === "charged"));
    const hasBloom =
      LUNAR_BLOOM_IDS.has(c.id) ||
      c.combos.some((cb) => cb.hits.some((h) => h.lunarType === "bloom"));
    const hasCrystallize =
      LUNAR_CRYSTALLIZE_IDS.has(c.id) ||
      c.combos.some((cb) => cb.hits.some((h) => h.lunarType === "crystallize"));
    if (hasCharged && hasBloom && hasCrystallize) {
      hasAnyLunar = true;
      badges.push({ label: "月反応", className: "bg-violet-500/25 text-violet-200" });
    } else {
      if (hasCharged) {
        hasAnyLunar = true;
        badges.push({ label: "月感電", className: "bg-purple-500/20 text-purple-300" });
      }
      if (hasBloom) {
        hasAnyLunar = true;
        badges.push({ label: "月開花", className: "bg-emerald-500/20 text-emerald-300" });
      }
      if (hasCrystallize) {
        hasAnyLunar = true;
        badges.push({ label: "月結晶", className: "bg-amber-500/20 text-amber-300" });
      }
    }
  }
  // 月兆（ヤフォダ・アイノ・イルーガ + 月反応系統の全キャラ）
  if (MOONSIGN_CHAR_IDS.has(c.id) || hasAnyLunar) {
    badges.push({ label: "月兆", className: "bg-sky-500/20 text-sky-200" });
  }
  return badges;
}

interface Props {
  slots: PartySlotConfig[];
  onChangeSlot: (index: number, next: PartySlotConfig) => void;
  autoOptimizeMains?: boolean;
  resolvedMainsList?: Array<{
    sands: MainStatType;
    goblet: MainStatType;
    circlet: MainStatType;
  }>;
  onToggleAutoOptimizeMains?: (next: boolean) => void;
}

type ModalTarget =
  | { kind: "char"; slotIndex: number }
  | { kind: "weapon"; slotIndex: number }
  | { kind: "artifact"; slotIndex: number }
  | null;

const CHAR_FILTER_ELEMENTS: ElementType[] = [
  "pyro",
  "hydro",
  "electro",
  "cryo",
  "dendro",
  "anemo",
  "geo",
];

export function PartySetup({
  slots,
  onChangeSlot,
  autoOptimizeMains = true,
  resolvedMainsList,
  onToggleAutoOptimizeMains,
}: Props) {
  const [modal, setModal] = useState<ModalTarget>(null);
  const [query, setQuery] = useState("");
  const [elemFilter, setElemFilter] = useState<ElementType | "all">("all");

  const activeSlot = modal ? slots[modal.slotIndex] : null;
  const activeChar = activeSlot ? getCharacterById(activeSlot.charId) : null;

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!modal) return [];
    if (modal.kind === "char") {
      return CHARACTERS.filter(
        (c) =>
          (elemFilter === "all" || c.element === elemFilter) &&
          (!q ||
            c.name.toLowerCase().includes(q) ||
            c.enName.toLowerCase().includes(q) ||
            ELEMENT_LABELS[c.element].includes(q) ||
            getCharFeatureBadges(c).some((b) => b.label.includes(q))),
      );
    }
    if (modal.kind === "weapon" && activeChar) {
      return WEAPONS.filter(
        (w) =>
          w.category === activeChar.weaponType &&
          (!q ||
            w.name.toLowerCase().includes(q) ||
            w.enName.toLowerCase().includes(q)),
      );
    }
    if (modal.kind === "artifact") {
      return ARTIFACT_SETS.filter(
        (a) =>
          !q ||
          a.name.toLowerCase().includes(q) ||
          a.enName.toLowerCase().includes(q),
      );
    }
    return [];
  }, [modal, query, activeChar, elemFilter]);

  const handleSelectChar = (slotIndex: number, charId: string) => {
    const nextChar = getCharacterById(charId);
    onChangeSlot(slotIndex, {
      charId: nextChar.id,
      constellation: nextChar.rarity === 4 ? 6 : 0,
      level: 90,
      weaponId: nextChar.defaultWeaponId,
      refinement:
        nextChar.defaultWeaponId === "exaiphanesblade"
          ? 5
          : getWeaponById(nextChar.defaultWeaponId).rarity === 5
            ? 1
            : 5,
      artifactSetId: nextChar.defaultArtifactId,
      mains: { ...nextChar.defaultMains },
    });
    setModal(null);
    setQuery("");
  };

  const handleSelectWeapon = (slotIndex: number, weaponId: string) => {
    const w = getWeaponById(weaponId);
    onChangeSlot(slotIndex, {
      ...slots[slotIndex],
      weaponId: w.id,
      refinement: w.id === "exaiphanesblade" ? 5 : w.rarity === 5 ? 1 : 5,
    });
    setModal(null);
    setQuery("");
  };

  const handleSelectArtifact = (slotIndex: number, artifactSetId: string) => {
    onChangeSlot(slotIndex, {
      ...slots[slotIndex],
      artifactSetId,
    });
    setModal(null);
    setQuery("");
  };

  return (
    <section className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {slots.map((slot, idx) => {
          const char = getCharacterById(slot.charId);
          const weapon = getWeaponById(slot.weaponId);
          const artifact = getArtifactById(slot.artifactSetId);
          const elColor = ELEMENT_COLORS[char.element];
          const slotColor = CHAR_SLOT_COLORS[idx];

          return (
            <div
              key={idx}
              className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 shadow-lg transition hover:border-slate-700"
              style={{ borderTop: `3px solid ${slotColor}` }}
            >
              {/* 上段: スロット番号 + 元素バッジ */}
              <div className="mb-2.5 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-400">
                  Party {idx + 1} {idx === 0 ? "(Main)" : ""}
                </span>
                <span
                  className="rounded-full px-2 py-0.5 font-semibold text-slate-950"
                  style={{ backgroundColor: elColor }}
                >
                  {ELEMENT_LABELS[char.element]}
                </span>
              </div>

              {/* キャラ・武器・聖遺物アイコンボタン3連 */}
              <div className="mb-3 grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setModal({ kind: "char", slotIndex: idx });
                  }}
                  className="group flex flex-col items-center gap-1 rounded-lg border border-slate-800 bg-slate-950/70 p-1.5 transition hover:border-sky-500/60"
                >
                  <img
                    src={assetUrl(char.icon)}
                    alt={char.name}
                    className="h-12 w-12 rounded-lg object-cover"
                  />
                  <span className="line-clamp-1 text-[11px] font-medium text-slate-200 group-hover:text-sky-300">
                    {char.name}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setModal({ kind: "weapon", slotIndex: idx });
                  }}
                  className="group flex flex-col items-center gap-1 rounded-lg border border-slate-800 bg-slate-950/70 p-1.5 transition hover:border-amber-500/60"
                >
                  <img
                    src={assetUrl(weapon.icon)}
                    alt={weapon.name}
                    className="h-12 w-12 rounded-lg object-contain"
                  />
                  <span className="line-clamp-1 text-[11px] text-slate-300 group-hover:text-amber-300">
                    {weapon.name}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setModal({ kind: "artifact", slotIndex: idx });
                  }}
                  className="group flex flex-col items-center gap-1 rounded-lg border border-slate-800 bg-slate-950/70 p-1.5 transition hover:border-emerald-500/60"
                >
                  <img
                    src={assetUrl(artifact.icon)}
                    alt={artifact.name}
                    className="h-12 w-12 rounded-lg object-contain"
                  />
                  <span className="line-clamp-1 text-[11px] text-slate-300 group-hover:text-emerald-300">
                    {artifact.name}
                  </span>
                </button>
              </div>

              {/* 凸数 & 精錬 */}
              <div className="mb-2 grid grid-cols-2 gap-2 text-xs">
                <label className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-400">凸数</span>
                  <select
                    value={slot.constellation}
                    onChange={(e) =>
                      onChangeSlot(idx, {
                        ...slot,
                        constellation: Number(e.target.value),
                      })
                    }
                    className="rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-100 focus:border-sky-500 focus:outline-none"
                  >
                    {[0, 1, 2, 3, 4, 5, 6].map((c) => (
                      <option key={c} value={c}>
                        C{c} ({c === 0 ? "無凸" : `${c}凸`})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-400">精錬ランク</span>
                  <select
                    value={slot.refinement}
                    onChange={(e) =>
                      onChangeSlot(idx, {
                        ...slot,
                        refinement: Number(e.target.value),
                      })
                    }
                    className="rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-100 focus:border-sky-500 focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5].map((r) => (
                      <option key={r} value={r}>
                        R{r}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* メインステータス (時計 / 杯 / 冠) */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-400">メインOP</span>
                  {onToggleAutoOptimizeMains && (
                    <button
                      type="button"
                      onClick={() => onToggleAutoOptimizeMains(!autoOptimizeMains)}
                      className={`rounded px-1.5 py-0.5 text-[10px] font-semibold transition ${
                        autoOptimizeMains
                          ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                          : "border border-slate-700 bg-slate-800/80 text-slate-400 hover:text-slate-200"
                      }`}
                      title="クリックでメインOP自動最適化のON/OFFを切り替え"
                    >
                      {autoOptimizeMains ? "自動最適化 ON" : "手動設定"}
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-1.5 text-xs">
                  {(
                    [
                      ["sands", "時計", SANDS_OPTIONS],
                      ["goblet", "杯", GOBLET_OPTIONS],
                      ["circlet", "冠", CIRCLET_OPTIONS],
                    ] as const
                  ).map(([piece, label, options]) => {
                    const effectiveMains =
                      autoOptimizeMains && resolvedMainsList?.[idx]
                        ? resolvedMainsList[idx]
                        : slot.mains;
                    return (
                      <label key={piece} className="flex flex-col gap-0.5">
                        <span className="text-[10px] text-slate-400">{label}</span>
                        <select
                          value={effectiveMains[piece]}
                          onChange={(e) => {
                            if (autoOptimizeMains && onToggleAutoOptimizeMains) {
                              onToggleAutoOptimizeMains(false);
                            }
                            onChangeSlot(idx, {
                              ...slot,
                              mains: {
                                ...effectiveMains,
                                [piece]: e.target.value as MainStatType,
                              },
                            });
                          }}
                          className={`rounded-md border px-1.5 py-1 text-[11px] text-slate-100 focus:border-sky-500 focus:outline-none ${
                            autoOptimizeMains
                              ? "border-emerald-500/40 bg-slate-950/90"
                              : "border-slate-700 bg-slate-950"
                          }`}
                        >
                          {options.map((opt) => (
                            <option key={opt} value={opt}>
                              {MAIN_STAT_LABELS[opt]}
                            </option>
                          ))}
                        </select>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 日本語・英語検索対応 選択モーダル */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setModal(null)}
        >
          <div
            className="flex max-h-[82vh] w-full max-w-2xl flex-col rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <h3 className="text-sm font-bold text-slate-100">
                {modal.kind === "char"
                  ? "キャラクターを選択"
                  : modal.kind === "weapon"
                    ? `武器を選択 (${activeChar?.name})`
                    : "聖遺物セットを選択"}
              </h3>
              <button
                type="button"
                onClick={() => setModal(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2 border-b border-slate-800 p-3">
              <div className="relative">
                <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="日本語・英語で検索（例: 銀灯, サンドローネ, 鍾離, 絶縁）..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pr-3 pl-9 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                />
              </div>

              {modal.kind === "char" && (
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setElemFilter("all")}
                    className={`rounded-md border px-2 py-1 font-semibold transition ${
                      elemFilter === "all"
                        ? "border-sky-500 bg-sky-500/20 text-sky-300"
                        : "border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    すべて ({CHARACTERS.length})
                  </button>
                  {CHAR_FILTER_ELEMENTS.map((el) => (
                    <button
                      key={el}
                      type="button"
                      onClick={() => setElemFilter(el)}
                      className={`rounded-md border px-2 py-1 font-semibold transition ${
                        elemFilter === el
                          ? "text-slate-950"
                          : "border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-600"
                      }`}
                      style={
                        elemFilter === el
                          ? {
                              backgroundColor: ELEMENT_COLORS[el],
                              borderColor: ELEMENT_COLORS[el],
                            }
                          : undefined
                      }
                    >
                      {ELEMENT_LABELS[el]}
                    </button>
                  ))}
                  <span className="ml-auto text-[11px] text-slate-400">
                    {filteredItems.length}件表示
                  </span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 overflow-y-auto p-3 sm:grid-cols-3">
              {modal.kind === "char" &&
                ([5, 4] as const).map((rarity) => {
                  const group = (filteredItems as typeof CHARACTERS).filter(
                    (c) => c.rarity === rarity,
                  );
                  if (group.length === 0) return null;
                  const rarityStyle =
                    rarity === 5
                      ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
                      : "border-purple-500/40 bg-purple-500/10 text-purple-300";
                  return (
                    <div key={rarity} className="col-span-full space-y-2">
                      <div
                        className={`flex items-center justify-between rounded-lg border px-2.5 py-1 text-xs font-semibold ${rarityStyle}`}
                      >
                        <span>★{rarity} キャラ（新しい順）</span>
                        <span className="text-[10px] opacity-80">
                          {group.length}人
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {group.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => handleSelectChar(modal.slotIndex, c.id)}
                            className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-950/70 p-2 text-left transition hover:border-sky-500 hover:bg-slate-800/70"
                          >
                            <img
                              src={assetUrl(c.icon)}
                              alt={c.name}
                              className="h-11 w-11 shrink-0 rounded-lg object-cover"
                            />
                            <div className="min-w-0">
                              <div className="truncate text-xs font-semibold text-slate-100">
                                {c.name}
                              </div>
                              <div className="mt-0.5 flex flex-wrap items-center gap-1 text-[10px]">
                                <span
                                  className="rounded px-1.5 py-0.2 font-semibold text-slate-950"
                                  style={{ backgroundColor: ELEMENT_COLORS[c.element] }}
                                >
                                  {ELEMENT_LABELS[c.element]}
                                </span>
                                {getCharFeatureBadges(c).map((badge) => (
                                  <span
                                    key={badge.label}
                                    className={`rounded px-1 ${badge.className}`}
                                  >
                                    {badge.label}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}

              {modal.kind === "weapon" &&
                ([5, 4, 3] as const).map((rarity) => {
                  const group = (filteredItems as typeof WEAPONS).filter(
                    (w) => w.rarity === rarity,
                  );
                  if (group.length === 0) return null;
                  const rarityStyle =
                    rarity === 5
                      ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
                      : rarity === 4
                        ? "border-purple-500/40 bg-purple-500/10 text-purple-300"
                        : "border-sky-500/40 bg-sky-500/10 text-sky-300";
                  return (
                    <div key={rarity} className="col-span-full space-y-2">
                      <div
                        className={`flex items-center justify-between rounded-lg border px-2.5 py-1 text-xs font-semibold ${rarityStyle}`}
                      >
                        <span>★{rarity} 武器（新しい順）</span>
                        <span className="text-[10px] opacity-80">
                          {group.length}種
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {group.map((w) => (
                          <button
                            key={w.id}
                            type="button"
                            onClick={() => handleSelectWeapon(modal.slotIndex, w.id)}
                            className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-950/70 p-2 text-left transition hover:border-amber-500 hover:bg-slate-800/70"
                          >
                            <img
                              src={assetUrl(w.icon)}
                              alt={w.name}
                              className="h-11 w-11 shrink-0 rounded-lg object-contain"
                            />
                            <div className="min-w-0">
                              <div className="truncate text-xs font-semibold text-slate-100">
                                {w.name}
                              </div>
                              <div className="text-[10px] text-amber-400">
                                ★{w.rarity} / 基礎ATK {w.baseAtk}
                              </div>
                              <div className="mt-0.5 line-clamp-2 text-[10px] text-slate-400">
                                {w.description}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}

              {modal.kind === "artifact" &&
                (filteredItems as typeof ARTIFACT_SETS).map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => handleSelectArtifact(modal.slotIndex, a.id)}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-950/70 p-2 text-left transition hover:border-emerald-500 hover:bg-slate-800/70"
                  >
                    <img
                      src={assetUrl(a.icon)}
                      alt={a.name}
                      className="h-11 w-11 shrink-0 rounded-lg object-contain"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-slate-100">
                        {a.name}
                      </div>
                      <div className="mt-0.5 line-clamp-2 text-[10px] text-slate-400">
                        {a.description}
                      </div>
                    </div>
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
