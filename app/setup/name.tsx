import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../../src/components/Button';
import { Icon } from '../../src/components/Icon';
import { Camera, Plus } from '../../src/components/icons/ongdal';
import { Logo } from '../../src/components/Logo';
import { SetupBackdrop, useSetupWeather } from '../../src/components/setup/SetupBackdrop';
import { Text } from '../../src/components/Text';
import { TopBar } from '../../src/components/TopBar';
import { isObjectionable } from '../../src/services/moderation';
import { fetchAccount, HANDLE_RE, saveProfile, type AccountSettings } from '../../src/services/settings';
import { radius, space, text, useTheme, withAlpha, FONT_SCALE_MAX } from '../../src/theme';

/** Display/L without its line height (a TextInput with a fixed line height clips Fraunces on iOS). */
const { lineHeight: _lh, ...nameText } = text['Display/L'];

/**
 * 1.3 Name & photo — Figma 1350:21020. Weather Mood sky + landscape (as 1.2) · TopBar (back · Logo · Skip) ·
 * avatar 96 (Avatar 74 at 6, 7 + camera badge 32 at 58, 58) → 8 → [12 · "Hello," Display/L → 22 → name field
 * (white 20 % + 1px white, radius full, 65 high, padding 0 24, halo = the sky's middle colour, blur 21.2)] → 16 → Body/M note.
 * The field is the @username (the only name in the app): empty = keep the automatic one. Continue (or Return) / Skip → 1.3b Taste
 * (a chosen photo is saved either way). The field is focused on open, so the caret blinks in it. Changing the name here starts the 14-day wait for the next change (9.2).
 */
export default function NameStep() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { color, scheme } = useTheme();
  const { t } = useTranslation();
  const { glow } = useSetupWeather();
  const [account, setAccount] = useState<AccountSettings | null>(null);
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState<string | undefined>();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldW, setFieldW] = useState(0);

  useEffect(() => { fetchAccount().then(setAccount).catch(() => undefined); }, []);

  const clean = name.trim().toLowerCase().replace(/^@/, '');
  const formatError = clean.length > 0 && !HANDLE_RE.test(clean);

  const pick = async () => {
    const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.9 });
    if (!r.canceled && r.assets[0]) setPhoto(r.assets[0].uri);
  };

  /** `keepName` (Skip): the automatic @username stays; the photo is still saved. */
  const next = async (keepName: boolean) => {
    if (saving) return;
    const username = keepName || !clean ? null : clean;
    if (username && !HANDLE_RE.test(username)) { setError(t('settings.handleFormat')); return; }
    setError(null);
    setSaving(true);
    try {
      const a = account ?? (await fetchAccount());
      if ((username && username !== a.username) || photo) await saveProfile(a, { username: username ?? a.username, bio: a.bio, avatarUri: photo });
      router.push('/setup/taste');
    } catch (e) {
      const code = (e as { code?: string }).code;
      setError(code === 'handle-taken' ? t('settings.handleTaken') : isObjectionable(e) ? t('moderation.objectionable') : t('settings.saveFailed'));
    } finally {
      setSaving(false);
    }
  };

  const shownError = error ?? (formatError ? t('settings.handleFormat') : null);
  // The field hugs its text (padding 24 each side), at most the screen width less 20 each side.
  const maxField = width - space[20] * 2;

  return (
    <View style={[styles.root, { backgroundColor: color('bg/default') }]}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <SetupBackdrop landscape />
      <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={[styles.bar, { paddingTop: insets.top }]}>
          <TopBar onBack={() => router.back()} backLabel={t('common.back')} center={<Logo lockup="Compact" />} />
          <Button label={t('taste.skip')} variant="Ghost" size="S" onPress={() => next(true)} disabled={saving} style={styles.skip} />
        </View>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {/* avatar 1350:21124 — empty: bg/emphasis + white plus; picked: the photo. */}
          <Pressable accessibilityRole="button" accessibilityLabel={t('settings.changePhoto')} onPress={pick} style={styles.avatarBox}>
            <View style={[styles.avatar, { backgroundColor: color('bg/emphasis'), borderColor: color('static/white') }]}>
              {photo ? <Image source={{ uri: photo }} style={StyleSheet.absoluteFill} contentFit="cover" /> : <Icon icon={Plus} size={24} color="static/white" />}
            </View>
            <View style={[styles.badge, { backgroundColor: color('bg/primary'), borderColor: color('bg/default') }]}>
              <Icon icon={Camera} size={16} color="fg/on-primary" />
            </View>
          </Pressable>

          {/* Frame 1350:21496: group → 16 → note. */}
          <View style={styles.nameBlock}>
          <View style={styles.group}>
            <Text variant="Display/L" accessibilityRole="header">{t('name.hello')}</Text>
            {/* Name field 1350:21122 — hugs the name (or the placeholder). */}
            <View
              style={[
                styles.field,
                { width: Math.min(maxField, fieldW + space[24] * 2 + 2), backgroundColor: withAlpha(color('static/white'), 0.2), borderColor: shownError ? color('fg/destructive') : color('static/white'), shadowColor: glow },
              ]}
            >
              <TextInput
                value={name}
                onChangeText={(v) => { setName(v.replace(/\s/g, '').toLowerCase()); setError(null); }}
                placeholder={t('name.placeholder')}
                placeholderTextColor={withAlpha(color('fg/disabled'), 0.85)}
                accessibilityLabel={t('settings.username')}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="username"
                autoFocus
                selectionColor={color('border/focus')}
                maxLength={21}
                returnKeyType="next"
                onSubmitEditing={() => { if (clean) next(false); }}
                maxFontSizeMultiplier={FONT_SCALE_MAX}
                style={[nameText, styles.input, { color: color('fg/default') }]}
              />
            </View>
            {/* Measures the text the field shows, so the pill hugs it. */}
            <Text variant="Display/L" style={styles.measure} onLayout={(e) => setFieldW(e.nativeEvent.layout.width)} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
              {name || t('name.placeholder')}
            </Text>
          </View>

          <Text variant="Body/M" color={shownError ? 'fg/destructive' : 'fg/secondary'} style={styles.note} accessibilityLiveRegion="polite">
            {shownError ?? t('name.body')}
          </Text>
          </View>
        </ScrollView>
        {/* Block · Button (fixed) 1362:21577 — above the keyboard while typing. */}
        <View style={[styles.fixed, { paddingBottom: Math.max(insets.bottom, space[24]) + space[10] }]}>
          {/* Continue turns on once a name is typed (Skip keeps the automatic @username). */}
          <Button label={t('taste.continue')} onPress={() => next(false)} loading={saving} disabled={!clean} />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  bar: { justifyContent: 'center' },
  skip: { position: 'absolute', right: space[20], bottom: space[8] },
  // Frame 1618874805 at y 214: avatar → 8 → group → 8 → note, centred.
  content: { paddingTop: 214 - 106, paddingBottom: space[40], alignItems: 'center', gap: space[8] },
  avatarBox: { width: 96, height: 96 },
  avatar: { position: 'absolute', left: 6, top: 7, width: 74, height: 74, borderRadius: radius.full, borderWidth: 1.2, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', left: 58, top: 58, width: 32, height: 32, borderRadius: radius.lg, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  nameBlock: { alignSelf: 'stretch', gap: space[16] },
  group: { alignSelf: 'stretch', alignItems: 'center', gap: 22, paddingTop: space[12], paddingHorizontal: space[20] },
  field: { height: 65, borderRadius: radius.full, borderWidth: 1, paddingHorizontal: space[24], justifyContent: 'center', shadowOpacity: 1, shadowRadius: 10.6, shadowOffset: { width: 0, height: 0 } },
  input: { padding: 0, textAlign: 'center' },
  measure: { position: 'absolute', opacity: 0, top: 0 },
  note: { textAlign: 'center', paddingHorizontal: space[20] },
  fixed: { paddingHorizontal: space[20], paddingTop: space[8] },
});
