import { makeMutable } from 'react-native-reanimated';

/**
 * Global weather background (src/components/WeatherBackdrop.tsx) — one Mood wash + WeatherMoodLayer behind every
 * screen, mounted once at the app root so the motion never restarts on navigation.
 *
 * Shown only on the routes below (their screens are transparent so it shows through). Everywhere else — post detail
 * 7.x, settings, notifications, Question, Special days around the world and every other pushed screen — it fades
 * out (300 ms) and pauses behind that screen's opaque bg token (7.1 draws its own wash + motion, ScreenWash `motion`), then fades back in and resumes where it stopped.
 * Pushed screens can't be transparent: the native stack would show the tab underneath through them.
 *
 * Key = expo-router segments joined with '/'. Add or remove a route here only.
 */
/** The standard wash (Figma Mood wash 420 high) — header inks are measured against it. */
export const WASH_BASE_HEIGHT = 420;

/**
 * Every wash: the same 420 look on top with a longer fade to bg/default (to 880), so the mood colour reaches past the
 * Air quality card on Home (Figma 2.1c: card y 551–772) and the first cards / tabs on the other screens, and shows
 * through their glass. Pushed screens' own washes (ScreenWash `local`) use the same height.
 */
export const WASH_LONG_HEIGHT = 880;

export const WEATHER_BG_ROUTES: Record<string, { washHeight: number }> = {
  '(tabs)/home': { washHeight: WASH_LONG_HEIGHT },
  '(tabs)/community': { washHeight: WASH_LONG_HEIGHT },
  '(tabs)/timer': { washHeight: WASH_LONG_HEIGHT },
  '(tabs)/profile': { washHeight: WASH_LONG_HEIGHT },
  // Dev mood preview (a transparent sheet over the tabs).
  'dev/weather': { washHeight: WASH_LONG_HEIGHT },
};

/** Tallest wash (start height before the first route is known). */
export const WEATHER_BG_MAX_HEIGHT = Math.max(...Object.values(WEATHER_BG_ROUTES).map((r) => r.washHeight));

/**
 * Height of the global motion layer — taller than the wash so the particles run down over the Weather Card
 * (y 212–520) instead of bunching at the top; they melt away over its bottom 40 % (384 → 640).
 */
export const WEATHER_FX_HEIGHT = 640;

export const WEATHER_BG_TIMING = { hide: 300, show: 300, height: 400 } as const;

/** Scroll offset of the focused tab screen — the wash moves up with its content and fades out by 300 pt. */
export const washScrollY = makeMutable(0);
export const WASH_FADE_BY = 300;

export function weatherBgFor(segments: string[]) {
  return WEATHER_BG_ROUTES[segments.join('/')] ?? null;
}
