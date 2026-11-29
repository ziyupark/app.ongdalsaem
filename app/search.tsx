import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useNavigation } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Keyboard, Pressable, ScrollView, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Chip } from '../src/components/Chip';
import { EmptyState, FoodGrid } from '../src/components/community/Parts';
import { Icon } from '../src/components/Icon';
import { ChevronLeft, Clock, Search, X } from '../src/components/icons/ongdal';
import { Text } from '../src/components/Text';
import { fetchNearby, searchSuggestions } from '../src/services/community';
import { FONT_SCALE_MAX, radius, space, text, useTheme } from '../src/theme';

const RECENT_KEY = 'search.recent';
const MAX_RECENT = 10;
const { lineHeight: _lh, ...fieldText } = text['Body/M'];

type Recent = { q: string; at: number };
type Dishes = Awaited<ReturnType<typeof fetchNearby>>;

/**
 * 2.9 Search (Home → `search` in the weather title row). Search bar: pill 48 bg/muted — back `chevron-left` · field ·
 * clear `x` · `search` fg/accent (submit). Empty field → RECENT SEARCHES (max 10, on the device: clock in a 36 bg/muted
 * circle · term · date · `x`; Clear all). Typing 2+ letters → suggestions from every public dish name. Keyboard opens after the push animation. Submit → Dish grid
 * of every public dish matching name · description · mood tag, or 3.3-style no results.
 */
export default function SearchScreen() {
  const { color } = useTheme();
  const { t, i18n } = useTranslation();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const input = useRef<React.ComponentRef<typeof TextInput>>(null);
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [editing, setEditing] = useState(true);
  const [recent, setRecent] = useState<Recent[]>([]);
  const [suggest, setSuggest] = useState<{ name: string; n: number }[]>([]);
  const [dishes, setDishes] = useState<Dishes | null>(null);

  // Open the keyboard once the push animation has finished: autoFocus raised it during the slide-in, and the two
  // animations together made the transition stutter.
  const navigation = useNavigation();
  useEffect(() => {
    const focus = () => input.current?.focus();
    const off = navigation.addListener('transitionEnd' as never, (e: { data?: { closing?: boolean } }) => { if (!e.data?.closing) focus(); });
    const fallback = setTimeout(focus, 600);
    return () => { off(); clearTimeout(fallback); };
  }, [navigation]);
  useEffect(() => {
    AsyncStorage.getItem(RECENT_KEY).then((v) => v && setRecent(JSON.parse(v))).catch(() => undefined);
  }, []);
  useEffect(() => {
    if (!editing || query.trim().length < 2) return setSuggest([]);
    const h = setTimeout(() => searchSuggestions(query, null).then(setSuggest).catch(() => setSuggest([])), 250);
    return () => clearTimeout(h);
  }, [query, editing]);
  useEffect(() => {
    if (!submitted) return;
    let alive = true;
    setDishes(null);
    fetchNearby({ query: submitted }).then((d) => alive && setDishes(d)).catch(() => alive && setDishes([]));
    return () => { alive = false; };
  }, [submitted]);

  const save = (next: Recent[]) => {
    setRecent(next);
    AsyncStorage.setItem(RECENT_KEY, JSON.stringify(next)).catch(() => undefined);
  };
  const run = (term: string) => {
    const v = term.trim();
    if (!v) return;
    setQuery(v);
    setSubmitted(v);
    setEditing(false);
    Keyboard.dismiss();
    save([{ q: v, at: Date.now() }, ...recent.filter((r) => r.q !== v)].slice(0, MAX_RECENT));
  };
  const day = (at: number) => new Date(at).toLocaleDateString(i18n.language, { month: 'numeric', day: 'numeric' });
  const showPanel = editing || !submitted;
  const row = (last: boolean) => [styles.row, !last && { borderBottomWidth: 1, borderBottomColor: color('border/default') }];

  return (
    <View style={[styles.root, { paddingTop: insets.top + space[8], backgroundColor: color('bg/default') }]}>
      <View style={[styles.bar, { backgroundColor: color('bg/muted') }]}>
        <Pressable accessibilityRole="button" accessibilityLabel={t('common.back')} onPress={() => router.back()} hitSlop={space[8]} style={styles.barIcon}>
          <Icon icon={ChevronLeft} size={22} color="fg/default" />
        </Pressable>
        <TextInput
          ref={input}
          maxFontSizeMultiplier={FONT_SCALE_MAX}
          value={query}
          onChangeText={(v) => { setQuery(v); setEditing(true); }}
          onFocus={() => setEditing(true)}
          onSubmitEditing={() => run(query)}
          placeholder={t('search.placeholder')}
          placeholderTextColor={color('fg/muted')}
          returnKeyType="search"
          autoCorrect={false}
          style={[fieldText, styles.flex, { color: color('fg/default') }]}
        />
        {query ? (
          <Pressable accessibilityRole="button" accessibilityLabel={t('common.clear')} hitSlop={space[8]} onPress={() => { setQuery(''); setEditing(true); input.current?.focus(); }}>
            <Icon icon={X} size={18} color="fg/secondary" />
          </Pressable>
        ) : null}
        <Pressable accessibilityRole="button" accessibilityLabel={t('search.open')} onPress={() => run(query)} hitSlop={space[8]} style={styles.barIcon}>
          <Icon icon={Search} size={22} color="fg/accent" />
        </Pressable>
      </View>

      <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag" contentContainerStyle={{ paddingBottom: insets.bottom + space[24] }}>
        {showPanel && suggest.length ? (
          <View style={styles.section}>
            {suggest.map((s, i) => {
              const term = query.trim().toLowerCase();
              const at = s.name.toLowerCase().indexOf(term);
              const end = at + term.length;
              return (
                <Pressable key={s.name} accessibilityRole="button" onPress={() => run(s.name)} style={row(i === suggest.length - 1)}>
                  <View style={[styles.orb, { backgroundColor: color('bg/muted') }]}>
                    <Icon icon={Search} size={18} color="fg/secondary" />
                  </View>
                  <Text variant="Body/L" numberOfLines={1} style={styles.flex}>
                    {at < 0 ? s.name : <>{s.name.slice(0, at)}<Text variant="Body/L" color="fg/accent">{s.name.slice(at, end)}</Text>{s.name.slice(end)}</>}
                  </Text>
                  <Text variant="Caption" color="fg/muted">{t('search.dishes', { count: s.n })}</Text>
                </Pressable>
              );
            })}
          </View>
        ) : showPanel ? (
          <View style={styles.section}>
            <View style={styles.head}>
              <Text variant="Title/S">{t('search.recent')}</Text>
              {recent.length ? (
                <Pressable accessibilityRole="button" onPress={() => save([])} hitSlop={space[8]}>
                  <Text variant="Body/S" color="fg/muted">{t('search.clearAll')}</Text>
                </Pressable>
              ) : null}
            </View>
            {recent.length ? recent.map((r, i) => (
              <Pressable key={r.q} accessibilityRole="button" onPress={() => run(r.q)} style={row(i === recent.length - 1)}>
                <View style={[styles.orb, { backgroundColor: color('bg/muted') }]}>
                  <Icon icon={Clock} size={18} color="fg/secondary" />
                </View>
                <Text variant="Body/L" numberOfLines={1} style={styles.flex}>{r.q}</Text>
                <Text variant="Body/S" color="fg/muted">{day(r.at)}</Text>
                <Pressable accessibilityRole="button" accessibilityLabel={t('common.clear')} hitSlop={space[8]} onPress={() => save(recent.filter((x) => x.q !== r.q))}>
                  <Icon icon={X} size={18} color="fg/muted" />
                </Pressable>
              </Pressable>
            )) : (
              <Text variant="Body/S" color="fg/muted" style={styles.none}>{t('search.noRecent')}</Text>
            )}
          </View>
        ) : dishes == null ? (
          <ActivityIndicator color={color('fg/muted')} style={styles.loading} />
        ) : dishes.length ? (
          <>
            <Text variant="Body/S Strong" color="fg/secondary" style={styles.ctx}>{t('search.results', { count: dishes.length, q: submitted })}</Text>
            <FoodGrid dishes={dishes} width={width} onOpen={(d) => router.push(`/dish/${d.id}`)} />
          </>
        ) : (
          // Same copy as 3.3 No results — mood tags instead.
          <EmptyState size="L" icon={Search} title={t('community.noResultsTitle', { q: submitted })} body={t('search.noResultsBody')}>
            <View style={styles.wrap}>
              {['cozy', 'comforting', 'spicy'].map((m) => <Chip key={m} label={`#${m}`} onPress={() => router.push(`/tag/${m}`)} />)}
            </View>
          </EmptyState>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  bar: { height: 48, marginHorizontal: space[20], borderRadius: radius.full, flexDirection: 'row', alignItems: 'center', gap: space[8], paddingHorizontal: space[12] },
  barIcon: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  section: { paddingHorizontal: space[20], paddingTop: space[20] },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingBottom: space[8] },
  row: { flexDirection: 'row', alignItems: 'center', gap: space[12], paddingVertical: space[12] },
  orb: { width: 36, height: 36, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center' },
  none: { paddingVertical: space[16] },
  ctx: { paddingHorizontal: space[20], paddingTop: space[20], paddingBottom: space[12] },
  loading: { marginTop: space[40] },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space[8] },
});
