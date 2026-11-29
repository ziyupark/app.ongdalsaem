import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useHere } from '../../lib/useHere';
import { skyPhaseAt } from '../../lib/skyPhase';
import { LAUNCH_SKY, moods, useTheme, withAlpha, type WeatherMood } from '../../theme';
import { LaunchBackdrop } from '../LaunchBackdrop';
import { timeOfDayFor } from '../ScreenHeader';

const LANDSCAPE = require('../../../assets/launch/splash-landscape.png');

/**
 * The weather now for the onboarding screens (01 · 1.3 Name · 1.3b Taste · diet · 1.5): the shared reading (useHere)
 * — clear until it's known. `glow` = the sky's middle colour, used for the 1.3 name field's halo.
 */
export function useSetupWeather() {
  const { here } = useHere();
  const f = here.forecast;
  const mood: WeatherMood = f?.mood ?? 'clear';
  return useMemo(() => ({
    mood,
    timeOfDay: timeOfDayFor(mood, skyPhaseAt(Date.now(), f ? { sunrise: f.sunrise, sunset: f.sunset } : null)),
    glow: mood === 'clear' ? LAUNCH_SKY.mid : moods[mood].mid,
  }), [mood, f?.sunrise, f?.sunset]);
}

/**
 * Onboarding background = the Weather Mood of now, as on 1.2 Sign in (LaunchBackdrop: sky + motion + glows).
 * `landscape` (1.3 Name 1350:21021): the 1.2 landscape at the bottom (390×650 box, image 254.2 % × 90.65 % at −15.53 % / 9.38 %),
 * under Fade 1350:21022 (150 high at box y 76: transparent → bg/default).
 */
export function SetupBackdrop({ landscape = false }: { landscape?: boolean }) {
  const { color } = useTheme();
  const { mood, timeOfDay } = useSetupWeather();
  const weather = useMemo(() => ({ mood, timeOfDay }), [mood, timeOfDay]);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {landscape ? (
        <View style={styles.landscape}>
          <Image source={LANDSCAPE} style={styles.landscapeImage} contentFit="fill" />
          <LinearGradient colors={[withAlpha(color('bg/default'), 0), color('bg/default')]} style={styles.landscapeFade} />
        </View>
      ) : null}
      <LaunchBackdrop weather={weather} />
    </View>
  );
}

const styles = StyleSheet.create({
  landscape: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 650, overflow: 'hidden' },
  landscapeImage: { position: 'absolute', left: '-15.53%', top: '9.38%', width: '254.2%', height: '90.65%' },
  landscapeFade: { position: 'absolute', left: 0, right: 0, top: 76, height: 150 },
});
