import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import type { PermissionResponse } from 'expo-media-library';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  AppState,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { CalendarSheet } from '../components/CalendarSheet';
import { PhotoPickerSheet } from '../components/PhotoPickerSheet';
import { ProfileSheet } from '../components/ProfileSheet';
import { StyleCard } from '../components/StyleCard';
import { Button } from '../components/ui/Button';
import { weekday } from '../lib/copy';
import {
  dayKey,
  fromDayKey,
  longDate,
  quickDates,
  relativeDayLabel,
} from '../lib/date';
import {
  findNearestPhotoDay,
  getPhotoAccess,
  getPhotosForDays,
  manageLimitedAccess,
} from '../lib/media';
import { STYLES } from '../lib/styles';
import { primaryDay, useAppStore } from '../store';
import type { Photo } from '../types';
import { colors, fonts, radius, shadow, softShadow } from '../theme';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const selectedDays = useAppStore((state) => state.selectedDays);
  const dayPhotos = useAppStore((state) => state.dayPhotos);
  const styleId = useAppStore((state) => state.styleId);
  const handle = useAppStore((state) => state.handle);
  const selectedIds = useAppStore((state) => state.selectedIds);
  const setDays = useAppStore((state) => state.setDays);
  const setDayPhotos = useAppStore((state) => state.setDayPhotos);
  const setStyle = useAppStore((state) => state.setStyle);
  const togglePhoto = useAppStore((state) => state.togglePhoto);
  const selectAll = useAppStore((state) => state.selectAll);
  const clearPhotos = useAppStore((state) => state.clearPhotos);

  const [access, setAccess] = useState<PermissionResponse | null>(null);
  const [checking, setChecking] = useState(true);
  const [requesting, setRequesting] = useState(false);
  const [loadedDays, setLoadedDays] = useState<string | null>(null);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const bootstrapped = useRef(false);
  const dates = useMemo(() => quickDates(), []);
  const selectedPhotos = useMemo<Photo[]>(() => {
    const byId = new Map(dayPhotos.map((photo) => [photo.id, photo]));
    return selectedIds
      .map((id) => byId.get(id))
      .filter((photo): photo is Photo => Boolean(photo));
  }, [dayPhotos, selectedIds]);

  useEffect(() => {
    let active = true;
    getPhotoAccess(false)
      .then((permission) => {
        if (active) setAccess(permission);
      })
      .catch(() => {
        if (active) setPermissionError('We could not check your photo permissions.');
      })
      .finally(() => {
        if (active) setChecking(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active' || access?.granted) return;
      getPhotoAccess(false)
        .then((permission) => {
          if (permission.granted) setAccess(permission);
        })
        .catch(() => {});
    });
    return () => subscription.remove();
  }, [access?.granted]);

  const granted = access?.granted === true;
  const limited = access?.accessPrivileges === 'limited';
  const daysKey = selectedDays.join(',');
  const loadingPhotos = granted && loadedDays !== daysKey;

  useEffect(() => {
    if (!granted) return;

    let active = true;
    const days = selectedDays;

    getPhotosForDays(days)
      .then(async (photos) => {
        if (!active) return;
        setPhotoError(null);

        if (photos.length === 0 && !bootstrapped.current) {
          bootstrapped.current = true;
          const nearest = await findNearestPhotoDay(fromDayKey(primaryDay(days)));
          if (nearest && active) {
            setDays([dayKey(nearest)]);
            return;
          }
        }

        bootstrapped.current = true;
        setDayPhotos(photos);
      })
      .catch(() => {
        if (!active) return;
        setPhotoError('We could not read photos from those days. Try another date.');
        setDayPhotos([]);
      })
      .finally(() => {
        if (active) setLoadedDays(days.join(','));
      });

    return () => {
      active = false;
    };
  }, [granted, selectedDays, setDays, setDayPhotos]);

  const requestAccess = async () => {
    setRequesting(true);
    setPermissionError(null);
    try {
      const permission = await getPhotoAccess(true);
      setAccess(permission);
    } catch {
      setPermissionError('Photo access could not be requested. You can enable it in Settings.');
    } finally {
      setRequesting(false);
    }
  };

  const addLimitedPhotos = async () => {
    try {
      await manageLimitedAccess();
      const permission = await getPhotoAccess(false);
      setAccess(permission);
    } catch {
      setPermissionError('The photo picker could not be opened.');
    }
  };

  const selectedDate = fromDayKey(primaryDay(selectedDays));
  const selectedCount = selectedPhotos.length;
  const multipleDays = selectedDays.length > 1;
  const initial = handle.trim().replace(/^@+/, '').charAt(0).toUpperCase();
  const previewWidth = Math.min(width - 92, 196);

  return (
    <View style={styles.root}>
      <SafeAreaView edges={['top']} style={styles.safeTop}>
        <View style={styles.header}>
          <View style={styles.brand}>
            <Text style={styles.wordmark}>That Day</Text>
            <Text style={styles.tagline}>turn a day into a story</Text>
          </View>
          <Pressable
            onPress={() => setProfileOpen(true)}
            style={({ pressed }) => [styles.avatar, { opacity: pressed ? 0.75 : 1 }]}
            accessibilityRole="button"
            accessibilityLabel="Your profile signature"
          >
            {initial ? (
              <Text style={styles.avatarLetter}>{initial}</Text>
            ) : (
              <Ionicons name="person-outline" size={20} color={colors.inkSoft} />
            )}
            <View style={styles.avatarDot} />
          </Pressable>
        </View>
      </SafeAreaView>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: 28 }]}
        showsVerticalScrollIndicator={false}
      >
        {checking ? (
          <View style={styles.checking}>
            <ActivityIndicator color={colors.inkSoft} />
            <Text style={styles.checkingText}>Opening your camera roll…</Text>
          </View>
        ) : !granted ? (
          <LinearGradient
            colors={['#FBF5E8', '#F3E4D1']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.permissionCard}
          >
            <View style={styles.permissionIcon}>
              <Ionicons name="images-outline" size={28} color={colors.accent} />
            </View>
            <Text style={styles.permissionKicker}>STEP ONE</Text>
            <Text style={styles.permissionTitle}>Your camera roll is the story.</Text>
            <Text style={styles.permissionBody}>
              ThatDay looks through the dates in your photo library to find days worth reliving.
              Nothing is uploaded — every design is made on this phone.
            </Text>
            <Button
              label="Allow photo access"
              icon="lock-open-outline"
              loading={requesting}
              onPress={requestAccess}
            />
            {access?.canAskAgain === false ? (
              <Button
                label="Open Settings"
                variant="secondary"
                icon="settings-outline"
                onPress={() => Linking.openSettings().catch(() => {})}
                style={styles.permissionSecondary}
              />
            ) : (
              <Pressable
                onPress={addLimitedPhotos}
                style={styles.limitedLink}
                accessibilityRole="button"
              >
                <Text style={styles.limitedText}>Or choose a few photos to allow</Text>
              </Pressable>
            )}
            {permissionError ? <Text style={styles.errorText}>{permissionError}</Text> : null}
          </LinearGradient>
        ) : (
          <>
            {limited ? (
              <View style={styles.limitedBanner}>
                <Ionicons name="images-outline" size={16} color={colors.inkSoft} />
                <Text style={styles.limitedBannerText}>
                  You&apos;ve shared a few photos with ThatDay.
                </Text>
                <Pressable onPress={addLimitedPhotos} hitSlop={8}>
                  <Text style={styles.limitedBannerAction}>Add more</Text>
                </Pressable>
              </View>
            ) : null}

            <View style={styles.dateCard}>
              <View style={styles.dateCardTop}>
                <View>
                  <Text style={styles.dateKicker}>
                    {multipleDays ? `THE ${selectedDays.length} DAYS YOU PICKED` : 'THE DAY YOU PICKED'}
                  </Text>
                  <Text style={styles.dateRelative}>
                    {multipleDays
                      ? `${longDate(selectedDate)} +${selectedDays.length - 1} more`
                      : relativeDayLabel(selectedDate)}
                  </Text>
                </View>
                <Pressable
                  onPress={() => setCalendarOpen(true)}
                  style={({ pressed }) => [styles.changePill, { opacity: pressed ? 0.7 : 1 }]}
                  accessibilityRole="button"
                  accessibilityLabel="Change the selected day"
                >
                  <Ionicons name="calendar-outline" size={14} color={colors.paper} />
                  <Text style={styles.changePillText}>Change</Text>
                </Pressable>
              </View>

              <Text style={styles.dateMonth}>{longDate(selectedDate).split(' ')[0]}</Text>
              <View style={styles.dateBottomRow}>
                <Text style={styles.dateDay}>{selectedDate.getDate()}</Text>
                <View style={styles.dateMeta}>
                  <Text style={styles.dateYear}>{selectedDate.getFullYear()}</Text>
                  <View style={styles.dateRule} />
                  <Text style={styles.dateWeekday}>{weekday(selectedDate)}</Text>
                </View>
                <View style={styles.dateCountWrap}>
                  {loadingPhotos ? (
                    <ActivityIndicator size="small" color={colors.inkSoft} />
                  ) : (
                    <>
                      <Text style={styles.dateCount}>{dayPhotos.length}</Text>
                      <Text style={styles.dateCountLabel}>
                        {dayPhotos.length === 1 ? 'photo' : 'photos'}
                      </Text>
                    </>
                  )}
                </View>
              </View>

              <View style={styles.quickRow}>
                {dates.map((item) => {
                  const key = dayKey(item.date);
                  const active = selectedDays.length === 1 && key === selectedDays[0];
                  return (
                    <Pressable
                      key={item.id}
                      onPress={() => setDays([key])}
                      style={[styles.quickChip, active && styles.quickChipActive]}
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                    >
                      <Text style={[styles.quickChipText, active && styles.quickChipTextActive]}>
                        {item.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionKicker}>YOUR FRAMES</Text>
                <Text style={styles.sectionTitle}>
                  {selectedCount > 0
                    ? `${selectedCount} ${selectedCount === 1 ? 'photo' : 'photos'} from ${
                        selectedDays.length === 1 ? 'this day' : `${selectedDays.length} days`
                      }`
                    : 'Choose your photos'}
                </Text>
              </View>
              <Pressable
                onPress={() => setPickerOpen(true)}
                disabled={dayPhotos.length === 0}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Edit selected photos"
                style={dayPhotos.length === 0 && { opacity: 0.35 }}
              >
                <Text style={styles.editLink}>Edit</Text>
              </Pressable>
            </View>

            {photoError ? <Text style={styles.errorText}>{photoError}</Text> : null}

            {loadingPhotos && dayPhotos.length === 0 ? (
              <View style={styles.photoSkeletonRow}>
                {[0, 1, 2, 3].map((index) => (
                  <View key={index} style={styles.photoSkeleton} />
                ))}
              </View>
            ) : dayPhotos.length === 0 ? (
              <View style={styles.emptyPhotos}>
                <View style={styles.emptyPhotosIcon}>
                  <Ionicons name="calendar-outline" size={24} color={colors.muted} />
                </View>
                <View style={styles.emptyPhotosText}>
                  <Text style={styles.emptyPhotosTitle}>
                    No photos on {multipleDays ? 'these days' : 'this day'}
                  </Text>
                  <Text style={styles.emptyPhotosBody}>
                    Pick {multipleDays ? 'more days' : 'a day'} with photos, or one where the camera
                    roll surprises you.
                  </Text>
                </View>
                <Button
                  label="Pick a day"
                  variant="secondary"
                  compact
                  onPress={() => setCalendarOpen(true)}
                />
              </View>
            ) : (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.photoRow}
              >
                {selectedPhotos.map((photo, index) => (
                  <Pressable
                    key={photo.id}
                    onPress={() => togglePhoto(photo.id)}
                    style={styles.photoTile}
                    accessibilityRole="button"
                    accessibilityLabel={`Photo ${index + 1} of ${selectedCount}, tap to remove`}
                  >
                    <Image
                      source={{ uri: photo.uri }}
                      style={StyleSheet.absoluteFill}
                      contentFit="cover"
                      cachePolicy="memory-disk"
                    />
                    <View style={styles.photoOrder}>
                      <Text style={styles.photoOrderText}>{index + 1}</Text>
                    </View>
                  </Pressable>
                ))}
                {selectedCount < 6 ? (
                  <Pressable
                    onPress={() => setPickerOpen(true)}
                    style={({ pressed }) => [styles.addTile, { opacity: pressed ? 0.7 : 1 }]}
                    accessibilityRole="button"
                    accessibilityLabel="Add more photos"
                  >
                    <Ionicons name="add" size={24} color={colors.inkSoft} />
                    <Text style={styles.addTileText}>Add</Text>
                  </Pressable>
                ) : null}
              </ScrollView>
            )}

            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionKicker}>STORY STYLE</Text>
                <Text style={styles.sectionTitle}>Pick a look</Text>
              </View>
              <Text style={styles.styleCount}>3 designs each</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.styleRow}
            >
              {STYLES.map((style) => (
                <StyleCard
                  key={style.id}
                  style={style}
                  photo={selectedPhotos[0] ?? dayPhotos[0]}
                  selected={style.id === styleId}
                  onPress={() => setStyle(style.id)}
                />
              ))}
            </ScrollView>

            <View style={[styles.miniPreviewCard, { width: width - 44 }]}>
              <View style={styles.miniPreviewText}>
                <Text style={styles.miniPreviewKicker}>READY WHEN YOU ARE</Text>
                <Text style={styles.miniPreviewTitle}>
                  Three designs for {longDate(selectedDate)}
                </Text>
                <Text style={styles.miniPreviewBody}>
                  We&apos;ll lay out your frames in your chosen style. Pick your favourite, add a
                  note, and send it to Instagram.
                </Text>
              </View>
              <View style={[styles.miniPoster, { width: previewWidth, height: previewWidth * (16 / 9) }]}>
                <LinearGradient
                  colors={['#F0532D', '#E9A44C']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={StyleSheet.absoluteFill}
                />
                <Text style={styles.miniPosterMonth}>
                  {selectedDate.toLocaleString('en-US', { month: 'short' }).toUpperCase()}
                </Text>
                <Text style={styles.miniPosterDay}>{selectedDate.getDate()}</Text>
                <Text style={styles.miniPosterYear}>{selectedDate.getFullYear()}</Text>
                <View style={styles.miniPosterRule} />
                <Text style={styles.miniPosterFooter}>THAT DAY</Text>
              </View>
            </View>
          </>
        )}
      </ScrollView>

      {granted ? (
        <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) }]}>
          <View style={styles.footerMeta}>
            <Text style={styles.footerMetaTitle}>
              {selectedCount} {selectedCount === 1 ? 'photo' : 'photos'} · 3 designs
            </Text>
            <Text style={styles.footerMetaBody}>
              {styleId.charAt(0).toUpperCase() + styleId.slice(1)} style
            </Text>
          </View>
          <Button
            label="Make my designs"
            iconRight="arrow-forward"
            disabled={selectedCount === 0}
            onPress={() => router.push('/designs')}
            style={styles.footerButton}
          />
        </View>
      ) : null}

      <CalendarSheet
        visible={calendarOpen}
        selectedDays={selectedDays}
        onClose={() => setCalendarOpen(false)}
        onApply={setDays}
      />
      <PhotoPickerSheet
        visible={pickerOpen}
        photos={dayPhotos}
        selectedIds={selectedIds}
        onClose={() => setPickerOpen(false)}
        onToggle={togglePhoto}
        onSelectAll={selectAll}
        onClear={clearPhotos}
      />
      <ProfileSheet visible={profileOpen} onClose={() => setProfileOpen(false)} />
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
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 14,
  },
  brand: {
    flex: 1,
  },
  wordmark: {
    fontFamily: fonts.serifBold,
    fontSize: 31,
    letterSpacing: -0.9,
    color: colors.ink,
  },
  tagline: {
    fontFamily: fonts.sans,
    fontSize: 11,
    letterSpacing: 0.4,
    color: colors.muted,
    marginTop: -1,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    fontFamily: fonts.serifSemi,
    fontSize: 20,
    color: colors.ink,
  },
  avatarDot: {
    position: 'absolute',
    right: 3,
    bottom: 3,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.accent,
    borderWidth: 1.5,
    borderColor: colors.bg,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 22,
    gap: 0,
  },
  checking: {
    paddingVertical: 90,
    alignItems: 'center',
    gap: 12,
  },
  checkingText: {
    fontFamily: fonts.sans,
    fontSize: 13,
    color: colors.muted,
  },
  permissionCard: {
    marginTop: 12,
    borderRadius: radius.xl,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(23,20,15,0.06)',
  },
  permissionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.66)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  permissionKicker: {
    fontFamily: fonts.mono,
    fontSize: 8,
    letterSpacing: 2,
    color: colors.accentDark,
    marginBottom: 6,
  },
  permissionTitle: {
    fontFamily: fonts.serifSemi,
    fontSize: 30,
    lineHeight: 34,
    letterSpacing: -0.7,
    color: colors.ink,
    marginBottom: 10,
  },
  permissionBody: {
    fontFamily: fonts.sans,
    fontSize: 13.5,
    lineHeight: 20,
    color: colors.inkSoft,
    marginBottom: 20,
  },
  permissionSecondary: {
    marginTop: 10,
  },
  limitedLink: {
    alignSelf: 'center',
    paddingVertical: 12,
    marginTop: 2,
  },
  limitedText: {
    fontFamily: fonts.sansMedium,
    fontSize: 12.5,
    color: colors.inkSoft,
    textDecorationLine: 'underline',
  },
  limitedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginBottom: 12,
  },
  limitedBannerText: {
    flex: 1,
    fontFamily: fonts.sans,
    fontSize: 11.5,
    color: colors.inkSoft,
  },
  limitedBannerAction: {
    fontFamily: fonts.sansSemi,
    fontSize: 12,
    color: colors.accent,
  },
  errorText: {
    fontFamily: fonts.sans,
    fontSize: 12,
    lineHeight: 17,
    color: colors.danger,
    marginBottom: 10,
  },
  dateCard: {
    backgroundColor: colors.ink,
    borderRadius: radius.xl,
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 16,
    overflow: 'hidden',
    ...shadow,
  },
  dateCardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  dateKicker: {
    fontFamily: fonts.mono,
    fontSize: 7.5,
    letterSpacing: 1.6,
    color: 'rgba(251,248,242,0.55)',
  },
  dateRelative: {
    fontFamily: fonts.serifItalic,
    fontSize: 15,
    color: colors.accentSoft,
    marginTop: 3,
  },
  changePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(251,248,242,0.12)',
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(251,248,242,0.22)',
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  changePillText: {
    fontFamily: fonts.sansSemi,
    fontSize: 11.5,
    color: colors.paper,
  },
  dateMonth: {
    fontFamily: fonts.serifItalic,
    fontSize: 30,
    color: colors.paper,
    marginTop: 16,
  },
  dateBottomRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: -6,
  },
  dateDay: {
    fontFamily: fonts.serifBold,
    fontSize: 92,
    lineHeight: 96,
    letterSpacing: -4,
    color: colors.paper,
  },
  dateMeta: {
    paddingBottom: 16,
    paddingLeft: 12,
    gap: 4,
  },
  dateYear: {
    fontFamily: fonts.mono,
    fontSize: 11,
    letterSpacing: 1,
    color: 'rgba(251,248,242,0.8)',
  },
  dateRule: {
    width: 46,
    height: 1,
    backgroundColor: 'rgba(251,248,242,0.35)',
  },
  dateWeekday: {
    fontFamily: fonts.sans,
    fontSize: 7,
    letterSpacing: 1.8,
    color: 'rgba(251,248,242,0.6)',
  },
  dateCountWrap: {
    marginLeft: 'auto',
    alignItems: 'flex-end',
    paddingBottom: 12,
  },
  dateCount: {
    fontFamily: fonts.serifSemi,
    fontSize: 25,
    color: colors.accent,
    lineHeight: 27,
  },
  dateCountLabel: {
    fontFamily: fonts.sans,
    fontSize: 9,
    color: 'rgba(251,248,242,0.55)',
  },
  quickRow: {
    flexDirection: 'row',
    gap: 7,
    marginTop: 8,
  },
  quickChip: {
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(251,248,242,0.24)',
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  quickChipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  quickChipText: {
    fontFamily: fonts.sansMedium,
    fontSize: 10.5,
    color: 'rgba(251,248,242,0.75)',
  },
  quickChipTextActive: {
    color: colors.white,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 24,
    marginBottom: 11,
    gap: 12,
  },
  sectionKicker: {
    fontFamily: fonts.mono,
    fontSize: 7.5,
    letterSpacing: 1.8,
    color: colors.muted,
    marginBottom: 3,
  },
  sectionTitle: {
    fontFamily: fonts.serifSemi,
    fontSize: 20,
    letterSpacing: -0.4,
    color: colors.ink,
  },
  editLink: {
    fontFamily: fonts.sansSemi,
    fontSize: 12.5,
    color: colors.accent,
  },
  styleCount: {
    fontFamily: fonts.sans,
    fontSize: 11,
    color: colors.muted,
    paddingBottom: 2,
  },
  photoRow: {
    gap: 9,
    paddingRight: 6,
  },
  photoTile: {
    width: 84,
    height: 106,
    borderRadius: radius.sm,
    overflow: 'hidden',
    backgroundColor: colors.card,
    ...softShadow,
  },
  photoOrder: {
    position: 'absolute',
    top: 5,
    left: 5,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.ink,
    borderWidth: 1.5,
    borderColor: colors.paper,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoOrderText: {
    fontFamily: fonts.sansBold,
    fontSize: 9.5,
    color: colors.paper,
  },
  addTile: {
    width: 84,
    height: 106,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.lineDark,
    backgroundColor: colors.paper,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  addTileText: {
    fontFamily: fonts.sansMedium,
    fontSize: 10,
    color: colors.inkSoft,
  },
  photoSkeletonRow: {
    flexDirection: 'row',
    gap: 9,
  },
  photoSkeleton: {
    width: 84,
    height: 106,
    borderRadius: radius.sm,
    backgroundColor: colors.card,
  },
  emptyPhotos: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    padding: 14,
  },
  emptyPhotosIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyPhotosText: {
    flex: 1,
  },
  emptyPhotosTitle: {
    fontFamily: fonts.sansSemi,
    fontSize: 13.5,
    color: colors.ink,
  },
  emptyPhotosBody: {
    fontFamily: fonts.sans,
    fontSize: 11,
    lineHeight: 15.5,
    color: colors.muted,
    marginTop: 2,
  },
  styleRow: {
    gap: 10,
    paddingRight: 6,
    paddingBottom: 2,
  },
  miniPreviewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 22,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.lg,
    padding: 14,
    overflow: 'hidden',
  },
  miniPreviewText: {
    flex: 1,
  },
  miniPreviewKicker: {
    fontFamily: fonts.mono,
    fontSize: 7,
    letterSpacing: 1.4,
    color: colors.accent,
    marginBottom: 5,
  },
  miniPreviewTitle: {
    fontFamily: fonts.serifSemi,
    fontSize: 17,
    lineHeight: 21,
    letterSpacing: -0.3,
    color: colors.ink,
  },
  miniPreviewBody: {
    fontFamily: fonts.sans,
    fontSize: 11,
    lineHeight: 16,
    color: colors.muted,
    marginTop: 6,
  },
  miniPoster: {
    borderRadius: 8,
    overflow: 'hidden',
    padding: 12,
    justifyContent: 'center',
  },
  miniPosterMonth: {
    fontFamily: fonts.mono,
    fontSize: 7,
    letterSpacing: 1.6,
    color: 'rgba(255,255,255,0.85)',
  },
  miniPosterDay: {
    fontFamily: fonts.display,
    fontSize: 48,
    lineHeight: 48,
    color: colors.white,
    letterSpacing: -1,
  },
  miniPosterYear: {
    fontFamily: fonts.mono,
    fontSize: 7,
    letterSpacing: 1.2,
    color: 'rgba(255,255,255,0.8)',
  },
  miniPosterRule: {
    width: 30,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.6)',
    marginVertical: 6,
  },
  miniPosterFooter: {
    fontFamily: fonts.sansSemi,
    fontSize: 5.5,
    letterSpacing: 1.6,
    color: 'rgba(255,255,255,0.9)',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 22,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: colors.bg,
  },
  footerMeta: {
    flex: 1,
  },
  footerMetaTitle: {
    fontFamily: fonts.sansSemi,
    fontSize: 12.5,
    color: colors.ink,
  },
  footerMetaBody: {
    fontFamily: fonts.sans,
    fontSize: 10.5,
    color: colors.muted,
    marginTop: 1,
  },
  footerButton: {
    minHeight: 48,
    paddingHorizontal: 18,
  },
});
