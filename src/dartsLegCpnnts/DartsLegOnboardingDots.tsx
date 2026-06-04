import React from 'react';
import {StyleSheet, View} from 'react-native';
import {dartsLegColors} from '../dartsLegThm/DartsLegTheme';

type DartsLegOnboardingDotsProps = {
  count: number;
  activeIndex: number;
};

export function DartsLegOnboardingDots({count, activeIndex}: DartsLegOnboardingDotsProps) {
  return (
    <View style={styles.dartsLegRow}>
      {Array.from({length: count}).map((_, index) => (
        <View
          key={`dot-${index}`}
          style={[
            styles.dartsLegDot,
            index === activeIndex ? styles.dartsLegDotActive : styles.dartsLegDotIdle,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  dartsLegRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dartsLegDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dartsLegDotActive: {
    backgroundColor: dartsLegColors.primary,
  },
  dartsLegDotIdle: {
    backgroundColor: dartsLegColors.dotIdle,
  },
});
