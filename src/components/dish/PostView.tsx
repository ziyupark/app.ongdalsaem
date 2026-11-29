import type React from 'react';
import { Image } from 'expo-image';
import { ChevronLeft, MoreHorizontal } from '../icons/ongdal';
import { Bookmark, MessageCircle, Share } from '../icons/ongdal';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Pressable, StyleSheet, useWindowDimensions, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import Animated, { useAnimatedScrollHandler, type SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { radius, space, useTheme, type ColorToken } from '../../theme';
import { AcornIcon } from '../AcornIcon';
import { Chip } from '../Chip';
import { Icon } from '../Icon';
import { Logo } from '../Logo';
import { PhotoCounter, WeatherTag } from '../PhotoTags';
import { Text } from '../Text';
import { DishRecipe, useDishTags, type DishViewData } from './DishView';

type Props = {
  dish: DishViewData;
  given: boolean;
  saved: boolean;
  onAcorn: () => void;
  onComments: () => void;
  onShare: () => void;
  onSave: () => void;
  onMore: () => void;
  onAuthor?: () => void;
  onBack: () => void;
  onStartTimer?: (i: number) => void;
  /** Picked ingredients went into the shopping memo. */
  onAddedToShopping?: (n: number) => void;
  /** Action bar · Comments · More from — placed after the recipe (Figma 601:12935). */
  actionBar?: ReactNode;
  comments: ReactNode;
  more?: ReactNode;
  scrollToComments?: boolean;
  /** 6.4b — shown above the cook row (Inline Banner · Neutral). */
  banner?: ReactNode;
  /** 8.3 Preview top bar (back · "Preview · not shared yet"), above the cook row. */
  top?: ReactNode;
  /** Extra space under the content (8.3 fixed share bar). */
  bottomInset?: number;
  /** Vertical scroll offset, written on the UI thread — drives the weather wash behind the screen (7.1). */
  scrollY?: SharedValue<number>;
  /** Inks for the back button and cook row when they sit on the weather wash (theme/washInk). */
  topInk?: { strong: ColorToken; muted: ColorToken; secondary: ColorToken; light?: boolean };
};

// Media 601:12860 — 370×417 on a 390 frame: 10 in from each side, radius 32.
const MEDIA_HEIGHT = 402;
const MEDIA_INSET = space[20];

/**
 * 7.1 Post detail (Figma 601:12935) — Cook row → photos 350×402 r32 (Weather Tag + counter) → actions → title (Display/L) · caption
 * → tags → recipe → action bar → comments → More from.
 */
export function PostView({ dish, given, saved, onAcorn, onComments, onShare, onSave, onMore, onAuthor, onBack, onStartTimer, onAddedToShopping, actionBar, comments, more, scrollToComments, banner, top, bottomInset, scrollY, topInk }: Props) {
  const { width: screenW } = useWindowDimensions();
  const width = screenW - MEDIA_INSET * 2;
  const insets = useSafeAreaInsets();
  const { color } = useTheme();
  const { t } = useTranslation();
  const [page, setPage] = useState(0);
  const scroll = useRef<React.ComponentRef<typeof Animated.ScrollView>>(null);
  const onScroll = useAnimatedScrollHandler({ onScroll: (e) => { if (scrollY) scrollY.value = e.contentOffset.y; } });
  const commentsY = useRef(0);
  const tags = useDishTags(dish);
  const total = dish.photos.length;

  useEffect(() => {
    if (!scrollToComments) return;
    const h = setTimeout(() => scroll.current?.scrollTo({ y: Math.max(0, commentsY.current - space[20]), animated: true }), 400);
    return () => clearTimeout(h);
  }, [scrollToComments]);

  const onPage = (e: NativeSyntheticEvent<NativeScrollEvent>) => setPage(Math.round(e.nativeEvent.contentOffset.x / width));

  return (
    <Animated.ScrollView ref={scroll} onScroll={scrollY ? onScroll : undefined} scrollEventThrottle={16} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets contentContainerStyle={{ paddingTop: insets.top, paddingBottom: bottomInset ?? insets.bottom + space[24] }}>
      {top}
      {banner ? <View style={styles.banner}>{banner}</View> : null}
      {top ? null : (
        <View style={styles.topBar}>
          <Pressable accessibilityRole="button" accessibilityLabel={t('common.back')} hitSlop={space[4]} onPress={onBack} style={styles.slot}>
            <Icon icon={ChevronLeft} size={22} color={topInk?.strong} />
          </Pressable>
          <Logo lockup="Compact" tone={topInk?.light ? 'light' : 'ink'} />
          <View style={styles.slot} />
        </View>
      )}
      <View style={styles.cook}>
        <Pressable onPress={onAuthor} disabled={!onAuthor} style={[styles.avatar, { backgroundColor: color('bg/accent-subtle') }]}>
          {dish.authorAvatar ? <Image source={dish.authorAvatar} style={StyleSheet.absoluteFill} contentFit="cover" /> : (
            <Text variant="Caption Strong" color="fg/accent">{dish.authorName.slice(0, 1).toUpperCase()}</Text>
          )}
        </Pressable>
        <Pressable onPress={onAuthor} disabled={!onAuthor} style={styles.who}>
          <Text variant="Body/M Strong" color={topInk?.strong} numberOfLines={1}>{dish.authorName}</Text>
          <Text variant="Caption" color={topInk?.muted ?? 'fg/muted'} numberOfLines={1}>{dish.meta}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={t('home.more')} hitSlop={space[8]} onPress={onMore}>
          <Icon icon={MoreHorizontal} size={24} color={topInk?.strong} />
        </Pressable>
      </View>

      <View style={[styles.media, { height: MEDIA_HEIGHT }]}>
        <FlatList
          data={dish.photos}
          keyExtractor={(_, i) => String(i)}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onPage}
          renderItem={({ item }) => <Image source={item} style={{ width, height: MEDIA_HEIGHT }} contentFit="cover" transition={150} />}
        />
        {dish.mood && dish.tempC != null ? (
          <View pointerEvents="none" style={styles.tagTL}>
            <WeatherTag mood={dish.mood} tempC={dish.tempC} condition={t(`weather.${dish.mood}`)} />
          </View>
        ) : null}
        {total > 1 ? (
          <View pointerEvents="none" style={styles.counterBL}>
            <PhotoCounter label={t('home.photoCount', { n: page + 1, total })} />
          </View>
        ) : null}
      </View>

      <View style={styles.actions}>
        <Pressable accessibilityRole="button" accessibilityLabel={t('home.acorns', { count: dish.acorns })} accessibilityState={{ selected: given }} onPress={onAcorn} style={styles.count}>
          <AcornIcon size={24} filled={given} />
          <Text variant="Body/S Strong">{String(dish.acorns)}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={t('home.comments', { count: dish.comments })} onPress={() => { scroll.current?.scrollTo({ y: Math.max(0, commentsY.current - space[20]), animated: true }); onComments(); }} style={styles.count}>
          <Icon icon={MessageCircle} size={24} />
          <Text variant="Body/S Strong">{String(dish.comments)}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={t('home.share')} onPress={onShare}>
          <Icon icon={Share} size={24} />
        </Pressable>
        <View style={styles.spacer} />
        <Pressable accessibilityRole="button" accessibilityLabel={t('home.save')} accessibilityState={{ selected: saved }} onPress={onSave}>
          <Bookmark size={24} strokeWidth={1.6} absoluteStrokeWidth color={color('fg/default')} fill={saved ? color('fg/default') : 'none'} />
        </Pressable>
      </View>

      <View style={styles.meta}>
        <View style={styles.px}><Text variant="Display/L">{dish.name}</Text></View>
        {dish.caption ? <View style={styles.px}><Text variant="Body/M">{dish.caption}</Text></View> : null}
      </View>

      {tags.length ? (
        <View style={styles.tags}>
          {tags.map((g) => <Chip key={g.key} label={g.label} icon={g.icon} static />)}
        </View>
      ) : null}

      <DishRecipe dish={dish} onStartTimer={onStartTimer} onAddedToShopping={onAddedToShopping} />

      {actionBar ? <View style={styles.actionBar}>{actionBar}</View> : <View style={{ height: space[24] }} />}
      <View onLayout={(e) => { commentsY.current = e.nativeEvent.layout.y; }}>{comments}</View>
      {more}
    </Animated.ScrollView>
  );
}

const styles = StyleSheet.create({
  banner: { paddingTop: space[16], paddingHorizontal: space[20], paddingBottom: space[4] },
  // Header 1219:18732 (Feed Post 119:602) — padding 12 21, gap 10: Avatar 40 · name Body/M Strong / meta Caption · more 24.
  cook: { flexDirection: 'row', alignItems: 'center', gap: space[10], paddingHorizontal: 21, paddingVertical: space[12] },
  // TopBar Type=timer (1233:12385 in 7.1 · 1219:18314): back 40 (chevron 22) · centred Compact logo · empty 40, 52 high, px 12.
  topBar: { height: 52, paddingHorizontal: space[12], flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  slot: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 40, height: 40, borderRadius: radius.full, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  who: { flex: 1, gap: 1 }, // Who — gap 1 (Figma component value)
  media: { marginHorizontal: MEDIA_INSET, borderRadius: radius['2xl'], overflow: 'hidden' },
  // Media 119:620 — 350×402 (20 in from each side), radius 32, padding 18 18 16 18: Weather Tag top-left, counter bottom-left.
  tagTL: { position: 'absolute', left: 18, top: 18 },
  counterBL: { position: 'absolute', left: 18, bottom: space[16] },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 18, paddingTop: space[12], paddingBottom: space[8], paddingHorizontal: 38 }, // Actions 119:623 — padding 12 38 8
  count: { flexDirection: 'row', alignItems: 'center', gap: space[6] },
  spacer: { flex: 1 },
  // Feed Post padding-bottom 24 → Meta 601:12639 — title Display/L → 13 → caption Body/M fg/default (no line limit), both px 20 → 10.
  meta: { gap: 13, paddingTop: space[24], paddingBottom: space[10] },
  px: { paddingHorizontal: space[20] },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: space[8], paddingTop: space[10], paddingHorizontal: space[20], paddingBottom: space[2] },
  actionBar: { flexDirection: 'row', alignItems: 'center', gap: space[10], paddingHorizontal: space[20], paddingVertical: 28 },
});
