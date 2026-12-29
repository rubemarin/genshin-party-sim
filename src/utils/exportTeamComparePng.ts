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

/** メインステータス用の視認性が高いモノクロベクターアイコンを描画 */
function drawMainStatIcon(
  ctx: CanvasRenderingContext2D,
  stat: MainStatType,
  cx: number,
  cy: number,
  size: number,
) {
  ctx.save();
  ctx.translate(cx, cy);
  const s = size / 16;
  ctx.scale(s, s);
  ctx.fillStyle = "#1e293b";
  ctx.strokeStyle = "#1e293b";
  ctx.lineWidth = 1.4;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const drawSmallPercent = (px: number, py: number) => {
    ctx.save();
    ctx.font = "700 6.5px 'Segoe UI', 'Meiryo', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#1e293b";
    ctx.fillText("%", px, py);
    ctx.restore();
  };

  switch (stat) {
    case "atkPct": {
      // 剣＋%
      ctx.beginPath();
      ctx.moveTo(-5.5, 5.5);
      ctx.lineTo(4.5, -4.5);
      ctx.lineTo(5.8, -5.8);
      ctx.lineTo(2.6, -5.2);
      ctx.lineTo(-4.8, 2.2);
      ctx.closePath();
      ctx.fill();
      // 鍔
      ctx.beginPath();
      ctx.moveTo(-4.8, 1.5);
      ctx.lineTo(-1.2, 5.1);
      ctx.stroke();
      drawSmallPercent(4.2, 4.4);
      break;
    }
    case "hpPct": {
      // 雫/ハート＋%
      ctx.beginPath();
      ctx.moveTo(-1, -6);
      ctx.bezierCurveTo(3.5, -1.5, 4, 3, -1, 5.5);
      ctx.bezierCurveTo(-6, 3, -5.5, -1.5, -1, -6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#f8fafc";
      ctx.font = "700 6.2px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("%", -1, 1.2);
      break;
    }
    case "defPct": {
      // 盾＋%
      ctx.beginPath();
      ctx.moveTo(0, -6.2);
      ctx.lineTo(5.4, -4);
      ctx.lineTo(4.8, 1.4);
      ctx.quadraticCurveTo(3.6, 4.8, 0, 6.4);
      ctx.quadraticCurveTo(-3.6, 4.8, -4.8, 1.4);
      ctx.lineTo(-5.4, -4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#f8fafc";
      ctx.font = "700 6.2px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("%", 0, 0.4);
      break;
    }
    case "er": {
      // チャージ（円弧＋矢印）
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.arc(0, 0, 5.1, -Math.PI * 0.72, Math.PI * 0.92);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(2.4, -5.4);
      ctx.lineTo(5.6, -3.5);
      ctx.lineTo(2.6, -1.4);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "em": {
      // 元素熟知（丸い波紋/花模様）
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 2.3, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 3.2, Math.sin(a) * 3.2);
        ctx.lineTo(Math.cos(a) * 6.5, Math.sin(a) * 6.5);
        ctx.stroke();
      }
      break;
    }
    case "cr": {
      // 会心率（中抜きの鋭い四芒星）
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? 6.6 : 2.3;
        const a = (i * Math.PI) / 4;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.arc(0, 0, 1.8, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "cd": {
      // 会心ダメ（星＋斜め閃光）
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? 6.8 : 1.9;
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "heal": {
      // 治療効果（十字）
      ctx.fillRect(-1.8, -5.8, 3.6, 11.6);
      ctx.fillRect(-5.8, -1.8, 11.6, 3.6);
      break;
    }
    case "cryoDmg": {
      // 雪の結晶
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const dx = Math.cos(a);
        const dy = Math.sin(a);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(dx * 6.2, dy * 6.2);
        ctx.stroke();
        // 枝
        const bx = dx * 3.8;
        const by = dy * 3.8;
        ctx.beginPath();
        ctx.moveTo(bx + Math.cos(a + 0.9) * 1.8, by + Math.sin(a + 0.9) * 1.8);
        ctx.lineTo(bx, by);
        ctx.lineTo(bx + Math.cos(a - 0.9) * 1.8, by + Math.sin(a - 0.9) * 1.8);
        ctx.stroke();
      }
      break;
    }
    case "hydroDmg": {
      // 水（水滴＋下波）
      ctx.beginPath();
      ctx.moveTo(0, -6.2);
      ctx.bezierCurveTo(4.2, -1.5, 4.5, 2.2, 0, 4.2);
      ctx.bezierCurveTo(-4.5, 2.2, -4.2, -1.5, 0, -6.2);
      ctx.closePath();
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-5.2, 5.2);
      ctx.quadraticCurveTo(-2.5, 3.6, 0, 5.2);
      ctx.quadraticCurveTo(2.5, 6.8, 5.2, 5.2);
      ctx.stroke();
      break;
    }
    case "pyroDmg": {
      // 炎
      ctx.beginPath();
      ctx.moveTo(0.4, -6.5);
      ctx.bezierCurveTo(4.8, -2.5, 5.8, 1.8, 3.4, 4.8);
      ctx.bezierCurveTo(1.8, 6.6, -2.4, 6.6, -4.2, 4.2);
      ctx.bezierCurveTo(-6.2, 1.4, -4.5, -2.8, -1.2, -4.2);
      ctx.bezierCurveTo(-1.6, -2, -0.5, -1.2, 0.4, -6.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.arc(0, 2.4, 1.8, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "electroDmg": {
      // 雷（稲妻）
      ctx.beginPath();
      ctx.moveTo(1.5, -6.5);
      ctx.lineTo(-4.5, 0.8);
      ctx.lineTo(-0.3, 0.8);
      ctx.lineTo(-1.8, 6.5);
      ctx.lineTo(4.6, -1.0);
      ctx.lineTo(0.4, -1.0);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "anemoDmg": {
      // 風（渦巻き羽根）
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(-1.2, -1.2, 4.2, -Math.PI * 0.8, Math.PI * 0.65);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(1.2, 1.4, 3.8, Math.PI * 0.2, Math.PI * 1.65);
      ctx.stroke();
      break;
    }
    case "geoDmg": {
      // 岩（菱形＋内菱形）
      ctx.beginPath();
      ctx.moveTo(0, -6.5);
      ctx.lineTo(5.6, 0);
      ctx.lineTo(0, 6.5);
      ctx.lineTo(-5.6, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.moveTo(0, -2.5);
      ctx.lineTo(2.2, 0);
      ctx.lineTo(0, 2.5);
      ctx.lineTo(-2.2, 0);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "dendroDmg": {
      // 草（葉）
      ctx.beginPath();
      ctx.moveTo(0, -6.4);
      ctx.bezierCurveTo(5.6, -3.2, 5.4, 3.5, 0, 6.2);
      ctx.bezierCurveTo(-5.4, 3.5, -5.6, -3.2, 0, -6.4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -3.8);
      ctx.lineTo(0, 4.8);
      ctx.stroke();
      break;
    }
    case "physDmg": {
      // 物理（交差剣風ダイヤモンド）
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-5, -5);
      ctx.lineTo(5, 5);
      ctx.moveTo(5, -5);
      ctx.lineTo(-5, 5);
      ctx.stroke();
      break;
    }
  }
  ctx.restore();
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
  for (const { team } of items) {
    for (const slot of team.slots) {
      urlSet.add(assetUrl(getCharacterById(slot.charId).icon));
      urlSet.add(assetUrl(getWeaponById(slot.weaponId).icon));
      urlSet.add(assetUrl(getArtifactById(slot.artifactSetId).icon));
    }
  }
  const imgMap = new Map<string, HTMLImageElement | null>();
  await Promise.all(
    [...urlSet].map(async (url) => {
      imgMap.set(url, await loadImage(url));
    }),
  );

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
      ctx.fillStyle = "#f8fafc";
      ctx.fill();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      ctx.stroke();

      const charDef = getCharacterById(slot.charId);
      const weaponDef = getWeaponById(slot.weaponId);
      const artDef = getArtifactById(slot.artifactSetId);
      const charSum = sim.charSummaries[sIdx];

      // キャラアイコン（左上 64×64）
      const charImg = imgMap.get(assetUrl(charDef.icon));
      if (charImg) {
        drawImageCover(ctx, charImg, cx + 6, cy + 6, 62, 62, 6);
      }

      // 凸数・精錬（左下）
      ctx.fillStyle = "#0f172a";
      ctx.font = `700 11.5px ${fontSans}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`C${slot.constellation}R${slot.refinement}`, cx + 37, cy + 82);

      // 武器アイコン（中上 30×30）
      const wepImg = imgMap.get(assetUrl(weaponDef.icon));
      if (wepImg) {
        drawImageContain(ctx, wepImg, cx + 73, cy + 6, 30, 30);
      }

      // 聖遺物アイコン（中下 30×30）
      const artImg = imgMap.get(assetUrl(artDef.icon));
      if (artImg) {
        drawImageContain(ctx, artImg, cx + 73, cy + 40, 30, 30);
      }

      // メインステータス3アイコン（右列：時計・杯・冠）
      const mains = charSum?.resolvedMains ?? slot.mains;
      drawMainStatIcon(ctx, mains.sands, cx + 116, cy + 16, 14);
      drawMainStatIcon(ctx, mains.goblet, cx + 116, cy + 37, 14);
      drawMainStatIcon(ctx, mains.circlet, cx + 116, cy + 58, 14);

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
