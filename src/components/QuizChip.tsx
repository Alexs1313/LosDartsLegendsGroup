import React from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';
import {colors, metrics} from '../theme/theme';

type QuizChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  flex?: boolean;
};

export function QuizChip({label, selected, onPress, flex}: QuizChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.chip,
        flex && styles.chipFlex,
        selected ? styles.chipSelected : styles.chipIdle,
        pressed && styles.chipPressed,
      ]}>
      <Text style={[styles.label, selected && styles.labelSelected]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: metrics.buttonRadius,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipFlex: {
    flex: 1,
  },
  chipSelected: {
    backgroundColor: colors.primary,
  },
  chipIdle: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.cardMuted,
  },
  chipPressed: {
    opacity: 0.9,
  },
  label: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  labelSelected: {
    color: colors.text,
  },
});
