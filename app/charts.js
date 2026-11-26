// DompetKeluarga — charts. One job: draw the canvas charts (donut and bars)
// from plain numbers. No library, no network, just <canvas> 2D.
import { rupiah } from './store.js';

function setupCanvas(canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(heightCss * dpr);
  canvas.style.height = heightCss + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height: heightCss };
}

function wrapLabel(ctx, text, maxWidth) {
  const words = String(text).split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; }
    else { line = test; }
  }
  if (line) lines.push(line);
  return lines;
}

// Donut of spending by category. slices: [{name, spent, color}]
// Wide screens: donut left, legend right. Narrow screens: donut centred
// on top, legend underneath, so nothing is clipped at a phone's width.
export function drawDonut(canvas, slices) {
  const narrow = (canvas.clientWidth || canvas.parentElement.clientWidth || 600) < 560;
  const heightCss = narrow ? 400 : 260;
  const { ctx, width, height } = setupCanvas(canvas, heightCss);
  const total = slices.reduce((s, x) => s + x.spent, 0);
  const cx = narrow ? width / 2 : 130;
  const cy = narrow ? 115 : 130;
  const rOuter = narrow ? 95 : 105;
  const rInner = narrow ? 55 : 62;
  ctx.clearRect(0, 0, width, height);
  if (!total) {
    ctx.fillStyle = '#6b7280';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Belum ada pengeluaran bulan ini', width / 2, height / 2);
    return;
  }
  let angle = -Math.PI / 2;
  for (const s of slices) {
    const frac = s.spent / total;
    const end = angle + frac * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, rOuter, angle, end);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    angle = end;
  }
  // Hole + centre total.
  ctx.beginPath();
  ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.fillStyle = '#1f2937';
  ctx.font = '700 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Total keluar', cx, cy - 8);
  ctx.font = '700 15px sans-serif';
  const label = rupiah(total);
  const lines = wrapLabel(ctx, label, rInner * 2 - 8);
  lines.forEach((ln, i) => ctx.fillText(ln, cx, cy + 12 + i * 17));
  // Legend: right of the donut on wide screens, below it on narrow ones.
  const lx = narrow ? 12 : 265;
  const ly = narrow ? 232 : 34;
  ctx.textAlign = 'left';
  slices.forEach((s, i) => {
    const y = ly + i * 26;
    ctx.fillStyle = s.color;
    ctx.fillRect(lx, y - 9, 12, 12);
    ctx.fillStyle = '#1f2937';
    ctx.font = '13px sans-serif';
    const pct = Math.round((s.spent / total) * 100);
    ctx.fillText(`${s.name} · ${pct}%`, lx + 18, y);
  });
}

// Vertical bars for the last 6 months. rows: [{month label, income, expense}]
export function drawMonthBars(canvas, rows) {
  const { ctx, width, height } = setupCanvas(canvas, 280);
  ctx.clearRect(0, 0, width, height);
  const padL = 8, padR = 8, padT = 18, padB = 34;
  const plotW = width - padL - padR, plotH = height - padT - padB;
  const max = Math.max(...rows.flatMap((r) => [r.income, r.expense]), 1);
  const groupW = plotW / rows.length;
  const barW = Math.min(30, (groupW - 18) / 2);
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'center';
  rows.forEach((row, i) => {
    const gx = padL + i * groupW + groupW / 2;
    const inH = (row.income / max) * plotH;
    const outH = (row.expense / max) * plotH;
    ctx.fillStyle = '#15803d';
    ctx.fillRect(gx - barW - 3, padT + plotH - inH, barW, inH);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(gx + 3, padT + plotH - outH, barW, outH);
    ctx.fillStyle = '#1f2937';
    ctx.fillText(row.label, gx, height - 14);
    ctx.fillStyle = '#6b7280';
    ctx.font = '11px sans-serif';
    ctx.fillText(rupiah(row.expense), gx, padT + plotH - outH - 5);
    ctx.font = '12px sans-serif';
  });
  // Legend.
  ctx.textAlign = 'left';
  ctx.fillStyle = '#15803d';
  ctx.fillRect(padL, 2, 12, 12);
  ctx.fillStyle = '#1f2937';
  ctx.fillText('Pemasukan', padL + 17, 12);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(padL + 110, 2, 12, 12);
  ctx.fillStyle = '#1f2937';
  ctx.fillText('Pengeluaran', padL + 127, 12);
}
