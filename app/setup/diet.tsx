import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../../src/components/Button';
import { DietForm } from '../../src/components/settings/DietForm';
import { SetupBackdrop } from '../../src/components/setup/SetupBackdrop';
import { Text } from '../../src/components/Text';
import { TopBar } from '../../src/components/TopBar';
import { hasDietPrefs, NO_DIET } from '../../src/lib/allergens';
import { saveDietPrefs, type DietPrefs } from '../../src/lib/dietPrefs';
import { refreshHere } from '../../src/lib/useHere';
import { hasLocationPermission, requestDeviceLocation, reverseGeocodeCity } from '../../src/services/location';
import { saveLocationChoice } from '../../src/services/profile';
import { space, useTheme } from '../../src/theme';

/**
 * Saves the location choice made on 1.2 Sign in (no separate location step): permission given → device city,
 * otherwise location off (Home opens in 2.5). Only the city is stored; coordinates never leave the device.
 */
async function saveSignInLocation(): Promise<boolean> {
  // Never asks here: the only location prompt is on 1.2 Sign in. No permission → location off.
  const coords = (await hasLocationPermission()) ? await requestDeviceLocation() : null;
  if (!coords) {
    await saveLocationChoice({ locationEnabled: false }).catch(() => undefined);
    refreshHere();
    return false;
  }
  const place = await reverseGeocodeCity(coords);
  await saveLocationChoice({ city: place?.city, country: place?.country, locationEnabled: true }).catch((e) => { if (__DEV__) console.warn('[location]', e); });
  refreshHere();
  return true;
}

/** Onboarding diet & allergies (optional, after taste, before 1.5 Daily pick time). Saved on this device only (lib/dietPrefs). Skip = nothing saved. */
export default function DietStep() {
  const insets = useSafeAreaInsets();
  const { color, scheme } = useTheme();
  const { t } = useTranslation();
  const [value, setValue] = useState<DietPrefs>(NO_DIET);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  /** Next onboarding step (1.5 daily pick time); `location-off` is passed on to Home. */
  const next = async () => {
    const located = await saveSignInLocation();
    router.push({ pathname: '/setup/notify', params: located ? {} : { state: 'location-off' } });
  };
  const skip = async () => {
    if (saving) return;
    setSaving(true);
    try { await next(); } finally { setSaving(false); }
  };
  const submit = async () => {
    if (saving) return;
    setSaving(true);
    setFailed(false);
    try {
      if (hasDietPrefs(value)) await saveDietPrefs(value);
    } catch (e) {
      if (__DEV__) console.warn('[diet-setup]', e);
      setFailed(true);
      setSaving(false);
      return;
    }
    try { await next(); } finally { setSaving(false); }
  };

  const bottom = Math.max(insets.bottom, space[24]) + space[10];

  return (
    <View style={[styles.root, { backgroundColor: color('bg/default'), paddingTop: insets.top }]}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <SetupBackdrop />
      <View style={styles.bar}>
        <TopBar onBack={() => router.back()} backLabel={t('common.back')} />
        <Button label={t('taste.skip')} variant="Ghost" size="S" onPress={skip} disabled={saving} style={styles.skip} />
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: 56 + space[40] + bottom }}>
        <View style={styles.heading}>
          <Text variant="Display/L" accessibilityRole="header">{t('diet.setupTitle')}</Text>
          <Text variant="Body/M" color="fg/secondary">{t('diet.setupBody')}</Text>
        </View>
        <View style={styles.form}>
          <DietForm value={value} onChange={setValue} />
        </View>
      </ScrollView>

      <View style={[styles.fixed, { bottom }]}>
        {failed ? <Text variant="Caption" color="fg/destructive" style={styles.notice}>{t('taste.error')}</Text> : null}
        <Button label={t('taste.continue')} onPress={submit} loading={saving} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  bar: { justifyContent: 'center' },
  skip: { position: 'absolute', right: space[20] },
  heading: { paddingTop: space[12], paddingHorizontal: space[20], gap: space[12] },
  form: { paddingTop: space[24], paddingHorizontal: space[20] },
  fixed: { position: 'absolute', left: space[20], right: space[20], gap: space[8] },
  notice: { textAlign: 'center' },
});
