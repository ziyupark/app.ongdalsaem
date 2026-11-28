import { BlurMask, Canvas, Circle, Line, LinearGradient, vec } from '@shopify/react-native-skia';
import { gradients, useTheme } from '../../theme';
import { AIR_BAR, airColorAt, knobX } from './airBar';

const STOPS = gradients['Gradient/Air quality'];
const COLORS = STOPS.map((s) => s.color);
const POSITIONS = STOPS.map((s) => s.offset);

/**
 * Air quality bar (Figma Air Quality Card · bar) — a gradient line with a blurred glow of itself under it, and a white
 * knob haloed in the bar's colour at that point. Skia only (loaded through optionalNative).
 */
export default function AirBarGlow({ width, position }: { width: number; position: number }) {
  const { color } = useTheme();
  const { height, lineY, line, glow, knob, halo, inset, bleed } = AIR_BAR;
  // The canvas reaches `bleed` past both sides of the bar (and above / below it), so the blurred glow and the halo
  // fade out instead of being clipped at the bar's edge. Everything below is drawn in bar coordinates + bleed.
  const x0 = bleed + inset;
  const x1 = bleed + width - inset;
  const y = bleed + lineY;
  const cx = bleed + knobX(width, position);
  // Round caps reach half the stroke past each end, so the stroke runs between the cap centres.
  const grad = <LinearGradient start={vec(x0, y)} end={vec(x1, y)} colors={COLORS} positions={POSITIONS} />;
  return (
    <Canvas style={{ position: 'absolute', left: -bleed, top: -bleed, width: width + bleed * 2, height: height + bleed * 2 }} pointerEvents="none">
      <Line p1={vec(x0 + glow / 2, y)} p2={vec(x1 - glow / 2, y)} style="stroke" strokeWidth={glow} strokeCap="round" opacity={0.45}>
        {grad}
        <BlurMask blur={5} style="normal" />
      </Line>
      <Line p1={vec(x0 + line / 2, y)} p2={vec(x1 - line / 2, y)} style="stroke" strokeWidth={line} strokeCap="round">
        {grad}
      </Line>
      <Circle cx={cx} cy={y} r={halo} color={airColorAt(position)} opacity={0.55}>
        <BlurMask blur={7} style="normal" />
      </Circle>
      <Circle cx={cx} cy={y} r={knob} color={color('static/white')} />
      <Circle cx={cx} cy={y} r={knob} style="stroke" strokeWidth={1} color={color('border/default')} />
    </Canvas>
  );
}
