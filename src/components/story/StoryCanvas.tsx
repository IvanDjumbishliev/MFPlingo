import { View, type StyleProp, type ViewStyle } from 'react-native';

import type { StoryData, StyleId } from '../../types';
import { CollageDesign } from './CollageDesign';
import { EditorialDesign } from './EditorialDesign';
import { FilmDesign } from './FilmDesign';
import { MinimalDesign } from './MinimalDesign';
import { ScrapbookDesign } from './ScrapbookDesign';

type Props = {
  data: StoryData;
  styleId: StyleId;
  variant: number;
  width: number;
  style?: StyleProp<ViewStyle>;
};

export function StoryCanvas({ data, styleId, variant, width, style }: Props) {
  const height = (width * 16) / 9;
  const scale = width / 360;

  const design =
    styleId === 'film' ? (
      <FilmDesign data={data} variant={variant} />
    ) : styleId === 'scrapbook' ? (
      <ScrapbookDesign data={data} variant={variant} />
    ) : styleId === 'minimal' ? (
      <MinimalDesign data={data} variant={variant} />
    ) : styleId === 'collage' ? (
      <CollageDesign data={data} variant={variant} />
    ) : (
      <EditorialDesign data={data} variant={variant} />
    );

  return (
    <View
      collapsable={false}
      style={[
        {
          width,
          height,
          overflow: 'hidden',
          backgroundColor: '#F6F0E4',
        },
        style,
      ]}
    >
      <View
        style={{
          position: 'absolute',
          width: 360,
          height: 640,
          left: (width - 360) / 2,
          top: (height - 640) / 2,
          transform: [{ scale }],
        }}
      >
        {design}
      </View>
    </View>
  );
}
