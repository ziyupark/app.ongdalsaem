import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import MaskedViewBase from '@react-native-masked-view/masked-view';
import { BlurView } from 'expo-blur';
import { StyleSheet, View, type ViewProps } from 'react-native';
import Animated, { useAnimatedProps, useAnimatedStyle, useFrameCallback, useReducedMotion, useSharedValue, type SharedValue } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, RadialGradient, Stop } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';
import { gradients, useTheme, withAlpha, type ColorToken } from '../../theme';

/** The package's class typings predate React 19's JSX types — same props, typed as a function component. */
const MaskedView = MaskedViewBase as unknown as (p: ViewProps & { maskElement: React.ReactElement }) => React.ReactElement;

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type Props = {
  size: number;
  stroke: number;
  /** Running: epoch ms when it rings. Paused / idle: null. */
  endAt: number | null;
  /** Paused: seconds left. */
  leftSec: number;
  totalSec: number;
  done?: boolean;
  /** Finished ring as one solid colour (5.1 big ring 676:22871) instead of Gradient/Done. */
  doneColor?: ColorToken;
  mirror?: boolean;
  /** Big ring only: a glowing knob + a short needle toward the centre ride the arc's moving end (TimerKnob). */
  knob?: boolean;
  /** White glass track (idle big ring): the backdrop blurred inside the donut, white tint, light rims on both edges. */
  glass?: boolean;
  /** Orange glass arc (big ring): the remaining arc is drawn thicker than the track (× ARC_GLASS.width), shaded across its
   * width like a glass tube (dark inner edge, bright band toward the outer edge), with a bright outer rim and a soft glow. */
  glassArc?: boolean;
  /** Called once when a running ring reaches 0 (on the frame it empties). */
  onComplete?: () => void;
  children?: ReactNode;
};

/**
 * Timer ring — track bg/emphasis, remaining arc Gradient/Dusk (Gradient/Done when finished), clockwise from 12 o'clock.
 * `mirror` (5.1 active ring 20:796): the spent part opens clockwise from 12 o'clock, so the remaining arc ends at the top.
 * While running, the arc is recomputed every frame on the UI thread from `endAt`, so it drains smoothly (not once a second).
 */
export function TimerRing({ size, stroke, endAt, leftSec, totalSec, done, doneColor, mirror, knob, glass, glassArc, onComplete, children }: Props) {
  const { color } = useTheme();
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const id = `ring-${size}`;
  const total = Math.max(1, totalSec);
  const running = endAt != null && !done;
  // Added time can push the remaining time past the total — never draw more than a full ring.
  const still = done ? 1 : Math.max(0, Math.min(1, leftSec / total));

  const p = useSharedValue(running ? Math.max(0, Math.min(1, (endAt - Date.now()) / (total * 1000))) : still);
  const end = useSharedValue(endAt ?? 0);
  const totalMs = useSharedValue(total * 1000);
  const fired = useSharedValue(true);
  /** ms left while running (−1 = not running) — drives the knob's last-10-seconds pulse. */
  const leftMs = useSharedValue(-1);

  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;
  const complete = useCallback(() => completeRef.current?.(), []);

  const frame = useFrameCallback(
    useCallback(() => {
      'worklet';
      const ms = end.value - Date.now();
      const next = Math.max(0, Math.min(1, ms / totalMs.value));
      p.value = next;
      leftMs.value = Math.max(0, ms);
      if (next <= 0 && !fired.value) {
        fired.value = true;
        scheduleOnRN(complete);
      }
    }, [end, totalMs, p, fired, complete, leftMs]),
    false,
  );

  useEffect(() => {
    if (running) {
      end.value = endAt;
      totalMs.value = total * 1000;
      // Only a ring that is still counting down when it starts may fire — not one that ended while the app was closed.
      fired.value = endAt <= Date.now();
      frame.setActive(true);
    } else {
      frame.setActive(false);
      p.value = still;
      leftMs.value = -1;
    }
  }, [running, endAt, total, still, frame, end, totalMs, fired, p, leftMs]);

  // Orange glass: a thicker arc that overhangs the track, so the svg grows by `pad` on every side (no clipping).
  const tube = !!glassArc && !done;
  const aw = tube ? stroke * ARC_GLASS.width : stroke;
  const pad = tube ? (aw - stroke) / 2 + ARC_GLASS.glow / 2 : 0;
  const box = size + pad * 2;
  const mid = box / 2;
  const rimR = r + aw / 2 - ARC_GLASS.rim;
  const rimC = 2 * Math.PI * rimR;

  const arc = useAnimatedProps(() => ({
    strokeDashoffset: c * (1 - p.value),
    // A round cap would leave a dot at 0 — hide the arc instead.
    strokeOpacity: p.value > 0 ? 1 : 0,
  }));
  const glowArc = useAnimatedProps(() => ({ strokeDashoffset: c * (1 - p.value), strokeOpacity: p.value > 0 ? ARC_GLASS.glowAlpha : 0 }));
  const shadeArc = useAnimatedProps(() => ({ strokeDashoffset: c * (1 - p.value), strokeOpacity: p.value > 0 ? 1 : 0 }));
  const rimArc = useAnimatedProps(() => ({ strokeDashoffset: rimC * (1 - p.value), strokeOpacity: p.value > 0 ? ARC_GLASS.rimAlpha : 0 }));

  // Radial stops across the tube's width (userSpace, centred on the ring): 0 = inner edge, 1 = outer edge.
  const outer = r + aw / 2;
  const at = (f: number) => (r - aw / 2 + aw * f) / outer;
  const rot = `rotate(-90 ${mid} ${mid})`;

  return (
    <View style={{ width: size, height: size }}>
      {glass ? <GlassTrack size={size} stroke={stroke} /> : null}
      <Svg width={box} height={box} style={[pad ? { position: 'absolute', left: -pad, top: -pad } : null, mirror ? styles.mirror : null]}>
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            {gradients['Gradient/Dusk'].map((s) => <Stop key={s.offset} offset={s.offset} stopColor={s.color} />)}
          </LinearGradient>
          {/* Finished (676:22871): green at the top-left fading to clay at the bottom-right — flipped back when mirrored. */}
          <LinearGradient id={`${id}-done`} x1={mirror ? '1' : '0'} y1="0" x2={mirror ? '0' : '1'} y2="1">
            {gradients['Gradient/Done'].map((s, i) => <Stop key={s.offset} offset={s.offset} stopColor={i === 0 ? color('fg/done') : s.color} />)}
          </LinearGradient>
          {tube ? (
            <RadialGradient id={`${id}-tube`} gradientUnits="userSpaceOnUse" cx={mid} cy={mid} r={outer} fx={mid} fy={mid}>
              <Stop offset={at(0)} stopColor={color('static/ink')} stopOpacity={0.28} />
              <Stop offset={at(0.3)} stopColor={color('static/ink')} stopOpacity={0.06} />
              <Stop offset={at(0.5)} stopColor={color('static/white')} stopOpacity={0} />
              <Stop offset={at(0.72)} stopColor={color('static/white')} stopOpacity={0.5} />
              <Stop offset={at(0.86)} stopColor={color('static/white')} stopOpacity={0.18} />
              <Stop offset={1} stopColor={color('static/ink')} stopOpacity={0.14} />
            </RadialGradient>
          ) : null}
        </Defs>
        {glass ? null : <Circle cx={mid} cy={mid} r={r} stroke={color('bg/emphasis')} strokeWidth={stroke} fill="none" />}
        {tube ? (
          <AnimatedCircle cx={mid} cy={mid} r={r} stroke={`url(#${id})`} strokeWidth={aw + ARC_GLASS.glow} strokeLinecap="round" fill="none" strokeDasharray={`${c} ${c}`} animatedProps={glowArc} transform={rot} />
        ) : null}
        <AnimatedCircle
          cx={mid}
          cy={mid}
          r={r}
          stroke={done ? (doneColor ? color(doneColor) : `url(#${id}-done)`) : `url(#${id})`}
          strokeWidth={aw}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${c} ${c}`}
          animatedProps={arc}
          transform={rot}
        />
        {tube ? (
          <>
            <AnimatedCircle cx={mid} cy={mid} r={r} stroke={`url(#${id}-tube)`} strokeWidth={aw} strokeLinecap="round" fill="none" strokeDasharray={`${c} ${c}`} animatedProps={shadeArc} transform={rot} />
            <AnimatedCircle cx={mid} cy={mid} r={rimR} stroke={color('static/white')} strokeWidth={ARC_GLASS.rim} strokeLinecap="round" fill="none" strokeDasharray={`${rimC} ${rimC}`} animatedProps={rimArc} transform={rot} />
          </>
        ) : null}
      </Svg>
      {knob && !done ? <TimerKnob size={size} stroke={stroke} p={p} leftMs={leftMs} mirror={!!mirror} /> : null}
      <View style={[StyleSheet.absoluteFill, styles.center]}>{children}</View>
    </View>
  );
}

/** Orange glass arc: width × track stroke · glow added to the width (pt) and its opacity · outer rim width (pt) and opacity. */
const ARC_GLASS = { width: 1.25, glow: 8, glowAlpha: 0.16, rim: 1, rimAlpha: 0.65 };

/** Glass donut: blur + white tint masked to the ring, with a bright outer rim and a softer inner rim. */
function GlassTrack({ size, stroke }: { size: number; stroke: number }) {
  const { color } = useTheme();
  const r = (size - stroke) / 2;
  const mid = size / 2;
  const rim = 1;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <MaskedView
        style={StyleSheet.absoluteFill}
        maskElement={
          <Svg width={size} height={size}>
            <Circle cx={mid} cy={mid} r={r} stroke={color('static/white')} strokeWidth={stroke} fill="none" />
          </Svg>
        }
      >
        <BlurView intensity={30} tint="light" style={StyleSheet.absoluteFill} />
        <View style={[StyleSheet.absoluteFill, { backgroundColor: withAlpha(color('static/white'), 0.45) }]} />
      </MaskedView>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle cx={mid} cy={mid} r={mid - rim / 2} stroke={color('glass/stroke-strong')} strokeWidth={rim} fill="none" />
        <Circle cx={mid} cy={mid} r={mid - stroke + rim / 2} stroke={color('glass/stroke')} strokeWidth={rim} fill="none" />
      </Svg>
    </View>
  );
}

/** Knob dot (× stroke) · glow diameter (× stroke) · needle length (× stroke) · gap between the dot and the needle. */
const KNOB = { dot: 0.55, glow: 2.6, needle: 1.1, gap: 0.45 };
/** Last 10 seconds: the glow beats once a second, peaking right as the number changes. */
const PULSE_FROM_MS = 10_000;

/**
 * The arc's moving end: a white dot in a soft Gradient/Dusk glow, and a thin needle pointing to the centre — one arm
 * the size of the ring, rotated to the progress angle on the UI thread (transform only), so it follows the countdown
 * every frame and the finger while the ring is dragged (`p` is the same value the arc draws from). Hidden at 0.
 */
function TimerKnob({ size, stroke, p, leftMs, mirror }: { size: number; stroke: number; p: SharedValue<number>; leftMs: SharedValue<number>; mirror: boolean }) {
  const { color } = useTheme();
  const reduce = useReducedMotion();
  const glowD = stroke * KNOB.glow;
  const dot = stroke * KNOB.dot;
  const needleLen = stroke * KNOB.needle;
  const tint = gradients['Gradient/Dusk'][1].color;
  const arm = useAnimatedStyle(() => ({
    opacity: p.value > 0.001 ? 1 : 0,
    // 0 at 12 o'clock; the mirrored ring's arc runs counter-clockwise, so its end turns the other way.
    transform: [{ rotate: `${(mirror ? -360 : 360) * p.value}deg` }],
  }));
  const glow = useAnimatedStyle(() => {
    const ms = leftMs.value;
    let beat = 0;
    if (!reduce && ms > 0 && ms <= PULSE_FROM_MS) {
      const phase = (ms % 1000) / 1000; // ~1 just after a second ticks over → 0 just before the next
      beat = phase * phase * phase;
    }
    return { opacity: 0.55 + 0.45 * beat, transform: [{ scale: 1 + 0.35 * beat }] };
  });
  return (
    <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, arm]}>
      {/* everything is laid out at 12 o'clock on the ring's centre line and rotated with the arm */}
      <Animated.View style={[styles.abs, { left: size / 2 - glowD / 2, top: stroke / 2 - glowD / 2, width: glowD, height: glowD }, glow]}>
        <Svg width={glowD} height={glowD}>
          <Defs>
            <RadialGradient id="knobGlow" cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor={tint} stopOpacity={0.75} />
              <Stop offset="0.45" stopColor={tint} stopOpacity={0.3} />
              <Stop offset="1" stopColor={tint} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx={glowD / 2} cy={glowD / 2} r={glowD / 2} fill="url(#knobGlow)" />
        </Svg>
      </Animated.View>
      <View style={[styles.abs, { left: size / 2 - dot / 2, top: stroke / 2 - dot / 2, width: dot, height: dot, borderRadius: dot / 2, backgroundColor: color('static/white') }]} />
      <View style={[styles.abs, { left: size / 2 - 0.75, top: stroke + stroke * KNOB.gap, width: 1.5, height: needleLen, borderRadius: 1, backgroundColor: tint, opacity: 0.7 }]} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({ abs: { position: 'absolute' }, center: { alignItems: 'center', justifyContent: 'center' }, mirror: { transform: [{ scaleX: -1 }] } });
