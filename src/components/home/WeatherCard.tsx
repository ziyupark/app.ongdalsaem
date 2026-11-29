import { Image } from 'expo-image';
import { Plus } from '../icons/ongdal';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';
import { elevation, gradients, radius, space, useTheme, withAlpha, WEATHER_ICON, type Weather3DKey, type WeatherMood } from '../../theme';
import type { Meal } from '../../lib/meals';
import { Icon } from '../Icon';
import { RefreshButton } from '../RefreshButton';
import { CardGlass, GlassSurface } from '../GlassSurface';
import { MarqueeText } from '../MarqueeText';
import { Text } from '../Text';
import { WeatherIcon3D } from '../WeatherIcon3D';
import { useTemp } from '../../lib/prefs';

export type SlotView = { meal: Meal; isNow: boolean; tempC?: number; mood?: WeatherMood; photo?: number | { uri: string } | null };

type Props = {
  tempC?: number;
  mood?: WeatherMood;
  /** Finer Weather 3D key for the large icon (falls back to `mood`). */
  icon?: Weather3DKey;
  condition: string;
  detail: string;
  /** Second detail line ("until 9 PM") — optional. */
  until?: string;
  slots: SlotView[];
  picksHead: string;
  onRefresh: () => void;
  onSlotPress?: (slot: SlotView) => void;
};

/**
 * Weather Card 136:4716 — glass surface (glass/surface + blur, 1px bg/subtle edge, Elevation/3), radius 2xl, children centred.
 * Padding 18 20 17, gap 14. Now row (pt 3 · pb 4) (temp XXL 80 · condition / H·L / until · 3D icon 64) → divider → [Picks head (Overline · Refresh 32)
 * → 8 → Meal timeline (13 wider than the content box a side — slots 9 from the card edge; 4 equal slots of 82 at 390 wide, gap 2)].
 */
export function WeatherCard({ tempC, mood, icon, condition, detail, until, slots, picksHead, onRefresh, onSlotPress }: Props) {
  const { color } = useTheme();
  const { t } = useTranslation();
  const temp = useTemp();

  // Meal timeline interaction: the bg/subtle highlight sits on Now; tapping another slot slides it there (260 ms),
  // then opens that slot's dish. Coming back to Home puts it on Now again.
  const nowIndex = Math.max(0, slots.findIndex((s) => s.isNow));
  const [selected, setSelected] = useState(nowIndex);
  const [rowW, setRowW] = useState(0);
  const busy = useRef(false);
  const x = useSharedValue(0);
  const slotW = rowW ? (rowW - space[2] * (slots.length - 1)) / slots.length : 0;
  const offset = (i: number) => i * (slotW + space[2]);
  useEffect(() => { if (slotW && !busy.current) x.value = offset(selected); }, [slotW]); // eslint-disable-line react-hooks/exhaustive-deps
  useFocusEffect(useCallback(() => {
    busy.current = false;
    setSelected(nowIndex);
    if (slotW) x.value = withTiming(offset(nowIndex), { duration: 200, easing: Easing.out(Easing.cubic) });
  }, [nowIndex, slotW])); // eslint-disable-line react-hooks/exhaustive-deps
  const highlight = useAnimatedStyle(() => ({ width: slotW, transform: [{ translateX: x.value }] }));
  const choose = (i: number) => {
    if (busy.current) return;
    const go = () => { onSlotPress?.(slots[i]); };
    if (i === selected || !slotW) { go(); return; }
    busy.current = true;
    setSelected(i);
    x.value = withTiming(offset(i), { duration: 260, easing: Easing.inOut(Easing.cubic) }, (done) => { if (done) scheduleOnRN(go); });
  };

  return (
    <View style={[styles.card, elevation['Elevation/3 Float'], { borderColor: color('glass/stroke-strong') }]}>
      {/* Liquid glass (Figma Surface/Liquid glass card) — system glass on iOS 26+, blur + glass/surface elsewhere. */}
      <CardGlass radius={radius['2xl'] - 1} />
      <View style={styles.now}>
        <View style={styles.nowMain}>
          <View style={styles.tempBox}>
            <Text variant="XXL 80" style={styles.tabular}>{tempC === undefined ? '--°' : `${temp(tempC)}°`}</Text>
          </View>
          <View style={styles.nowText}>
            <MarqueeText variant="Title/M" align="left" text={condition} />
            <View style={styles.details}>
              <Text variant="Body/S" color="fg/muted" numberOfLines={1}>{detail}</Text>
              {until ? <Text variant="Body/S" color="fg/muted" numberOfLines={1}>{until}</Text> : null}
            </View>
          </View>
        </View>
        {/* Large weather icon — 3D Weather Mood image (falls back to the mood orb). */}
        <WeatherIcon3D mood={mood} icon={icon} size={64} />
      </View>
      <View style={[styles.divider, { backgroundColor: withAlpha(color('fg/muted'), 0.4) }]} />
      <View style={styles.picks}>
        <View style={styles.head}>
          <Text variant="Overline" color="fg/muted" style={styles.flex}>{picksHead}</Text>
          <RefreshButton label={t('home.newPicks')} onPress={onRefresh} ring="fg/muted" />
        </View>
        <View style={styles.timeline} onLayout={(e) => setRowW(e.nativeEvent.layout.width)}>
          {/* Sliding slot highlight — a glass chip (Figma slot fill bg/subtle 100 % + Surface/Liquid glass slot). */}
          {slotW ? (
            <Animated.View pointerEvents="none" style={[styles.highlight, highlight]}>
              <GlassSurface tint="bg/subtle" glassAlpha={1} fallbackAlpha={1} radius={radius.xl} />
            </Animated.View>
          ) : null}
          {slots.map((s, i) => (
            <MealSlot key={`${s.meal}-${i}`} slot={s} active={i === selected} onPress={() => choose(i)} />
          ))}
        </View>
      </View>
    </View>
  );
}

/** Meal Slot 131:4280 — label (Caption Strong, centred) → thumb 74 (empty: plus 36) → Weather Tag (icon 18 · Body/L temp). Active = fg/default label on the sliding bg/subtle highlight. */
function MealSlot({ slot, active, onPress }: { slot: SlotView; active: boolean; onPress: () => void }) {
  const { color } = useTheme();
  const { t } = useTranslation();
  const temp = useTemp();
  const label = slot.isNow ? t('home.meal.now') : t(`home.meal.${slot.meal}`);
  const empty = !slot.photo;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={empty ? t('home.emptySlot', { meal: t(`home.meal.${slot.meal}`) }) : label}
      onPress={onPress}
      style={styles.slot}
    >
      {/* 1257:17291 — label → 7 → thumb; → 3 → the Weather Tag. */}
      <View style={styles.slotTop}>
      <Text variant="Caption Strong" color={active ? 'fg/default' : 'fg/muted'} numberOfLines={1} style={styles.slotLabel}>{label}</Text>
      {empty ? (
        <View style={[styles.thumb, styles.emptyThumb, { backgroundColor: color('bg/muted'), borderColor: color('border/strong') }]}>
          <Icon icon={Plus} size={36} color="fg/muted" />
        </View>
      ) : (
        <View>
          {slot.isNow ? <NowRing /> : null}
          <View style={[styles.thumb, { backgroundColor: color('bg/subtle') }]}>
            <Image source={slot.photo!} style={StyleSheet.absoluteFill} contentFit="cover" transition={300} />
          </View>
        </View>
      )}
      </View>
      <View style={styles.slotTemp}>
        <Icon icon={WEATHER_ICON[slot.mood ?? 'overcast']} size={18} />
        <Text variant="Body/L" style={styles.tabular}>{slot.tempC === undefined ? '--°' : `${temp(slot.tempC)}°`}</Text>
      </View>
    </Pressable>
  );
}

/**
 * Now slot glow ring — a Gradient/Dusk ring 2 outside the 74 thumb (r 38.5, line 2) with a soft glow under it
 * (line 5 at 40 %), its bright end turning once every 6 s. Only while Home is focused; Reduce Motion = a still ring.
 */
const RING_BOX = 82;
const RING_R = 38.5;
const DUSK = gradients['Gradient/Dusk'];
function NowRing() {
  const reduce = useReducedMotion();
  const turn = useSharedValue(0);
  useFocusEffect(useCallback(() => {
    if (reduce) return;
    turn.value = 0;
    turn.value = withRepeat(withTiming(1, { duration: 6000, easing: Easing.linear }), -1, false);
    return () => cancelAnimation(turn);
  }, [reduce])); // eslint-disable-line react-hooks/exhaustive-deps
  const spin = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.value * 360}deg` }] }));
  return (
    <Animated.View pointerEvents="none" style={[styles.ring, spin]}>
      <Svg width={RING_BOX} height={RING_BOX}>
        <Defs>
          {/* Bright head (top) fading round to a faint tail (bottom) — rotating it reads as light running round the ring. */}
          <LinearGradient id="now-ring" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={DUSK[0].color} stopOpacity={1} />
            <Stop offset="1" stopColor={DUSK[1].color} stopOpacity={0.15} />
          </LinearGradient>
        </Defs>
        <Circle cx={RING_BOX / 2} cy={RING_BOX / 2} r={RING_R} stroke="url(#now-ring)" strokeWidth={5} strokeOpacity={0.4} fill="none" />
        <Circle cx={RING_BOX / 2} cy={RING_BOX / 2} r={RING_R} stroke="url(#now-ring)" strokeWidth={2} fill="none" />
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius['2xl'], borderWidth: 1, paddingHorizontal: space[20], paddingTop: 18, paddingBottom: space[14], gap: space[14], overflow: 'hidden', alignSelf: 'stretch' },
  // Picks head → 8 → Meal timeline (Figma 1088:23142).
  picks: { gap: space[8] },
  // Now 136:4503 — padding 3 0 4; Now main (244 of the 310 row) → 3D icon 64.
  now: { flexDirection: 'row', alignItems: 'center', gap: space[2], paddingTop: 3, paddingBottom: space[4] },
  // Now main 876:13581 — temp (padding 0 · 6 · 2 · 2) right next to condition over H/L and "until" (gap 6, lines gap 2).
  nowMain: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  tempBox: { paddingLeft: space[2], paddingRight: space[6], paddingBottom: space[2], alignItems: 'center', justifyContent: 'center' },
  nowText: { flex: 1, gap: space[6] },
  details: { gap: space[2] },
  // One device pixel (0.33 on 3×) — a 0.22-high View can round to 0 px in layout and vanish.
  divider: { height: StyleSheet.hairlineWidth, alignSelf: 'stretch' },
  // Picks head 329:362 — 32 high.
  head: { height: 32, flexDirection: 'row', alignItems: 'center', gap: space[8] },
  flex: { flex: 1 },
  // The timeline is the card's full width minus 8 a side, so it overhangs the content box by 20 + 1 (border) − 8 = 13.
  timeline: { flexDirection: 'row', gap: space[2], marginHorizontal: -(space[20] + 1 - space[8]) },
  highlight: { position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: radius.xl, overflow: 'hidden' },
  // Meal Slot 131:4278 — height hugs: pt 8 · [label → 7 → thumb] → 3 → Weather Tag · pb 10 (8 + 96 + 3 + 32 + 10 = 149).
  slot: { flex: 1, alignItems: 'center', gap: 3, paddingTop: space[8], paddingBottom: space[10], borderRadius: radius.xl },
  slotTop: { alignSelf: 'stretch', alignItems: 'center', gap: 7 },
  slotLabel: { alignSelf: 'stretch', textAlign: 'center' },
  thumb: { width: 74, height: 74, borderRadius: radius.full, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  emptyThumb: { borderWidth: 1, borderStyle: 'dashed' },
  // Glow ring box 82 centred on the 74 thumb (−4 each side).
  ring: { position: 'absolute', left: -4, top: -4, width: RING_BOX, height: RING_BOX },
  // Weather Tag 1231:11417 (no fill) — height hugs (5 + Body/L 22 + 5 = 32), padding 5 12 5 9, gap 5, icon 18 · Body/L fg/default.
  slotTemp: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, paddingVertical: 5, paddingLeft: 9, paddingRight: space[12], borderRadius: radius.full },
  tabular: { fontVariant: ['tabular-nums'] },
});
