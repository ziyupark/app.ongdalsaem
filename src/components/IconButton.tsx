import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { elevation, iconRing, radius, useTheme } from '../theme';
import { GlassSurface } from './GlassSurface';
import { Icon } from './Icon';

/** IconButton 6:217 · Style=Soft, Size=M — 40 circle, bg/subtle + 0.22 border/default, Elevation/1. Optional unread dot (6, fg/accent).
 * `bare`: icon only — same 40 tap area, no fill · ring · shadow.
 * `glass`: white glass (static/white 60 %, static/ink icon) — the same circle as the header Search button. */
export function IconButton({ icon, onPress, accessibilityLabel, dot, bare, glass }: { icon: LucideIcon; onPress?: () => void; accessibilityLabel: string; dot?: boolean; bare?: boolean; glass?: boolean }) {
  const { color } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [styles.btn, bare ? styles.bare : glass ? [styles.glass, { borderColor: color('border/default') }] : [elevation['Elevation/1 Low'], { backgroundColor: color('bg/subtle'), borderColor: color('border/default') }], pressed && { opacity: bare ? 0.5 : 0.8 }]}
    >
      {glass ? <GlassSurface tint="static/white" glassAlpha={0.6} fallbackAlpha={0.6} blur={20} radius={20 - iconRing} /> : null}
      <Icon icon={icon} size={20} color={glass ? 'static/ink' : undefined} />
      {dot ? <View style={[styles.dot, { backgroundColor: color('fg/accent') }]} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { width: 40, height: 40, borderRadius: radius.full, borderWidth: iconRing, alignItems: 'center', justifyContent: 'center' },
  bare: { borderWidth: 0 },
  glass: { overflow: 'hidden' },
  dot: { position: 'absolute', top: 8, right: 9, width: 6, height: 6, borderRadius: radius.full },
});
