import { Image } from 'expo-image';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { elevation, radius, space, useTheme } from '../../theme';
import { CardGlass, GlassSurface } from '../GlassSurface';
import { Text } from '../Text';
import { Avatar } from './Parts';

/** One dish on a table: photo, cook, label under the plate. */
export type PlateItem = { id: string; photo: string; label: string; cook: { id: string; name: string; avatarUrl: string | null } };

const PLATE = 95;
const RIM = 6;
const BADGE = 24;
const BADGE_RING = 2;

/**
 * Table · <day> (Figma 4.4 Community · Table 730:11437) — liquid glass card (CardGlass, 1 glass/stroke-strong rim) r24 · p16 · gap 16:
 * Header 730:11438 (p 3 6, space-between: Title/M · date pill — 0.6 fg/disabled border, p 3 8, Caption fg/secondary)
 * → 3-column grid of round plates (gap 16) → optional "See more" (Caption Strong).
 */
export function PlateTable({ title, subtitle, children, onMore, moreLabel }: {
  title: string; subtitle?: string; children: ReactNode; onMore?: () => void; moreLabel?: string;
}) {
  const { color } = useTheme();
  return (
    <View style={[styles.table, { borderColor: color('glass/stroke-strong') }]}>
      {/* Liquid glass, as the Weather Card (Figma Surface/Liquid glass card). */}
      <CardGlass radius={radius.xl - 1} />
      <View style={styles.header}>
        <Text variant="Title/M" numberOfLines={1} style={styles.title}>{title}</Text>
        {subtitle ? (
          <View style={[styles.datePill, { borderColor: color('fg/disabled') }]}>
            <Text variant="Caption" color="fg/secondary" numberOfLines={1}>{subtitle}</Text>
          </View>
        ) : null}
      </View>
      {children}
      {onMore && moreLabel ? (
        <Pressable accessibilityRole="button" onPress={onMore} hitSlop={space[8]} style={styles.more}>
          <Text variant="Caption Strong" color="fg/secondary">{moreLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

/** Plate grid — 3 per row, gap 16; cells share the row width (95 pt on a 390 screen). */
export function PlateGrid({ children }: { children: ReactNode[] }) {
  const rows: ReactNode[][] = [];
  children.forEach((c, i) => { if (i % 3 === 0) rows.push([]); rows[rows.length - 1].push(c); });
  return (
    <View style={styles.grid}>
      {rows.map((r, i) => (
        <View key={i} style={styles.row}>
          {[0, 1, 2].map((j) => <View key={j} style={styles.cell}>{r[j] ?? null}</View>)}
        </View>
      ))}
    </View>
  );
}

/**
 * Plate — round photo with a white-glass rim (6 · static/white 60 % glass + 1 glass/stroke-strong edge) + Elevation/1 Low, cook avatar 24 at the bottom-right, 1-line label.
 * `mine` = My seat · Filled 1233:11754: label "My seat" in Caption Strong fg/accent (others Caption fg/secondary).
 */
export function Plate({ item, mine, onPress, onCook }: { item: PlateItem; mine?: boolean; onPress: () => void; onCook: () => void }) {
  const { color } = useTheme();
  return (
    <View style={styles.cellInner}>
      <View style={styles.plateBox}>
        <Pressable accessibilityRole="button" accessibilityLabel={item.label} onPress={onPress}
          style={[styles.plate, elevation['Elevation/1 Low']]}>
          {/* Clipped in its own layer so the plate keeps its shadow (overflow hidden would drop it on iOS). */}
          <View pointerEvents="none" style={[styles.rim, { borderColor: color('glass/stroke-strong') }]}>
            <GlassSurface tint="static/white" glassAlpha={0.6} fallbackAlpha={0.6} blur={20} radius={PLATE / 2} />
          </View>
          <Image source={{ uri: item.photo }} style={styles.photo} contentFit="cover" contentPosition="center" transition={150} recyclingKey={item.id} />
        </Pressable>
        <View style={styles.badgeRow} pointerEvents="box-none">
          <Pressable accessibilityRole="button" accessibilityLabel={item.cook.name} onPress={onCook} hitSlop={space[6]}
            style={[styles.badge, { borderColor: color('bg/default'), backgroundColor: color('bg/default') }]}>
            <Avatar url={item.cook.avatarUrl} name={item.cook.name} size={BADGE} />
          </Pressable>
        </View>
      </View>
      <Text variant={mine ? 'Caption Strong' : 'Caption'} color={mine ? 'fg/accent' : 'fg/secondary'} numberOfLines={1} style={styles.label}>{item.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  table: { borderRadius: radius.xl, borderWidth: 1, overflow: 'hidden', padding: space[16], gap: space[16] },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space[8], paddingHorizontal: space[6], paddingVertical: 3 },
  title: { flexShrink: 1 },
  datePill: { borderWidth: 0.6, borderRadius: radius.full, paddingHorizontal: space[8], paddingVertical: 3 },
  more: { alignSelf: 'center' },
  grid: { gap: space[16] },
  row: { flexDirection: 'row', gap: space[16] },
  cell: { flex: 1 },
  cellInner: { alignItems: 'center', gap: space[8] },
  plateBox: { width: '100%', maxWidth: PLATE, aspectRatio: 1 },
  plate: { flex: 1, borderRadius: radius.full, padding: RIM },
  rim: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, borderRadius: radius.full, borderWidth: 1, overflow: 'hidden' },
  photo: { flex: 1, borderRadius: radius.full },
  // Avatar pinned to the plate's bottom-right.
  badgeRow: {
    position: 'absolute', left: -BADGE_RING, right: -BADGE_RING, bottom: -BADGE_RING,
    flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', gap: space[2],
  },
  badge: { borderWidth: BADGE_RING, borderRadius: radius.full, overflow: 'hidden' },
  label: { alignSelf: 'stretch', textAlign: 'center' },
});
