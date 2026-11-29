import { BlurMask, Canvas, Circle, LinearGradient, Path, RoundedRect, Skia, vec } from '@shopify/react-native-skia';
import { useMemo } from 'react';
import { curvePath, TREND, type TrendGeometry } from '../../lib/airTrend';
import { useTheme, withAlpha, type ColorToken } from '../../theme';

/** Room the canvas takes past each side of the line for the blur and halos (inside the card's 20 padding). */
const BLEED = 12;

/**
 * Air trend with glow (Skia, loaded through optionalNative) — Figma Air Quality Card · Air trend: soft fg/muted line
 * (past 60 % + faint glow, forecast 25 %), a vertical marker at now in the grade colour fading to nothing at both ends
 * with a blurred glow, and a white dot haloed in that colour where it meets the line.
 */
export default function AirTrendGlow({ width, geo, grade }: { width: number; geo: TrendGeometry; grade: ColorToken }) {
  const { color } = useTheme();
  const { past, next } = useMemo(() => {
    const shifted = geo.points.map((p) => ({ x: p.x + BLEED, y: p.y + BLEED }));
    return {
      past: Skia.Path.MakeFromSVGString(curvePath(shifted, 0, geo.nowIndex)),
      next: geo.nowIndex < shifted.length - 1 ? Skia.Path.MakeFromSVGString(curvePath(shifted, geo.nowIndex, shifted.length - 1)) : null,
    };
  }, [geo]);
  const line = color('fg/muted');
  const g = color(grade);
  const nx = geo.nowX + BLEED;
  const now = geo.points[geo.nowIndex];
  const ny = now.y + BLEED;
  const h = TREND.height;
  const fade = [withAlpha(g, 0), withAlpha(g, 0.95), withAlpha(g, 0)];
  return (
    <Canvas style={{ position: 'absolute', left: -BLEED, top: -BLEED, width: width + BLEED * 2, height: h + BLEED * 2 }} pointerEvents="none">
      {past ? (
        <Path path={past} style="stroke" strokeWidth={4} strokeCap="round" strokeJoin="round" color={line} opacity={0.08}>
          <BlurMask blur={3} style="normal" />
        </Path>
      ) : null}
      {past ? <Path path={past} style="stroke" strokeWidth={1.5} strokeCap="round" strokeJoin="round" color={line} opacity={0.6} /> : null}
      {next ? <Path path={next} style="stroke" strokeWidth={1.5} strokeCap="round" strokeJoin="round" color={line} opacity={0.25} /> : null}
      <RoundedRect x={nx - 6} y={BLEED} width={12} height={h} r={6} opacity={0.55}>
        <LinearGradient start={vec(0, BLEED)} end={vec(0, BLEED + h)} colors={fade} />
        <BlurMask blur={6} style="normal" />
      </RoundedRect>
      <RoundedRect x={nx - 2} y={BLEED} width={4} height={h} r={2}>
        <LinearGradient start={vec(0, BLEED)} end={vec(0, BLEED + h)} colors={fade} />
      </RoundedRect>
      <Circle cx={nx} cy={ny} r={6} color={g} opacity={0.9}>
        <BlurMask blur={4} style="normal" />
      </Circle>
      <Circle cx={nx} cy={ny} r={3.5} color={color('static/white')} />
    </Canvas>
  );
}
