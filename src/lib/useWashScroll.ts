import { useCallback, useRef } from 'react';
import { Extrapolation, interpolate, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { WASH_FADE_BY as FADE_BY } from './weatherBackdrop';

/**
 * Home / Profile mood wash — it moves up with the content and fades out as you scroll, gone after ~300 pt.
 * Call `onY(contentOffset.y)` from the screen's onScroll and put `style` on the wash's Animated.View
 * (or hand the whole thing to <ScreenWash wash={…} /> on a tab, which drives the global WeatherBackdrop with `y`).
 * On an Animated.ScrollView / Animated.FlatList prefer useWashScrollHandler: it writes `y` on the UI thread.
 */
export type WashScroll = ReturnType<typeof useWashScroll>;
export function useWashScroll() {
  const y = useSharedValue(0);
  const style = useAnimatedStyle(() => ({
    opacity: interpolate(y.value, [0, FADE_BY], [1, 0], Extrapolation.CLAMP),
    // Pulled down (overscroll) it stays put; scrolled up it travels with the content.
    transform: [{ translateY: -Math.max(0, y.value) }],
  }));
  return {
    onY: (v: number) => {
      y.value = v;
    },
    style,
    y,
  };
}

/**
 * onScroll for an Animated.ScrollView / Animated.FlatList: the wash offset is set on the UI thread (same frame as the
 * scroll), and `onY(y, maxY)` — the tab bar etc. — is still called on the JS thread for every scroll event, as before.
 */
export function useWashScrollHandler(wash: WashScroll, onY?: (y: number, maxY: number) => void) {
  const cb = useRef(onY);
  cb.current = onY;
  const call = useCallback((y: number, maxY: number) => cb.current?.(y, maxY), []);
  const washY = wash.y;
  return useAnimatedScrollHandler({
    onScroll: (e) => {
      washY.value = e.contentOffset.y;
      scheduleOnRN(call, e.contentOffset.y, e.contentSize.height - e.layoutMeasurement.height);
    },
  });
}
