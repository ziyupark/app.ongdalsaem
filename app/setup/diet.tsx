import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../../src/components/Button';
import { Icon } from '../../src/components/Icon';
import { Check } from '../../src/components/icons/ongdal';
import { DietForm } from '../../src/components/settings/DietForm';
import { SetupBackdrop } from '../../src/components/setup/SetupBackdrop';
import { Text } from '../../src/components/Text';
import { TopBar } from '../../src/components/TopBar';
import { recordAllergyConsent } from '../../src/lib/allergyConsent';
import { hasDietPrefs, NO_DIET } from '../../src/lib/allergens';
import { saveDietPrefs, type DietPrefs } from '../../src/lib/dietPrefs';
import { refreshHere } from '../../src/lib/useHere';
import { hasLocationPermission, requestDeviceLocation, reverseGeocodeCity } from '../../src/services/location';
import { saveLocationChoice } from '../../src/services/profile';
import { radius, space, useTheme } from '../../src/theme';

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

/** Onboarding diet & allergies (optional, after taste, before 1.5 Daily pick time). Skip = nothing saved. */
export default function DietStep() {
  const insets = useSafeAreaInsets();
  const { color, scheme } = useTheme();
  const { t } = useTranslation();
  const [value, setValue] = useState<DietPrefs>(NO_DIET);
  /** Allergy disclaimer · health-data consent — shown once an allergy is picked; both needed for Continue. */
  const [agreed, setAgreed] = useState({ disclaimer: false, health: false });
  const hasAllergy = value.allergies.length + value.customAllergies.length > 0;
  const canContinue = !hasAllergy || (agreed.disclaimer && agreed.health);
  const change = (v: DietPrefs) => {
    // Clearing every allergy hides the boxes and resets both checks.
    if (!v.allergies.length && !v.customAllergies.length) setAgreed({ disclaimer: false, health: false });
    setValue(v);
  };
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
    if (saving || !canContinue) return;
    setSaving(true);
    setFailed(false);
    try {
      // Consent is recorded first (allergy_consent_log), then the allergies are saved.
      if (hasAllergy) await recordAllergyConsent();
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
          <DietForm value={value} onChange={change} />
        </View>
        {hasAllergy ? (
          <View style={styles.consent}>
            <Consent n={1} title={t('diet.consent.disclaimerTitle')} body={t('diet.consent.disclaimerBody')} checked={agreed.disclaimer} onToggle={() => setAgreed((a) => ({ ...a, disclaimer: !a.disclaimer }))} />
            <Consent n={2} title={t('diet.consent.healthTitle')} body={t('diet.consent.healthBody')} checked={agreed.health} onToggle={() => setAgreed((a) => ({ ...a, health: !a.health }))} />
          </View>
        ) : null}
      </ScrollView>

      <View style={[styles.fixed, { bottom }]}>
        {failed ? <Text variant="Caption" color="fg/destructive" style={styles.notice}>{t('taste.error')}</Text> : null}
        <Button label={t('taste.continue')} onPress={submit} loading={saving} disabled={!canContinue} />
      </View>
    </View>
  );
}

/** Consent box (Figma 1363:21586): "n. Title" Body/M Strong, then checkbox + Body/M fg/secondary text. The whole box toggles. */
function Consent({ n, title, body, checked, onToggle }: { n: number; title: string; body: string; checked: boolean; onToggle: () => void }) {
  const { color } = useTheme();
  return (
    <Pressable accessibilityRole="checkbox" accessibilityState={{ checked }} accessibilityLabel={`${title}. ${body}`} onPress={onToggle} style={styles.box}>
      <Text variant="Body/M Strong" color="fg/secondary">{`${n}. ${title}`}</Text>
      <View style={styles.row}>
        <View style={[styles.check, { borderColor: color(checked ? 'bg/inverse' : 'border/strong'), backgroundColor: color(checked ? 'bg/inverse' : 'bg/default') }]}>
          {checked ? <Icon icon={Check} size={14} color="fg/inverse" /> : null}
        </View>
        <Text variant="Body/M" color="fg/secondary" style={styles.body}>{body}</Text>
      </View>
    </Pressable>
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
  consent: { paddingTop: space[40], paddingHorizontal: space[20], gap: space[20] },
  box: { gap: space[4] },
  row: { flexDirection: 'row', gap: space[8] },
  check: { width: 18, height: 18, marginTop: 1, borderRadius: radius.xs, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1 },
});
