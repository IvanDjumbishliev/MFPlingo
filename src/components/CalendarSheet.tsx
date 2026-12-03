import { Ionicons } from '@expo/vector-icons';
import { addMonths, format, isAfter, isSameMonth, startOfMonth } from 'date-fns';
import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import { getPhotoCountsForMonth } from '../lib/media';
import {
  dayKey,
  fromDayKey,
  isToday,
  longDate,
  monthGrid,
  monthTitle,
} from '../lib/date';
import { normalizeDays, primaryDay } from '../store';
import { colors, fonts, radius } from '../theme';
import { Button } from './ui/Button';
import { Sheet } from './ui/Sheet';

type Props = {
  visible: boolean;
  selectedDays: string[];
  onClose: () => void;
  onApply: (days: string[]) => void;
};

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function CalendarSheet({ visible, selectedDays, onClose, onApply }: Props) {
  const { width } = useWindowDimensions();
  const [month, setMonth] = useState(() => startOfMonth(fromDayKey(primaryDay(selectedDays))));
  const [pendingDays, setPendingDays] = useState(() => normalizeDays(selectedDays));
  const [countsByMonth, setCountsByMonth] = useState<Record<string, Record<string, number>>>({});

  const monthKey = format(month, 'yyyy-MM');
  const counts = countsByMonth[monthKey];
  const loading = counts === undefined;
  const canGoNext = !isAfter(startOfMonth(addMonths(month, 1)), startOfMonth(new Date()));
  const cellWidth = (width - 40) / 7;
  const days = useMemo(() => monthGrid(month), [month]);

  useEffect(() => {
    let active = true;
    getPhotoCountsForMonth(month)
      .then((result) => {
        if (active) setCountsByMonth((current) => ({ ...current, [monthKey]: result }));
      })
      .catch(() => {
        if (active) setCountsByMonth((current) => ({ ...current, [monthKey]: {} }));
      });
    return () => {
      active = false;
    };
  }, [month, monthKey]);

  // Counts for days chosen in other months, so the summary is not misleading.
  useEffect(() => {
    if (!visible) return;
    const months = [...new Set(pendingDays.map((day) => day.slice(0, 7)))].filter(
      (key) => key !== monthKey,
    );
    let active = true;
    Promise.all(
      months.map(async (key) => {
        const [year, index] = key.split('-').map(Number);
        return [key, await getPhotoCountsForMonth(new Date(year, index - 1, 1))] as const;
      }),
    )
      .then((entries) => {
        if (active && entries.length > 0) {
          setCountsByMonth((current) => ({ ...current, ...Object.fromEntries(entries) }));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [visible, pendingDays, monthKey]);

  const totalSelected = pendingDays.reduce((total, key) => {
    const keyMonth = key.slice(0, 7);
    return total + (countsByMonth[keyMonth]?.[key] ?? 0);
  }, 0);
  const ordered = normalizeDays(pendingDays);
  const summary = ordered.length === 0 ? 'No days picked yet' : longDate(fromDayKey(ordered[0]));

  const toggleDay = (key: string) => {
    setPendingDays((current) =>
      current.includes(key) ? current.filter((day) => day !== key) : [...current, key],
    );
  };

  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      title="Pick your days"
      subtitle="Tap a few dates to gather photos from each one."
      height="78%"
      scrollable
      onShow={() => {
        setPendingDays(normalizeDays(selectedDays));
        setMonth(startOfMonth(fromDayKey(primaryDay(selectedDays))));
      }}
      footer={
        <Button
          label={
            ordered.length === 0
              ? 'Pick at least one day'
              : `Use ${ordered.length} ${ordered.length === 1 ? 'day' : 'days'}`
          }
          iconRight="arrow-forward"
          disabled={ordered.length === 0}
          onPress={() => {
            onApply(ordered);
            onClose();
          }}
        />
      }
    >
      <View style={styles.body}>
        <View style={styles.monthRow}>
          <Pressable
            onPress={() => setMonth((current) => addMonths(current, -1))}
            style={styles.monthButton}
            hitSlop={8}
            accessibilityLabel="Previous month"
          >
            <Ionicons name="chevron-back" size={18} color={colors.ink} />
          </Pressable>
          <View style={styles.monthTitleWrap}>
            <Text style={styles.monthTitle}>{monthTitle(month)}</Text>
            {loading ? <ActivityIndicator size="small" color={colors.muted} /> : null}
          </View>
          <Pressable
            onPress={() => canGoNext && setMonth((current) => addMonths(current, 1))}
            style={[styles.monthButton, !canGoNext && { opacity: 0.25 }]}
            disabled={!canGoNext}
            hitSlop={8}
            accessibilityLabel="Next month"
          >
            <Ionicons name="chevron-forward" size={18} color={colors.ink} />
          </Pressable>
        </View>

        <View style={styles.weekRow}>
          {WEEKDAYS.map((day, index) => (
            <Text key={`${day}-${index}`} style={[styles.weekday, { width: cellWidth }]}>
              {day}
            </Text>
          ))}
        </View>

        <View style={styles.grid}>
          {days.map((day) => {
            const key = dayKey(day);
            const inMonth = isSameMonth(day, month);
            const future = startOfMonth(day) > startOfMonth(new Date()) || day > new Date();
            const selected = pendingDays.includes(key);
            const today = isToday(day);
            const count = counts?.[key] ?? 0;

            return (
              <Pressable
                key={key}
                disabled={!inMonth || future}
                onPress={() => toggleDay(key)}
                style={[styles.cell, { width: cellWidth }]}
                accessibilityLabel={`${format(day, 'MMMM d, yyyy')}${count ? `, ${count} photos` : ''}`}
                accessibilityState={{ selected, disabled: !inMonth || future }}
              >
                <View
                  style={[
                    styles.dayCircle,
                    today && !selected && styles.todayCircle,
                    selected && styles.selectedCircle,
                  ]}
                >
                  <Text
                    style={[
                      styles.dayText,
                      !inMonth && styles.dayTextMuted,
                      future && styles.dayTextFuture,
                      today && !selected && { color: colors.accent },
                      selected && styles.dayTextSelected,
                    ]}
                  >
                    {format(day, 'd')}
                  </Text>
                </View>
                <View
                  style={[
                    styles.dot,
                    count > 0 && inMonth && { backgroundColor: selected ? colors.accent : colors.inkSoft },
                  ]}
                />
              </Pressable>
            );
          })}
        </View>

        <View style={styles.legend}>
          <View style={styles.legendDot} />
          <Text style={styles.legendText}>a day with photos · tap to add or remove</Text>
        </View>

        <View style={styles.selectedBox}>
          <View style={styles.selectedTextWrap}>
            <Text style={styles.selectedLabel}>
              SELECTED {ordered.length === 1 ? 'DAY' : `DAYS · ${ordered.length}`}
            </Text>
            <Text style={styles.selectedDate}>{summary}</Text>
            {ordered.length > 1 ? (
              <Text style={styles.selectedHint}>
                {ordered.slice(1, 4).map((key) => key.slice(5).replace('-', '.')).join(' · ')}
                {ordered.length > 4 ? ` +${ordered.length - 4} more` : ''}
              </Text>
            ) : null}
          </View>
          <View style={styles.selectedCount}>
            <Text style={styles.selectedCountNumber}>{totalSelected}</Text>
            <Text style={styles.selectedCountLabel}>
              {totalSelected === 1 ? 'photo' : 'photos'}
            </Text>
          </View>
        </View>
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  body: {
    flexGrow: 1,
  },
  monthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  monthButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.paper,
  },
  monthTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  monthTitle: {
    fontFamily: fonts.sansSemi,
    fontSize: 15,
    color: colors.ink,
    letterSpacing: -0.2,
  },
  weekRow: {
    flexDirection: 'row',
    marginTop: 2,
  },
  weekday: {
    textAlign: 'center',
    fontFamily: fonts.mono,
    fontSize: 9,
    letterSpacing: 0.5,
    color: colors.muted,
    paddingVertical: 6,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  todayCircle: {
    borderWidth: 1,
    borderColor: colors.accent,
  },
  selectedCircle: {
    backgroundColor: colors.ink,
  },
  dayText: {
    fontFamily: fonts.sansMedium,
    fontSize: 13,
    color: colors.ink,
  },
  dayTextMuted: {
    color: colors.lineDark,
    opacity: 0.6,
  },
  dayTextFuture: {
    opacity: 0.3,
  },
  dayTextSelected: {
    color: colors.paper,
    fontFamily: fonts.sansSemi,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'transparent',
    marginTop: 1,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
    marginBottom: 12,
  },
  legendDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.inkSoft,
  },
  legendText: {
    fontFamily: fonts.sans,
    fontSize: 10.5,
    color: colors.muted,
  },
  selectedBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 4,
  },
  selectedTextWrap: {
    flex: 1,
  },
  selectedLabel: {
    fontFamily: fonts.mono,
    fontSize: 7.5,
    letterSpacing: 1.2,
    color: colors.muted,
    marginBottom: 2,
  },
  selectedDate: {
    fontFamily: fonts.serifSemi,
    fontSize: 20,
    color: colors.ink,
    letterSpacing: -0.4,
  },
  selectedHint: {
    fontFamily: fonts.mono,
    fontSize: 8,
    color: colors.muted,
    marginTop: 2,
  },
  selectedCount: {
    alignItems: 'flex-end',
  },
  selectedCountNumber: {
    fontFamily: fonts.sansBold,
    fontSize: 20,
    color: colors.accent,
    lineHeight: 22,
  },
  selectedCountLabel: {
    fontFamily: fonts.sans,
    fontSize: 9.5,
    color: colors.muted,
  },
});
