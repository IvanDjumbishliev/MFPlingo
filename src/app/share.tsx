import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
  type ViewInstance,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProfileSheet } from '../components/ProfileSheet';
import { StoryCanvas } from '../components/story/StoryCanvas';
import { Button } from '../components/ui/Button';
import { captureStory } from '../lib/capture';
import { fromDayKey, longDate } from '../lib/date';
import { saveStoryToLibrary } from '../lib/media';
import { orderPhotos } from '../lib/order';
import {
  isInstagramAvailable,
  shareFallback,
  shareToInstagramStories,
} from '../lib/share';
import { styleById } from '../lib/styles';
import type { Photo, StoryData } from '../types';
import { primaryDay, useAppStore } from '../store';
import { colors, fonts, radius } from '../theme';

type Busy = 'instagram' | 'save' | 'more' | null;

const shortError = (error: unknown, fallback: string) =>
  error instanceof Error && error.message ? error.message : fallback;

export default function ShareScreen() {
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
  const setCaption = useAppStore((state) => state.setCaption);

  const shotRef = useRef<ViewInstance>(null);
  const [busy, setBusy] = useState<Busy>(null);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [readyKey, setReadyKey] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const photos = useMemo<Photo[]>(() => {
    const byId = new Map(dayPhotos.map((photo) => [photo.id, photo]));
    const chosen = selectedIds
      .map((id) => byId.get(id))
      .filter((photo): photo is Photo => Boolean(photo));
    return orderPhotos(chosen, seed);
  }, [dayPhotos, selectedIds, seed]);

  const photoKey = useMemo(() => photos.map((photo) => photo.id).join('|'), [photos]);

  const date = useMemo(() => fromDayKey(primaryDay(selectedDays)), [selectedDays]);

  const data: StoryData = useMemo(
    () => ({ photos, days: selectedDays, date, caption, handle, showHandle, seed }),
    [photos, selectedDays, date, caption, handle, showHandle, seed],
  );

  const style = styleById(styleId);
  const previewWidth = Math.min(320, width - 56);
  const previewHeight = (previewWidth * 16) / 9;
  const imagesReady = readyKey === photoKey;

  useEffect(() => {
    let active = true;
    Promise.all(photos.map((photo) => Image.prefetch(photo.uri, 'memory-disk')))
      .catch(() => {})
      .finally(() => {
        if (active) setReadyKey(photoKey);
      });
    return () => {
      active = false;
    };
  }, [photos, photoKey]);

  const withCapture = async (kind: Exclude<Busy, null>, run: (uri: string) => Promise<void>) => {
    if (busy) return;
    setBusy(kind);
    setError(null);
    setMessage(null);
    try {
      const uri = await captureStory(shotRef);
      await run(uri);
    } catch (captureError) {
      setError(shortError(captureError, 'Something went wrong while preparing your story.'));
    } finally {
      setBusy(null);
    }
  };

  const sendToInstagram = () =>
    withCapture('instagram', async (uri) => {
      const available = await isInstagramAvailable();
      if (!available) {
        setError(
          'Instagram is not installed on this device. Save the design instead, then share it from your gallery.',
        );
        return;
      }
      await shareToInstagramStories(uri);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setMessage('Instagram is opening with your story attached. Tap Your Story to publish it.');
    });

  const saveToLibrary = () =>
    withCapture('save', async (uri) => {
      await saveStoryToLibrary(uri);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setMessage('Saved to your photo library.');
    });

  const shareSomewhereElse = () =>
    withCapture('more', async (uri) => {
      await shareFallback(uri);
    });

  if (photos.length === 0) {
    return (
      <View style={styles.root}>
        <SafeAreaView edges={['top']} style={styles.safeTop}>
          <View style={styles.header}>
            <Pressable onPress={() => router.back()} hitSlop={10} style={styles.headerButton}>
              <Ionicons name="chevron-down" size={20} color={colors.ink} />
            </Pressable>
            <Text style={styles.headerTitle}>Share your story</Text>
            <View style={styles.headerButton} />
          </View>
        </SafeAreaView>
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Nothing to share yet</Text>
          <Text style={styles.emptyBody}>Pick a day and a few photos, then come back.</Text>
          <Button label="Go back" onPress={() => router.back()} />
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
            accessibilityLabel="Close"
          >
            <Ionicons name="chevron-down" size={20} color={colors.ink} />
          </Pressable>
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Share your story</Text>
            <Text style={styles.headerSub}>
              {style.name} · {longDate(date)}
              {selectedDays.length > 1 ? ` · ${selectedDays.length} days` : ''}
            </Text>
          </View>
          <Pressable
            onPress={() => setProfileOpen(true)}
            hitSlop={10}
            style={styles.headerButton}
            accessibilityRole="button"
            accessibilityLabel="Edit your signature"
          >
            <Ionicons name="person-outline" size={18} color={colors.ink} />
          </Pressable>
        </View>
      </SafeAreaView>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View
            style={[
              styles.previewWrap,
              { width: previewWidth, height: previewHeight },
            ]}
          >
            {/* Full-size capture surface. The visible copy is scaled to the screen. */}
            <View
              ref={shotRef}
              collapsable={false}
              style={styles.captureSurface}
            >
              <StoryCanvas data={data} styleId={styleId} variant={variant} width={360} />
            </View>
            <View style={[styles.visibleSurface, { width: previewWidth, height: previewHeight }]}>
              <StoryCanvas data={data} styleId={styleId} variant={variant} width={previewWidth} />
            </View>
          </View>

          <Text style={styles.previewNote}>Exactly what Instagram will receive.</Text>

          <View style={styles.captionCard}>
            <Text style={styles.captionLabel}>A NOTE ON THE STORY</Text>
            <TextInput
              value={caption}
              onChangeText={setCaption}
              placeholder="Leave blank for a ready-made line"
              placeholderTextColor={colors.lineDark}
              style={styles.captionInput}
              multiline
              maxLength={120}
              textAlignVertical="top"
            />
            <Text style={styles.counter}>{caption.length}/120</Text>
          </View>

          <Pressable
            onPress={() => setProfileOpen(true)}
            style={({ pressed }) => [styles.signatureRow, { opacity: pressed ? 0.7 : 1 }]}
            accessibilityRole="button"
            accessibilityLabel="Edit your signature"
          >
            <View style={styles.signatureText}>
              <Text style={styles.signatureLabel}>SIGN IT</Text>
              <Text style={styles.signatureValue}>
                {showHandle && handle.trim() ? `@${handle.replace(/^@+/, '')}` : 'No signature'}
              </Text>
            </View>
            <Text style={styles.signatureEdit}>Edit</Text>
          </Pressable>

          {message ? (
            <View style={styles.messageBanner}>
              <Ionicons name="checkmark-circle" size={16} color={colors.forest} />
              <Text style={styles.messageText}>{message}</Text>
            </View>
          ) : null}
          {error ? (
            <View style={styles.errorBanner}>
              <Ionicons name="alert-circle" size={16} color={colors.danger} />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}
        </ScrollView>

        <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
          <Button
            label={busy === 'instagram' ? 'Opening Instagram…' : 'Add to Instagram Story'}
            icon="logo-instagram"
            loading={busy === 'instagram'}
            disabled={!imagesReady || busy !== null}
            onPress={sendToInstagram}
          />
          <View style={styles.secondaryRow}>
            <Button
              label="Save image"
              icon="download-outline"
              variant="secondary"
              compact
              loading={busy === 'save'}
              disabled={!imagesReady || busy !== null}
              onPress={saveToLibrary}
              style={styles.secondaryButton}
            />
            <Button
              label="More"
              icon="share-outline"
              variant="secondary"
              compact
              loading={busy === 'more'}
              disabled={!imagesReady || busy !== null}
              onPress={shareSomewhereElse}
              style={styles.secondaryButton}
            />
          </View>
          <Text style={styles.footnote}>
            Instagram opens with the image ready. Meta does not let apps post or save a draft for
            you, so you finish with one tap in the composer.
          </Text>
        </View>
      </KeyboardAvoidingView>

      <ProfileSheet visible={profileOpen} onClose={() => setProfileOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  flex: {
    flex: 1,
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
  },
  headerSub: {
    fontFamily: fonts.serifItalic,
    fontSize: 12.5,
    color: colors.muted,
    marginTop: 1,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 20,
    alignItems: 'center',
  },
  previewWrap: {
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: colors.card,
  },
  captureSurface: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 360,
    height: 640,
  },
  visibleSurface: {
    position: 'absolute',
    left: 0,
    top: 0,
    overflow: 'hidden',
  },
  previewNote: {
    fontFamily: fonts.mono,
    fontSize: 8,
    letterSpacing: 1.2,
    color: colors.muted,
    textTransform: 'uppercase',
    marginTop: 10,
    marginBottom: 16,
  },
  captionCard: {
    width: '100%',
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: 15,
    paddingTop: 12,
    paddingBottom: 10,
    marginBottom: 10,
  },
  captionLabel: {
    fontFamily: fonts.mono,
    fontSize: 7.5,
    letterSpacing: 1.4,
    color: colors.muted,
    marginBottom: 5,
  },
  captionInput: {
    minHeight: 44,
    fontFamily: fonts.serifItalic,
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
    padding: 0,
  },
  counter: {
    fontFamily: fonts.mono,
    fontSize: 8,
    color: colors.lineDark,
    textAlign: 'right',
    marginTop: 2,
  },
  signatureRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 12,
  },
  signatureText: {
    flex: 1,
  },
  signatureLabel: {
    fontFamily: fonts.mono,
    fontSize: 7.5,
    letterSpacing: 1.4,
    color: colors.muted,
  },
  signatureValue: {
    fontFamily: fonts.serifSemi,
    fontSize: 16,
    color: colors.ink,
    marginTop: 2,
  },
  signatureEdit: {
    fontFamily: fonts.sansSemi,
    fontSize: 12,
    color: colors.accent,
  },
  messageBanner: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: colors.forestSoft,
    borderRadius: radius.sm,
    padding: 12,
    marginBottom: 10,
  },
  messageText: {
    flex: 1,
    fontFamily: fonts.sans,
    fontSize: 11.5,
    lineHeight: 16,
    color: colors.forest,
  },
  errorBanner: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: '#F7E3DD',
    borderRadius: radius.sm,
    padding: 12,
    marginBottom: 10,
  },
  errorText: {
    flex: 1,
    fontFamily: fonts.sans,
    fontSize: 11.5,
    lineHeight: 16,
    color: colors.danger,
  },
  footer: {
    paddingHorizontal: 22,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: colors.bg,
  },
  secondaryRow: {
    flexDirection: 'row',
    gap: 9,
    marginTop: 9,
  },
  secondaryButton: {
    flex: 1,
  },
  footnote: {
    fontFamily: fonts.sans,
    fontSize: 9.5,
    lineHeight: 13.5,
    color: colors.muted,
    textAlign: 'center',
    marginTop: 9,
    paddingHorizontal: 6,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    gap: 6,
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
    marginBottom: 12,
  },
});
