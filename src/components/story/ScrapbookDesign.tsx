import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import type { StoryData } from '../../types';
import { colors, fonts, shadow } from '../../theme';
import { fullYear, handCaption, numericDate, shortMonth, signature, weekday } from '../../lib/copy';
import {
  ArrowDoodle,
  Grain,
  HeartDoodle,
  Sparkle,
  Squiggle,
  StarDoodle,
  StoryPhoto,
  SunDoodle,
  Tape,
} from './StoryBits';

type Props = {
  data: StoryData;
  variant: number;
};

function ScrapFooter({ data }: { data: StoryData }) {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>
        {data.showHandle && signature(data.handle) ? signature(data.handle) : 'a good day, kept'}
      </Text>
      <Text style={styles.footerText}>THAT DAY</Text>
    </View>
  );
}

function PaperDots() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {Array.from({ length: 28 }).map((_, index) => (
        <View
          key={index}
          style={{
            position: 'absolute',
            width: 3,
            height: 3,
            borderRadius: 2,
            backgroundColor: 'rgba(69, 43, 30, 0.16)',
            left: (index * 53) % 340,
            top: (index * 97) % 620,
          }}
        />
      ))}
    </View>
  );
}

export function ScrapbookDesign({ data, variant }: Props) {
  const photos = data.photos;
  const caption = handCaption(data.date, data.caption);

  if (variant === 1) {
    return (
      <View style={[styles.canvas, { backgroundColor: '#FBF4E8' }]}>
        <Grain opacity={0.28} />
        {Array.from({ length: 22 }).map((_, index) => (
          <View
            key={index}
            style={[styles.paperLine, { top: 18 + index * 28 }]}
          />
        ))}
        <Text style={styles.tapedTitle}>a day to keep</Text>
        <Text style={styles.tapedDate}>
          {weekday(data.date)} / {numericDate(data.date)}
        </Text>

        <View style={[styles.tapedPhotoOne, { transform: [{ rotate: '-3.4deg' }] }]}>
          <Tape width={62} height={18} rotate={-8} style={styles.tapeTopLeft} />
          <Tape width={52} height={16} rotate={11} style={styles.tapeBottomRight} />
          <StoryPhoto photo={photos[0]} style={styles.tapedPhotoOneImage} />
          <Text style={styles.photoNote}>the view</Text>
        </View>

        <View style={[styles.tapedPhotoTwo, { transform: [{ rotate: '4deg' }] }]}>
          <Tape width={52} height={16} rotate={7} style={styles.tapeTopRight} />
          <StoryPhoto photo={photos[1] ?? photos[0]} style={styles.tapedPhotoTwoImage} />
          <Text style={styles.photoNote}>right here</Text>
        </View>

        <View style={[styles.noteCard, { transform: [{ rotate: '-1.4deg' }] }]}>
          <View style={styles.noteHeaderRow}>
            <Text style={styles.noteHeader}>A NOTE TO SELF</Text>
            <Text style={styles.noteDate}>{shortMonth(data.date)} {data.date.getDate()}</Text>
          </View>
          <Text numberOfLines={3} style={styles.noteText}>
            {caption}
          </Text>
          <Squiggle width={100} color={colors.peachDeep} style={styles.noteSquiggle} />
        </View>

        <SunDoodle size={64} color={colors.peachDeep} style={styles.tapedSun} />
        <HeartDoodle size={34} color={colors.accent} rotate={-12} style={styles.tapedHeart} />
        <StarDoodle size={26} color={colors.inkSoft} style={styles.tapedStar} />
        <ArrowDoodle size={50} color={colors.inkSoft} rotate={22} style={styles.tapedArrow} />
        <Sparkle size={18} color={colors.accent} style={styles.tapedSparkle} />
        <ScrapFooter data={data} />
      </View>
    );
  }

  if (variant === 2) {
    return (
      <LinearGradient colors={['#F5E3D0', '#EFD3BC', '#F7E9D8']} style={styles.canvas}>
        <PaperDots />
        <Grain opacity={0.25} />
        <View style={styles.pocketPage}>
          <View style={styles.pocketHeader}>
            <Text style={styles.pocketKicker}>FIELD NOTES</Text>
            <Text style={styles.pocketDate}>{numericDate(data.date)}</Text>
          </View>
          <Text style={styles.pocketTitle}>the little things</Text>
          <Squiggle width={130} color={colors.peachDeep} style={styles.pocketSquiggle} />

          <View style={styles.pocketThumbs}>
            {[0, 1, 2].map((index) => (
              <View
                key={index}
                style={[
                  styles.pocketThumbFrame,
                  { transform: [{ rotate: `${index === 1 ? 3 : index === 0 ? -3 : 1}deg` }] },
                ]}
              >
                <StoryPhoto photo={photos[index]} style={styles.pocketThumb} />
              </View>
            ))}
          </View>

          <View style={styles.pocketWideFrame}>
            <StoryPhoto photo={photos[3] ?? photos[0]} style={styles.pocketWide} />
            <View style={styles.pocketWideTape} />
          </View>

          <View style={styles.pocketNote}>
            <Text style={styles.pocketNoteLabel}>TODAY I WANT TO REMEMBER</Text>
            <Text numberOfLines={3} style={styles.pocketNoteText}>
              {caption}
            </Text>
          </View>

          <View style={styles.pocketList}>
            {['the light', 'the company', 'the ordinary'].map((item, index) => (
              <View key={item} style={styles.pocketListItem}>
                <View style={styles.checkbox}>
                  <Text style={styles.checkboxText}>✓</Text>
                </View>
                <Text style={styles.pocketListText}>{item}</Text>
                {index === 2 ? <Text style={styles.pocketListDoodle}>~</Text> : null}
              </View>
            ))}
          </View>

          <View style={[styles.ticket, { transform: [{ rotate: '3deg' }] }]}>
            <View>
              <Text style={styles.ticketSmall}>ADMIT ONE</Text>
              <Text style={styles.ticketBig}>THAT DAY</Text>
            </View>
            <View style={styles.ticketRight}>
              <Text style={styles.ticketYear}>{fullYear(data.date)}</Text>
              <Text style={styles.ticketSmall}>NO. 001</Text>
            </View>
            <View style={styles.ticketNotchLeft} />
            <View style={styles.ticketNotchRight} />
          </View>

          <View style={styles.pocketStamp}>
            <Text style={styles.pocketStampTop}>{shortMonth(data.date)}</Text>
            <Text style={styles.pocketStampDay}>{data.date.getDate()}</Text>
          </View>
        </View>
        <ScrapFooter data={data} />
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#F8DAC6', '#F3C4A8', '#F6E3D3']} style={styles.canvas}>
      <PaperDots />
      <Grain opacity={0.3} />
      <Text style={styles.polaroidTitle}>that day</Text>
      <Text style={styles.polaroidDate}>
        {shortMonth(data.date)} {data.date.getDate()} · {fullYear(data.date)}
      </Text>

      <View style={styles.goodDaySticker}>
        <Text style={styles.goodDayText}>good{'\n'}day</Text>
        <Sparkle size={13} color={colors.accent} style={styles.goodDaySparkle} />
      </View>

      <View style={[styles.polaroidOne, { transform: [{ rotate: '-6.5deg' }] }]}>
        <Tape width={58} height={18} rotate={-7} color="rgba(255,248,235,0.66)" style={styles.polaroidTapeOne} />
        <StoryPhoto photo={photos[0]} style={styles.polaroidPhotoOne} />
        <Text style={styles.polaroidCaption}>the light</Text>
      </View>

      <View style={[styles.polaroidTwo, { transform: [{ rotate: '6deg' }] }]}>
        <Tape width={48} height={16} rotate={9} color="rgba(255,248,235,0.62)" style={styles.polaroidTapeTwo} />
        <StoryPhoto photo={photos[1] ?? photos[0]} style={styles.polaroidPhotoTwo} />
        <Text style={styles.polaroidCaption}>us, probably</Text>
      </View>

      <View style={[styles.polaroidThree, { transform: [{ rotate: '-2deg' }] }]}>
        <StoryPhoto photo={photos[2] ?? photos[0]} style={styles.polaroidPhotoThree} />
        <Text style={styles.polaroidCaptionSmall}>noted: {numericDate(data.date)}</Text>
      </View>

      <HeartDoodle size={36} color={colors.accent} rotate={-14} style={styles.polaroidHeart} />
      <ArrowDoodle size={44} color={colors.inkSoft} rotate={140} style={styles.polaroidArrow} />
      <Sparkle size={20} color={colors.ink} style={styles.polaroidSparkle} />
      <Text style={styles.polaroidAside}>little{'\n'}moments</Text>
      <ScrapFooter data={data} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  canvas: {
    width: 360,
    height: 640,
    overflow: 'hidden',
  },
  footer: {
    position: 'absolute',
    left: 24,
    right: 24,
    bottom: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: 'rgba(50,34,25,0.22)',
    paddingTop: 7,
  },
  footerText: {
    fontFamily: fonts.sansMedium,
    fontSize: 6.5,
    letterSpacing: 1.2,
    color: 'rgba(50,34,25,0.55)',
  },
  paperLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(121, 93, 66, 0.09)',
  },

  // Polaroids
  polaroidTitle: {
    position: 'absolute',
    top: 24,
    left: 22,
    fontFamily: fonts.handBold,
    fontSize: 46,
    lineHeight: 46,
    color: colors.ink,
    transform: [{ rotate: '-2deg' }],
  },
  polaroidDate: {
    position: 'absolute',
    top: 72,
    left: 25,
    fontFamily: fonts.sansMedium,
    fontSize: 7,
    letterSpacing: 1.7,
    color: 'rgba(50,34,25,0.65)',
  },
  goodDaySticker: {
    position: 'absolute',
    top: 28,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFF7E7',
    borderWidth: 1,
    borderColor: 'rgba(50,34,25,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '8deg' }],
    ...shadow,
  },
  goodDayText: {
    fontFamily: fonts.handBold,
    fontSize: 18,
    lineHeight: 17,
    color: colors.accent,
    textAlign: 'center',
  },
  goodDaySparkle: {
    position: 'absolute',
    top: 4,
    right: 4,
  },
  polaroidOne: {
    position: 'absolute',
    top: 110,
    left: 16,
    width: 156,
    height: 190,
    backgroundColor: '#FFFBF4',
    padding: 8,
    paddingBottom: 26,
    ...shadow,
  },
  polaroidTapeOne: {
    position: 'absolute',
    top: -9,
    left: 48,
    zIndex: 3,
  },
  polaroidPhotoOne: {
    width: '100%',
    height: 142,
  },
  polaroidCaption: {
    fontFamily: fonts.hand,
    fontSize: 20,
    color: 'rgba(50,34,25,0.7)',
    textAlign: 'center',
    marginTop: 3,
  },
  polaroidCaptionSmall: {
    fontFamily: fonts.hand,
    fontSize: 17,
    color: 'rgba(50,34,25,0.66)',
    textAlign: 'center',
    marginTop: 4,
  },
  polaroidTwo: {
    position: 'absolute',
    top: 152,
    right: 14,
    width: 150,
    height: 184,
    backgroundColor: '#FFFBF4',
    padding: 8,
    paddingBottom: 24,
    ...shadow,
  },
  polaroidTapeTwo: {
    position: 'absolute',
    top: -8,
    right: 42,
    zIndex: 3,
  },
  polaroidPhotoTwo: {
    width: '100%',
    height: 138,
  },
  polaroidThree: {
    position: 'absolute',
    top: 336,
    left: 70,
    width: 164,
    height: 198,
    backgroundColor: '#FFFBF4',
    padding: 8,
    paddingBottom: 26,
    ...shadow,
  },
  polaroidPhotoThree: {
    width: '100%',
    height: 150,
  },
  polaroidHeart: {
    position: 'absolute',
    top: 300,
    left: 22,
    transform: [{ rotate: '-14deg' }],
  },
  polaroidArrow: {
    position: 'absolute',
    top: 302,
    right: 18,
  },
  polaroidSparkle: {
    position: 'absolute',
    top: 540,
    left: 30,
  },
  polaroidAside: {
    position: 'absolute',
    top: 476,
    right: 20,
    fontFamily: fonts.hand,
    fontSize: 23,
    lineHeight: 21,
    color: 'rgba(50,34,25,0.58)',
    textAlign: 'right',
    transform: [{ rotate: '5deg' }],
  },

  // Taped up
  tapedTitle: {
    position: 'absolute',
    top: 26,
    left: 22,
    fontFamily: fonts.handBold,
    fontSize: 44,
    color: colors.ink,
    transform: [{ rotate: '-1.5deg' }],
  },
  tapedDate: {
    position: 'absolute',
    top: 72,
    left: 26,
    fontFamily: fonts.sansMedium,
    fontSize: 7,
    letterSpacing: 1.6,
    color: 'rgba(50,34,25,0.6)',
  },
  tapedPhotoOne: {
    position: 'absolute',
    top: 104,
    left: 14,
    width: 198,
    height: 238,
    backgroundColor: '#FFFDF7',
    padding: 7,
    paddingBottom: 24,
    ...shadow,
  },
  tapedPhotoOneImage: {
    width: '100%',
    height: 190,
  },
  tapedPhotoTwo: {
    position: 'absolute',
    top: 248,
    right: 12,
    width: 172,
    height: 212,
    backgroundColor: '#FFFDF7',
    padding: 7,
    paddingBottom: 22,
    ...shadow,
  },
  tapedPhotoTwoImage: {
    width: '100%',
    height: 164,
  },
  photoNote: {
    fontFamily: fonts.hand,
    fontSize: 19,
    color: 'rgba(50,34,25,0.64)',
    textAlign: 'center',
    marginTop: 2,
  },
  tapeTopLeft: {
    position: 'absolute',
    top: -8,
    left: -10,
    zIndex: 4,
  },
  tapeTopRight: {
    position: 'absolute',
    top: -8,
    right: -8,
    zIndex: 4,
  },
  tapeBottomRight: {
    position: 'absolute',
    bottom: 3,
    right: -10,
    zIndex: 4,
  },
  noteCard: {
    position: 'absolute',
    top: 356,
    left: 32,
    width: 294,
    height: 164,
    backgroundColor: '#FFF9EA',
    padding: 16,
    ...shadow,
  },
  noteHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(50,34,25,0.18)',
    paddingBottom: 5,
  },
  noteHeader: {
    fontFamily: fonts.sansSemi,
    fontSize: 6.5,
    letterSpacing: 1.5,
    color: 'rgba(50,34,25,0.56)',
  },
  noteDate: {
    fontFamily: fonts.mono,
    fontSize: 6,
    color: colors.accent,
  },
  noteText: {
    fontFamily: fonts.hand,
    fontSize: 24,
    lineHeight: 27,
    color: colors.ink,
    marginTop: 9,
  },
  noteSquiggle: {
    position: 'absolute',
    bottom: 9,
    left: 16,
  },
  tapedSun: {
    position: 'absolute',
    top: 92,
    right: 6,
  },
  tapedHeart: {
    position: 'absolute',
    top: 530,
    left: 26,
  },
  tapedStar: {
    position: 'absolute',
    top: 324,
    right: 40,
  },
  tapedArrow: {
    position: 'absolute',
    top: 298,
    left: 12,
  },
  tapedSparkle: {
    position: 'absolute',
    top: 556,
    right: 38,
  },

  // Pocket page
  pocketPage: {
    position: 'absolute',
    top: 26,
    left: 18,
    width: 324,
    height: 580,
    backgroundColor: '#FFF8EC',
    borderRadius: 4,
    padding: 18,
    ...shadow,
  },
  pocketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(50,34,25,0.18)',
    paddingBottom: 5,
  },
  pocketKicker: {
    fontFamily: fonts.sansSemi,
    fontSize: 6,
    letterSpacing: 2,
    color: 'rgba(50,34,25,0.55)',
  },
  pocketDate: {
    fontFamily: fonts.mono,
    fontSize: 6.5,
    color: colors.accent,
  },
  pocketTitle: {
    fontFamily: fonts.handBold,
    fontSize: 33,
    color: colors.ink,
    marginTop: 8,
  },
  pocketSquiggle: {
    marginTop: -2,
    marginBottom: 4,
  },
  pocketThumbs: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 2,
  },
  pocketThumbFrame: {
    width: 92,
    height: 100,
    backgroundColor: '#FFFDF7',
    padding: 4,
    paddingBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(50,34,25,0.12)',
  },
  pocketThumb: {
    width: '100%',
    height: 79,
  },
  pocketWideFrame: {
    marginTop: 14,
    width: '100%',
    height: 132,
    backgroundColor: '#FFFDF7',
    padding: 5,
    ...shadow,
  },
  pocketWide: {
    width: '100%',
    height: '100%',
  },
  pocketWideTape: {
    position: 'absolute',
    top: -8,
    left: 110,
    width: 58,
    height: 17,
    backgroundColor: 'rgba(244, 199, 172, 0.72)',
    transform: [{ rotate: '-3deg' }],
  },
  pocketNote: {
    marginTop: 13,
  },
  pocketNoteLabel: {
    fontFamily: fonts.sansSemi,
    fontSize: 5.5,
    letterSpacing: 1.4,
    color: 'rgba(50,34,25,0.5)',
    marginBottom: 2,
  },
  pocketNoteText: {
    fontFamily: fonts.hand,
    fontSize: 23,
    lineHeight: 25,
    color: colors.ink,
  },
  pocketList: {
    marginTop: 5,
    gap: 2,
  },
  pocketListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  checkbox: {
    width: 12,
    height: 12,
    borderWidth: 1,
    borderColor: 'rgba(50,34,25,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxText: {
    fontFamily: fonts.sansSemi,
    fontSize: 7,
    color: colors.accent,
  },
  pocketListText: {
    fontFamily: fonts.hand,
    fontSize: 17,
    color: 'rgba(50,34,25,0.72)',
  },
  pocketListDoodle: {
    fontFamily: fonts.hand,
    fontSize: 18,
    color: colors.accent,
  },
  ticket: {
    position: 'absolute',
    left: 18,
    bottom: 20,
    width: 190,
    height: 62,
    backgroundColor: colors.peach,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    overflow: 'hidden',
  },
  ticketSmall: {
    fontFamily: fonts.mono,
    fontSize: 5.5,
    letterSpacing: 1,
    color: 'rgba(50,34,25,0.6)',
  },
  ticketBig: {
    fontFamily: fonts.display,
    fontSize: 23,
    letterSpacing: 1,
    color: colors.ink,
    lineHeight: 24,
  },
  ticketRight: {
    alignItems: 'flex-end',
  },
  ticketYear: {
    fontFamily: fonts.monoBold,
    fontSize: 9,
    color: colors.ink,
  },
  ticketNotchLeft: {
    position: 'absolute',
    left: -6,
    top: 24,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFF8EC',
  },
  ticketNotchRight: {
    position: 'absolute',
    right: -6,
    top: 24,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFF8EC',
  },
  pocketStamp: {
    position: 'absolute',
    right: 22,
    bottom: 22,
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1.5,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-9deg' }],
    backgroundColor: 'rgba(255,248,236,0.8)',
  },
  pocketStampTop: {
    fontFamily: fonts.sansSemi,
    fontSize: 7,
    letterSpacing: 1.1,
    color: colors.accent,
  },
  pocketStampDay: {
    fontFamily: fonts.serifBold,
    fontSize: 25,
    lineHeight: 26,
    color: colors.accent,
  },
});
