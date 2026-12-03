import { StyleSheet, Text, View } from 'react-native';

import type { StoryData } from '../../types';
import { fonts, shadow, softShadow } from '../../theme';
import { handCaption, shortMonth, signature } from '../../lib/copy';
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

const BG = '#F7EDE0';
const INK = '#2B2118';
const RED = '#E4573D';

function CollageFooter({ data }: { data: StoryData }) {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>CUT · TAPE · KEEP</Text>
      <Text style={styles.footerText}>
        {data.showHandle && signature(data.handle) ? signature(data.handle) : 'THAT DAY'}
      </Text>
    </View>
  );
}

function DateChips({ data }: { data: StoryData }) {
  return (
    <View style={styles.chipRow}>
      {data.days.slice(0, 4).map((day) => (
        <View key={day} style={styles.dateChip}>
          <Text style={styles.dateChipText}>{day.slice(5).replace('-', '.')}</Text>
        </View>
      ))}
    </View>
  );
}

/** Loose, overlapping paper-and-tape layouts. */
export function CollageDesign({ data, variant }: Props) {
  const photos = data.photos;
  const caption = handCaption(data.date, data.caption);
  const day = String(data.date.getDate()).padStart(2, '0');

  if (variant === 1) {
    return (
      <View style={[styles.canvas, { backgroundColor: '#F3E6D4' }]}>
        <Grain opacity={0.3} />
        <View style={[styles.washi, styles.washiOne, { transform: [{ rotate: '-9deg' }] }]} />
        <View style={[styles.washi, styles.washiTwo, { transform: [{ rotate: '7deg' }] }]} />

        <View style={[styles.bigDate, { transform: [{ rotate: '-8deg' }] }]}>
          <Text style={styles.bigDateNumber}>{day}</Text>
          <Text style={styles.bigDateMeta}>
            {shortMonth(data.date)} / {data.date.getFullYear()}
          </Text>
        </View>

        <View style={[styles.cutOne, { transform: [{ rotate: '-6deg' }] }]}>
          <Tape width={58} height={17} rotate={-12} style={styles.tapeCutOne} />
          <StoryPhoto photo={photos[0]} style={styles.cutPhoto} />
        </View>
        <View style={[styles.cutTwo, { transform: [{ rotate: '11deg' }] }]}>
          <Tape width={48} height={16} rotate={10} style={styles.tapeCutTwo} />
          <StoryPhoto photo={photos[1] ?? photos[0]} style={styles.cutPhoto} />
        </View>
        <View style={[styles.cutThree, { transform: [{ rotate: '4deg' }] }]}>
          <StoryPhoto photo={photos[2] ?? photos[0]} style={styles.cutPhoto} />
        </View>
        <View style={[styles.cutFour, { transform: [{ rotate: '-10deg' }] }]}>
          <StoryPhoto photo={photos[3] ?? photos[0]} style={styles.cutPhoto} />
        </View>

        <View style={[styles.sticker, styles.stickerUs, { transform: [{ rotate: '9deg' }] }]}>
          <Text style={styles.stickerText}>us</Text>
        </View>
        <View style={[styles.sticker, styles.stickerThen, { transform: [{ rotate: '-7deg' }] }]}>
          <Text style={styles.stickerText}>then</Text>
        </View>
        <View style={[styles.sticker, styles.stickerAgain, { transform: [{ rotate: '5deg' }] }]}>
          <Text style={styles.stickerText}>again</Text>
        </View>

        <View style={[styles.noteBlack, { transform: [{ rotate: '2deg' }] }]}>
          <Text numberOfLines={3} style={styles.noteBlackText}>
            {caption}
          </Text>
          <Squiggle width={70} color="#F6EDE0" style={styles.noteSquiggle} />
        </View>
        <StarDoodle size={30} color={RED} style={styles.cutStar} />
        <HeartDoodle size={30} color={RED} rotate={-18} style={styles.cutHeart} />
        <DateChips data={data} />
        <CollageFooter data={data} />
      </View>
    );
  }

  if (variant === 2) {
    return (
      <View style={[styles.canvas, { backgroundColor: '#F6E7DA' }]}>
        <Grain opacity={0.26} />
        {Array.from({ length: 20 }).map((_, index) => (
          <View key={index} style={[styles.paperLine, { top: 40 + index * 30 }]} />
        ))}
        <Text style={[styles.diaryTitle, { transform: [{ rotate: '-2deg' }] }]}>
          the days we kept
        </Text>
        <Text style={styles.diarySub}>
          {shortMonth(data.date)} {data.date.getDate()} · {data.date.getFullYear()}
        </Text>

        <View style={[styles.diaryPhotoOne, { transform: [{ rotate: '5deg' }] }]}>
          <Tape width={54} height={16} rotate={-9} style={styles.tapeDiaryOne} />
          <StoryPhoto photo={photos[0]} style={styles.diaryImage} />
          <Text style={styles.diaryPhotoNote}>where we were</Text>
        </View>
        <View style={[styles.diaryPhotoTwo, { transform: [{ rotate: '-8deg' }] }]}>
          <StoryPhoto photo={photos[1] ?? photos[0]} style={styles.diaryImage} />
        </View>
        <View style={[styles.diaryPhotoThree, { transform: [{ rotate: '7deg' }] }]}>
          <Tape width={44} height={15} rotate={12} style={styles.tapeDiaryTwo} />
          <StoryPhoto photo={photos[2] ?? photos[0]} style={styles.diaryImage} />
        </View>

        <View style={[styles.diaryNote, { transform: [{ rotate: '-3deg' }] }]}>
          <Text style={styles.diaryNoteKicker}>FIELD NOTES</Text>
          <Text numberOfLines={4} style={styles.diaryNoteText}>
            {caption}
          </Text>
          <View style={styles.diaryStamp}>
            <Text style={styles.diaryStampText}>{day}</Text>
          </View>
        </View>

        <ArrowDoodle size={54} color={INK} rotate={18} style={styles.diaryArrow} />
        <SunDoodle size={54} color={RED} style={styles.diarySun} />
        <Sparkle size={20} color={RED} style={styles.diarySparkle} />
        <DateChips data={data} />
        <CollageFooter data={data} />
      </View>
    );
  }

  return (
    <View style={[styles.canvas, { backgroundColor: BG }]}>
      <Grain opacity={0.32} />
      <Text style={[styles.pileTitle, { transform: [{ rotate: '-4deg' }] }]}>that day</Text>
      <Text style={[styles.pileSub, { transform: [{ rotate: '2deg' }] }]}>
        {shortMonth(data.date)} {data.date.getDate()}, {data.date.getFullYear()}
      </Text>

      <View style={[styles.pileOne, { transform: [{ rotate: '-8deg' }] }]}>
        <Tape width={62} height={18} rotate={-11} style={styles.tapePileOne} />
        <StoryPhoto photo={photos[0]} style={styles.pileImage} />
        <Text style={styles.pileCaption}>the whole story</Text>
      </View>
      <View style={[styles.pileTwo, { transform: [{ rotate: '10deg' }] }]}>
        <Tape width={46} height={16} rotate={8} style={styles.tapePileTwo} />
        <StoryPhoto photo={photos[1] ?? photos[0]} style={styles.pileImage} />
      </View>
      <View style={[styles.pileThree, { transform: [{ rotate: '3deg' }] }]}>
        <StoryPhoto photo={photos[2] ?? photos[0]} style={styles.pileImage} />
        <Text style={styles.pileCaption}>and right here</Text>
      </View>
      <View style={[styles.pileFour, { transform: [{ rotate: '-6deg' }] }]}>
        <StoryPhoto photo={photos[3] ?? photos[0]} style={styles.pileImage} />
      </View>

      <View style={[styles.paperNote, { transform: [{ rotate: '2deg' }] }]}>
        <Text numberOfLines={3} style={styles.paperNoteText}>
          {caption}
        </Text>
      </View>
      <HeartDoodle size={36} color={RED} rotate={-16} style={styles.pileHeart} />
      <Sparkle size={22} color={RED} style={styles.pileSparkle} />
      <StarDoodle size={26} color={INK} style={styles.pileStar} />
      <DateChips data={data} />
      <CollageFooter data={data} />
    </View>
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
    left: 22,
    right: 22,
    bottom: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: 'rgba(43,33,24,0.3)',
    paddingTop: 7,
  },
  footerText: {
    fontFamily: fonts.mono,
    fontSize: 6.5,
    letterSpacing: 1,
    color: INK,
  },
  chipRow: {
    position: 'absolute',
    left: 22,
    bottom: 48,
    flexDirection: 'row',
    gap: 6,
  },
  dateChip: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 3,
    backgroundColor: RED,
    transform: [{ rotate: '-3deg' }],
  },
  dateChipText: {
    fontFamily: fonts.mono,
    fontSize: 7,
    color: '#FFF8EC',
  },

  // Scrap pile
  pileTitle: {
    position: 'absolute',
    top: 24,
    left: 22,
    fontFamily: fonts.handBold,
    fontSize: 48,
    color: INK,
  },
  pileSub: {
    position: 'absolute',
    top: 82,
    left: 30,
    fontFamily: fonts.mono,
    fontSize: 8,
    letterSpacing: 1,
    color: INK,
  },
  pileOne: {
    position: 'absolute',
    left: 20,
    top: 112,
    width: 172,
    height: 214,
    padding: 5,
    paddingBottom: 22,
    backgroundColor: '#FFFBF4',
    ...shadow,
  },
  pileTwo: {
    position: 'absolute',
    right: 16,
    top: 98,
    width: 138,
    height: 162,
    padding: 4,
    backgroundColor: '#FFFBF4',
    ...softShadow,
  },
  pileThree: {
    position: 'absolute',
    left: 44,
    top: 336,
    width: 136,
    height: 118,
    padding: 4,
    paddingBottom: 20,
    backgroundColor: '#FFFBF4',
    ...softShadow,
  },
  pileFour: {
    position: 'absolute',
    right: 22,
    top: 322,
    width: 150,
    height: 142,
    padding: 4,
    backgroundColor: '#FFFBF4',
    ...shadow,
  },
  pileImage: {
    width: '100%',
    height: '100%',
  },
  pileCaption: {
    position: 'absolute',
    bottom: 3,
    left: 8,
    fontFamily: fonts.hand,
    fontSize: 13,
    color: INK,
  },
  tapePileOne: { position: 'absolute', top: -8, left: 48 },
  tapePileTwo: { position: 'absolute', top: -7, right: 26 },
  paperNote: {
    position: 'absolute',
    left: 24,
    bottom: 86,
    width: 214,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#FFFBF4',
    borderLeftWidth: 3,
    borderLeftColor: RED,
    ...softShadow,
  },
  paperNoteText: {
    fontFamily: fonts.hand,
    fontSize: 21,
    lineHeight: 24,
    color: INK,
  },
  pileHeart: { position: 'absolute', right: 22, top: 272 },
  pileSparkle: { position: 'absolute', left: 12, top: 314 },
  pileStar: { position: 'absolute', right: 30, bottom: 96 },

  // Cutouts
  washi: {
    position: 'absolute',
    width: 86,
    height: 15,
    backgroundColor: 'rgba(228,87,61,0.55)',
  },
  washiOne: { left: -16, top: 22 },
  washiTwo: { right: -18, top: 40 },
  bigDate: {
    position: 'absolute',
    right: 18,
    top: 54,
    alignItems: 'flex-end',
  },
  bigDateNumber: {
    fontFamily: fonts.display,
    fontSize: 82,
    lineHeight: 78,
    color: INK,
  },
  bigDateMeta: {
    fontFamily: fonts.mono,
    fontSize: 8,
    letterSpacing: 1,
    color: RED,
  },
  cutOne: {
    position: 'absolute',
    left: 18,
    top: 158,
    width: 150,
    height: 176,
    padding: 4,
    backgroundColor: '#FFFBF4',
    borderTopLeftRadius: 22,
    borderBottomRightRadius: 3,
    ...shadow,
  },
  cutTwo: {
    position: 'absolute',
    right: 14,
    top: 150,
    width: 128,
    height: 148,
    padding: 4,
    backgroundColor: '#FFFBF4',
    borderTopRightRadius: 26,
    ...softShadow,
  },
  cutThree: {
    position: 'absolute',
    left: 54,
    top: 344,
    width: 120,
    height: 126,
    padding: 4,
    backgroundColor: '#FFFBF4',
    borderBottomLeftRadius: 24,
    ...softShadow,
  },
  cutFour: {
    position: 'absolute',
    right: 24,
    top: 330,
    width: 142,
    height: 150,
    padding: 4,
    backgroundColor: '#FFFBF4',
    borderBottomRightRadius: 28,
    ...shadow,
  },
  cutPhoto: { width: '100%', height: '100%' },
  tapeCutOne: { position: 'absolute', top: -9, left: 42 },
  tapeCutTwo: { position: 'absolute', top: -8, right: 30 },
  sticker: {
    position: 'absolute',
    paddingHorizontal: 9,
    paddingVertical: 2,
    borderRadius: 14,
  },
  stickerUs: { left: 36, top: 132, backgroundColor: RED },
  stickerThen: { right: 34, top: 300, backgroundColor: '#FFFBF4' },
  stickerAgain: { left: 20, bottom: 156, backgroundColor: INK },
  stickerText: { fontFamily: fonts.handBold, fontSize: 18, color: '#FFFBF4' },
  noteBlack: {
    position: 'absolute',
    left: 18,
    bottom: 86,
    width: 216,
    paddingHorizontal: 13,
    paddingVertical: 9,
    backgroundColor: INK,
  },
  noteBlackText: { fontFamily: fonts.hand, fontSize: 20, lineHeight: 23, color: '#FFF8EC' },
  noteSquiggle: { marginTop: 2 },
  cutStar: { position: 'absolute', right: 22, top: 132 },
  cutHeart: { position: 'absolute', left: 178, top: 320 },

  // Torn diary
  paperLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(43,33,24,0.06)',
  },
  diaryTitle: {
    position: 'absolute',
    top: 26,
    left: 22,
    fontFamily: fonts.handBold,
    fontSize: 38,
    color: INK,
  },
  diarySub: {
    position: 'absolute',
    top: 70,
    left: 28,
    fontFamily: fonts.mono,
    fontSize: 8,
    letterSpacing: 0.8,
    color: INK,
  },
  diaryPhotoOne: {
    position: 'absolute',
    left: 18,
    top: 104,
    width: 162,
    height: 196,
    padding: 5,
    paddingBottom: 22,
    backgroundColor: '#FFFBF4',
    ...shadow,
  },
  diaryPhotoTwo: {
    position: 'absolute',
    right: 18,
    top: 124,
    width: 126,
    height: 142,
    padding: 4,
    backgroundColor: '#FFFBF4',
    ...softShadow,
  },
  diaryPhotoThree: {
    position: 'absolute',
    right: 26,
    top: 286,
    width: 148,
    height: 132,
    padding: 4,
    backgroundColor: '#FFFBF4',
    ...shadow,
  },
  diaryImage: { width: '100%', height: '100%' },
  diaryPhotoNote: {
    position: 'absolute',
    bottom: 2,
    left: 8,
    fontFamily: fonts.hand,
    fontSize: 13,
    color: INK,
  },
  tapeDiaryOne: { position: 'absolute', top: -8, left: 44 },
  tapeDiaryTwo: { position: 'absolute', top: -7, right: 38 },
  diaryNote: {
    position: 'absolute',
    left: 22,
    top: 318,
    width: 176,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FFFBF4',
    transform: [{ rotate: '-3deg' }],
    ...softShadow,
  },
  diaryNoteKicker: {
    fontFamily: fonts.mono,
    fontSize: 6.5,
    letterSpacing: 1.2,
    color: RED,
    marginBottom: 3,
  },
  diaryNoteText: { fontFamily: fonts.hand, fontSize: 20, lineHeight: 23, color: INK },
  diaryStamp: {
    position: 'absolute',
    right: -14,
    bottom: -16,
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    borderColor: RED,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '12deg' }],
  },
  diaryStampText: { fontFamily: fonts.display, fontSize: 22, color: RED },
  diaryArrow: { position: 'absolute', right: 20, top: 254 },
  diarySun: { position: 'absolute', left: 10, top: 282 },
  diarySparkle: { position: 'absolute', right: 40, top: 90 },
});
