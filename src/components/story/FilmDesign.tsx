import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import type { StoryData } from '../../types';
import { colors, fonts } from '../../theme';
import {
  filmCaption,
  fullYear,
  numericDate,
  shortMonth,
  signature,
  slashDate,
} from '../../lib/copy';
import { Grain, StoryPhoto } from './StoryBits';

type Props = {
  data: StoryData;
  variant: number;
};

function TopBar({ data }: { data: StoryData }) {
  return (
    <View style={styles.topBar}>
      <Text style={styles.topBarText}>THAT DAY</Text>
      <View style={styles.topBarLine} />
      <Text style={styles.topBarText}>{fullYear(data.date)}</Text>
    </View>
  );
}

function FilmFooter({ data }: { data: StoryData }) {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>SHOT ON CAMERA ROLL</Text>
      <Text style={styles.footerText}>
        {data.showHandle && signature(data.handle) ? signature(data.handle) : '35MM / 400'}
      </Text>
    </View>
  );
}

export function FilmDesign({ data, variant }: Props) {
  const photos = data.photos;
  const caption = filmCaption(data.date, data.caption);

  if (variant === 1) {
    const frames = photos.slice(0, 3);
    return (
      <View style={[styles.canvas, styles.dark]}>
        <Grain opacity={0.55} />
        <View style={styles.strip}>
          <View style={styles.holeColumnLeft}>
            {Array.from({ length: 13 }).map((_, index) => (
              <View key={index} style={styles.hole} />
            ))}
          </View>
          <View style={styles.holeColumnRight}>
            {Array.from({ length: 13 }).map((_, index) => (
              <View key={index} style={styles.hole} />
            ))}
          </View>
          <View style={styles.stripLabelRow}>
            <Text style={styles.stripLabel}>THAT DAY</Text>
            <Text style={styles.stripLabel}>400 ISO</Text>
          </View>
          <View style={styles.stripFrames}>
            {[0, 1, 2].map((index) => (
              <View key={index} style={styles.stripFrame}>
                <StoryPhoto photo={frames[index]} style={styles.stripPhoto} />
                <View style={styles.frameNumberRow}>
                  <Text style={styles.frameNumber}>
                    {String(index + 1).padStart(2, '0')}A
                  </Text>
                  <Text style={styles.frameNumber}>● ● ●</Text>
                </View>
              </View>
            ))}
          </View>
          <View style={styles.stripDateBox}>
            <Text style={styles.stripDate}>{shortMonth(data.date)} {data.date.getDate()}</Text>
            <View style={styles.stripDateRule} />
            <Text style={styles.stripYear}>{fullYear(data.date)}</Text>
          </View>
        </View>
        <Text style={styles.stripSideText}>DEVELOPED AT HOME — NO RETAKES</Text>
        <FilmFooter data={data} />
      </View>
    );
  }

  if (variant === 2) {
    return (
      <View style={[styles.canvas, styles.dark]}>
        <StoryPhoto photo={photos[0]} style={StyleSheet.absoluteFill} />
        <LinearGradient
          colors={['rgba(18,16,13,0.12)', 'rgba(18,16,13,0.05)', 'rgba(18,16,13,0.92)']}
          locations={[0, 0.4, 1]}
          style={StyleSheet.absoluteFill}
        />
        <Grain opacity={0.6} />
        <TopBar data={data} />
        {photos[1] ? (
          <View style={styles.darkPolaroid}>
            <StoryPhoto photo={photos[1]} style={styles.darkPolaroidPhoto} />
            <Text style={styles.darkPolaroidCaption}>{numericDate(data.date)}</Text>
          </View>
        ) : null}
        <View style={styles.darkDateRow}>
          <Text style={styles.darkMonth}>{shortMonth(data.date)}</Text>
          <Text style={styles.darkDay}>{String(data.date.getDate()).padStart(2, '0')}</Text>
        </View>
        <View style={styles.darkBottom}>
          <View style={styles.amberDot} />
          <Text numberOfLines={2} style={styles.darkCaption}>
            {caption}
          </Text>
          <Text style={styles.darkMeta}>{slashDate(data.date)}</Text>
        </View>
        <FilmFooter data={data} />
      </View>
    );
  }

  const cells = photos.slice(0, 6);
  return (
    <View style={[styles.canvas, styles.dark]}>
      <Grain opacity={0.5} />
      <TopBar data={data} />
      <Text style={styles.contactKicker}>CONTACT SHEET / ROLL 01</Text>
      <View style={styles.contactTitleRow}>
        <Text style={styles.contactTitle}>
          {shortMonth(data.date)} {String(data.date.getDate()).padStart(2, '0')}
        </Text>
        <Text style={styles.contactYear}>{fullYear(data.date)}</Text>
      </View>

      <View style={styles.sheet}>
        <View style={styles.sheetGrid}>
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <View key={index} style={styles.sheetCell}>
              <View style={styles.sheetFrame}>
                {cells[index] ? (
                  <StoryPhoto photo={cells[index]} style={styles.sheetPhoto} />
                ) : (
                  <View style={styles.emptyFrame}>
                    <Text style={styles.emptyFrameText}>EMPTY</Text>
                  </View>
                )}
              </View>
              <Text style={styles.sheetNumber}>
                {String(index + 1).padStart(2, '0')}
              </Text>
            </View>
          ))}
        </View>
        <View style={styles.sheetBottomRow}>
          <Text style={styles.sheetNote}>35MM • f/2.8 • 1/250</Text>
          <Text style={styles.sheetNote}>{data.date.getFullYear()}</Text>
        </View>
      </View>

      <Text numberOfLines={2} style={styles.contactCaption}>
        {caption}
      </Text>
      <Text style={styles.contactDate}>{numericDate(data.date)}</Text>
      <FilmFooter data={data} />
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    width: 360,
    height: 640,
    overflow: 'hidden',
  },
  dark: {
    backgroundColor: colors.film,
  },
  topBar: {
    position: 'absolute',
    top: 26,
    left: 24,
    right: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  topBarText: {
    fontFamily: fonts.mono,
    fontSize: 7.5,
    letterSpacing: 2,
    color: colors.filmPaper,
  },
  topBarLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.filmPaper,
    opacity: 0.4,
  },
  footer: {
    position: 'absolute',
    left: 24,
    right: 24,
    bottom: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: 'rgba(232,225,210,0.25)',
    paddingTop: 7,
  },
  footerText: {
    fontFamily: fonts.mono,
    fontSize: 6,
    letterSpacing: 1,
    color: 'rgba(232,225,210,0.6)',
  },

  // Contact sheet
  contactKicker: {
    position: 'absolute',
    top: 62,
    left: 24,
    fontFamily: fonts.mono,
    fontSize: 6.5,
    letterSpacing: 2.4,
    color: colors.amber,
  },
  contactTitleRow: {
    position: 'absolute',
    top: 76,
    left: 24,
    right: 24,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
  },
  contactTitle: {
    fontFamily: fonts.display,
    fontSize: 57,
    lineHeight: 58,
    letterSpacing: 0.5,
    color: colors.filmPaper,
  },
  contactYear: {
    fontFamily: fonts.mono,
    fontSize: 13,
    color: colors.amber,
    paddingBottom: 8,
  },
  sheet: {
    position: 'absolute',
    top: 142,
    left: 20,
    width: 320,
    backgroundColor: '#1C1914',
    borderWidth: 1,
    borderColor: '#3B352B',
    padding: 10,
  },
  sheetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  sheetCell: {
    width: 97,
  },
  sheetFrame: {
    height: 92,
    backgroundColor: '#26221B',
    borderWidth: 1,
    borderColor: '#4A4337',
    padding: 3,
  },
  sheetPhoto: {
    width: '100%',
    height: '100%',
  },
  emptyFrame: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#3A342B',
  },
  emptyFrameText: {
    fontFamily: fonts.mono,
    fontSize: 5,
    letterSpacing: 1.6,
    color: '#5B5345',
  },
  sheetNumber: {
    fontFamily: fonts.mono,
    fontSize: 5.5,
    color: colors.amber,
    marginTop: 3,
  },
  sheetBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 7,
    borderTopWidth: 1,
    borderTopColor: '#3B352B',
    paddingTop: 5,
  },
  sheetNote: {
    fontFamily: fonts.mono,
    fontSize: 5.5,
    letterSpacing: 0.8,
    color: '#7C7261',
  },
  contactCaption: {
    position: 'absolute',
    top: 446,
    left: 24,
    right: 24,
    fontFamily: fonts.mono,
    fontSize: 10,
    lineHeight: 16,
    color: 'rgba(232,225,210,0.75)',
  },
  contactDate: {
    position: 'absolute',
    top: 504,
    left: 22,
    fontFamily: fonts.display,
    fontSize: 55,
    letterSpacing: 1,
    color: colors.amber,
  },

  // Strip
  strip: {
    position: 'absolute',
    top: 18,
    left: 42,
    width: 276,
    height: 580,
    backgroundColor: '#1B1812',
    borderWidth: 1,
    borderColor: '#332D24',
  },
  holeColumnLeft: {
    position: 'absolute',
    left: 7,
    top: 12,
    bottom: 12,
    justifyContent: 'space-between',
  },
  holeColumnRight: {
    position: 'absolute',
    right: 7,
    top: 12,
    bottom: 12,
    justifyContent: 'space-between',
  },
  hole: {
    width: 10,
    height: 16,
    borderRadius: 2,
    backgroundColor: '#0C0B09',
    borderWidth: 1,
    borderColor: '#2C2721',
  },
  stripLabelRow: {
    position: 'absolute',
    top: 12,
    left: 26,
    right: 26,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stripLabel: {
    fontFamily: fonts.mono,
    fontSize: 5.5,
    letterSpacing: 1.2,
    color: colors.amber,
  },
  stripFrames: {
    position: 'absolute',
    top: 34,
    left: 26,
    right: 26,
    gap: 10,
  },
  stripFrame: {
    backgroundColor: '#0F0D0A',
    padding: 4,
    paddingBottom: 14,
  },
  stripPhoto: {
    width: '100%',
    height: 118,
  },
  frameNumberRow: {
    position: 'absolute',
    bottom: 3,
    left: 4,
    right: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  frameNumber: {
    fontFamily: fonts.mono,
    fontSize: 4.5,
    letterSpacing: 0.6,
    color: colors.amber,
  },
  stripDateBox: {
    position: 'absolute',
    bottom: 18,
    left: 26,
    right: 26,
    alignItems: 'center',
  },
  stripDate: {
    fontFamily: fonts.display,
    fontSize: 52,
    letterSpacing: 1.5,
    color: colors.filmPaper,
    lineHeight: 54,
  },
  stripDateRule: {
    width: 120,
    height: 1,
    backgroundColor: colors.amber,
    marginVertical: 3,
  },
  stripYear: {
    fontFamily: fonts.mono,
    fontSize: 8,
    letterSpacing: 2,
    color: colors.amber,
  },
  stripSideText: {
    position: 'absolute',
    right: 8,
    top: 250,
    fontFamily: fonts.mono,
    fontSize: 5.5,
    letterSpacing: 1.2,
    color: 'rgba(232,225,210,0.35)',
    transform: [{ rotate: '90deg' }],
  },

  // After dark
  darkPolaroid: {
    position: 'absolute',
    top: 82,
    right: 20,
    width: 104,
    height: 128,
    backgroundColor: colors.filmPaper,
    padding: 5,
    paddingBottom: 18,
    transform: [{ rotate: '5deg' }],
  },
  darkPolaroidPhoto: {
    width: '100%',
    height: '100%',
  },
  darkPolaroidCaption: {
    fontFamily: fonts.mono,
    fontSize: 5,
    letterSpacing: 0.6,
    color: '#5F5748',
    marginTop: 4,
    textAlign: 'center',
  },
  darkDateRow: {
    position: 'absolute',
    bottom: 178,
    left: 20,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  darkMonth: {
    fontFamily: fonts.display,
    fontSize: 70,
    lineHeight: 72,
    letterSpacing: 1,
    color: colors.filmPaper,
    transform: [{ rotate: '-90deg' }],
    marginBottom: 62,
    marginRight: -6,
  },
  darkDay: {
    fontFamily: fonts.display,
    fontSize: 168,
    lineHeight: 156,
    letterSpacing: -2,
    color: colors.filmPaper,
  },
  darkBottom: {
    position: 'absolute',
    bottom: 54,
    left: 24,
    right: 24,
  },
  amberDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.amber,
    marginBottom: 8,
  },
  darkCaption: {
    fontFamily: fonts.mono,
    fontSize: 11,
    lineHeight: 17,
    color: colors.filmPaper,
    maxWidth: 250,
  },
  darkMeta: {
    fontFamily: fonts.mono,
    fontSize: 6.5,
    letterSpacing: 1.6,
    color: 'rgba(232,225,210,0.55)',
    marginTop: 8,
  },
});
