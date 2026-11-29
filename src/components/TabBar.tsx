import { router, useFocusEffect, type EffectCallback, type Href } from 'expo-router';
import { Home, Plus, Timer, User, Users, type LucideIcon } from './icons/ongdal';
import { useCallback, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing, Extrapolation, interpolate, makeMutable, useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming, type SharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { elevation, gradients, iconStroke, radius, useTheme, withAlpha } from '../theme';
import { GlassSurface } from './GlassSurface';
import { Text } from './Text';

export type TabKey = 'home' | 'community' | 'timer' | 'profile';
const TABS: { key: TabKey; icon: LucideIcon }[] = [
  { key: 'home', icon: Home },
  { key: 'community', icon: Users },
  { key: 'timer', icon: Timer },
  { key: 'profile', icon: User },
];

/**
 * Liquid Glass tab bar (Figma "ongdalsaem · Liquid Glass Tab Bar", after Apple's Tab Bar · Prominent Tab).
 * Glass capsule 62 high with 4 tabs (icon 22 + Nav label) + a separate 62 "Share a dish" circle, gap 10.
 * Scrolling down slides the whole bar (capsule + FAB) down off screen with the finger, scrolling up brings it back
 * (see useTabBarScroll). Active tab = Gradient/Dusk icon, fg/accent label on a pressed gray-glass pill; on a tab switch
 * the pill slides over to the new tab (220 ms ease-out expo, mostly there in ~70 ms; Reduce Motion: jumps). The pill is a pale gray glass
 * pressed into the capsule (fg/default 7 %, inner top shadow, bottom white highlight, no elevation). The screens themselves swap instantly.
 */
const EXP = { h: 62, fab: 62 };
/** Create FAB size in the bar — also the Questions list photo. */
export const FAB_SIZE = EXP.fab;
const GAP = 10;
const SIDE = 16;
const BOTTOM = 84; // bottom edge of the bar inside the 110-tall area (the 34 home-indicator band sits under it)
const AREA_H = 110;
/** How far the bar slides down when fully hidden: bar height + bottom safe area. */
const hideDistance = (bottomInset: number) => EXP.h + bottomInset;
/** Distance from the screen's bottom edge to the top of the bar (capsule / FAB), while shown — for things that sit just above it. */
export const tabBarTop = (bottomInset: number) => bottomInset - 34 + AREA_H - (BOTTOM - EXP.h);

const HREF: Record<TabKey, '/home' | '/community' | '/timer' | '/profile'> = {
  home: '/home', community: '/community', timer: '/timer', profile: '/profile',
};

/** Whether the tabs are the top screen of the root stack — set by app/(tabs)/_layout.tsx. */
let tabsOnTop = false;
export function setTabsOnTop(on: boolean) {
  tabsOnTop = on;
}

/**
 * Go to a tab. The four tabs live in one Tabs navigator that keeps each tab's state (scroll, loaded data).
 * Tabs on top: switch tab (navigate). A screen pushed on top of them: pop back to the tabs on that tab (dismissTo), so
 * no second copy of the tabs is stacked. (dismissTo alone does nothing inside the tabs — the tab router has no POP_TO.)
 */
export function goTab(k: TabKey, params?: Record<string, string>) {
  const href = (params ? { pathname: HREF[k], params } : HREF[k]) as Href;
  if (tabsOnTop) {
    tabSwitchAt = Date.now();
    router.navigate(href);
  } else router.dismissTo(href);
}

/** When the last switch between tabs (tab bar tap) happened. */
let tabSwitchAt = 0;
/** A tab's data loaded this recently isn't loaded again when you merely switch back to that tab. */
const TAB_STALE_MS = 3 * 60_000;

/**
 * useFocusEffect for loading a tab's data, minus the reload on a plain tab switch within TAB_STALE_MS of the last load.
 * Still runs on first show, when its inputs change, and on coming back from a pushed screen (where acorns, comments or
 * a new post may have changed things).
 */
export function useTabFocusEffect(effect: EffectCallback) {
  const last = useRef<{ fn: EffectCallback; at: number } | null>(null);
  useFocusEffect(useCallback(() => {
    const now = Date.now();
    const l = last.current;
    if (l && l.fn === effect && now - tabSwitchAt < 1000 && now - l.at < TAB_STALE_MS) return;
    last.current = { fn: effect, at: now };
    return effect();
  }, [effect]));
}

/** Pill position, shared by every TabBar (each screen draws its own) so it can slide on from the screen being left. */
const pillX = makeMutable(-1);
/** The tab the pill is heading to — a TabBar that gains focus with a different active tab just snaps the pill. */
let pillGoal = -1;
/** Front-loaded so the pill lands with the (instant) screen swap: ~90 % of the way in the first ~70 ms. */
const PILL = { duration: 220, easing: Easing.out(Easing.exp) };
const ITEMS_PAD = 4;
const PILL_H = 54;

type Props = {
  active: TabKey;
  /** 0 = shown … 1 = hidden — from useTabBarScroll (follows the scroll, snaps by the last scroll direction). */
  progress?: SharedValue<number>;
  /**
   * Also called for the tab that is already active (re-tap: the screen scrolls back to the top). A screen pushed on
   * top of the tabs scrolls to its own top first when scrolled down; at the top, the tap goes to the tab.
   */
  onTab: (k: TabKey) => void;
  onCreate: () => void;
};

export function TabBar({ active, progress, onTab, onCreate }: Props) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { color } = useTheme();
  const { t } = useTranslation();
  const still = useSharedValue(0);
  const p = progress ?? still;
  const max = hideDistance(insets.bottom);
  const reduce = useReducedMotion();
  const index = TABS.findIndex((x) => x.key === active);

  useFocusEffect(useCallback(() => {
    if (pillGoal !== index) {
      pillGoal = index;
      pillX.value = index;
    }
  }, [index]));

  const barW = width - SIDE * 2 - EXP.fab - GAP;
  // The bar slides as one piece; once mostly hidden it lets touches through to the content behind it.
  const slide = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(p.value, [0, 1], [0, max], Extrapolation.CLAMP) }],
    pointerEvents: p.value > 0.5 ? 'none' : 'box-none',
  }));
  const itemW = (barW - ITEMS_PAD * 2) / TABS.length;
  const pill = useAnimatedStyle(() => ({
    transform: [{ translateX: (pillX.value < 0 ? index : pillX.value) * itemW }],
  }));
  const press = (k: TabKey, i: number) => {
    REVEAL.get(p)?.();
    if (i !== index) {
      pillGoal = i;
      pillX.value = reduce ? i : withTiming(i, PILL);
    }
    onTab(k);
  };

  return (
    <Animated.View pointerEvents="box-none" style={[styles.area, { bottom: insets.bottom - 34 }, slide]}>
      <View style={[styles.bar, elevation['Elevation/3 Float'], { borderColor: color('border/default'), width: barW }]}>
        {/* Glass capsule: system liquid glass on iOS 26+ (glass/surface 60 %), else blur 60 + glass/surface as before. */}
        <GlassSurface tint="glass/surface" glassAlpha={0.6} blur={60} radius={EXP.h / 2 - 0.5} />
        <View style={styles.items}>
          {/* Pressed gray glass: fg/default 7 % fill (no lift), a soft inner shadow from the top edge and a white
              highlight along the bottom edge, so the pill reads as pushed into the capsule. */}
          <Animated.View
            pointerEvents="none"
            style={[styles.pill, { width: itemW, backgroundColor: withAlpha(color('fg/default'), 0.07), borderColor: withAlpha(color('fg/default'), 0.08) }, pill]}
          >
            <Svg style={StyleSheet.absoluteFill}>
              <Defs>
                <LinearGradient id="pill-inset" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor={color('fg/default')} stopOpacity={0.12} />
                  <Stop offset="0.4" stopColor={color('fg/default')} stopOpacity={0} />
                  <Stop offset="0.7" stopColor={color('static/white')} stopOpacity={0} />
                  <Stop offset="1" stopColor={color('static/white')} stopOpacity={0.4} />
                </LinearGradient>
              </Defs>
              <Rect x={0} y={0} width="100%" height="100%" rx={PILL_H / 2} fill="url(#pill-inset)" />
            </Svg>
          </Animated.View>
          {TABS.map((tab, i) => (
            <TabItem
              key={tab.key}
              tab={tab}
              label={t(`home.tabs.${tab.key}`)}
              active={tab.key === active}
              i={i}
              activeIndex={index}
              onPress={() => press(tab.key, i)}
            />
          ))}
        </View>
      </View>
      {/* Shadow on the outer circle, glass clipped inside it — a shadow on the clipping view itself is cut away on iOS,
          which left the black circle without an edge. */}
      <View style={[styles.fab, elevation['Elevation/3 Float'], { left: width - SIDE - EXP.fab }]}>
        <View style={[styles.fabGlass, { borderColor: color('glass/stroke') }]}>
          {/* Black glass (static/ink 92 %), a light rim (glass/stroke, 1), a soft top highlight (white 18 %) so the circle reads clearly. */}
          <GlassSurface tint="static/ink" glassAlpha={0.92} fallbackAlpha={0.92} blur={20} radius={EXP.fab / 2 - 1} />
          <Svg pointerEvents="none" style={StyleSheet.absoluteFill} viewBox="0 0 62 62">
            <Defs>
              <LinearGradient id="fab-light" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={color('static/white')} stopOpacity={0.18} />
                <Stop offset="0.5" stopColor={color('static/white')} stopOpacity={0} />
              </LinearGradient>
            </Defs>
            <Circle cx={31} cy={31} r={31} fill="url(#fab-light)" />
          </Svg>
          <Pressable accessibilityRole="button" accessibilityLabel={t('home.tabs.share')} onPress={onCreate} style={styles.center}>
            <Plus size={24} strokeWidth={2} absoluteStrokeWidth color={color('static/white')} />
          </Pressable>
        </View>
      </View>
    </Animated.View>
  );
}

function TabGlyph({ tab, active }: { tab: (typeof TABS)[number]; active: boolean }) {
  const { color } = useTheme();
  const Glyph = tab.icon;
  const dusk = gradients['Gradient/Dusk'];
  return active ? (
    <Glyph size={22} strokeWidth={iconStroke(22)} absoluteStrokeWidth color={`url(#dusk-${tab.key})`}>
      <Defs>
        <LinearGradient id={`dusk-${tab.key}`} x1="0" y1="0" x2="1" y2="1">
          {dusk.map((s) => <Stop key={s.offset} offset={s.offset} stopColor={s.color} />)}
        </LinearGradient>
      </Defs>
    </Glyph>
  ) : (
    <Glyph size={22} strokeWidth={iconStroke(22)} absoluteStrokeWidth color={color('fg/default')} />
  );
}

type ItemProps = { tab: (typeof TABS)[number]; label: string; active: boolean; i: number; activeIndex: number; onPress: () => void };

/**
 * Both looks are drawn on top of each other and cross-fade with the pill's position (UI thread), so the Dusk icon and
 * fg/accent label arrive together with the pill instead of waiting for the next tab's screen to render.
 */
function TabItem({ tab, label, active, i, activeIndex, onPress }: ItemProps) {
  const on = useAnimatedStyle(() => {
    const x = pillX.value < 0 ? activeIndex : pillX.value;
    return { opacity: interpolate(Math.abs(x - i), [0, 1], [1, 0], Extrapolation.CLAMP) };
  });
  const off = useAnimatedStyle(() => {
    const x = pillX.value < 0 ? activeIndex : pillX.value;
    return { opacity: interpolate(Math.abs(x - i), [0, 1], [0, 1], Extrapolation.CLAMP) };
  });
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={styles.item}
    >
      <Animated.View style={[styles.look, off]}>
        <TabGlyph tab={tab} active={false} />
        <Text variant="Nav label" color="fg/default" numberOfLines={1}>{label}</Text>
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, styles.look, on]}>
        <TabGlyph tab={tab} active />
        <Text variant="Nav label" color="fg/accent" numberOfLines={1}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
}

/** Pause after the last scroll event before the bar snaps (in the last scroll direction). */
const IDLE_MS = 140;
const SNAP = { damping: 20, stiffness: 220 };
/** Reduce Motion: no finger-following, just a short timed snap. */
const SNAP_REDUCED = { duration: 200, easing: Easing.out(Easing.cubic) };
/** Each bar's "show now" (resets the hook's own bookkeeping too) — the TabBar calls it on a tab tap. */
const REVEAL = new WeakMap<SharedValue<number>, () => void>();

/**
 * YouTube-style tab bar: scrolling down slides it down by the finger's travel (fully hidden after bar height +
 * bottom safe area), scrolling up slides it back at the same rate; when the scroll stops for 140 ms it springs to the
 * end the last scroll was heading to (up, even a little → shown; down → hidden), like YouTube / Chrome. Always shown at the top, at the bottom, on a tab tap and when the screen gains focus.
 * Call `onY(contentOffset.y, contentSize.height - layoutMeasurement.height)`.
 */
export function useTabBarScroll() {
  const insets = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const progress = useSharedValue(0);
  const max = hideDistance(insets.bottom);
  /** Hidden amount 0…1 the finger has driven the bar to (in Reduce Motion: virtual, only used to pick the end). */
  const hidden = useRef(0);
  /** A snap animation may be running — resume following from where it is, not from its target. */
  const snapping = useRef(false);
  const last = useRef(0);
  /** Direction of the latest scroll step: 1 = down (hide), 0 = up (show). */
  const dir = useRef<0 | 1>(0);
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clearIdle = () => { if (idle.current) { clearTimeout(idle.current); idle.current = null; } };
  useEffect(() => clearIdle, []);

  const snapTo = useCallback((to: 0 | 1) => {
    hidden.current = to;
    snapping.current = true;
    progress.value = reduce ? withTiming(to, SNAP_REDUCED) : withSpring(to, SNAP);
  }, [progress, reduce]);

  const show = useCallback(() => {
    clearIdle();
    if (hidden.current !== 0 || snapping.current) snapTo(0);
  }, [snapTo]);
  REVEAL.set(progress, show);

  // Entering (or coming back to) the screen: bar visible, no animation.
  useFocusEffect(useCallback(() => {
    clearIdle();
    hidden.current = 0;
    snapping.current = false;
    progress.value = 0;
  }, [progress]));

  const onY = useCallback((y: number, maxY?: number) => {
    const dy = y - last.current;
    last.current = y;
    clearIdle();
    if (y <= 0 || (maxY != null && maxY > 0 && y >= maxY - 1)) { show(); return; }
    if (dy !== 0) dir.current = dy > 0 ? 1 : 0;
    const settle = () => {
      idle.current = setTimeout(() => {
        idle.current = null;
        if (hidden.current !== dir.current) snapTo(dir.current);
      }, IDLE_MS);
    };
    if (reduce) {
      const was = hidden.current >= 0.5 ? 1 : 0;
      hidden.current = Math.min(1, Math.max(0, hidden.current + dy / max));
      const now = hidden.current >= 0.5 ? 1 : 0;
      if (now !== was) {
        progress.value = withTiming(now, SNAP_REDUCED);
      }
      settle();
      return;
    }
    if (snapping.current) {
      snapping.current = false;
      hidden.current = Math.min(1, Math.max(0, progress.value));
    }
    const next = Math.min(1, Math.max(0, hidden.current + dy / max));
    if (next !== hidden.current) {
      hidden.current = next;
      progress.value = next;
    }
    settle();
  }, [max, progress, reduce, show, snapTo]);

  /** A programmatic jump (e.g. Community pager landing on another page) — move the baseline and show the bar. */
  const sync = useCallback((y: number) => { last.current = y; show(); }, [show]);
  /** Scrolled away from the top — a pushed screen's re-tap on its tab scrolls up first, then goes to the tab. */
  const scrolled = useCallback(() => last.current > 1, []);
  return { progress, onY, sync, scrolled };
}

const styles = StyleSheet.create({
  area: { position: 'absolute', left: 0, right: 0, height: AREA_H },
  bar: { position: 'absolute', left: SIDE, top: BOTTOM - EXP.h, height: EXP.h, borderRadius: radius.full, borderWidth: 0.5, overflow: 'hidden' },
  items: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: ITEMS_PAD },
  pill: { position: 'absolute', left: ITEMS_PAD, top: '50%', marginTop: -PILL_H / 2, height: PILL_H, borderRadius: radius.full, borderWidth: 0.5, overflow: 'hidden' },
  item: { flex: 1, height: 54, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center' },
  look: { alignItems: 'center', justifyContent: 'center', gap: 2 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  fab: { position: 'absolute', top: BOTTOM - EXP.fab, width: EXP.fab, height: EXP.fab, borderRadius: radius.full },
  fabGlass: { flex: 1, borderRadius: radius.full, borderWidth: 1, overflow: 'hidden' },
});
