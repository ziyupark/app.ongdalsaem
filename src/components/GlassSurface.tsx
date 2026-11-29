import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Platform, StyleSheet, View } from 'react-native';
import { useTheme, withAlpha, type ColorToken } from '../theme';

/**
 * Liquid glass behind a card's content (Figma effect style Surface/Liquid glass card · Surface/Liquid glass slot).
 * iOS 26+: the system glass (expo-glass-effect GlassView — refraction + specular light), lightly tinted with `tint` so
 * text stays readable. Anywhere else (Android, older iOS, a build without the module, Reduce Transparency handled by
 * the system): the previous look — blur 40 + `tint` at `fallbackAlpha`. Fills its parent (absolute); the parent clips
 * the corners (overflow hidden + radius).
 */
type GlassViewType = typeof import('expo-glass-effect').GlassView;
let resolved = false;
let Glass: GlassViewType | null = null;
function glassView(): GlassViewType | null {
  if (resolved) return Glass;
  resolved = true;
  if (Platform.OS !== 'ios') return null;
  try {
    const g = require('expo-glass-effect') as typeof import('expo-glass-effect'); // eslint-disable-line @typescript-eslint/no-require-imports
    Glass = g.isGlassEffectAPIAvailable() && g.isLiquidGlassAvailable() ? g.GlassView : null;
  } catch {
    Glass = null;
  }
  return Glass;
}

export function GlassSurface({ tint = 'bg/subtle', glassAlpha = 0.35, fallbackAlpha, blur = 40, radius, sheen }: {
  /** Tint colour of the glass (and of the fallback layer). */
  tint?: ColorToken;
  /** Tint strength over the system glass. */
  glassAlpha?: number;
  /** Fallback layer strength — omit to use the token as it is (glass/surface already carries its 88 %). */
  fallbackAlpha?: number;
  blur?: number;
  /** Corner radius of the system glass. The parent's overflow clip doesn't shape it, so circles and capsules pass their
   * own half-height here — without it the glass draws as a square (its light and edge show past the circle). */
  radius?: number;
  /** Soft white light falling from the top edge (0 → 45 % of the height), over the glass — reads as a lit pane. */
  sheen?: number;
}) {
  const { color, scheme } = useTheme();
  const G = glassView();
  const light = sheen ? (
    <LinearGradient pointerEvents="none" colors={[withAlpha(color('static/white'), sheen), withAlpha(color('static/white'), 0)]} locations={[0, 0.45]} style={StyleSheet.absoluteFill} />
  ) : null;
  if (G) {
    return (
      <>
        <G pointerEvents="none" glassEffectStyle="regular" colorScheme={scheme} tintColor={withAlpha(color(tint), glassAlpha)} style={[StyleSheet.absoluteFill, radius != null && { borderRadius: radius }]} />
        {light}
      </>
    );
  }
  const fill = fallbackAlpha == null ? color(tint) : withAlpha(color(tint), fallbackAlpha);
  return (
    <>
      <BlurView pointerEvents="none" intensity={blur} tint={scheme === 'dark' ? 'dark' : 'light'} style={StyleSheet.absoluteFill} />
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: fill }]} />
      {light}
    </>
  );
}

/**
 * Card glass — Weather Card · Air quality · profile card · Neighbors' Table: lighter tint than glass/surface's 88 % so the
 * sky shows through, stronger blur to keep text calm, and a top sheen. Pair with a 1 glass/stroke-strong rim on the card.
 */
export function CardGlass({ radius }: { radius: number }) {
  return <GlassSurface tint="glass/surface" glassAlpha={0.22} fallbackAlpha={0.66} blur={55} radius={radius} sheen={0.22} />;
}
