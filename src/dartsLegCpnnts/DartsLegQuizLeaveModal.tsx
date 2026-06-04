import React from 'react';
import {Modal, Pressable, StyleSheet, Text, View} from 'react-native';
import {dartsLegColors, dartsLegMetrics} from '../dartsLegThm/DartsLegTheme';

type DartsLegQuizLeaveModalProps = {
  visible: boolean;
  onStay: () => void;
  onExit: () => void;
};

export function DartsLegQuizLeaveModal({visible, onStay, onExit}: DartsLegQuizLeaveModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <Pressable style={styles.dartsLegBackdrop} onPress={onStay}>
        <Pressable style={styles.dartsLegSheet} onPress={e => e.stopPropagation()}>
          <Text style={styles.dartsLegTitle}>Leave Session?</Text>
          <Text style={styles.dartsLegSubtitle}>Your current progress will be lost.</Text>
          <Pressable
            style={({pressed}) => [styles.dartsLegStayBtn, pressed && styles.dartsLegPressed]}
            onPress={onStay}>
            <Text style={styles.dartsLegStayLabel}>Stay</Text>
          </Pressable>
          <Pressable
            style={({pressed}) => [styles.dartsLegExitBtn, pressed && styles.dartsLegPressed]}
            onPress={onExit}>
            <Text style={styles.dartsLegExitLabel}>Exit</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  dartsLegBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'flex-end',
  },
  dartsLegSheet: {
    backgroundColor: dartsLegColors.card,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: dartsLegMetrics.listPadding,
    paddingTop: 24,
    paddingBottom: 32,
    gap: 12,
  },
  dartsLegTitle: {
    color: dartsLegColors.text,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  dartsLegSubtitle: {
    color: dartsLegColors.textMuted,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 8,
  },
  dartsLegStayBtn: {
    backgroundColor: dartsLegColors.cardMuted,
    borderRadius: dartsLegMetrics.buttonRadius,
    paddingVertical: 14,
    alignItems: 'center',
  },
  dartsLegExitBtn: {
    backgroundColor: dartsLegColors.primary,
    borderRadius: dartsLegMetrics.buttonRadius,
    paddingVertical: 14,
    alignItems: 'center',
  },
  dartsLegStayLabel: {
    color: dartsLegColors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  dartsLegExitLabel: {
    color: dartsLegColors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  dartsLegPressed: {
    opacity: 0.88,
  },
});
