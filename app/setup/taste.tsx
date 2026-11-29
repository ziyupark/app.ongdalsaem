import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../../src/components/Button';
import { Chip } from '../../src/components/Chip';
import { SetupBackdrop } from '../../src/components/setup/SetupBackdrop';
import { Text } from '../../src/components/Text';
import { TopBar } from '../../src/components/TopBar';
import { TASTE_TAGS } from '../../src/lib/tags';
import { saveFavoriteTags } from '../../src/services/profile';
import { space, useTheme } from '../../src/theme';

/** 1.3b Taste — Figma 1350:21208 (after 1.3 Name & photo, before diet and 1.5 Daily pick time). Picks → profiles.favorite_tags. */
export default function TasteStep() {
  const insets = useSafeAreaInsets();
  const { color, scheme } = useTheme();
  const { t } = useTranslation();
  const [picked, setPicked] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  const next = () => router.push('/setup/diet');
  const toggle = (key: string) => setPicked((p) => (p.includes(key) ? p.filter((k) => k !== key) : [...p, key]));

  const submit = async () => {
    if (saving || !picked.length) return;
    setSaving(true);
    setFailed(false);
    try {
      await saveFavoriteTags(picked);
      next();
    } catch (e) {
      if (__DEV__) console.warn('[taste-setup]', e);
      setFailed(true);
    } finally {
      setSaving(false);
    }
  };

  const bottom = Math.max(insets.bottom, space[24]) + space[10];

  return (
    <View style={[styles.root, { backgroundColor: color('bg/default'), paddingTop: insets.top }]}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <SetupBackdrop />
      <View style={styles.bar}>
        <TopBar onBack={() => router.back()} backLabel={t('common.back')} />
        <Button label={t('taste.skip')} variant="Ghost" size="S" onPress={next} style={styles.skip} />
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: 56 + space[40] + bottom }}>
        <View style={styles.heading}>
          <Text variant="Display/L" accessibilityRole="header">{t('taste.title')}</Text>
          <Text variant="Body/M" color="fg/secondary">{t('taste.body')}</Text>
        </View>
        <View style={styles.grid}>
          {/* Chip 6:245 — the same chips as 1.3c Diet & allergies (Default / Selected). */}
          {TASTE_TAGS.map((tag) => (
            <Chip key={tag.key} label={t(`share.${tag.group}.${tag.key}`)} selected={picked.includes(tag.key)} onPress={() => toggle(tag.key)} />
          ))}
        </View>
      </ScrollView>

      <View style={[styles.fixed, { bottom }]}>
        {failed ? <Text variant="Caption" color="fg/destructive" style={styles.notice}>{t('taste.error')}</Text> : null}
        {/* Continue turns on once at least one chip is picked (Skip moves on without picks). */}
        <Button label={t('taste.continue')} onPress={submit} loading={saving} disabled={!picked.length} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  bar: { justifyContent: 'center' },
  skip: { position: 'absolute', right: space[20] },
  heading: { paddingTop: space[12], paddingHorizontal: space[20], gap: space[12] },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space[8], paddingTop: space[24], paddingHorizontal: space[20] },
  fixed: { position: 'absolute', left: space[20], right: space[20], gap: space[8] },
  notice: { textAlign: 'center' },
});
