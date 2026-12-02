import { StyleSheet, Text, View } from 'react-native';

import type { StoryData } from '../../types';
import { colors, fonts, shadow } from '../../theme';
import {
  fullYear,
  numericDate,
  shortMonth,
  signature,
  storyCaption,
  weekday,
} from '../../lib/copy';
import { Grain, Sparkle, StoryPhoto } from './StoryBits';

type Props = {
  data: StoryData;
  variant: number;
};

const BG = '#F6F0E4';

function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.masthead}>THAT DAY</Text>
      <View style={styles.headerLine} />
      <Text style={styles.issue}>VOL. 01</Text>
    </View>
  );
}

function Footer({ data, accent = false }: { data: StoryData; accent?: boolean }) {
  return (
    <View style={styles.footer}>
      <Text style={[styles.footerText, accent && { color: colors.accent }]}>
        {data.showHandle && signature(data.handle) ? signature(data.handle) : 'THAT DAY'}
      </Text>
      <Text style={styles.footerText}>MADE FROM YOUR CAMERA ROLL</Text>
    </View>
  );
}

export function EditorialDesign({ data, variant }: Props) {
  const photos = data.photos;
  const caption = storyCaption(data.date, data.caption);

  if (variant === 1) {
    const cells = photos.slice(0, 4);
    return (
      <View style={[styles.canvas, { backgroundColor: BG }]}>
        <Grain opacity={0.3} />
        <View style={styles.mosaicTop}>
          <View>
            <Text style={styles.kicker}>A DAY IN</Text>
            <Text style={styles.mosaicTitle}>frames</Text>
          </View>
          <View style={styles.yearCircle}>
            <Text style={styles.yearCircleText}>{fullYear(data.date)}</Text>
          </View>
        </View>
        <View style={styles.mosaicGrid}>
          {[0, 1, 2, 3].map((index) => {
            const rotations = ['-1.8deg', '1.4deg', '1.1deg', '-1.3deg'];
            return (
              <View
                key={index}
                style={[
                  styles.mosaicFrame,
                  {
                    transform: [{ rotate: rotations[index] }],
                  },
                ]}
              >
                <StoryPhoto photo={cells[index]} style={styles.mosaicPhoto} />
                <View style={styles.mosaicCaptionRow}>
                  <Text style={styles.mosaicNumber}>0{index + 1}</Text>
                  <Text style={styles.mosaicCaption}>
                    {index === 0 ? shortMonth(data.date) : index === 1 ? 'DETAIL' : index === 2 ? 'LIGHT' : 'LATER'}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
        <View style={styles.mosaicBottom}>
          <View style={styles.dateBlock}>
            <Text style={styles.dateBlockDate}>{numericDate(data.date)}</Text>
            <Text style={styles.dateBlockLabel}>ONE DAY, FOUR FRAMES</Text>
          </View>
          <Text numberOfLines={2} style={styles.mosaicQuote}>
            {caption}
          </Text>
        </View>
        <Footer data={data} />
      </View>
    );
  }

  if (variant === 2) {
    return (
      <View style={[styles.canvas, { backgroundColor: BG }]}>
        <Grain opacity={0.28} />
        <Header />
        <Text style={styles.letterKicker}>NOTES FROM</Text>
        <View style={styles.letterDateRow}>
          <Text style={styles.letterMonth}>{shortMonth(data.date)}</Text>
          <Text style={styles.letterDay}>{data.date.getDate()}</Text>
          <View style={styles.letterDateMeta}>
            <Text style={styles.letterYear}>{fullYear(data.date)}</Text>
            <View style={styles.letterRule} />
            <Text style={styles.letterWeekday}>{weekday(data.date).slice(0, 3)}</Text>
          </View>
        </View>

        <View style={styles.letterPair}>
          <View style={[styles.letterPhotoFrame, { transform: [{ rotate: '-2deg' }] }]}>
            <StoryPhoto photo={photos[0]} style={styles.letterPhotoSmall} />
          </View>
          <View style={[styles.letterPhotoFrame, { transform: [{ rotate: '1.8deg' }], marginTop: 22 }]}>
            <StoryPhoto photo={photos[1] ?? photos[0]} style={styles.letterPhotoSmall} />
          </View>
        </View>

        <View style={styles.letterPaper}>
          <View style={styles.letterStamp}>
            <Text style={styles.letterStampText}>a day</Text>
            <Text style={styles.letterStampSub}>to keep</Text>
          </View>
          <Text numberOfLines={5} style={styles.letterText}>
            {caption}
          </Text>
          <Text style={styles.letterSignature}>
            {data.showHandle && signature(data.handle) ? signature(data.handle) : 'with love'}
          </Text>
        </View>

        <View style={[styles.letterHeroFrame, { transform: [{ rotate: '1deg' }] }]}>
          <StoryPhoto photo={photos[2] ?? photos[0]} style={styles.letterHero} />
        </View>
        <Sparkle size={20} style={styles.letterSparkle} />
        <Footer data={data} />
      </View>
    );
  }

  return (
    <View style={[styles.canvas, { backgroundColor: BG }]}>
      <Grain opacity={0.32} />
      <Header />
      <Text style={styles.coverMonth}>{shortMonth(data.date)}</Text>
      <View style={styles.coverDateRow}>
        <Text style={styles.coverDay}>{data.date.getDate()}</Text>
        <View style={styles.coverMeta}>
          <Text style={styles.coverYear}>{fullYear(data.date)}</Text>
          <View style={styles.coverMetaRule} />
          <Text style={styles.coverWeekday}>{weekday(data.date)}</Text>
        </View>
      </View>
      <Text style={styles.coverSub}>a day worth keeping</Text>

      <View style={[styles.heroFrame, { transform: [{ rotate: '-1.2deg' }] }]}>
        <StoryPhoto photo={photos[0]} style={styles.heroPhoto} contentPosition="center" />
        <View style={styles.heroTape}>
          <Text style={styles.heroTapeText}>KEEP THIS ONE</Text>
        </View>
      </View>

      <View style={styles.coverQuoteRow}>
        <View style={styles.quoteMarkBox}>
          <Text style={styles.quoteMark}>“</Text>
        </View>
        <Text numberOfLines={2} style={styles.coverQuote}>
          {caption}
        </Text>
      </View>

      <View style={styles.thumbRow}>
        <StoryPhoto photo={photos[1]} style={styles.thumb} />
        <StoryPhoto photo={photos[2]} style={styles.thumb} />
        <StoryPhoto photo={photos[3]} style={styles.thumb} />
        <View style={styles.thumbDate}>
          <Text style={styles.thumbDateTop}>{data.date.getDate()}</Text>
          <Text style={styles.thumbDateBottom}>{shortMonth(data.date)}</Text>
        </View>
      </View>
      <Footer data={data} accent />
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    width: 360,
    height: 640,
    overflow: 'hidden',
  },
  header: {
    position: 'absolute',
    top: 26,
    left: 26,
    right: 26,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  masthead: {
    fontFamily: fonts.sansSemi,
    fontSize: 8,
    letterSpacing: 2.6,
    color: colors.ink,
  },
  headerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.ink,
    opacity: 0.55,
  },
  issue: {
    fontFamily: fonts.mono,
    fontSize: 7,
    letterSpacing: 1,
    color: colors.inkSoft,
  },
  footer: {
    position: 'absolute',
    left: 26,
    right: 26,
    bottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(23,20,15,0.28)',
    paddingTop: 8,
  },
  footerText: {
    fontFamily: fonts.mono,
    fontSize: 6.5,
    letterSpacing: 0.9,
    color: colors.inkSoft,
  },

  // Cover
  coverMonth: {
    position: 'absolute',
    top: 64,
    left: 26,
    fontFamily: fonts.serifItalic,
    fontSize: 44,
    letterSpacing: -1.5,
    color: colors.ink,
  },
  coverDateRow: {
    position: 'absolute',
    top: 102,
    left: 26,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
  },
  coverDay: {
    fontFamily: fonts.serifBold,
    fontSize: 112,
    lineHeight: 116,
    letterSpacing: -5,
    color: colors.ink,
  },
  coverMeta: {
    paddingBottom: 17,
    gap: 5,
  },
  coverYear: {
    fontFamily: fonts.mono,
    fontSize: 11,
    letterSpacing: 1.4,
    color: colors.ink,
  },
  coverMetaRule: {
    width: 54,
    height: 1,
    backgroundColor: colors.ink,
    opacity: 0.5,
  },
  coverWeekday: {
    fontFamily: fonts.sansMedium,
    fontSize: 7,
    letterSpacing: 2,
    color: colors.inkSoft,
  },
  coverSub: {
    position: 'absolute',
    top: 214,
    left: 30,
    fontFamily: fonts.serifItalic,
    fontSize: 14,
    color: colors.accent,
  },
  heroFrame: {
    position: 'absolute',
    top: 236,
    left: 26,
    width: 308,
    height: 248,
    backgroundColor: colors.paper,
    padding: 8,
    paddingBottom: 28,
    ...shadow,
  },
  heroPhoto: {
    width: '100%',
    height: '100%',
  },
  heroTape: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    right: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroTapeText: {
    fontFamily: fonts.mono,
    fontSize: 6,
    letterSpacing: 1.2,
    color: colors.inkSoft,
  },
  coverQuoteRow: {
    position: 'absolute',
    top: 498,
    left: 26,
    right: 26,
    flexDirection: 'row',
    gap: 8,
  },
  quoteMarkBox: {
    width: 22,
  },
  quoteMark: {
    fontFamily: fonts.serifBold,
    fontSize: 28,
    lineHeight: 26,
    color: colors.accent,
  },
  coverQuote: {
    flex: 1,
    fontFamily: fonts.serifItalic,
    fontSize: 13,
    lineHeight: 18,
    color: colors.inkSoft,
  },
  thumbRow: {
    position: 'absolute',
    top: 546,
    left: 26,
    right: 26,
    height: 54,
    flexDirection: 'row',
    gap: 7,
  },
  thumb: {
    flex: 1,
    height: 54,
    borderWidth: 3,
    borderColor: colors.paper,
  },
  thumbDate: {
    width: 54,
    height: 54,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbDateTop: {
    fontFamily: fonts.serifBold,
    fontSize: 22,
    lineHeight: 24,
    color: colors.paper,
  },
  thumbDateBottom: {
    fontFamily: fonts.sansSemi,
    fontSize: 6,
    letterSpacing: 1.2,
    color: colors.paper,
  },

  // Mosaic
  mosaicTop: {
    position: 'absolute',
    top: 54,
    left: 26,
    right: 26,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  kicker: {
    fontFamily: fonts.mono,
    fontSize: 7,
    letterSpacing: 2.2,
    color: colors.inkSoft,
    marginBottom: 2,
  },
  mosaicTitle: {
    fontFamily: fonts.serifItalic,
    fontSize: 44,
    lineHeight: 46,
    color: colors.ink,
    letterSpacing: -1.5,
  },
  yearCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 1,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  yearCircleText: {
    fontFamily: fonts.mono,
    fontSize: 9,
    letterSpacing: 0.8,
    color: colors.ink,
  },
  mosaicGrid: {
    position: 'absolute',
    top: 134,
    left: 20,
    right: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  mosaicFrame: {
    width: 154,
    height: 176,
    backgroundColor: colors.paper,
    padding: 6,
    paddingBottom: 20,
    ...shadow,
  },
  mosaicPhoto: {
    width: '100%',
    height: 128,
    backgroundColor: '#DCD3C4',
  },
  mosaicCaptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 5,
  },
  mosaicNumber: {
    fontFamily: fonts.mono,
    fontSize: 6,
    color: colors.accent,
  },
  mosaicCaption: {
    fontFamily: fonts.sansMedium,
    fontSize: 5.5,
    letterSpacing: 1.1,
    color: colors.inkSoft,
  },
  mosaicBottom: {
    position: 'absolute',
    top: 522,
    left: 26,
    right: 26,
    flexDirection: 'row',
    gap: 16,
  },
  dateBlock: {
    width: 120,
  },
  dateBlockDate: {
    fontFamily: fonts.serifBold,
    fontSize: 24,
    color: colors.accent,
    letterSpacing: -0.5,
  },
  dateBlockLabel: {
    fontFamily: fonts.mono,
    fontSize: 5.5,
    letterSpacing: 1.1,
    color: colors.inkSoft,
    marginTop: 3,
  },
  mosaicQuote: {
    flex: 1,
    fontFamily: fonts.serifItalic,
    fontSize: 12,
    lineHeight: 16,
    color: colors.inkSoft,
  },

  // Letter
  letterKicker: {
    position: 'absolute',
    top: 56,
    left: 28,
    fontFamily: fonts.mono,
    fontSize: 7,
    letterSpacing: 2.4,
    color: colors.inkSoft,
  },
  letterDateRow: {
    position: 'absolute',
    top: 70,
    left: 26,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  letterMonth: {
    fontFamily: fonts.serifItalic,
    fontSize: 34,
    color: colors.ink,
    marginBottom: 12,
  },
  letterDay: {
    fontFamily: fonts.serifBold,
    fontSize: 78,
    lineHeight: 82,
    letterSpacing: -4,
    color: colors.ink,
    marginLeft: 6,
  },
  letterDateMeta: {
    marginLeft: 10,
    paddingBottom: 14,
    gap: 4,
  },
  letterYear: {
    fontFamily: fonts.mono,
    fontSize: 9,
    color: colors.inkSoft,
  },
  letterRule: {
    width: 44,
    height: 1,
    backgroundColor: colors.ink,
    opacity: 0.5,
  },
  letterWeekday: {
    fontFamily: fonts.sansMedium,
    fontSize: 6,
    letterSpacing: 1.8,
    color: colors.inkSoft,
  },
  letterPair: {
    position: 'absolute',
    top: 168,
    left: 26,
    right: 26,
    flexDirection: 'row',
    gap: 14,
  },
  letterPhotoFrame: {
    width: 148,
    height: 116,
    backgroundColor: colors.paper,
    padding: 5,
    ...shadow,
  },
  letterPhotoSmall: {
    width: '100%',
    height: '100%',
  },
  letterPaper: {
    position: 'absolute',
    top: 288,
    left: 36,
    right: 36,
    height: 166,
    backgroundColor: '#FFF9EC',
    borderRadius: 2,
    paddingTop: 20,
    paddingHorizontal: 22,
    transform: [{ rotate: '-0.8deg' }],
    ...shadow,
  },
  letterStamp: {
    position: 'absolute',
    top: -18,
    right: 16,
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 1,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '8deg' }],
    backgroundColor: '#FFF9EC',
  },
  letterStampText: {
    fontFamily: fonts.serifItalic,
    fontSize: 14,
    color: colors.accent,
    lineHeight: 15,
  },
  letterStampSub: {
    fontFamily: fonts.sansSemi,
    fontSize: 5,
    letterSpacing: 0.8,
    color: colors.accent,
  },
  letterText: {
    fontFamily: fonts.serifItalic,
    fontSize: 16,
    lineHeight: 23,
    color: colors.ink,
  },
  letterSignature: {
    position: 'absolute',
    bottom: 14,
    right: 20,
    fontFamily: fonts.hand,
    fontSize: 24,
    color: colors.accentDark,
  },
  letterHeroFrame: {
    position: 'absolute',
    top: 462,
    left: 26,
    width: 308,
    height: 132,
    backgroundColor: colors.paper,
    padding: 5,
    ...shadow,
  },
  letterHero: {
    width: '100%',
    height: '100%',
  },
  letterSparkle: {
    position: 'absolute',
    top: 444,
    right: 22,
  },
});
