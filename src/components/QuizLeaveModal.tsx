import React from 'react';
import {Modal, Pressable, StyleSheet, Text, View} from 'react-native';
import {colors, metrics} from '../theme/theme';

type QuizLeaveModalProps = {
  visible: boolean;
  onStay: () => void;
  onExit: () => void;
};

export function QuizLeaveModal({visible, onStay, onExit}: QuizLeaveModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <Pressable style={styles.backdrop} onPress={onStay}>
        <Pressable style={styles.sheet} onPress={e => e.stopPropagation()}>
          <Text style={styles.title}>Leave Session?</Text>
          <Text style={styles.subtitle}>Your current progress will be lost.</Text>
          <Pressable
            style={({pressed}) => [styles.stayBtn, pressed && styles.pressed]}
            onPress={onStay}>
            <Text style={styles.stayLabel}>Stay</Text>
          </Pressable>
          <Pressable
            style={({pressed}) => [styles.exitBtn, pressed && styles.pressed]}
            onPress={onExit}>
            <Text style={styles.exitLabel}>Exit</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.card,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: metrics.listPadding,
    paddingTop: 24,
    paddingBottom: 32,
    gap: 12,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 8,
  },
  stayBtn: {
    backgroundColor: colors.cardMuted,
    borderRadius: metrics.buttonRadius,
    paddingVertical: 14,
    alignItems: 'center',
  },
  exitBtn: {
    backgroundColor: colors.primary,
    borderRadius: metrics.buttonRadius,
    paddingVertical: 14,
    alignItems: 'center',
  },
  stayLabel: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  exitLabel: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.88,
  },
});
