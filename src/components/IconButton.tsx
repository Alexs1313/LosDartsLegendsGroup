import React from 'react';
import {Pressable, StyleSheet, Text, type StyleProp, type ViewStyle} from 'react-native';
import {colors} from '../theme/theme';

type IconButtonProps = {
  label: string;
  onPress: () => void;
  active?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function IconButton({
  label,
  onPress,
  active,
  style,
}: IconButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={({pressed}) => [
        styles.button,
        pressed && styles.pressed,
        style,
      ]}>
      <Text style={[styles.label, active && styles.labelActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 6,
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    fontSize: 17,
    color: colors.textMuted,
  },
  labelActive: {
    color: colors.primary,
  },
});
