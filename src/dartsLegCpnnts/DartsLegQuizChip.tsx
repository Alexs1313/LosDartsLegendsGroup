import React from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';
import {dartsLegColors, dartsLegMetrics} from '../dartsLegThm/DartsLegTheme';

type DartsLegQuizChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  flex?: boolean;
};

export function DartsLegQuizChip({label, selected, onPress, flex}: DartsLegQuizChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.dartsLegChip,
        flex && styles.dartsLegChipFlex,
        selected ? styles.dartsLegChipSelected : styles.dartsLegChipIdle,
        pressed && styles.dartsLegChipPressed,
      ]}>
      <Text style={[styles.dartsLegLabel, selected && styles.dartsLegLabelSelected]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  dartsLegChip: {
    borderRadius: dartsLegMetrics.buttonRadius,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dartsLegChipFlex: {
    flex: 1,
  },
  dartsLegChipSelected: {
    backgroundColor: dartsLegColors.primary,
  },
  dartsLegChipIdle: {
    backgroundColor: dartsLegColors.card,
    borderWidth: 1.5,
    borderColor: dartsLegColors.cardMuted,
  },
  dartsLegChipPressed: {
    opacity: 0.9,
  },
  dartsLegLabel: {
    color: dartsLegColors.textMuted,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  dartsLegLabelSelected: {
    color: dartsLegColors.text,
  },
});
