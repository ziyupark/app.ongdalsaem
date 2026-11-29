import { Image } from 'expo-image';
import { MoreHorizontal } from '../icons/ongdal';
import { Bookmark, MessageCircle, Share } from '../icons/ongdal';
import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Pressable, StyleSheet, useWindowDimensions, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { radius, space, useTheme, type WeatherMood } from '../../theme';
import { AcornIcon } from '../AcornIcon';
import { Icon } from '../Icon';
import { PhotoCounter, WeatherTag } from '../PhotoTags';
import { Text } from '../Text';

type Pic = number | { uri: string };
const MEDIA_H = 402;
export type FeedPostData = {
  id: string; name: string; meta: string; avatar?: Pic;
  /** All photos, in order — more than one = swipe sideways (paging), counter "n / total". */
  photos: Pic[];
  weather: WeatherMood; tempC: number; acorns: number; comments: number; caption: string;
  /** Real posts: my current acorn / save (acorns excludes mine), so toggling stays exact. */
  given?: boolean; saved?: boolean;
  /** Opens their profile (avatar · name). */
  authorId?: string;
};

/**
 * Feed Post 119:601 (390 wide, padding-bottom 24): Header (avatar 40 · name/meta · more — only with onMore: someone else's post → report / block) → Media 350×402 radius 32, 20 in from each side
 * (photos page sideways like 7.1 · Weather Tag XL with condition top-left 18 · Photo Counter "n / total" bottom-left: left 18, bottom 16) → Actions (acorn · comment · share ··· save) → Caption.
 */
export const FeedPost = memo(function FeedPost({ post, onOpen, onAuthor, onComments, onShare, onMore, onAcorn, onSave }: {
  post: FeedPostData; onOpen?: () => void; onAuthor?: () => void; onComments?: () => void; onShare?: () => void; onMore?: () => void;
  /** Persist the toggle; reject to roll back. */
  onAcorn?: (on: boolean) => Promise<void>; onSave?: (on: boolean) => Promise<void>;
}) {
  const { color } = useTheme();
  const { t } = useTranslation();
  const [given, setGiven] = useState(!!post.given);
  const [saved, setSaved] = useState(!!post.saved);
  const [page, setPage] = useState(0);
  const { width: screenW } = useWindowDimensions();
  const mediaW = screenW - space[20] * 2;
  const total = post.photos.length;
  const onPage = (e: NativeSyntheticEvent<NativeScrollEvent>) => setPage(Math.round(e.nativeEvent.contentOffset.x / mediaW));
  const toggleGiven = () => {
    const on = !given;
    setGiven(on);
    onAcorn?.(on).catch(() => setGiven(!on));
  };
  const toggleSaved = () => {
    const on = !saved;
    setSaved(on);
    onSave?.(on).catch(() => setSaved(!on));
  };
  const acorns = post.acorns + (given ? 1 : 0);
  return (
    <View style={styles.post}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel={post.name} onPress={onAuthor} disabled={!onAuthor} style={styles.author}>
          <View style={[styles.avatar, { backgroundColor: color('bg/accent-subtle') }]}>
            {post.avatar ? (
              <Image source={post.avatar} style={StyleSheet.absoluteFill} contentFit="cover" />
            ) : (
              <Text variant="Caption Strong" color="fg/accent">{post.name.charAt(0).toUpperCase()}</Text>
            )}
          </View>
          <View style={styles.who}>
            <Text variant="Body/M Strong" numberOfLines={1}>{post.name}</Text>
            <Text variant="Caption" color="fg/muted" numberOfLines={1}>{post.meta}</Text>
          </View>
        </Pressable>
        {onMore ? (
          <Pressable accessibilityRole="button" accessibilityLabel={t('home.more')} hitSlop={space[8]} onPress={onMore}>
            <Icon icon={MoreHorizontal} size={24} color="fg/secondary" />
          </Pressable>
        ) : null}
      </View>
      <View style={styles.media}>
        {/* Horizontal paging inside the vertical feed — a tap on any photo opens the post. */}
        <FlatList
          data={post.photos}
          keyExtractor={(_, i) => String(i)}
          horizontal
          pagingEnabled
          scrollEnabled={total > 1}
          nestedScrollEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onPage}
          renderItem={({ item, index }) => (
            <Pressable accessibilityRole="imagebutton" accessibilityLabel={total > 1 ? `${post.caption} · ${t('home.photoCount', { n: index + 1, total })}` : post.caption} onPress={onOpen}>
              <Image source={item} style={{ width: mediaW, height: MEDIA_H }} contentFit="cover" transition={150} />
            </Pressable>
          )}
        />
        <View pointerEvents="none" style={styles.tagTL}>
          <WeatherTag mood={post.weather} tempC={post.tempC} condition={t(`weather.${post.weather}`)} />
        </View>
        {total > 1 ? (
          <View pointerEvents="none" style={styles.counterBL}>
            <PhotoCounter label={t('home.photoCount', { n: page + 1, total })} />
          </View>
        ) : null}
      </View>
      <View style={styles.actions}>
        <Pressable accessibilityRole="button" accessibilityLabel={t('home.acorns', { count: acorns })} accessibilityState={{ selected: given }} onPress={toggleGiven} style={styles.count}>
          <AcornIcon size={24} filled={!!given} />
          <Text variant="Body/S Strong">{String(acorns)}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={t('home.comments', { count: post.comments })} onPress={onComments} style={styles.count}>
          <Icon icon={MessageCircle} size={24} />
          <Text variant="Body/S Strong">{String(post.comments)}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={t('home.share')} onPress={onShare}>
          <Icon icon={Share} size={24} />
        </Pressable>
        <View style={styles.spacer} />
        <Pressable accessibilityRole="button" accessibilityLabel={t('home.save')} accessibilityState={{ selected: saved }} onPress={toggleSaved}>
          <Bookmark size={24} strokeWidth={1.6} absoluteStrokeWidth color={color('fg/default')} fill={saved ? color('fg/default') : 'none'} />
        </Pressable>
      </View>
      {post.caption ? (
        <View style={styles.caption}>
          <Text variant="Body/M" numberOfLines={1}>{post.caption}</Text>
        </View>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  post: { paddingBottom: 18 }, // Feed Post 119:601 — padding-bottom 18
  header: { flexDirection: 'row', alignItems: 'center', gap: space[10], paddingHorizontal: 21, paddingVertical: space[12] }, // Header 119:602 — padding 12 21
  avatar: { width: 40, height: 40, borderRadius: radius.full, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  author: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: space[10] },
  who: { flex: 1, justifyContent: 'center', gap: space[2] }, // Figma gap 1 → nearest token
  media: { height: MEDIA_H, marginHorizontal: space[20], borderRadius: radius['2xl'], overflow: 'hidden' }, // Media 119:620 — 350×402, radius 32
  // Media padding 18 18 16 18 (Figma component value)
  tagTL: { position: 'absolute', left: 18, top: 18 },
  counterBL: { position: 'absolute', left: 18, bottom: space[16] },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 18, paddingTop: space[12], paddingBottom: space[8], paddingHorizontal: 38 }, // Actions 119:623 — padding 12 38 8, gap 18
  count: { flexDirection: 'row', alignItems: 'center', gap: space[6] },
  spacer: { flex: 1 },
  caption: { paddingHorizontal: 38 }, // Caption block 119:644 — padding 0 38, Body/M 1 line
});
