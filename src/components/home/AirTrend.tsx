import { useMemo, useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { curvePath, TREND, trendGeometry } from '../../lib/airTrend';
import { loadAirTrendGlow } from '../../lib/optionalNative';
import type { AirTrend as Trend } from '../../services/airQuality';
import { useTheme, type ColorToken } from '../../theme';

/** Skia version, looked up on first render (not at import time — a hot update may load this before optionalNative). */
let looked = false;
let Glow: ((p: { width: number; geo: ReturnType<typeof trendGeometry>; grade: ColorToken }) => React.ReactElement) | null = null;
function glow() {
  if (!looked) {
    looked = true;
    try { Glow = typeof loadAirTrendGlow === 'function' ? loadAirTrendGlow()?.default ?? null : null; } catch { Glow = null; }
  }
  return Glow;
}

/**
 * Air quality trend (Figma Air Quality Card · Air trend 32 high) — replaces the rainbow bar. The last 18 hours up to now
 * and the next 6 (forecast), on the grade scale; marker in the grade colour at now. No numbers.
 * `trend` null (history not readable yet) → a flat line at `position`.
 */
export function AirTrend({ trend, position, grade }: { trend: Trend | null; position: number; grade: ColorToken }) {
  const { color } = useTheme();
  const [w, setW] = useState(0);
  const geo = useMemo(() => (w ? trendGeometry(w, trend?.past ?? [], trend?.next ?? [], position) : null), [w, trend, position]);
  const G = glow();
  return (
    <View style={{ height: TREND.height }} onLayout={(e) => setW(e.nativeEvent.layout.width)} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {geo && G ? <G width={w} geo={geo} grade={grade} /> : null}
      {geo && !G ? (
        <Svg width={w} height={TREND.height} style={{ position: 'absolute' }}>
          <Defs>
            <LinearGradient id="airMark" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={color(grade)} stopOpacity={0} />
              <Stop offset="0.5" stopColor={color(grade)} stopOpacity={0.95} />
              <Stop offset="1" stopColor={color(grade)} stopOpacity={0} />
            </LinearGradient>
          </Defs>
          <Path d={curvePath(geo.points, 0, geo.nowIndex)} stroke={color('fg/muted')} strokeOpacity={0.6} strokeWidth={1.5} strokeLinecap="round" fill="none" />
          {geo.nowIndex < geo.points.length - 1 ? (
            <Path d={curvePath(geo.points, geo.nowIndex)} stroke={color('fg/muted')} strokeOpacity={0.25} strokeWidth={1.5} strokeLinecap="round" fill="none" />
          ) : null}
          <Rect x={geo.nowX - 2} y={0} width={4} height={TREND.height} rx={2} fill="url(#airMark)" />
          <Circle cx={geo.nowX} cy={geo.points[geo.nowIndex].y} r={3.5} fill={color('static/white')} stroke={color(grade)} strokeWidth={1.5} />
        </Svg>
      ) : null}
    </View>
  );
}
