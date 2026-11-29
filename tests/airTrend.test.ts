// npm test — the air quality trend line geometry (src/lib/airTrend.ts).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { curvePath, TREND, trendGeometry } from '../src/lib/airTrend.ts';

const W = 308;

test('past fills the first 75 % up to now, forecast the rest; everything inside the bar', () => {
  const past = Array.from({ length: 19 }, (_, i) => 0.2 + 0.05 * Math.sin(i));
  const next = [0.25, 0.27, 0.3, 0.28, 0.26, 0.24];
  const g = trendGeometry(W, past, next);
  assert.equal(g.points.length, 25);
  assert.equal(g.nowIndex, 18);
  assert.equal(g.points[0].x, TREND.inset);
  assert.equal(g.points[g.nowIndex].x, g.nowX);
  assert.equal(Math.round(g.nowX), Math.round(TREND.inset + (W - 2 * TREND.inset) * 0.75));
  assert.equal(g.points[24].x, W - TREND.inset);
  for (const p of g.points) assert.ok(p.y >= TREND.top - 1e-9 && p.y <= TREND.bottom + 1e-9, `y ${p.y}`);
  for (let i = 1; i < g.points.length; i++) assert.ok(g.points[i].x > g.points[i - 1].x);
});

test('worse air sits higher; a calm day stays a gentle line (min span)', () => {
  const g = trendGeometry(W, [0.2, 0.3], []);
  assert.ok(g.points[1].y < g.points[0].y);
  const calm = trendGeometry(W, [0.2, 0.201, 0.2], [0.2]);
  const ys = calm.points.map((p) => p.y);
  assert.ok(Math.max(...ys) - Math.min(...ys) < 1, 'nearly flat');
});

test('no forecast → past stretches to the end and now is the last point', () => {
  const g = trendGeometry(W, [0.1, 0.2, 0.15], []);
  assert.equal(g.nowX, W - TREND.inset);
  assert.equal(g.points[g.points.length - 1].x, W - TREND.inset);
});

test('no data → a flat line with now at 75 %', () => {
  const g = trendGeometry(W, [], [], 0.4);
  assert.equal(new Set(g.points.map((p) => p.y)).size, 1);
  assert.equal(g.nowIndex, 1);
  assert.equal(Math.round(g.nowX), Math.round(TREND.inset + (W - 2 * TREND.inset) * 0.75));
});

test('path starts at the first point and has one curve per segment', () => {
  const g = trendGeometry(W, [0.1, 0.2, 0.3, 0.2], [0.25]);
  const d = curvePath(g.points, 0, g.nowIndex);
  assert.ok(d.startsWith(`M ${g.points[0].x.toFixed(2)} `));
  assert.equal((d.match(/ C /g) ?? []).length, g.nowIndex);
  assert.equal(curvePath(g.points, 2, 2), '');
});
