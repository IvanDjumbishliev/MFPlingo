import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { Image } from 'expo-image';
import { FlatList, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import type { Photo } from '../types';
import { colors, fonts, radius } from '../theme';
import { Button } from './ui/Button';
import { Sheet } from './ui/Sheet';
import { MAX_PHOTOS } from '../store';

type Props = {
  visible: boolean;
  photos: Photo[];
  selectedIds: string[];
  onClose: () => void;
  onToggle: (id: string) => void;
  onSelectAll: () => void;
  onClear: () => void;
};

export function PhotoPickerSheet({
  visible,
  photos,
  selectedIds,
  onClose,
  onToggle,
  onSelectAll,
  onClear,
}: Props) {
  const { width } = useWindowDimensions();
  const cellWidth = (width - 40 - 16) / 3;
  const selectedCount = selectedIds.length;

  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      title="Pick your photos"
      subtitle={`Tap up to ${MAX_PHOTOS}. The order becomes 1, 2, 3… in your story.`}
      height={646}
      footer={
        <Button
          label={selectedCount > 0 ? `Use ${selectedCount} ${selectedCount === 1 ? 'photo' : 'photos'}` : 'Pick at least one'}
          iconRight="arrow-forward"
          disabled={selectedCount === 0}
          onPress={onClose}
        />
      }
    >
      <View style={styles.toolbar}>
        <Text style={styles.toolbarText}>
          {selectedCount} of {MAX_PHOTOS} selected
        </Text>
        <View style={styles.toolbarActions}>
          <Pressable onPress={onSelectAll} hitSlop={8} accessibilityRole="button">
            <Text style={styles.toolbarAction}>Select {MAX_PHOTOS}</Text>
          </Pressable>
          <View style={styles.toolbarDivider} />
          <Pressable onPress={onClear} hitSlop={8} accessibilityRole="button">
            <Text style={[styles.toolbarAction, { color: colors.muted }]}>Clear</Text>
          </Pressable>
        </View>
      </View>

      {photos.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons name="images-outline" size={26} color={colors.muted} />
          </View>
          <Text style={styles.emptyTitle}>No photos on this day</Text>
          <Text style={styles.emptyBody}>Pick another date and try again.</Text>
        </View>
      ) : (
        <FlatList
          data={photos}
          keyExtractor={(item) => item.id}
          numColumns={3}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.gridContent}
          columnWrapperStyle={styles.gridRow}
          renderItem={({ item }) => {
            const order = selectedIds.indexOf(item.id);
            const selected = order >= 0;
            return (
              <Pressable
                onPress={() => onToggle(item.id)}
                style={({ pressed }) => [
                  styles.cell,
                  { width: cellWidth, height: cellWidth * 1.18, opacity: pressed ? 0.85 : 1 },
                ]}
                accessibilityRole="button"
                accessibilityLabel={`Photo ${order >= 0 ? `number ${order + 1}, selected` : 'not selected'}`}
                accessibilityState={{ selected }}
              >
                <Image
                  source={{ uri: item.uri }}
                  style={StyleSheet.absoluteFill}
                  contentFit="cover"
                  cachePolicy="memory-disk"
                />
                <View style={[styles.cellShade, selected && styles.cellShadeSelected]} />
                {item.creationTime ? (
                  <View style={styles.dayPill}>
                    <Text style={styles.dayPillText}>
                      {format(new Date(item.creationTime), 'MMM d')}
                    </Text>
                  </View>
                ) : null}
                {selected ? (
                  <View style={styles.orderBadge}>
                    <Text style={styles.orderText}>{order + 1}</Text>
                  </View>
                ) : (
                  <View style={styles.emptyCheck} />
                )}
              </Pressable>
            );
          }}
        />
      )}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 10,
  },
  toolbarText: {
    fontFamily: fonts.mono,
    fontSize: 9,
    letterSpacing: 0.8,
    color: colors.inkSoft,
    textTransform: 'uppercase',
  },
  toolbarActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  toolbarAction: {
    fontFamily: fonts.sansSemi,
    fontSize: 12,
    color: colors.accent,
  },
  toolbarDivider: {
    width: 1,
    height: 11,
    backgroundColor: colors.lineDark,
  },
  gridContent: {
    paddingBottom: 8,
  },
  gridRow: {
    gap: 8,
    marginBottom: 8,
  },
  cell: {
    borderRadius: radius.sm,
    overflow: 'hidden',
    backgroundColor: colors.card,
  },
  cellShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'transparent',
  },
  cellShadeSelected: {
    backgroundColor: 'rgba(23,20,15,0.18)',
  },
  dayPill: {
    position: 'absolute',
    left: 5,
    bottom: 5,
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: 'rgba(23,20,15,0.55)',
  },
  dayPillText: {
    fontFamily: fonts.mono,
    fontSize: 8,
    color: colors.white,
  },
  orderBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: colors.accent,
    borderWidth: 2,
    borderColor: colors.paper,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderText: {
    fontFamily: fonts.sansBold,
    fontSize: 11,
    color: colors.white,
  },
  emptyCheck: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 23,
    height: 23,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.8)',
    backgroundColor: 'rgba(23,20,15,0.12)',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  emptyIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  emptyTitle: {
    fontFamily: fonts.serifSemi,
    fontSize: 19,
    color: colors.ink,
  },
  emptyBody: {
    fontFamily: fonts.sans,
    fontSize: 12.5,
    color: colors.muted,
  },
});
