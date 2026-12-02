import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import type { StoryData } from '../../types';
import { colors, fonts } from '../../theme';
import {
  fullYear,
  minimalCaption,
  shortMonth,
  signature,
  slashDate,
  weekday,
} from '../../lib/copy';
import { Grain, StoryPhoto } from './StoryBits';

type Props = {
  data: StoryData;
  variant: number;
};

function MinimalTop({ data, light = false }: { data: StoryData; light?: boolean }) {
  return (
    <View style={styles.top}>
      <Text style={[styles.wordmark, light && { color: colors.paper }]}>THAT DAY</Text>
      <Text style={[styles.topHandle, light && { color: 'rgba(251,248,242,0.75)' }]}>
        {data.showHandle && signature(data.handle) ? signature(data.handle) : fullYear(data.date)}
      </Text>
    </View>
  );
}

function MinimalFooter({ data, light = false }: { data: StoryData; light?: boolean }) {
  return (
    <View style={[styles.footer, light && { borderTopColor: 'rgba(251,248,242,0.3)' }]}>
      <Text style={[styles.footerText, light && { color: 'rgba(251,248,242,0.65)' }]}>
        {slashDate(data.date)}
      </Text>
      <Text style={[styles.footerText, light && { color: 'rgba(251,248,242,0.65)' }]}>
        A STORY FROM YOUR CAMERA ROLL
      </Text>
    </View>
  );
}

export function MinimalDesign({ data, variant }: Props) {
  const photos = data.photos;
  const caption = minimalCaption(data.date, data.caption);

  if (variant === 1) {
    return (
      <View style={styles.canvas}>
        <StoryPhoto photo={photos[0]} style={StyleSheet.absoluteFill} />
        <LinearGradient
          colors={['rgba(18,16,13,0.55)', 'rgba(18,16,13,0)', 'rgba(18,16,13,0.2)']}
          locations={[0, 0.35, 1]}
          style={StyleSheet.absoluteFill}
        />
        <Grain opacity={0.35} />
        <MinimalTop data={data} light />
        <View style={styles.bleedTag}>
          <Text style={styles.bleedTagText}>{weekday(data.date).slice(0, 3)}</Text>
        </View>
        <View style={styles.bleedPanel}>
          <View style={styles.bleedDateRow}>
            <Text style={styles.bleedDay}>{String(data.date.getDate()).padStart(2, '0')}</Text>
            <View style={styles.bleedDateMeta}>
              <Text style={styles.bleedMonth}>{shortMonth(data.date)}</Text>
              <View style={styles.bleedRule} />
              <Text style={styles.bleedYear}>{fullYear(data.date)}</Text>
            </View>
          </View>
          <Text numberOfLines={2} style={styles.bleedCaption}>
            {caption}
          </Text>
        </View>
        <MinimalFooter data={data} />
      </View>
    );
  }

  if (variant === 2) {
    return (
      <View style={[styles.canvas, { backgroundColor: '#FCFAF5' }]}>
        <Grain opacity={0.22} />
        <View style={styles.quietVertical} />
        <View style={styles.quietHorizontal} />
        <Text style={[styles.quietSideDate, { transform: [{ rotate: '-90deg' }] }]}>
          {shortMonth(data.date)} {data.date.getDate()} / {fullYear(data.date)}
        </Text>
        <MinimalTop data={data} />
        <View style={styles.quietPhotoOne}>
          <StoryPhoto photo={photos[0]} style={StyleSheet.absoluteFill} />
        </View>
        <View style={styles.quietAccent} />
        <View style={styles.quietDateRow}>
          <Text style={styles.quietDay}>{String(data.date.getDate()).padStart(2, '0')}</Text>
          <View>
            <Text style={styles.quietMonth}>{shortMonth(data.date)}</Text>
            <Text style={styles.quietYear}>{fullYear(data.date)}</Text>
          </View>
        </View>
        <View style={styles.quietPhotoTwo}>
          <StoryPhoto photo={photos[1] ?? photos[0]} style={StyleSheet.absoluteFill} />
        </View>
        <Text numberOfLines={2} style={styles.quietCaption}>
          {caption}
        </Text>
        <MinimalFooter data={data} />
      </View>
    );
  }

  return (
    <View style={[styles.canvas, { backgroundColor: '#FCFAF5' }]}>
      <Grain opacity={0.22} />
      <MinimalTop data={data} />
      <Text style={styles.dateMonth}>{shortMonth(data.date)}</Text>
      <View style={styles.dateDayRow}>
        <Text style={styles.dateDay}>{String(data.date.getDate()).padStart(2, '0')}</Text>
        <View style={styles.dateDayMeta}>
          <Text style={styles.dateYear}>{fullYear(data.date)}</Text>
          <View style={styles.dateDayRule} />
          <Text style={styles.dateWeekday}>{weekday(data.date)}</Text>
        </View>
      </View>
      <View style={styles.datePhoto}>
        <StoryPhoto photo={photos[0]} style={StyleSheet.absoluteFill} />
      </View>
      <View style={styles.dateBottom}>
        <View style={styles.dateAccent} />
        <Text numberOfLines={2} style={styles.dateCaption}>
          {caption}
        </Text>
      </View>
      <MinimalFooter data={data} />
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    width: 360,
    height: 640,
    overflow: 'hidden',
  },
  top: {
    position: 'absolute',
    top: 26,
    left: 24,
    right: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  wordmark: {
    fontFamily: fonts.sansSemi,
    fontSize: 8,
    letterSpacing: 3.2,
    color: colors.ink,
  },
  topHandle: {
    fontFamily: fonts.mono,
    fontSize: 7,
    letterSpacing: 1,
    color: colors.muted,
  },
  footer: {
    position: 'absolute',
    left: 24,
    right: 24,
    bottom: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: 'rgba(23,20,15,0.14)',
    paddingTop: 7,
  },
  footerText: {
    fontFamily: fonts.mono,
    fontSize: 5.5,
    letterSpacing: 0.9,
    color: colors.muted,
  },

  // Date first
  dateMonth: {
    position: 'absolute',
    top: 56,
    left: 22,
    fontFamily: fonts.display,
    fontSize: 64,
    lineHeight: 64,
    letterSpacing: 2,
    color: colors.ink,
  },
  dateDayRow: {
    position: 'absolute',
    top: 96,
    left: 16,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  dateDay: {
    fontFamily: fonts.display,
    fontSize: 174,
    lineHeight: 168,
    letterSpacing: -3,
    color: colors.ink,
  },
  dateDayMeta: {
    paddingBottom: 28,
    paddingLeft: 10,
    gap: 4,
  },
  dateYear: {
    fontFamily: fonts.mono,
    fontSize: 11,
    letterSpacing: 1.2,
    color: colors.ink,
  },
  dateDayRule: {
    width: 58,
    height: 1,
    backgroundColor: colors.ink,
    opacity: 0.3,
  },
  dateWeekday: {
    fontFamily: fonts.sansMedium,
    fontSize: 6.5,
    letterSpacing: 2,
    color: colors.muted,
  },
  datePhoto: {
    position: 'absolute',
    top: 286,
    left: 20,
    width: 320,
    height: 266,
    backgroundColor: colors.card,
  },
  dateBottom: {
    position: 'absolute',
    top: 568,
    left: 22,
    right: 24,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
  },
  dateAccent: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.accent,
    marginTop: 4,
  },
  dateCaption: {
    flex: 1,
    fontFamily: fonts.sansMedium,
    fontSize: 10,
    lineHeight: 14,
    letterSpacing: 0.4,
    color: colors.inkSoft,
    textTransform: 'uppercase',
  },

  // Full bleed
  bleedTag: {
    position: 'absolute',
    top: 58,
    left: 24,
    borderWidth: 1,
    borderColor: 'rgba(251,248,242,0.55)',
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  bleedTagText: {
    fontFamily: fonts.mono,
    fontSize: 6.5,
    letterSpacing: 1.8,
    color: colors.paper,
  },
  bleedPanel: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 44,
    backgroundColor: '#FCFAF5',
    paddingTop: 10,
    paddingBottom: 15,
    paddingHorizontal: 18,
  },
  bleedDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bleedDay: {
    fontFamily: fonts.display,
    fontSize: 86,
    lineHeight: 82,
    letterSpacing: -1,
    color: colors.ink,
  },
  bleedDateMeta: {
    gap: 3,
  },
  bleedMonth: {
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 32,
    letterSpacing: 1.5,
    color: colors.ink,
  },
  bleedRule: {
    width: 50,
    height: 1,
    backgroundColor: colors.ink,
    opacity: 0.3,
  },
  bleedYear: {
    fontFamily: fonts.mono,
    fontSize: 7,
    letterSpacing: 1.2,
    color: colors.muted,
  },
  bleedCaption: {
    fontFamily: fonts.sans,
    fontSize: 9.5,
    lineHeight: 13,
    letterSpacing: 0.2,
    color: colors.inkSoft,
    marginTop: 2,
  },

  // Quiet grid
  quietVertical: {
    position: 'absolute',
    left: 48,
    top: 22,
    bottom: 52,
    width: 1,
    backgroundColor: 'rgba(23,20,15,0.16)',
  },
  quietHorizontal: {
    position: 'absolute',
    left: 22,
    right: 22,
    top: 52,
    height: 1,
    backgroundColor: 'rgba(23,20,15,0.16)',
  },
  quietSideDate: {
    position: 'absolute',
    left: -58,
    top: 300,
    width: 160,
    fontFamily: fonts.mono,
    fontSize: 7,
    letterSpacing: 2,
    color: colors.muted,
    textAlign: 'center',
  },
  quietPhotoOne: {
    position: 'absolute',
    top: 74,
    left: 64,
    width: 252,
    height: 204,
    backgroundColor: colors.card,
  },
  quietAccent: {
    position: 'absolute',
    top: 300,
    left: 66,
    width: 11,
    height: 11,
    backgroundColor: colors.accent,
  },
  quietDateRow: {
    position: 'absolute',
    top: 292,
    right: 24,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
  },
  quietDay: {
    fontFamily: fonts.display,
    fontSize: 94,
    lineHeight: 90,
    letterSpacing: -1,
    color: colors.ink,
  },
  quietMonth: {
    fontFamily: fonts.display,
    fontSize: 27,
    lineHeight: 27,
    letterSpacing: 1.4,
    color: colors.ink,
  },
  quietYear: {
    fontFamily: fonts.mono,
    fontSize: 7,
    letterSpacing: 1,
    color: colors.muted,
    marginTop: 2,
  },
  quietPhotoTwo: {
    position: 'absolute',
    top: 406,
    left: 92,
    width: 210,
    height: 146,
    backgroundColor: colors.card,
  },
  quietCaption: {
    position: 'absolute',
    top: 562,
    left: 64,
    right: 70,
    fontFamily: fonts.sans,
    fontSize: 9,
    lineHeight: 13,
    color: colors.inkSoft,
    textAlign: 'right',
  },
});
