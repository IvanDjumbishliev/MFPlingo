import { Platform } from 'react-native';

export const colors = {
  bg: '#F3EFE7',
  paper: '#FBF8F2',
  card: '#EDE6DA',
  ink: '#17140F',
  inkSoft: '#4D463C',
  muted: '#857B6D',
  line: '#D9D0C1',
  lineDark: '#B9AD9B',
  accent: '#F0532D',
  accentDark: '#C63C1B',
  accentSoft: '#F9D8CC',
  forest: '#233D2B',
  forestSoft: '#DDE6D9',
  film: '#12100D',
  filmPaper: '#E8E1D2',
  amber: '#E9A44C',
  peach: '#F4C7AC',
  peachDeep: '#E79E7B',
  lilac: '#CDC2E8',
  white: '#FFFFFF',
  danger: '#B33923',
};

export const fonts = {
  sans: 'DMSans_400Regular',
  sansMedium: 'DMSans_500Medium',
  sansSemi: 'DMSans_600SemiBold',
  sansBold: 'DMSans_700Bold',
  serif: 'PlayfairDisplay_500Medium',
  serifSemi: 'PlayfairDisplay_600SemiBold',
  serifItalic: 'PlayfairDisplay_500Medium_Italic',
  serifBold: 'PlayfairDisplay_700Bold',
  mono: 'SpaceMono_400Regular',
  monoBold: 'SpaceMono_700Bold',
  hand: 'Caveat_500Medium',
  handBold: 'Caveat_700Bold',
  display: 'BebasNeue_400Regular',
};

export const radius = {
  sm: 10,
  md: 16,
  lg: 24,
  xl: 34,
  pill: 999,
};

export const shadow = Platform.select({
  ios: {
    shadowColor: '#241D12',
    shadowOpacity: 0.14,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 7 },
  },
  default: { elevation: 7 },
});

export const softShadow = Platform.select({
  ios: {
    shadowColor: '#241D12',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  default: { elevation: 3 },
});

export const gutter = 22;
