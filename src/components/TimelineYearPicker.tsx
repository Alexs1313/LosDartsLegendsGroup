import React, {useEffect, useRef} from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {colors} from '../theme/theme';

const ACTIVE_SIZE = 41;
const IDLE_SIZE = 23;
const TRACK_HEIGHT = 19;
const MARKER_GAP = 10;
const RAIL_HEIGHT = 48;

type TimelineYearPickerProps = {
  years: string[];
  selectedYear: string;
  onSelect: (year: string) => void;
};

export function TimelineYearPicker({
  years,
  selectedYear,
  onSelect,
}: TimelineYearPickerProps) {
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    const index = years.indexOf(selectedYear);
    if (index < 0) {
      return;
    }

    const offset = index * (ACTIVE_SIZE + MARKER_GAP) - 40;
    scrollRef.current?.scrollTo({
      x: Math.max(0, offset),
      animated: true,
    });
  }, [selectedYear, years]);

  return (
    <View style={styles.wrap}>
      <View style={styles.track} />
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}>
        {years.map(year => {
          const active = year === selectedYear;
          const circleSize = active ? ACTIVE_SIZE : IDLE_SIZE;

          return (
            <Pressable
              key={year}
              onPress={() => onSelect(year)}
              style={styles.markerSlot}
              hitSlop={6}>
              <View
                style={[
                  styles.circle,
                  {
                    width: circleSize,
                    height: circleSize,
                    borderRadius: circleSize / 2,
                  },
                  active ? styles.circleActive : styles.circleIdle,
                ]}>
                <Text
                  style={[
                    styles.yearLabel,
                    active ? styles.yearLabelActive : styles.yearLabelIdle,
                  ]}>
                  {year}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    height: RAIL_HEIGHT,
    justifyContent: 'center',
    marginTop: 12,
  },
  track: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: (RAIL_HEIGHT - TRACK_HEIGHT) / 2,
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    backgroundColor: colors.cardMuted,
  },
  scroll: {
    flexGrow: 0,
  },
  scrollContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: MARKER_GAP,
    paddingHorizontal: 4,
    minHeight: RAIL_HEIGHT,
  },
  markerSlot: {
    width: ACTIVE_SIZE,
    height: ACTIVE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleActive: {
    backgroundColor: colors.primary,
  },
  circleIdle: {
    backgroundColor: colors.cardMuted,
  },
  yearLabel: {
    color: colors.text,
    fontWeight: '600',
    textAlign: 'center',
  },
  yearLabelActive: {
    fontSize: 11,
    lineHeight: 11,
  },
  yearLabelIdle: {
    fontSize: 8,
    lineHeight: 8,
  },
});
