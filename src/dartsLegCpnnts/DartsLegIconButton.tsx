import React from 'react';
import {Pressable, StyleSheet, Text, type StyleProp, type ViewStyle} from 'react-native';
import {dartsLegColors} from '../dartsLegThm/DartsLegTheme';

type DartsLegIconButtonProps = {
  label: string;
  onPress: () => void;
  active?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function DartsLegIconButton({
  label,
  onPress,
  active,
  style,
}: DartsLegIconButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={({pressed}) => [
        styles.dartsLegButton,
        pressed && styles.dartsLegPressed,
        style,
      ]}>
      <Text style={[styles.dartsLegLabel, active && styles.dartsLegLabelActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  dartsLegButton: {
    padding: 6,
  },
  dartsLegPressed: {
    opacity: 0.7,
  },
  dartsLegLabel: {
    fontSize: 17,
    color: dartsLegColors.textMuted,
  },
  dartsLegLabelActive: {
    color: dartsLegColors.primary,
  },
});
