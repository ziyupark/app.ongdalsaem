import MaskedViewBase from '@react-native-masked-view/masked-view';
import { BlurView } from 'expo-blur';
import { router, useFocusEffect } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Bell, ChevronLeft, MoreHorizontal, Search, Settings } from './icons/ongdal';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppState, Pressable, StyleSheet, useWindowDimensions, View, type ViewProps } from 'react-native';
import Animated, { useAnimatedReaction, useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDevWeather } from '../lib/devWeather';
import { nextSkyChange, skyPhaseAt, type SkyPhase } from '../lib/skyPhase';
import type { Forecast } from '../services/weather';
import { dayPart } from '../lib/meals';
import { placeLabel, useHere } from '../lib/useHere';
import { hasUnread } from '../services/activity';
import { WASH_BASE_HEIGHT, WASH_LONG_HEIGHT, washScrollY } from '../lib/weatherBackdrop';
import type { WashScroll } from '../lib/useWashScroll';
import { BACKDROPS, backdropKey, FX_TIMING, iconRing, radius, space, useTheme, type ColorToken, type TimeOfDay, type WeatherMood } from '../theme';
import { FROST_OPACITY, useWashInk, washOpacity } from '../theme/washInk';
import { GlassSurface } from './GlassSurface';
import { Icon } from './Icon';
import { IconButton } from './IconButton';
import { Logo } from './Logo';
import { FadingMoodGradient } from './MoodGradient';
import { Text } from './Text';
import { WeatherMoodLayer } from './WeatherMoodLayer';

/** Wash height — the same on Home · Community · Timer · Profile. */
const WASH_HEIGHT = 420;
export const WASH_OPACITY = 0.85;
/** Where the header's date · place and weather title sit in the wash (0–1) — their ink; the Community tab titles use it too. */
export const HEADER_TEXT_AT = 0.3;
/** The drawn wash: WASH_OPACITY in light mode, weaker in dark mode (theme/washInk washOpacity), over bg/default. */
export function useWashLook() {
  const { color, scheme } = useTheme();
  return { opacity: washOpacity(WASH_OPACITY, scheme), base: color('bg/default') };
}
/** Mood until the weather is known. */
const FALLBACK_MOOD: WeatherMood = 'overcast';

/**
 * The shared weather reading behind the header and the wash (lib/useHere — my location, cached between screens and
 * launches; the one place weather is read). `on` = false only when location is off and no city was chosen (no wash,
 * plain inks). In dev, app/dev/weather.tsx can force the mood and time of day.
 */
export function useScreenWeather() {
  const { here } = useHere();
  const dev = useDevWeather();
  const f = here.forecast;
  const off = here.status === 'off' && !here.place?.city && !dev;
  const mood = dev?.mood ?? f?.mood ?? FALLBACK_MOOD;
  const phase = useSkyPhase(f, dev?.phase);
  // Background = mood family × day / sunset / night (sunny_day … snow_night, theme/mood BACKDROPS).
  const bgKey = backdropKey(mood, phase);
  return { here, forecast: f, on: !off, mood, phase, bgKey, backdrop: BACKDROPS[bgKey], place: placeLabel(here.place) || f?.city || '', off, dev };
}

/**
 * Day / sunset / night now (lib/skyPhase) from the reading's sunrise · sunset (06:00 / 18:00 without them). Re-reads at
 * the next band edge and when the app comes back to the foreground, so the background changes on its own.
 */
function useSkyPhase(f: Forecast | null, forced?: SkyPhase): SkyPhase {
  const [now, setNow] = useState(() => Date.now());
  const sun = f ? { sunrise: f.sunrise, sunset: f.sunset } : null;
  useEffect(() => {
    if (forced) return;
    const wait = nextSkyChange(Date.now(), sun) - Date.now() + 500;
    const h = setTimeout(() => setNow(Date.now()), Math.min(Math.max(1000, wait), 2 ** 31 - 1));
    const sub = AppState.addEventListener('change', (s) => { if (s === 'active') setNow(Date.now()); });
    return () => { clearTimeout(h); sub.remove(); };
  }, [now, f?.sunrise, f?.sunset, forced]); // eslint-disable-line react-hooks/exhaustive-deps
  return forced ?? skyPhaseAt(now, sun);
}

/**
 * Now at the weather's place, as a Date whose local fields read that place's wall clock (for dayPart and the date line).
 * `offset` = seconds from UTC there (OpenWeather `timezone`); without it the device clock. Re-renders at each new minute.
 */
function usePlaceNow(offset?: number): Date {
  const [t, setT] = useState(() => Date.now());
  useEffect(() => {
    const h = setTimeout(() => setT(Date.now()), 60_000 - (Date.now() % 60_000) + 50);
    const sub = AppState.addEventListener('change', (st) => { if (st === 'active') setT(Date.now()); });
    return () => { clearTimeout(h); sub.remove(); };
  }, [t]);
  const minute = Math.floor(t / 60_000);
  return useMemo(() => {
    const ms = minute * 60_000;
    if (typeof offset !== 'number') return new Date(ms);
    return new Date(ms + offset * 1000 + new Date(ms).getTimezoneOffset() * 60_000);
  }, [minute, offset]);
}

/** Motion time of day: night = the night phase, or a clear-night sky. */
export function timeOfDayFor(mood: WeatherMood, phase: SkyPhase): TimeOfDay {
  return mood === 'clear-night' || phase === 'night' ? 'night' : 'day';
}

/**
 * Wash ink at a spot `at` (0–1 of the wash height) — for text that sits on the wash below the header (e.g. tabs).
 * `fade` (0–1): how much of the wash is still drawn (it fades out as the screen scrolls) — the ink is picked for it.
 */
export function useScreenInk(at: number, fade = 1) {
  const { on, backdrop } = useScreenWeather();
  return useWashInk(on ? backdrop : null, at, WASH_OPACITY * fade);
}

/**
 * Status bar ink for the wash + the wash itself. On the four tabs the wash (and its weather motion) is the global
 * WeatherBackdrop behind the transparent screen — this only feeds it this screen's scroll offset while focused, so
 * the wash moves up with the content and fades out. `local` (a pushed screen, e.g. another cook's profile): the
 * screen is opaque, so it draws a still wash of its own that scrolls with `wash.style`. `motion` (with `local`, e.g.
 * 7.1 Post detail): that wash also carries my weather's motion (WeatherMoodLayer) — paused while the screen is not
 * focused or the app is in the background, hidden when there is no weather reading (2.6).
 */
/** `shortSunset` (7.1 Post detail): at sunset the wash stops at the standard 420 instead of fading on to 880. */
export function ScreenWash({ wash, local = false, motion = false, shortSunset = false }: { wash: WashScroll; local?: boolean; motion?: boolean; shortSunset?: boolean }) {
  const { scheme } = useTheme();
  const { on, backdrop, bgKey, phase } = useScreenWeather();
  const washHeight = shortSunset && phase === 'sunset' ? WASH_BASE_HEIGHT : WASH_LONG_HEIGHT;
  const logoInk = useWashInk(on ? backdrop : null, 0.12, WASH_OPACITY);
  const look = useWashLook();
  const focused = useSharedValue(false);
  useFocusEffect(useCallback(() => {
    if (local) return;
    focused.value = true;
    washScrollY.value = wash.y.value;
    return () => { focused.value = false; };
  }, [local, focused, wash.y]));
  useAnimatedReaction(() => wash.y.value, (v) => { if (focused.value) washScrollY.value = v; });
  return (
    <>
      <StatusBar style={logoInk ? logoInk.bar : scheme === 'dark' ? 'light' : 'dark'} />
      {local && on ? (
        <Animated.View pointerEvents="none" style={[styles.wash, { height: washHeight }, wash.style]}>
          <FadingMoodGradient id={bgKey} spec={backdrop} opacity={look.opacity} base={look.base} extend={washHeight / WASH_BASE_HEIGHT} />
          {motion ? <LocalMotion /> : null}
        </Animated.View>
      ) : null}
    </>
  );
}

/** Weather motion inside a pushed screen's own wash — runs only while that screen is focused and the app is active. */
function LocalMotion() {
  const { width } = useWindowDimensions();
  const { mood, forecast, dev, phase } = useScreenWeather();
  const fxMood = dev?.mood ?? forecast?.mood ?? null;
  const timeOfDay = timeOfDayFor(mood, phase);
  const [focused, setFocused] = useState(false);
  useFocusEffect(useCallback(() => { setFocused(true); return () => setFocused(false); }, []));
  const [active, setActive] = useState(AppState.currentState !== 'background');
  useEffect(() => {
    const sub = AppState.addEventListener('change', (st) => setActive(st === 'active'));
    return () => sub.remove();
  }, []);
  if (!fxMood) return null;
  return (
    <WeatherMoodLayer
      mood={fxMood}
      timeOfDay={timeOfDay}
      running={focused && active}
      width={width}
      height={WASH_HEIGHT}
      delay={FX_TIMING.startDelay}
    />
  );
}

/**
 * Weather title (Display/XL, one line, shrinks to fit): "Rainy " fg/default + "evening" — the second word is frosted
 * glass: inside its glyphs the wash behind is blurred and tinted fg/disabled, so the background shows through softly.
 * Two copies of the same line share one layout: the mask (only the second word opaque) cuts a BlurView + tint, and the
 * visible copy draws the first word with the second left transparent.
 */
/** The package's class typings predate React 19's JSX types — same props, typed as a function component. */
const MaskedView = MaskedViewBase as unknown as (p: ViewProps & { maskElement: React.ReactElement }) => React.ReactElement;

function WeatherTitle({ a, b, label, light, frost }: {
  a: string; b: string; label: string;
  /** Dark (night) wash: white ink, darker frost. */
  light?: boolean;
  /** Frost tint of the second word — the wash ink's `disabled`: steps up to a stronger grey until it reaches contrast 2.4 as drawn (washInk). */
  frost?: ColorToken;
}) {
  const { color } = useTheme();
  const ink = color(light ? 'fg/on-photo' : 'fg/default');
  const line = (first: object, second: object) => (
    <Text variant="Display/XL" numberOfLines={1} adjustsFontSizeToFit style={first}>
      {a}
      <Text variant="Display/XL" style={second}>{b}</Text>
    </Text>
  );
  const clear = { color: 'transparent' };
  return (
    <View accessible accessibilityRole="header" accessibilityLabel={label}>
      <MaskedView style={styles.glassArea} maskElement={<View style={styles.glassPad}>{line(clear, { color: ink })}</View>}>
        <BlurView intensity={24} tint={light ? 'dark' : 'light'} style={StyleSheet.absoluteFill} />
        <View style={[StyleSheet.absoluteFill, styles.frost, { backgroundColor: color(frost ?? (light ? 'fg/on-photo-tertiary' : 'fg/disabled')) }]} />
      </MaskedView>
      {line({ color: ink }, clear)}
    </View>
  );
}

type Right = 'settings' | 'notifications' | 'more' | 'none';

/**
 * Header shared by Home · Community · Timer · Profile — Figma component "weather header" 1238:15501 (was Frame 1238:15195),
 * identical on every tab so nothing moves when
 * you switch: safe area → row 40 (logo · right button) → 22 → date · place (Overline) → 13 → weather title (Display/XL).
 * Under the title: Home · Profile 20 → the Weather card (y 212 on both, 2.1 · 6.1), Community · Timer 12 → the tabs.
 * The header and the card sit at the same place on every tab. All its spacing lives here.
 * `right`: settings / notifications (unread dot) / more (`onMore`: report · block on another cook) / an empty 40 slot.
 * `onBack` swaps the logo for a back button.
 */
/**
 * `withWeather`: Home · Profile — title → 20 → the Weather card below. Without it (Community · Timer): 12.
 */
export function ScreenHeader({ right, onBack, onMore, onLogoLongPress, withWeather, profile, backBar }: {
  right: Right; onBack?: () => void; onMore?: () => void; onLogoLongPress?: () => void; withWeather?: boolean;
  /** Profile screens (mine and other cooks'): same spacing as Home (title → 20 → the card), no search button. */
  profile?: boolean;
  /** TopBar Type=timer (1219:18314): plain back 40 · centred Compact logo · empty 40, 52 high, px 12 — 5.1_0 from a recipe step. */
  backBar?: boolean;
}) {
  const insets = useSafeAreaInsets();
  const { color } = useTheme();
  const { t, i18n } = useTranslation();
  const { forecast: f, on, mood, place, off, here, backdrop } = useScreenWeather();
  const logoInk = useWashInk(on ? backdrop : null, 0.12, WASH_OPACITY);
  // Date · place and the weather title sit about a third of the way down the wash: white on night backgrounds.
  const textInk = useWashInk(on ? backdrop : null, HEADER_TEXT_AT, WASH_OPACITY);
  const light = !!textInk?.light;
  const [unread, setUnread] = useState(false);
  useFocusEffect(useCallback(() => {
    if (right === 'notifications') hasUnread().then(setUnread).catch(() => undefined);
  }, [right]));

  // The place's clock (its timezone offset from the reading; the device clock without one), so "morning / evening" and
  // the date agree with the background's day / sunset / night, which follow that place's sunrise and sunset.
  const now = usePlaceNow(f?.timezoneOffset);
  const dateLabel = now.toLocaleDateString(i18n.language, { weekday: 'short', month: 'short', day: 'numeric' });
  const city = here.place?.city ?? f?.city ?? '';
  // The big weather title always shows the English copy; screen readers get the user's language.
  const en = useMemo(() => i18n.getFixedT('en'), [i18n]);
  const part = dayPart(now);

  // Search (2.9) — a 40 white-glass circle at the end of the weather title row, the same place on Home · Community · Timer (not Profile).
  const searchBtn = (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t('search.open')}
      onPress={() => router.push('/search')}
      style={({ pressed }) => [styles.searchBtn, { borderColor: color('border/default') }, pressed && { opacity: 0.8 }]}
    >
      <GlassSurface tint="static/white" glassAlpha={0.6} fallbackAlpha={0.6} blur={20} radius={20 - iconRing} />
      <Icon icon={Search} size={20} color="static/ink" />
    </Pressable>
  );

  return (
    <View style={[styles.root, withWeather && styles.rootWeather, profile && styles.rootProfile, { paddingTop: insets.top }]}>
      {backBar && onBack ? (
        <View style={styles.bar}>
          <Pressable accessibilityRole="button" accessibilityLabel={t('common.back')} hitSlop={space[4]} onPress={onBack} style={styles.slotCenter}>
            <Icon icon={ChevronLeft} size={22} color={logoInk?.strong} />
          </Pressable>
          <Logo lockup="Compact" tone={logoInk?.light ? 'light' : 'ink'} />
          <View style={styles.slot} />
        </View>
      ) : (
      <View style={styles.row}>
        {onBack ? (
          <IconButton icon={ChevronLeft} accessibilityLabel={t('common.back')} onPress={onBack} />
        ) : (
          <Pressable onLongPress={onLogoLongPress} delayLongPress={600} accessible={false}>
            <Logo lockup="Compact" tone={logoInk?.light ? 'light' : 'ink'} />
          </Pressable>
        )}
        {right === 'settings' ? (
          <IconButton glass icon={Settings} accessibilityLabel={t('profile.settings')} onPress={() => router.push('/settings')} />
        ) : right === 'more' && onMore ? (
          <IconButton bare icon={MoreHorizontal} accessibilityLabel={t('home.more')} onPress={onMore} />
        ) : right === 'notifications' ? (
          <IconButton glass icon={Bell} accessibilityLabel={t('home.notifications')} dot={unread} onPress={() => router.push('/notifications')} />
        ) : (
          <View style={styles.slot} />
        )}
      </View>
      )}
      <View style={styles.titleBlock}>
        {off ? (
          <>
            <Text variant="Overline">{t('home.locationOff.overline', { city: city || 'Seoul' })}</Text>
            <View style={styles.titleRow}>
              <View style={styles.flex}>
                <WeatherTitle a={en('home.locationOff.titleA')} b={en('home.locationOff.titleB')} label={`${t('home.locationOff.titleA')}${t('home.locationOff.titleB')}`} />
              </View>
              {profile ? <View style={styles.searchSlot} /> : searchBtn}
            </View>
          </>
        ) : (
          <>
            <Text variant="Overline" color={textInk?.strong ?? 'fg/default'}>{place ? `${dateLabel} · ${place}` : dateLabel}</Text>
            <View style={styles.titleRow}>
              <View style={styles.flex}>
                <WeatherTitle light={light} frost={textInk?.disabled} a={f ? `${en(`home.titleMood.${mood}`)} ` : ''} b={en(`home.dayPart.${part}`)} label={`${f ? `${t(`home.titleMood.${mood}`)} ` : ''}${t(`home.dayPart.${part}`)}`} />
              </View>
              {profile ? <View style={styles.searchSlot} /> : searchBtn}
            </View>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Pushed screens' own wash — as long as the global one (lib/weatherBackdrop WASH_LONG_HEIGHT); motion stays 420.
  wash: { position: 'absolute', left: 0, right: 0, top: 0, height: WASH_LONG_HEIGHT },
  root: { paddingHorizontal: space[20], paddingBottom: space[12] },
  row: { height: 40, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  slot: { width: 40, height: 40 },
  // 52 high, px 12 → 8 outside the header's 20 side padding.
  bar: { height: 52, marginHorizontal: -space[8], flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  slotCenter: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  // Frame 1238:15195 — row → 22 → [overline → 13 → title], the same on every tab.
  titleBlock: { paddingTop: 22, gap: 13 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: space[8] },
  flex: { flex: 1 },
  // Same 40 circle + ring as the bell (IconButton Soft M), white glass (static/white 60 %, like the profile acorn chip).
  // Centred on the title's letters, not its box: Display/XL's box centre is the capital-height middle (baseline 41 of 49,
  // caps 32), but the lowercase-heavy title reads lower — the middle of caps and x-height (x 22) is 3 below, so 6 on top.
  searchBtn: { width: 40, height: 40, borderRadius: radius.full, borderWidth: iconRing, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', marginTop: space[6] },
  // Profile has no search button but keeps its 40 slot, so the title gets the same width (adjustsFontSizeToFit → same
  // size) and sits in the same place as on Home · Community · Timer.
  searchSlot: { width: 40, height: 40, marginTop: space[6] },
  // Title → 20 → the Weather card — Home and Profile alike (card at y 212 in 2.1 · 6.1).
  rootWeather: { paddingBottom: space[20] },
  rootProfile: { paddingBottom: space[20] },
  // The frosted copy's area reaches past the title box: Text draws Display/XL at Fraunces' natural 57 line height pulled
  // back to 49, so the descenders (g · y) and the last glyph's overhang fall outside the box — a mask the size of the box
  // cut them off. The mask line is padded back by the same amount so both copies stay on top of each other.
  glassArea: { position: 'absolute', top: -space[8], bottom: -space[8], left: -space[8], right: -space[8] },
  glassPad: { flex: 1, padding: space[8] },
  // fg/disabled over the blurred wash — mostly the colour, a little of the background showing through.
  frost: { opacity: FROST_OPACITY },
});
