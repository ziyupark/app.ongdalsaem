import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { gaugeDot, type AirGrade, type GaugeTrack } from '../../lib/airQuality';
import { useTheme, withAlpha, type ColorToken } from '../../theme';

/** Figma Air Quality Card · Gauge (1321:20627): 13 × 42 — 10-wide track, 13 dot with a 9 core. */
const H = 42;
const W = 13;
const TRACK_W = 10;
const DOT = 13;
const CORE = 9;

const DOT_COLOR: Record<AirGrade, ColorToken> = { good: 'air/good', normal: 'air/normal', bad: 'air/bad', veryBad: 'air/very-bad' };
/** Track stops (offset, colour, alpha) — Good · Very bad fade downwards in their colour; Moderate · Unhealthy share one. */
const TRACK: Record<GaugeTrack, [number, ColorToken, number][]> = {
  good: [[0.15, 'air/good', 0.95], [0.92, 'air/good', 0]],
  middle: [[0.08, 'air/normal', 0.95], [0.5, 'fg/disabled', 0.95], [0.92, 'air/bad', 0.95]],
  veryBad: [[0.15, 'air/very-bad', 0.95], [0.92, 'air/very-bad', 0]],
};

/**
 * Vertical air gauge left of PM10 · PM2.5 — **up = cleaner**. The dot glides (0.6 s) to the reading's place
 * (lib/airQuality `gaugeDot`). Decorative: the grade label next to it is what screen readers read.
 */
export function AirGauge({ position, grade }: { position: number; grade: AirGrade }) {
  const { color } = useTheme();
  const { track, y } = gaugeDot(position, grade);
  const top = useSharedValue(y * (H - DOT));
  useEffect(() => { top.value = withTiming(y * (H - DOT), { duration: 600 }); }, [y, top]);
  const dotStyle = useAnimatedStyle(() => ({ transform: [{ translateY: top.value }] }));
  const c = color(DOT_COLOR[grade]);

  return (
    <View style={styles.box} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width={W} height={H} style={{ opacity: 0.9 }}>
        <Defs>
          <LinearGradient id={`airGauge-${track}`} x1="0" y1="0" x2="0" y2="1">
            {TRACK[track].map(([o, k, a]) => <Stop key={o} offset={o} stopColor={color(k)} stopOpacity={a} />)}
          </LinearGradient>
        </Defs>
        <Rect x={(W - TRACK_W) / 2} y={0} width={TRACK_W} height={H} rx={TRACK_W / 2} fill={`url(#airGauge-${track})`} />
      </Svg>
      <Animated.View style={[styles.dot, { backgroundColor: withAlpha(c, 0.35), shadowColor: c }, dotStyle]}>
        <View style={[styles.core, { backgroundColor: withAlpha(color('static/white'), 0.55), shadowColor: c }]} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Frame 26 × 54 around the 13 × 42 gauge.
  box: { width: 26, height: 54, alignItems: 'center', justifyContent: 'center' },
  dot: {
    position: 'absolute', top: (54 - H) / 2, left: (26 - DOT) / 2, width: DOT, height: DOT, borderRadius: DOT / 2,
    alignItems: 'center', justifyContent: 'center', shadowOpacity: 0.9, shadowRadius: 4, shadowOffset: { width: 0, height: 0 },
  },
  core: { width: CORE, height: CORE, borderRadius: CORE / 2, shadowOpacity: 0.9, shadowRadius: 3, shadowOffset: { width: 0, height: 0 } },
});
