import React from 'react';
import {StyleSheet, View} from 'react-native';
import {colors} from '../theme/theme';

type OnboardingDotsProps = {
  count: number;
  activeIndex: number;
};

export function OnboardingDots({count, activeIndex}: OnboardingDotsProps) {
  return (
    <View style={styles.row}>
      {Array.from({length: count}).map((_, index) => (
        <View
          key={`dot-${index}`}
          style={[
            styles.dot,
            index === activeIndex ? styles.dotActive : styles.dotIdle,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    backgroundColor: colors.primary,
  },
  dotIdle: {
    backgroundColor: colors.dotIdle,
  },
});
