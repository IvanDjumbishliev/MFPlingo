import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Photo, StoryStyle } from '../types';
import { colors, fonts, radius, softShadow } from '../theme';

type Props = {
  style: StoryStyle;
  photo?: Photo;
  selected: boolean;
  onPress: () => void;
};

function MiniDesign({ style, photo }: { style: StoryStyle; photo?: Photo }) {
  const [bg, ink, accent] = style.palette;

  return (
    <View style={[styles.mini, { backgroundColor: bg }]}>
      {style.id === 'editorial' ? (
        <>
          <View style={[styles.miniRule, { backgroundColor: ink }]} />
          <View style={[styles.miniPhoto, { backgroundColor: ink }]}>
            {photo ? <Image source={{ uri: photo.uri }} style={StyleSheet.absoluteFill} contentFit="cover" /> : null}
          </View>
          <View style={[styles.miniBar, { backgroundColor: ink, width: '66%' }]} />
          <View style={[styles.miniBar, { backgroundColor: ink, width: '42%', opacity: 0.4 }]} />
          <View style={[styles.miniDot, { backgroundColor: accent }]} />
        </>
      ) : null}

      {style.id === 'film' ? (
        <>
          <View style={styles.filmStrip}>
            <View style={[styles.filmPhoto, { backgroundColor: '#2C2721' }]}>
              {photo ? <Image source={{ uri: photo.uri }} style={StyleSheet.absoluteFill} contentFit="cover" /> : null}
            </View>
            <View style={[styles.filmPhoto, { backgroundColor: '#2C2721' }]}>
              {photo ? <Image source={{ uri: photo.uri }} style={StyleSheet.absoluteFill} contentFit="cover" /> : null}
            </View>
          </View>
          <View style={styles.filmHolesLeft}>
            {[0, 1, 2, 3].map((index) => (
              <View key={index} style={styles.filmHole} />
            ))}
          </View>
          <View style={styles.filmHolesRight}>
            {[0, 1, 2, 3].map((index) => (
              <View key={index} style={styles.filmHole} />
            ))}
          </View>
          <Text style={[styles.filmDate, { color: accent }]}>12.02</Text>
        </>
      ) : null}

      {style.id === 'scrapbook' ? (
        <>
          <View style={[styles.scrapBack, { backgroundColor: accent }]} />
          <View style={[styles.scrapPhoto, { transform: [{ rotate: '-7deg' }] }]}>
            {photo ? <Image source={{ uri: photo.uri }} style={StyleSheet.absoluteFill} contentFit="cover" /> : null}
          </View>
          <View style={[styles.scrapPhotoTwo, { transform: [{ rotate: '6deg' }] }]}>
            {photo ? <Image source={{ uri: photo.uri }} style={StyleSheet.absoluteFill} contentFit="cover" /> : null}
          </View>
          <View style={[styles.scrapTape, { backgroundColor: 'rgba(255,250,236,0.7)' }]} />
          <Text style={[styles.scrapHand, { color: ink }]}>that day</Text>
        </>
      ) : null}

      {style.id === 'minimal' ? (
        <>
          <Text style={[styles.minimalDate, { color: ink }]}>02</Text>
          <View style={[styles.minimalPhoto, { backgroundColor: ink }]}>
            {photo ? <Image source={{ uri: photo.uri }} style={StyleSheet.absoluteFill} contentFit="cover" /> : null}
          </View>
          <View style={[styles.minimalLine, { backgroundColor: ink }]} />
          <View style={[styles.minimalDot, { backgroundColor: accent }]} />
        </>
      ) : null}

      {style.id === 'collage' ? (
        <>
          <View style={[styles.collageBack, { backgroundColor: accent }]} />
          <View style={[styles.collagePhotoOne, { transform: [{ rotate: '-11deg' }] }]}>
            {photo ? <Image source={{ uri: photo.uri }} style={StyleSheet.absoluteFill} contentFit="cover" /> : null}
          </View>
          <View style={[styles.collagePhotoTwo, { transform: [{ rotate: '9deg' }] }]}>
            {photo ? <Image source={{ uri: photo.uri }} style={StyleSheet.absoluteFill} contentFit="cover" /> : null}
          </View>
          <View style={styles.collageTape} />
          <Text style={[styles.collageNote, { backgroundColor: ink }]}>cut + paste</Text>
        </>
      ) : null}
    </View>
  );
}

export function StyleCard({ style, photo, selected, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={`${style.name} style`}
      onPress={() => {
        Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={({ pressed }) => [
        styles.card,
        selected && styles.cardSelected,
        { transform: [{ scale: pressed ? 0.97 : 1 }] },
      ]}
    >
      <MiniDesign style={style} photo={photo} />
      <View style={styles.info}>
        <Text style={styles.name}>{style.name}</Text>
        <Text numberOfLines={1} style={styles.tagline}>
          {style.tagline}
        </Text>
      </View>
      {selected ? (
        <View style={styles.check}>
          <Ionicons name="checkmark" size={12} color={colors.white} />
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 126,
    borderRadius: radius.md,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 7,
    gap: 8,
  },
  cardSelected: {
    borderWidth: 2,
    borderColor: colors.ink,
    padding: 6,
  },
  mini: {
    width: '100%',
    height: 116,
    borderRadius: 10,
    overflow: 'hidden',
    padding: 9,
  },
  info: {
    paddingHorizontal: 2,
    paddingBottom: 2,
  },
  name: {
    fontFamily: fonts.sansSemi,
    fontSize: 13,
    color: colors.ink,
    letterSpacing: -0.1,
  },
  tagline: {
    fontFamily: fonts.sans,
    fontSize: 9.5,
    color: colors.muted,
    marginTop: 1,
  },
  check: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.paper,
  },

  // Editorial
  miniRule: { width: 22, height: 2, opacity: 0.8, marginBottom: 5 },
  miniPhoto: { width: '100%', height: 54, marginBottom: 6, overflow: 'hidden' },
  miniBar: { height: 4, marginBottom: 4, opacity: 0.8 },
  miniDot: { position: 'absolute', right: 10, top: 12, width: 10, height: 10, borderRadius: 5 },

  // Film
  filmStrip: { alignSelf: 'center', width: 58, gap: 4, marginTop: 2 },
  filmPhoto: { width: '100%', height: 32, borderWidth: 2, borderColor: '#0C0B09' },
  filmHolesLeft: { position: 'absolute', left: 6, top: 10, gap: 8 },
  filmHolesRight: { position: 'absolute', right: 6, top: 10, gap: 8 },
  filmHole: { width: 5, height: 9, borderRadius: 1, backgroundColor: '#0C0B09' },
  filmDate: { position: 'absolute', bottom: 6, right: 7, fontFamily: fonts.mono, fontSize: 6 },

  // Scrapbook
  scrapBack: { position: 'absolute', width: 52, height: 64, borderRadius: 2, left: 34, top: 26, transform: [{ rotate: '9deg' }] },
  scrapPhoto: {
    position: 'absolute',
    left: 12,
    top: 18,
    width: 48,
    height: 58,
    backgroundColor: '#FFFBF4',
    padding: 3,
    paddingBottom: 11,
    ...softShadow,
  },
  scrapPhotoTwo: {
    position: 'absolute',
    right: 12,
    top: 38,
    width: 46,
    height: 56,
    backgroundColor: '#FFFBF4',
    padding: 3,
    paddingBottom: 10,
    ...softShadow,
  },
  scrapTape: { position: 'absolute', width: 25, height: 8, left: 24, top: 12, transform: [{ rotate: '-8deg' }] },
  scrapHand: { position: 'absolute', bottom: 5, left: 11, fontFamily: fonts.hand, fontSize: 13 },

  // Minimal
  minimalDate: { fontFamily: fonts.display, fontSize: 38, lineHeight: 38, letterSpacing: -1 },
  minimalPhoto: { width: '100%', height: 24, marginTop: 4, overflow: 'hidden' },
  minimalLine: { width: 24, height: 1, opacity: 0.4, marginTop: 5 },
  minimalDot: { position: 'absolute', right: 10, top: 10, width: 6, height: 6, borderRadius: 3 },

  // Cut & Paste
  collageBack: { position: 'absolute', width: 62, height: 72, left: 28, top: 20, transform: [{ rotate: '13deg' }] },
  collagePhotoOne: {
    position: 'absolute',
    left: 8,
    top: 14,
    width: 56,
    height: 66,
    borderWidth: 3,
    borderColor: '#FFFBF4',
    ...softShadow,
  },
  collagePhotoTwo: {
    position: 'absolute',
    right: 8,
    top: 34,
    width: 50,
    height: 58,
    borderWidth: 3,
    borderColor: '#FFFBF4',
    transform: [{ rotate: '9deg' }],
    ...softShadow,
  },
  collageTape: {
    position: 'absolute',
    width: 30,
    height: 9,
    left: 20,
    top: 9,
    transform: [{ rotate: '-13deg' }],
    backgroundColor: 'rgba(255,250,236,0.78)',
  },
  collageNote: {
    position: 'absolute',
    left: 12,
    bottom: 9,
    paddingHorizontal: 5,
    paddingVertical: 2,
    fontFamily: fonts.hand,
    fontSize: 12,
    color: '#FFFBF4',
    transform: [{ rotate: '-4deg' }],
  },
});
