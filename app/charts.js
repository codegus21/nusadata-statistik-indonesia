// NusaData charts — plain SVG bar and line charts drawn in code, no library.
// Every chart takes a series of {year, value} points and returns an SVG string.

const TEAL = '#0d4f4a';
const AMBER = '#d97706';
const GRID = '#e7e2d9';
const INK = '#292524';
const MUTED = '#78716c';

// Indonesian number formatting: 1.234,56 style with a comma decimal.
export function fmtNum(value, decimals = 0) {
  return value.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function niceMax(values) {
  const top = Math.max(...values);
  const floor = Math.min(0, ...values);
  const span = top - floor;
  const step = Math.pow(10, Math.floor(Math.log10(span || 1)));
  const nice = Math.ceil(span / step) * step;
  return { floor, top: floor + nice, step: nice / 4 };
}

function scaleY(value, floor, top, height, padTop) {
  return padTop + height - ((value - floor) / (top - floor || 1)) * height;
}

function axisLabels(floor, top, step, height, padTop, decimals) {
  const lines = [];
  for (let v = floor; v <= top + 1e-9; v += step) {
    const y = scaleY(v, floor, top, height, padTop);
    lines.push(
      `<line x1="0" y1="${y.toFixed(1)}" x2="100%" y2="${y.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>` +
        `<text x="-8" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${MUTED}">${fmtNum(v, decimals)}</text>`,
    );
  }
  return lines.join('');
}

// A vertical bar chart. The last bar is amber so the newest year stands out.
export function barChart(series, opts = {}) {
  const width = opts.width || 640;
  const height = opts.height || 280;
  const padLeft = 56;
  const padRight = 12;
  const padTop = 16;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const values = series.map((p) => p.value);
  const { floor, top, step } = niceMax(values);
  const decimals = opts.decimals ?? (step < 1 ? 2 : 0);
  const slot = plotW / series.length;
  const barW = Math.min(46, slot * 0.62);
  const bars = series
    .map((p, i) => {
      const x = padLeft + i * slot + (slot - barW) / 2;
      const y = scaleY(p.value, floor, top, plotH, padTop);
      const h = padTop + plotH - y;
      const fill = i === series.length - 1 ? AMBER : TEAL;
      const label = opts.valueLabels === false ? '' : `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${fmtNum(p.value, opts.decimals ?? 2)}</text>`;
      return (
        `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 1).toFixed(1)}" rx="3" fill="${fill}"/>` +
        label +
        `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${MUTED}">${p.year}</text>`
      );
    })
    .join('');
  return (
    `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${opts.label || 'Grafik batang'}">` +
    `<g transform="translate(${padLeft},0)">${axisLabels(floor, top, step, plotH, padTop, decimals)}</g>` +
    bars +
    `<line x1="${padLeft}" y1="${padTop + plotH}" x2="${width - padRight}" y2="${padTop + plotH}" stroke="#d6d3d1" stroke-width="1"/>` +
    `</svg>`
  );
}

// A line chart with dots on every point and the value above the newest point.
export function lineChart(series, opts = {}) {
  const width = opts.width || 640;
  const height = opts.height || 280;
  const padLeft = 56;
  const padRight = 18;
  const padTop = 22;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const values = series.map((p) => p.value);
  const { floor, top, step } = niceMax(values);
  const decimals = opts.decimals ?? (step < 1 ? 2 : 0);
  const point = (i, p) => {
    const x = padLeft + (series.length === 1 ? plotW / 2 : (i / (series.length - 1)) * plotW);
    const y = scaleY(p.value, floor, top, plotH, padTop);
    return { x, y };
  };
  const path = series.map((p, i) => `${i === 0 ? 'M' : 'L'}${point(i, p).x.toFixed(1)},${point(i, p).y.toFixed(1)}`).join(' ');
  const dots = series
    .map((p, i) => {
      const { x, y } = point(i, p);
      const last = i === series.length - 1;
      const label =
        opts.valueLabels === false
          ? ''
          : `<text x="${x.toFixed(1)}" y="${(y - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${fmtNum(p.value, opts.decimals ?? 2)}</text>`;
      return (
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${last ? 5 : 3.5}" fill="${last ? AMBER : TEAL}" stroke="#fff" stroke-width="1.5"/>` +
        (last ? label : '') +
        `<text x="${x.toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${MUTED}">${p.year}</text>`
      );
    })
    .join('');
  return (
    `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${opts.label || 'Grafik garis'}">` +
    `<g transform="translate(${padLeft},0)">${axisLabels(floor, top, step, plotH, padTop, decimals)}</g>` +
    `<path d="${path}" fill="none" stroke="${TEAL}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    dots +
    `<line x1="${padLeft}" y1="${padTop + plotH}" x2="${width - padRight}" y2="${padTop + plotH}" stroke="#d6d3d1" stroke-width="1"/>` +
    `</svg>`
  );
}

// A tiny horizontal bar used for the provincial TPT ranking.
export function rankBars(rows, opts = {}) {
  const width = opts.width || 640;
  const rowH = 34;
  const height = rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value));
  const labelW = 150;
  const barMax = width - labelW - 64;
  const items = rows
    .map((r, i) => {
      const y = 8 + i * rowH;
      const w = Math.max(2, (r.value / max) * barMax);
      return (
        `<text x="0" y="${y + 15}" font-size="12" fill="${INK}">${r.name}</text>` +
        `<rect x="${labelW}" y="${y + 2}" width="${w.toFixed(1)}" height="18" rx="3" fill="${i === 0 ? AMBER : TEAL}"/>` +
        `<text x="${(labelW + w + 8).toFixed(1)}" y="${y + 16}" font-size="12" font-weight="600" fill="${INK}">${fmtNum(r.value, 2)}%</text>`
      );
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${opts.label || 'Peringkat'}">${items}</svg>`;
}
