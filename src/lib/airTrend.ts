// Air quality trend line geometry (Figma Air Quality Card · Air trend, 308 × 32). Pure — tests/airTrend.test.ts.
// x: the past hours fill the first 75 % up to "now", the forecast hours the last 25 % · y: the values' own range
// (at least 0.15 of the grade scale, so a calm day stays a gentle line), higher = worse air.

export const TREND = { height: 32, inset: 6, top: 7, bottom: 25, now: 0.75, minSpan: 0.15 } as const;

export type TrendPoint = { x: number; y: number };
export type TrendGeometry = { points: TrendPoint[]; nowIndex: number; nowX: number };

/** `past` ends with now. Without data (`past` empty) a flat line at `fallback`. */
export function trendGeometry(width: number, past: number[], next: number[], fallback = 0): TrendGeometry {
  const p = past.length ? past : [fallback, fallback];
  const n = past.length ? next : [fallback];
  const all = [...p, ...n];
  const lo = Math.min(...all);
  const hi = Math.max(...all);
  const span = Math.max(TREND.minSpan, hi - lo);
  const mid = (hi + lo) / 2;
  const a = mid - span / 2;
  const y = (v: number) => TREND.bottom - (TREND.bottom - TREND.top) * ((v - a) / span);
  const x0 = TREND.inset;
  const x1 = Math.max(x0, width - TREND.inset);
  const nowX = n.length ? x0 + (x1 - x0) * TREND.now : x1;
  const points: TrendPoint[] = [
    ...p.map((v, i) => ({ x: p.length > 1 ? x0 + (nowX - x0) * (i / (p.length - 1)) : nowX, y: y(v) })),
    ...n.map((v, i) => ({ x: nowX + (x1 - nowX) * ((i + 1) / n.length), y: y(v) })),
  ];
  return { points, nowIndex: p.length - 1, nowX };
}

/** Smooth SVG path (Catmull-Rom → cubic Bézier) through points[from..to]. Works for react-native-svg and Skia. */
export function curvePath(points: TrendPoint[], from = 0, to = points.length - 1): string {
  const at = (i: number) => points[Math.max(0, Math.min(points.length - 1, i))];
  const f = (v: number) => v.toFixed(2);
  if (to <= from) return '';
  let d = `M ${f(at(from).x)} ${f(at(from).y)}`;
  for (let i = from; i < to; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    d += ` C ${f(p1.x + (p2.x - p0.x) / 6)} ${f(p1.y + (p2.y - p0.y) / 6)} ${f(p2.x - (p3.x - p1.x) / 6)} ${f(p2.y - (p3.y - p1.y) / 6)} ${f(p2.x)} ${f(p2.y)}`;
  }
  return d;
}
