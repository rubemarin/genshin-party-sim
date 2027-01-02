import {
  BarChart3,
  Calculator,
  Database,
  Layers,
  Save,
  Settings,
  Sparkles,
  Swords,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { AuraTimeline } from "./components/AuraTimeline";
import {
  ConstellationComparePanel,
  TeamComparePanel,
  TeamDatabasePanel,
  WeaponComparePanel,
} from "./components/ComparePanels";
import { DamageDashboard } from "./components/DamageDashboard";
import { EnergyPanel } from "./components/EnergyPanel";
import { PartySetup } from "./components/PartySetup";
import { RotationBuilder } from "./components/RotationBuilder";
import { SettingsModal } from "./components/SettingsModal";
import { getArtifactById } from "./data/artifacts";
import {
  compareTeamsByYoungest,
  getTeamReleaseInfo,
} from "./data/characterReleaseDates";
import { getCharacterById } from "./data/characters";
import { PRESET_TEAMS } from "./data/presets";
import { getWeaponById } from "./data/weapons";
import { runSimulation } from "./engine/simulator";
import {
  DASH_COMBO_ID,
  type PartySlotConfig,
  type RotationStep,
  type SavedTeam,
  type SimSettings,
} from "./types/sim";

type ViewTab = "calc" | "weapon" | "cons" | "compare" | "database";

const STORAGE_TEAMS_KEY = "genshin-party-sim:saved-teams:v1";
const STORAGE_SETTINGS_KEY = "genshin-party-sim:settings:v2";

const DEFAULT_SETTINGS: SimSettings = {
  standard: "lbs",
  freeRolls: 20,
  rotationMode: "spiral",
  rotationCount: 2,
  enemyLevel: 110,
  enemyBaseRes: 10,
  enemyParticlesEnabled: true,
  bossMode: true,
  compareSecondHalfOnly: false,
  autoOptimizeMains: true,
};

export default function App() {
  const [activeTab, setActiveTab] = useState<ViewTab>("calc");
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [settings, setSettings] = useState<SimSettings>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SETTINGS_KEY);
      if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    } catch {
      /* ignore */
    }
    return DEFAULT_SETTINGS;
  });

  const [savedTeams, setSavedTeams] = useState<SavedTeam[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_TEAMS_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      /* ignore */
    }
    return [];
  });

  const [teamName, setTeamName] = useState(PRESET_TEAMS[0].name);
  const [slots, setSlots] = useState<PartySlotConfig[]>(PRESET_TEAMS[0].slots);
  const [rotations, setRotations] = useState<RotationStep[][]>(
    PRESET_TEAMS[0].rotations,
  );
  const [saveToast, setSaveToast] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      /* ignore */
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TEAMS_KEY, JSON.stringify(savedTeams));
    } catch {
      /* ignore */
    }
  }, [savedTeams]);

  const result = useMemo(
    () =>
      runSimulation({
        slots,
        rotations,
        settings,
        getChar: getCharacterById,
        getWeapon: getWeaponById,
        getArtifact: getArtifactById,
      }),
    [slots, rotations, settings],
  );

  const allTeams = useMemo(
    () => [...savedTeams, ...PRESET_TEAMS],
    [savedTeams],
  );

  const handleChangeSlot = (index: number, next: PartySlotConfig) => {
    const prevSlot = slots[index];
    const prevCharId = prevSlot.charId;
    setSlots((prev) => prev.map((s, i) => (i === index ? next : s)));
    // キャラを変更した場合、旧キャラのコンボステップをローテから掃除
    if (prevCharId !== next.charId) {
      setRotations((prev) =>
        prev.map((rot) => rot.filter((step) => step.slotIndex !== index)),
      );
      return;
    }
    // フリンズ C0 ⇔ C1+ 切替時、ローテ回しUIのステップ自体を自動で3回sQ / 2回sQへ切替
    if (
      next.charId === "flins" &&
      (prevSlot.constellation < 1) !== (next.constellation < 1)
    ) {
      const toC1Plus = next.constellation >= 1;
      const sucroseIdx = slots.findIndex((s) => s.charId === "sucrose");
      const seq: Array<{ comboId: string; normalCount?: number }> = toC1Plus
        ? [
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
          ]
        : [
            { comboId: "e" },
            { comboId: "nx", normalCount: 1 },
            { comboId: "se" },
            { comboId: "nx", normalCount: 1 },
            { comboId: "sq" },
            { comboId: "n4d" },
            { comboId: "n4d" },
            { comboId: "nx", normalCount: 2 },
            { comboId: "se" },
            { comboId: "nx", normalCount: 1 },
            { comboId: "sq" },
            { comboId: "nx", normalCount: 4 },
          ];
      setRotations((prev) =>
        prev.map((rot, rIdx) => {
          const out: RotationStep[] = [];
          let replaced = false;
          for (let i = 0; i < rot.length; i++) {
            const st = rot[i];
            // スクロースの R2 (e -> q <-> e -> dash) も同期切替
            if (
              sucroseIdx >= 0 &&
              st.slotIndex === sucroseIdx &&
              rot[i - 1]?.slotIndex === sucroseIdx &&
              rot[i - 1]?.comboId === "e"
            ) {
              if (toC1Plus && st.comboId === "q") {
                out.push({
                  uid: `${st.uid}-c1d`,
                  slotIndex: sucroseIdx,
                  comboId: DASH_COMBO_ID,
                });
                continue;
              }
              if (!toC1Plus && rIdx === 1 && st.comboId === DASH_COMBO_ID) {
                out.push({
                  uid: `${st.uid}-c0q`,
                  slotIndex: sucroseIdx,
                  comboId: "q",
                });
                continue;
              }
            }
            if (st.slotIndex === index && st.comboId === "e" && !replaced) {
              replaced = true;
              while (i + 1 < rot.length && rot[i + 1].slotIndex === index) {
                i++;
              }
              const tag = toC1Plus ? "c1" : "c0";
              seq.forEach((item, k) => {
                out.push({
                  uid: `flins-${tag}-r${rIdx + 1}-${k + 1}-${Date.now()}`,
                  slotIndex: index,
                  comboId: item.comboId,
                  ...(item.normalCount != null ? { normalCount: item.normalCount } : {}),
                });
              });
              continue;
            }
            out.push(st);
          }
          return out;
        }),
      );
    }
  };

  const handleLoadTeam = (team: SavedTeam) => {
    setTeamName(team.name);
    setSlots(team.slots.map((s) => ({ ...s, mains: { ...s.mains } })));
    setRotations(team.rotations.map((rot) => rot.map((st) => ({ ...st }))));
    setSettings((prev) => ({
      ...prev,
      rotationMode: team.mode,
      rotationCount: Math.max(1, team.rotations.length),
    }));
    setActiveTab("calc");
  };

  const handleSaveTeam = () => {
    const name = teamName.trim() || "無題の編成";
    const release = getTeamReleaseInfo(slots);
    const newTeam: SavedTeam = {
      id: `team-${Date.now()}`,
      name,
      updatedAt: release.date,
      mode: settings.rotationMode,
      slots: slots.map((s) => ({ ...s, mains: { ...s.mains } })),
      rotations: rotations
        .slice(0, settings.rotationCount)
        .map((rot) => rot.map((st) => ({ ...st }))),
    };
    setSavedTeams((prev) =>
      [newTeam, ...prev].sort((a, b) => compareTeamsByYoungest(a.slots, b.slots, "youngest")),
    );
    setSaveToast("保存しました！");
    setTimeout(() => setSaveToast(""), 2000);
  };

  const tabs: { id: ViewTab; label: string; icon: React.ReactNode }[] = [
    { id: "calc", label: "計算画面", icon: <Calculator className="h-4 w-4" /> },
    { id: "weapon", label: "武器比較", icon: <Swords className="h-4 w-4" /> },
    { id: "cons", label: "凸比較", icon: <Sparkles className="h-4 w-4" /> },
    { id: "compare", label: "編成比較", icon: <BarChart3 className="h-4 w-4" /> },
    { id: "database", label: "編成DB", icon: <Database className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100">
      {/* ヘッダー */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 text-slate-950 shadow-lg">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm font-black tracking-tight text-white sm:text-base">
                原神 パーティDPSシミュレーター
              </h1>
              <p className="hidden text-[10px] text-slate-400 sm:block">
                KQMsim準拠 タイムライン・元素付着・必要ER・最適サブステ自動計算
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  activeTab === t.id
                    ? "bg-sky-500 text-slate-950 shadow-sm"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {t.icon}
                <span>{t.label}</span>
              </button>
            ))}

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="ml-1 flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-200 hover:bg-slate-800"
              title="計算設定"
            >
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">
                {settings.standard.toUpperCase()}
              </span>
            </button>
          </nav>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="mx-auto max-w-[1600px] space-y-5 px-4 py-5">
        {/* 計算画面 */}
        {activeTab === "calc" && (
          <>
            {/* プリセット読込 & 編成保存バー */}
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3">
              {/* 無凸餅 プリセット選択 */}
              <select
                aria-label="無凸餅プリセット編成"
                value=""
                onChange={(e) => {
                  const found = allTeams.find((t) => t.id === e.target.value);
                  if (found) handleLoadTeam(found);
                }}
                className="max-w-xs rounded-lg border border-sky-700/70 bg-slate-950 px-2.5 py-1.5 text-xs text-sky-100 focus:border-sky-400 focus:outline-none sm:max-w-sm"
              >
                <option value="" disabled>
                  無凸餅 ({PRESET_TEAMS.filter((t) => t.category === "mutotsu-mochi").length}編成) を選択...
                </option>
                {PRESET_TEAMS.filter((t) => t.category === "mutotsu-mochi")
                  .sort((a, b) => compareTeamsByYoungest(a.slots, b.slots, "youngest"))
                  .map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} [{getTeamReleaseInfo(t.slots).date}]
                  </option>
                ))}
              </select>

              {/* 無凸餅なし プリセット選択 */}
              <select
                aria-label="無凸餅なしプリセット編成"
                value=""
                onChange={(e) => {
                  const found = allTeams.find((t) => t.id === e.target.value);
                  if (found) handleLoadTeam(found);
                }}
                className="max-w-xs rounded-lg border border-emerald-700/70 bg-slate-950 px-2.5 py-1.5 text-xs text-emerald-100 focus:border-emerald-400 focus:outline-none sm:max-w-sm"
              >
                <option value="" disabled>
                  無凸餅なし ({PRESET_TEAMS.filter((t) => t.category === "mutotsu-nonmochi").length}編成) を選択...
                </option>
                {PRESET_TEAMS.filter((t) => t.category === "mutotsu-nonmochi")
                  .sort((a, b) => compareTeamsByYoungest(a.slots, b.slots, "youngest"))
                  .map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} [{getTeamReleaseInfo(t.slots).date}]
                  </option>
                ))}
              </select>

              {/* 新ver.8金 プリセット選択 */}
              <select
                aria-label="新ver.8金プリセット編成"
                value=""
                onChange={(e) => {
                  const found = allTeams.find((t) => t.id === e.target.value);
                  if (found) handleLoadTeam(found);
                }}
                className="max-w-xs rounded-lg border border-violet-700/70 bg-slate-950 px-2.5 py-1.5 text-xs text-violet-100 focus:border-violet-400 focus:outline-none sm:max-w-sm"
              >
                <option value="" disabled>
                  新ver.8金 ({PRESET_TEAMS.filter((t) => t.category === "newver-8gold").length}編成) を選択...
                </option>
                {PRESET_TEAMS.filter((t) => t.category === "newver-8gold")
                  .sort((a, b) => compareTeamsByYoungest(a.slots, b.slots, "youngest"))
                  .map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} [{getTeamReleaseInfo(t.slots).date}]
                  </option>
                ))}
              </select>

              {/* 新ver.4金 プリセット選択 */}
              <select
                aria-label="新ver.4金プリセット編成"
                value=""
                onChange={(e) => {
                  const found = allTeams.find((t) => t.id === e.target.value);
                  if (found) handleLoadTeam(found);
                }}
                className="max-w-xs rounded-lg border border-rose-700/70 bg-slate-950 px-2.5 py-1.5 text-xs text-rose-100 focus:border-rose-400 focus:outline-none sm:max-w-sm"
              >
                <option value="" disabled>
                  新ver.4金 ({PRESET_TEAMS.filter((t) => t.category === "newver-4gold").length}編成) を選択...
                </option>
                {PRESET_TEAMS.filter((t) => t.category === "newver-4gold")
                  .sort((a, b) => compareTeamsByYoungest(a.slots, b.slots, "youngest"))
                  .map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} [{getTeamReleaseInfo(t.slots).date}]
                  </option>
                ))}
              </select>

              {/* 独自に保存した編成（常時表示） */}
              <select
                aria-label="保存済み編成"
                value=""
                disabled={savedTeams.length === 0}
                onChange={(e) => {
                  const found = allTeams.find((t) => t.id === e.target.value);
                  if (found) handleLoadTeam(found);
                }}
                className="max-w-xs rounded-lg border border-amber-700/70 bg-slate-950 px-2.5 py-1.5 text-xs text-amber-100 focus:border-amber-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 sm:max-w-sm"
              >
                <option value="" disabled>
                  {savedTeams.length > 0
                    ? `保存済み編成 (${savedTeams.length}編成) を選択...`
                    : "保存済み編成 (0件・未保存)"}
                </option>
                {[...savedTeams]
                  .sort((a, b) => compareTeamsByYoungest(a.slots, b.slots, "youngest"))
                  .map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} [{getTeamReleaseInfo(t.slots).date}]
                    </option>
                  ))}
              </select>

              <input
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="編成名を入力..."
                className="min-w-52 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none"
              />

              <button
                type="button"
                onClick={handleSaveTeam}
                className="flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
              >
                <Save className="h-3.5 w-3.5" />
                編成を保存
              </button>

              {saveToast && (
                <span className="text-xs font-semibold text-emerald-400">
                  {saveToast}
                </span>
              )}
            </div>

            <PartySetup
              slots={slots}
              onChangeSlot={handleChangeSlot}
              autoOptimizeMains={settings.autoOptimizeMains !== false}
              resolvedMainsList={result.charSummaries.map((c) => c.resolvedMains)}
              onToggleAutoOptimizeMains={(next) =>
                setSettings((prev) => ({ ...prev, autoOptimizeMains: next }))
              }
            />

            <RotationBuilder
              slots={slots}
              rotations={rotations}
              mode={settings.rotationMode}
              rotationCount={settings.rotationCount}
              warnings={result.warnings}
              perRotationDuration={result.perRotationDuration}
              onChangeMode={(mode) => setSettings((p) => ({ ...p, rotationMode: mode }))}
              onChangeRotationCount={(rotationCount) =>
                setSettings((p) => ({ ...p, rotationCount }))
              }
              onChangeRotations={setRotations}
            />

            <EnergyPanel
              energySummaries={result.energySummaries}
              totalDuration={result.totalDuration}
              enemyParticlesEnabled={settings.enemyParticlesEnabled}
              onToggleEnemyParticles={(enemyParticlesEnabled) =>
                setSettings((p) => ({ ...p, enemyParticlesEnabled }))
              }
            />

            <DamageDashboard
              slots={slots}
              settings={settings}
              result={result}
              teamName={teamName}
            />

            <AuraTimeline result={result} />
          </>
        )}

        {activeTab === "weapon" && (
          <WeaponComparePanel
            slots={slots}
            rotations={rotations}
            settings={settings}
          />
        )}

        {activeTab === "cons" && (
          <ConstellationComparePanel
            slots={slots}
            rotations={rotations}
            settings={settings}
          />
        )}

        {activeTab === "compare" && (
          <TeamComparePanel
            teams={allTeams}
            settings={settings}
            onLoadTeam={handleLoadTeam}
          />
        )}

        {activeTab === "database" && (
          <TeamDatabasePanel
            savedTeams={savedTeams}
            presetTeams={PRESET_TEAMS}
            settings={settings}
            onLoadTeam={handleLoadTeam}
            onDeleteTeam={(id) =>
              setSavedTeams((prev) => prev.filter((t) => t.id !== id))
            }
            onImportTeams={(imported) =>
              setSavedTeams((prev) => [...imported, ...prev])
            }
          />
        )}
      </main>

      <footer className="mt-10 border-t border-slate-900 py-6 text-center text-[11px] text-slate-500">
        Genshin Party DPS Simulator (Custom Local & GitHub Pages Build)
      </footer>

      <SettingsModal
        open={settingsOpen}
        settings={settings}
        onChange={setSettings}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
