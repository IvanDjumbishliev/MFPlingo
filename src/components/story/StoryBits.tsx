import { Image } from 'expo-image';
import type { ReactNode } from 'react';
import { Image as RNImage, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import type { Photo } from '../../types';
import { colors } from '../../theme';

export function Grain({ opacity = 0.35 }: { opacity?: number }) {
  return (
    <RNImage
      source={require('../../../assets/grain.png')}
      resizeMode="repeat"
      style={[StyleSheet.absoluteFill, { opacity }]}
      pointerEvents="none"
    />
  );
}

export function StoryPhoto({
  photo,
  style,
  contentPosition,
  children,
}: {
  photo?: Photo;
  style?: StyleProp<ViewStyle>;
  contentPosition?: 'center' | 'top' | 'bottom';
  children?: ReactNode;
}) {
  return (
    <View style={[styles.photo, style]}>
      {photo ? (
        <Image
          source={{ uri: photo.uri }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          contentPosition={contentPosition ?? 'center'}
          cachePolicy="memory-disk"
          transition={120}
          allowDownscaling
        />
      ) : null}
      {children}
    </View>
  );
}

export function Tape({
  width = 64,
  height = 20,
  rotate = -4,
  color = 'rgba(255, 249, 231, 0.72)',
  style,
}: {
  width?: number;
  height?: number;
  rotate?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      style={[
        {
          width,
          height,
          backgroundColor: color,
          transform: [{ rotate: `${rotate}deg` }],
          borderLeftWidth: 1,
          borderRightWidth: 1,
          borderColor: 'rgba(122, 104, 76, 0.12)',
        },
        style,
      ]}
    />
  );
}

export function Sparkle({
  size = 22,
  color = colors.accent,
  style,
  filled = true,
}: {
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
  filled?: boolean;
}) {
  return (
    <View style={style}>
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          d="M12 1.6c.62 5.8 3.9 9.1 9.7 9.7-5.8.62-9.08 3.9-9.7 9.7-.62-5.8-3.9-9.08-9.7-9.7 5.8-.62 9.08-3.9 9.7-9.7Z"
          fill={filled ? color : 'none'}
          stroke={filled ? 'none' : color}
          strokeWidth={filled ? 0 : 1.6}
        />
      </Svg>
    </View>
  );
}

export function HeartDoodle({
  size = 40,
  color = colors.accent,
  rotate = 0,
  style,
}: {
  size?: number;
  color?: string;
  rotate?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[{ transform: [{ rotate: `${rotate}deg` }] }, style]}>
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          d="M12 20.3s-7.6-4.6-7.6-10A4.1 4.1 0 0 1 12 7.8a4.1 4.1 0 0 1 7.6 2.5c0 5.4-7.6 10-7.6 10Z"
          fill="none"
          stroke={color}
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}

export function SunDoodle({
  size = 52,
  color = colors.accent,
  style,
}: {
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={style}>
      <Svg width={size} height={size} viewBox="0 0 64 64">
        <Circle cx="32" cy="32" r="12" fill="none" stroke={color} strokeWidth={2} />
        {Array.from({ length: 8 }).map((_, index) => {
          const angle = (index * Math.PI) / 4;
          const x1 = 32 + Math.cos(angle) * 18;
          const y1 = 32 + Math.sin(angle) * 18;
          const x2 = 32 + Math.cos(angle) * 25;
          const y2 = 32 + Math.sin(angle) * 25;
          return (
            <Path
              key={index}
              d={`M${x1} ${y1}L${x2} ${y2}`}
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
            />
          );
        })}
      </Svg>
    </View>
  );
}

export function StarDoodle({
  size = 30,
  color = colors.ink,
  style,
}: {
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={style}>
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          d="m12 2.8 2.7 6.1 6.6.6-5 4.4 1.5 6.5-5.8-3.4-5.8 3.4 1.5-6.5-5-4.4 6.6-.6L12 2.8Z"
          fill="none"
          stroke={color}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}

export function Squiggle({
  width = 60,
  color = colors.ink,
  style,
}: {
  width?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={style}>
      <Svg width={width} height={12} viewBox="0 0 60 12">
        <Path
          d="M2 8c5-7 9-7 14 0s9 7 14 0 9-7 14 0 8 5 14 0"
          fill="none"
          stroke={color}
          strokeWidth={1.6}
          strokeLinecap="round"
        />
      </Svg>
    </View>
  );
}

export function ArrowDoodle({
  size = 44,
  color = colors.ink,
  style,
  rotate = 0,
}: {
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
  rotate?: number;
}) {
  return (
    <View style={[{ transform: [{ rotate: `${rotate}deg` }] }, style]}>
      <Svg width={size} height={size} viewBox="0 0 48 48">
        <Path
          d="M8 37c3-14 12-23 29-25"
          fill="none"
          stroke={color}
          strokeWidth={1.6}
          strokeLinecap="round"
        />
        <Path
          d="M29 6c4 1 7 3 8 6-3 1-6 3-8 6"
          fill="none"
          stroke={color}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  photo: {
    overflow: 'hidden',
    backgroundColor: colors.card,
  },
});
