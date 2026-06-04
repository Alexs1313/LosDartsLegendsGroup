import React, {useEffect, useRef} from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {dartsLegColors} from '../dartsLegThm/DartsLegTheme';

const ACTIVE_SIZE = 41;
const IDLE_SIZE = 23;
const TRACK_HEIGHT = 19;
const MARKER_GAP = 10;
const RAIL_HEIGHT = 48;

type DartsLegTimelineYearPickerProps = {
  years: string[];
  selectedYear: string;
  onSelect: (year: string) => void;
};

export function DartsLegTimelineYearPicker({
  years,
  selectedYear,
  onSelect,
}: DartsLegTimelineYearPickerProps) {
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
    <View style={styles.dartsLegWrap}>
      <View style={styles.dartsLegTrack} />
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.dartsLegScroll}
        contentContainerStyle={styles.dartsLegScrollContent}>
        {years.map(year => {
          const active = year === selectedYear;
          const circleSize = active ? ACTIVE_SIZE : IDLE_SIZE;

          return (
            <Pressable
              key={year}
              onPress={() => onSelect(year)}
              style={styles.dartsLegMarkerSlot}
              hitSlop={6}>
              <View
                style={[
                  styles.dartsLegCircle,
                  { width: circleSize,
                    height: circleSize,
                    borderRadius: circleSize / 2,
                  },
                  active ? styles.dartsLegCircleActive : styles.dartsLegCircleIdle,
                ]}>
                <Text
                  style={[
                    styles.dartsLegYearLabel,
                    active ? styles.dartsLegYearLabelActive : styles.dartsLegYearLabelIdle,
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
  dartsLegWrap: {
    width: '100%',
    height: RAIL_HEIGHT,
    justifyContent: 'center',
    marginTop: 12,
  },
  dartsLegTrack: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: (RAIL_HEIGHT - TRACK_HEIGHT) / 2,
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    backgroundColor: dartsLegColors.cardMuted,
  },
  dartsLegScroll: {
    flexGrow: 0,
  },
  dartsLegScrollContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: MARKER_GAP,
    paddingHorizontal: 4,
    minHeight: RAIL_HEIGHT,
  },
  dartsLegMarkerSlot: {
    width: ACTIVE_SIZE,
    height: ACTIVE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  dartsLegCircle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  dartsLegCircleActive: {
    backgroundColor: dartsLegColors.primary,
  },
  dartsLegCircleIdle: {
    backgroundColor: dartsLegColors.cardMuted,
  },
  dartsLegYearLabel: {
    color: dartsLegColors.text,
    fontWeight: '600',
    textAlign: 'center',
  },
  dartsLegYearLabelActive: {
    fontSize: 11,
    lineHeight: 11,
  },
  dartsLegYearLabelIdle: {
    fontSize: 8,
    lineHeight: 8,
  },
});
