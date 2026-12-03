import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useRef } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type ScrollViewInstance,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { StoryCanvas } from '../components/story/StoryCanvas';
import { Button } from '../components/ui/Button';
import { fromDayKey, longDate } from '../lib/date';
import { orderPhotos } from '../lib/order';
import { designsForStyle, STYLES, styleById } from '../lib/styles';
import type { Photo, StoryData } from '../types';
import { primaryDay, useAppStore } from '../store';
import { colors, fonts, radius } from '../theme';

export default function DesignsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const dayPhotos = useAppStore((state) => state.dayPhotos);
  const selectedIds = useAppStore((state) => state.selectedIds);
  const selectedDays = useAppStore((state) => state.selectedDays);
  const styleId = useAppStore((state) => state.styleId);
  const variant = useAppStore((state) => state.variant);
  const caption = useAppStore((state) => state.caption);
  const handle = useAppStore((state) => state.handle);
  const showHandle = useAppStore((state) => state.showHandle);
  const seed = useAppStore((state) => state.seed);
  const setStyle = useAppStore((state) => state.setStyle);
  const setVariant = useAppStore((state) => state.setVariant);
  const shuffle = useAppStore((state) => state.shuffle);

  const carousel = useRef<ScrollViewInstance>(null);
  const previousStyle = useRef(styleId);

  const photos = useMemo<Photo[]>(() => {
    const byId = new Map(dayPhotos.map((photo) => [photo.id, photo]));
    const chosen = selectedIds
      .map((id) => byId.get(id))
      .filter((photo): photo is Photo => Boolean(photo));
    return orderPhotos(chosen, seed);
  }, [dayPhotos, selectedIds, seed]);

  const designs = useMemo(() => designsForStyle(styleId), [styleId]);
  const page = Math.max(0, Math.min(variant, designs.length - 1));
  const active = designs[page];
  const style = styleById(styleId);
  const date = useMemo(() => fromDayKey(primaryDay(selectedDays)), [selectedDays]);

  const data: StoryData = useMemo(
    () => ({ photos, days: selectedDays, date, caption, handle, showHandle, seed }),
    [photos, selectedDays, date, caption, handle, showHandle, seed],
  );

  const pageWidth = width;
  const previewWidth = Math.min(width - 84, 316);

  useEffect(() => {
    if (previousStyle.current === styleId) return;
    previousStyle.current = styleId;
    carousel.current?.scrollTo({ x: 0, animated: false });
  }, [styleId]);

  const onScrollEnd = (offsetX: number) => {
    const next = Math.max(0, Math.min(designs.length - 1, Math.round(offsetX / pageWidth)));
    setVariant(next);
  };

  if (photos.length === 0) {
    return (
      <View style={styles.root}>
        <SafeAreaView edges={['top']} style={styles.safeTop}>
          <View style={styles.header}>
            <Pressable onPress={() => router.back()} hitSlop={10} style={styles.headerButton}>
              <Ionicons name="chevron-back" size={20} color={colors.ink} />
            </Pressable>
            <Text style={styles.headerTitle}>Your designs</Text>
            <View style={styles.headerButton} />
          </View>
        </SafeAreaView>
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons name="images-outline" size={30} color={colors.muted} />
          </View>
          <Text style={styles.emptyTitle}>No photos selected</Text>
          <Text style={styles.emptyBody}>
            Head back, pick a day, and choose a few frames to turn into a story.
          </Text>
          <Button label="Pick a day" icon="calendar-outline" onPress={() => router.back()} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <SafeAreaView edges={['top']} style={styles.safeTop}>
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            hitSlop={10}
            style={styles.headerButton}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={20} color={colors.ink} />
          </Pressable>
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Your designs</Text>
            <Text style={styles.headerSub}>
              {longDate(date)}
              {selectedDays.length > 1 ? ` · ${selectedDays.length} days` : ''}
            </Text>
          </View>
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
              shuffle();
            }}
            hitSlop={10}
            style={styles.headerButton}
            accessibilityRole="button"
            accessibilityLabel="Shuffle photo order"
          >
            <Ionicons name="shuffle" size={18} color={colors.ink} />
          </Pressable>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: 24 }]}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.styleChips}
        >
          {STYLES.map((item) => {
            const activeStyle = item.id === styleId;
            return (
              <Pressable
                key={item.id}
                onPress={() => setStyle(item.id)}
                style={[styles.styleChip, activeStyle && styles.styleChipActive]}
                accessibilityRole="button"
                accessibilityState={{ selected: activeStyle }}
              >
                <View style={[styles.styleDot, { backgroundColor: item.palette[2] }]} />
                <Text style={[styles.styleChipText, activeStyle && styles.styleChipTextActive]}>
                  {item.name}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.carouselHeader}>
          <View>
            <Text style={styles.carouselKicker}>DESIGN {String(page + 1).padStart(2, '0')} / 03</Text>
            <Text style={styles.carouselTitle}>{active.name}</Text>
          </View>
          <Text style={styles.carouselStyle}>{style.name}</Text>
        </View>

        <ScrollView
          ref={carousel}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          contentOffset={{ x: page * pageWidth, y: 0 }}
          onMomentumScrollEnd={(event) => onScrollEnd(event.nativeEvent.contentOffset.x)}
          style={styles.carousel}
        >
          {designs.map((design) => (
            <View key={design.id} style={[styles.page, { width: pageWidth }]}>
              <View style={[styles.posterWrap, { width: previewWidth }]}>
                <StoryCanvas
                  data={data}
                  styleId={design.styleId}
                  variant={design.variant}
                  width={previewWidth}
                />
              </View>
            </View>
          ))}
        </ScrollView>

        <View style={styles.dots}>
          {designs.map((design, index) => (
            <View key={design.id} style={[styles.dot, index === page && styles.dotActive]} />
          ))}
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="sparkles-outline" size={16} color={colors.accent} />
          <Text style={styles.infoText}>
            Swipe for three layouts. Shuffle to reuse the same photos in a different order.
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) }]}>
        <Button
          label="Use this design"
          iconRight="arrow-forward"
          onPress={() => {
            setVariant(page);
            router.push('/share');
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  safeTop: {
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 6,
    paddingBottom: 10,
    gap: 8,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: fonts.sansSemi,
    fontSize: 14,
    color: colors.ink,
    letterSpacing: -0.1,
  },
  headerSub: {
    fontFamily: fonts.serifItalic,
    fontSize: 12.5,
    color: colors.muted,
    marginTop: 1,
  },
  content: {
    paddingTop: 6,
  },
  styleChips: {
    gap: 8,
    paddingHorizontal: 22,
    paddingBottom: 4,
  },
  styleChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.paper,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  styleChipActive: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  styleDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  styleChipText: {
    fontFamily: fonts.sansMedium,
    fontSize: 11.5,
    color: colors.inkSoft,
  },
  styleChipTextActive: {
    color: colors.paper,
  },
  carouselHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginTop: 16,
    marginBottom: 12,
  },
  carouselKicker: {
    fontFamily: fonts.mono,
    fontSize: 7.5,
    letterSpacing: 1.8,
    color: colors.accent,
    marginBottom: 3,
  },
  carouselTitle: {
    fontFamily: fonts.serifSemi,
    fontSize: 24,
    letterSpacing: -0.5,
    color: colors.ink,
  },
  carouselStyle: {
    fontFamily: fonts.sans,
    fontSize: 11,
    color: colors.muted,
    paddingBottom: 3,
  },
  carousel: {
    flexGrow: 0,
  },
  page: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  posterWrap: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.card,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 14,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.lineDark,
  },
  dotActive: {
    width: 20,
    backgroundColor: colors.ink,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginHorizontal: 24,
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  infoText: {
    flex: 1,
    fontFamily: fonts.sans,
    fontSize: 11.5,
    lineHeight: 16,
    color: colors.muted,
  },
  footer: {
    paddingHorizontal: 22,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: colors.bg,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    gap: 6,
  },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  emptyTitle: {
    fontFamily: fonts.serifSemi,
    fontSize: 24,
    color: colors.ink,
  },
  emptyBody: {
    fontFamily: fonts.sans,
    fontSize: 13,
    lineHeight: 19,
    color: colors.muted,
    textAlign: 'center',
    marginBottom: 14,
  },
});
