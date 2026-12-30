import { getArtifactById } from "../data/artifacts";
import { getCharacterById } from "../data/characters";
import { getWeaponById } from "../data/weapons";
import { assetUrl } from "../engine/constants";
import type {
  ElementType,
  MainStatType,
  SavedTeam,
  SimSettings,
  SimulationResult,
} from "../types/sim";

export interface TeamCompareExportItem {
  team: SavedTeam;
  sim: SimulationResult;
  dps: number;
}

/** 元素カラーパレット（白文字が視認しやすくLunnoa比較図に近い色味） */
const BAR_ELEMENT_COLORS: Record<ElementType, [string, string]> = {
  cryo: ["#78d6fb", "#9ae3fd"],
  hydro: ["#3d8cf2", "#60a5fa"],
  pyro: ["#f4665c", "#f88a82"],
  electro: ["#a86bf5", "#be92f7"],
  anemo: ["#38d3b3", "#64e0c6"],
  geo: ["#e8b730", "#f0cb5c"],
  dendro: ["#44c767", "#6fd88a"],
  physical: ["#94a3b8", "#b0becf"],
};

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  r = 0,
) {
  ctx.save();
  if (r > 0) {
    roundRectPath(ctx, x, y, w, h, r);
    ctx.clip();
  }
  const imgRatio = img.width / Math.max(1, img.height);
  const boxRatio = w / Math.max(1, h);
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;
  if (imgRatio > boxRatio) {
    sw = img.height * boxRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / boxRatio;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  ctx.restore();
}

function drawImageContain(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const scale = Math.min(w / Math.max(1, img.width), h / Math.max(1, img.height));
  const dw = img.width * scale;
  const dh = img.height * scale;
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}

function formatTrimDecimal(val: number, maxDecimals = 2): string {
  return Number(val.toFixed(maxDecimals)).toString();
}

const STAT_ICON_FILES: Record<MainStatType, string> = {
  atkPct: "images/stats/atkPct.png",
  hpPct: "images/stats/hpPct.png",
  defPct: "images/stats/defPct.png",
  em: "images/stats/em.png",
  er: "images/stats/er.png",
  cr: "images/stats/cr.png",
  cd: "images/stats/cd.png",
  pyroDmg: "images/stats/pyroDmg.png",
  hydroDmg: "images/stats/hydroDmg.png",
  electroDmg: "images/stats/electroDmg.png",
  cryoDmg: "images/stats/cryoDmg.png",
  dendroDmg: "images/stats/dendroDmg.png",
  anemoDmg: "images/stats/anemoDmg.png",
  geoDmg: "images/stats/geoDmg.png",
  physDmg: "images/stats/physDmg.png",
  heal: "images/stats/heal.png",
};

/** 透過PNGアイコンを指定色(#1e293b)でティントした高解像度オフスクリーンCanvasを作成 */
function createTintedIcon(img: HTMLImageElement, color = "#1e293b"): HTMLCanvasElement {
  const size = 64;
  const off = document.createElement("canvas");
  off.width = size;
  off.height = size;
  const octx = off.getContext("2d");
  if (!octx) return off;
  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = "high";
  const scale = Math.min(size / Math.max(1, img.width), size / Math.max(1, img.height));
  const dw = img.width * scale;
  const dh = img.height * scale;
  octx.drawImage(img, (size - dw) / 2, (size - dh) / 2, dw, dh);
  octx.globalCompositeOperation = "source-in";
  octx.fillStyle = color;
  octx.fillRect(0, 0, size, size);
  return off;
}

function chooseAxisStep(maxDps: number): { step: number; axisMax: number } {
  const targetTicks = 4;
  const rawStep = maxDps / targetTicks;
  const candidates = [10000, 20000, 25000, 50000, 100000, 150000, 200000, 250000, 500000];
  let step = candidates[candidates.length - 1];
  for (const c of candidates) {
    if (c >= rawStep * 0.85) {
      step = c;
      break;
    }
  }
  const axisMax = Math.max(step, Math.ceil(maxDps / step) * step);
  return { step, axisMax };
}

export async function exportTeamComparePng(
  items: TeamCompareExportItem[],
  settings: SimSettings,
): Promise<void> {
  if (items.length === 0) return;

  // 必要な全画像URLを並列プリロード
  const urlSet = new Set<string>();
  const usedStats = new Set<MainStatType>();
  for (const { team, sim } of items) {
    team.slots.forEach((slot, sIdx) => {
      urlSet.add(assetUrl(getCharacterById(slot.charId).icon));
      urlSet.add(assetUrl(getWeaponById(slot.weaponId).icon));
      urlSet.add(assetUrl(getArtifactById(slot.artifactSetId).icon));
      const mains = sim.charSummaries[sIdx]?.resolvedMains ?? slot.mains;
      usedStats.add(mains.sands);
      usedStats.add(mains.goblet);
      usedStats.add(mains.circlet);
    });
  }
  for (const st of usedStats) {
    urlSet.add(assetUrl(STAT_ICON_FILES[st]));
  }
  const imgMap = new Map<string, HTMLImageElement | null>();
  await Promise.all(
    [...urlSet].map(async (url) => {
      imgMap.set(url, await loadImage(url));
    }),
  );

  // メインステ用公式アイコンを #111827 にティントしてキャッシュ
  const tintedStatMap = new Map<MainStatType, HTMLCanvasElement>();
  for (const st of usedStats) {
    const raw = imgMap.get(assetUrl(STAT_ICON_FILES[st]));
    if (raw) {
      tintedStatMap.set(st, createTintedIcon(raw, "#111827"));
    }
  }

  // レイアウト定数（論理px）
  const scale = 2; // Retina高解像度
  const W = 1280;
  const padX = 24;
  const padTop = 18;
  const headerH = 44;
  const padBottom = 30;
  const rowH = 98;
  const rowGap = 10;

  const cardW = 132;
  const cardH = 94;
  const cardGap = 6;
  const cardsTotalW = cardW * 4 + cardGap * 3; // 546

  const chartX = padX + cardsTotalW + 22; // 592
  const chartRight = W - padX; // 1256
  const chartW = chartRight - chartX; // 664

  const H =
    padTop +
    headerH +
    items.length * rowH +
    Math.max(0, items.length - 1) * rowGap +
    padBottom;

  const canvas = document.createElement("canvas");
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.scale(scale, scale);

  // 背景：純白
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  const fontSans = "'Segoe UI', 'Hiragino Kaku Gothic ProN', 'Meiryo', sans-serif";

  // 基準DPS（100%の基準：常に最大DPS）
  const maxDps = Math.max(1, ...items.map((it) => it.dps));
  const { step, axisMax } = chooseAxisStep(maxDps);

  // ヘッダー左：タイトル
  ctx.fillStyle = "#0f172a";
  ctx.font = `700 13px ${fontSans}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("Simulated with Genshin Party Sim", padX, padTop + 10);

  // ヘッダー右：計算基準
  const stdLabel = settings.standard === "lbs" ? "LBS" : "KQM";
  ctx.fillStyle = "#334155";
  ctx.font = `600 11.5px ${fontSans}`;
  ctx.textAlign = "right";
  ctx.fillText(`計算基準：${stdLabel}`, W - padX, padTop + 10);

  // X軸目盛り＋縦グリッド線
  const gridTop = padTop + headerH - 2;
  const gridBottom = H - padBottom + 4;
  ctx.font = `600 10.5px ${fontSans}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";

  for (let v = 0; v <= axisMax; v += step) {
    const gx = chartX + (v / axisMax) * chartW;
    ctx.strokeStyle = v === 0 ? "#e2e8f0" : "#f1f5f9";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(gx, gridTop);
    ctx.lineTo(gx, gridBottom);
    ctx.stroke();

    ctx.fillStyle = "#475569";
    ctx.fillText(String(v), gx, padTop + headerH - 6);
  }

  // 各編成行の描画
  items.forEach(({ team, sim, dps }, rowIdx) => {
    const rowY = padTop + headerH + rowIdx * (rowH + rowGap);

    // 1) 左側：4キャラカード
    team.slots.forEach((slot, sIdx) => {
      const cx = padX + sIdx * (cardW + cardGap);
      const cy = rowY + (rowH - cardH) / 2;

      // カード枠＆背景
      roundRectPath(ctx, cx, cy, cardW, cardH, 7);
      ctx.fillStyle = "#fafafa";
      ctx.fill();
      ctx.strokeStyle = "#e5e7eb";
      ctx.lineWidth = 1;
      ctx.stroke();

      const charDef = getCharacterById(slot.charId);
      const weaponDef = getWeaponById(slot.weaponId);
      const artDef = getArtifactById(slot.artifactSetId);
      const charSum = sim.charSummaries[sIdx];

      // キャラアイコン（左上 64×64、上下端 cy+6〜cy+70）
      const charImg = imgMap.get(assetUrl(charDef.icon));
      if (charImg) {
        drawImageCover(ctx, charImg, cx + 6, cy + 6, 64, 64, 6);
      }

      // 凸数・精錬（左下）
      ctx.fillStyle = "#0f172a";
      ctx.font = `700 11.5px ${fontSans}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`C${slot.constellation}R${slot.refinement}`, cx + 38, cy + 82);

      // 武器ボックス（中上 30×30、薄い灰色の角丸正方形）
      const wepBoxX = cx + 74;
      const wepBoxY = cy + 6;
      const wepBoxSize = 30;
      roundRectPath(ctx, wepBoxX, wepBoxY, wepBoxSize, wepBoxSize, 5);
      ctx.fillStyle = "#eef0f3";
      ctx.fill();
      const wepImg = imgMap.get(assetUrl(weaponDef.icon));
      if (wepImg) {
        ctx.save();
        roundRectPath(ctx, wepBoxX, wepBoxY, wepBoxSize, wepBoxSize, 5);
        ctx.clip();
        drawImageContain(ctx, wepImg, wepBoxX + 1.5, wepBoxY + 1.5, wepBoxSize - 3, wepBoxSize - 3);
        ctx.restore();
      }

      // 聖遺物ボックス（中下 30×30、薄い灰色の角丸正方形）
      const artBoxX = cx + 74;
      const artBoxY = cy + 40;
      const artBoxSize = 30;
      roundRectPath(ctx, artBoxX, artBoxY, artBoxSize, artBoxSize, 5);
      ctx.fillStyle = "#eef0f3";
      ctx.fill();
      const artImg = imgMap.get(assetUrl(artDef.icon));
      if (artImg) {
        ctx.save();
        roundRectPath(ctx, artBoxX, artBoxY, artBoxSize, artBoxSize, 5);
        ctx.clip();
        drawImageContain(ctx, artImg, artBoxX + 1.5, artBoxY + 1.5, artBoxSize - 3, artBoxSize - 3);
        ctx.restore();
      }

      // メインステータス3アイコン（右列：時計・杯・冠、薄い灰色の角丸正方形 19×19、上下端 cy+6〜cy+70揃え）
      const mains = charSum?.resolvedMains ?? slot.mains;
      const statBoxX = cx + 108;
      const statBoxSize = 19;
      const statIconSize = 14.5;
      const statYs = [cy + 6, cy + 28.5, cy + 51];
      const statKeys: MainStatType[] = [mains.sands, mains.goblet, mains.circlet];
      statKeys.forEach((st, idx) => {
        const by = statYs[idx];
        roundRectPath(ctx, statBoxX, by, statBoxSize, statBoxSize, 4);
        ctx.fillStyle = "#eef0f3";
        ctx.fill();
        const iconCanvas = tintedStatMap.get(st);
        if (iconCanvas) {
          const pad = (statBoxSize - statIconSize) / 2;
          ctx.drawImage(iconCanvas, statBoxX + pad, by + pad, statIconSize, statIconSize);
        }
      });

      // ER%（右下）
      const erVal = Math.max(100, charSum?.stats?.er ?? 100);
      ctx.fillStyle = "#334155";
      ctx.font = `600 9.5px ${fontSans}`;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(`ER ${formatTrimDecimal(erVal, 2)}%`, cx + cardW - 6, cy + 82);
    });

    // 2) 右側：積み上げ横棒グラフ
    const barY = rowY + 12;
    const barH = 34;
    let curX = chartX;

    // 4キャラのDPS合計をチームDPSに按分して正確に積み上げる
    const rawSum = sim.charSummaries.reduce((a, c) => a + Math.max(0, c.dps), 0);
    const prevElemCount: Partial<Record<ElementType, number>> = {};

    sim.charSummaries.forEach((c) => {
      const segDps = rawSum > 0 ? (Math.max(0, c.dps) / rawSum) * dps : 0;
      const segW = (segDps / axisMax) * chartW;
      if (segW <= 0.2) return;

      const countIdx = prevElemCount[c.element] ?? 0;
      prevElemCount[c.element] = countIdx + 1;
      const palette = BAR_ELEMENT_COLORS[c.element] ?? BAR_ELEMENT_COLORS.physical;
      const fillColor = palette[countIdx % 2];

      ctx.fillStyle = fillColor;
      ctx.fillRect(curX, barY, segW, barH);

      // 隣接同色防止の薄い区切り（左端以外）
      if (curX > chartX + 0.5) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
        ctx.fillRect(curX, barY, 0.8, barH);
      }

      // 十分広いセグメントに個人DPS数値を白文字描画
      if (segW >= 42) {
        ctx.fillStyle = "#ffffff";
        ctx.font = `700 12px ${fontSans}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(Math.round(segDps)), curX + segW / 2, barY + barH / 2 + 0.5);
      }

      curX += segW;
    });

    // 3) バー下の合計ラベル：例 "196191 (100%) / 40.88s"
    const pct = (dps / maxDps) * 100;
    const pctStr = pct >= 99.995 ? "100" : formatTrimDecimal(pct, 2);
    const durStr = formatTrimDecimal(sim.totalDuration, 2);
    const summaryText = `${Math.round(dps)} (${pctStr}%) / ${durStr}s`;

    ctx.font = `800 22px ${fontSans}`;
    ctx.fillStyle = "#0f172a";
    ctx.textBaseline = "top";
    const textW = ctx.measureText(summaryText).width;
    const textRight = Math.min(chartRight, Math.max(chartX + textW, curX));
    ctx.textAlign = "right";
    ctx.fillText(summaryText, textRight, barY + barH + 10);
  });

  // 左下フッター
  ctx.fillStyle = "#64748b";
  ctx.font = `600 10px ${fontSans}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";
  ctx.fillText("Genshin Party Sim", padX, H - 10);

  // PNGダウンロード
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), "image/png"),
  );
  if (!blob) return;

  const now = new Date();
  const stamp = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
    "-",
    String(now.getHours()).padStart(2, "0"),
    String(now.getMinutes()).padStart(2, "0"),
  ].join("");

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `team-compare-${stamp}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
