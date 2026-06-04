import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {dartsLegImages} from '../../dartsLegAssts';
import {dartsLegColors, dartsLegMetrics} from '../../dartsLegThm/DartsLegTheme';

type DartsLegQuizCompleteViewProps = {
  onRestart: () => void;
  onExit: () => void;
};

export function DartsLegQuizCompleteView({onRestart, onExit}: DartsLegQuizCompleteViewProps) {
  return (
    <View style={styles.dartsLegRoot}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}>
        <View style={styles.dartsLegContent}>
          <Image
            source={dartsLegImages.quizResult}
            style={styles.dartsLegHero}
            resizeMode="cover"
          />
          <Text style={styles.dartsLegTitle}>Session Complete</Text>
          <Text style={styles.dartsLegSubtitle}>Thanks for completing the quiz.</Text>

          <Pressable
            style={({pressed}) => [
              styles.dartsLegRestartBtn,
              pressed && styles.dartsLegPressed,
            ]}
            onPress={onRestart}>
            <Text style={styles.dartsLegRestartLabel}>Restart</Text>
          </Pressable>
          <Pressable
            style={({pressed}) => [styles.dartsLegExitBtn, pressed && styles.dartsLegPressed]}
            onPress={onExit}>
            <Text style={styles.dartsLegExitLabel}>Exit</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  dartsLegRoot: {
    flex: 1,
  },
  dartsLegHeader: {
    paddingHorizontal: dartsLegMetrics.listPadding,
    paddingTop: 14,
    paddingBottom: 13.5,
    borderBottomWidth: 1.5,
    borderBottomColor: dartsLegColors.cardMuted,
    backgroundColor: dartsLegColors.black,
  },
  dartsLegHeaderTitle: {
    color: dartsLegColors.text,
    fontSize: 17,
    fontWeight: '600',
  },
  dartsLegContent: {
    flex: 1,
    paddingHorizontal: dartsLegMetrics.listPadding,
    paddingTop: 14,
    paddingBottom: 16,
    alignItems: 'center',
    gap: 14,
    justifyContent: 'center',
  },
  dartsLegHero: {},
  dartsLegTitle: {
    color: dartsLegColors.text,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 50,
  },
  dartsLegSubtitle: {
    color: dartsLegColors.textMuted,
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 8,
  },
  dartsLegRestartBtn: {
    width: '90%',

    backgroundColor: dartsLegColors.primary,
    borderRadius: dartsLegMetrics.buttonRadius,
    paddingVertical: 16,
    alignItems: 'center',
  },
  dartsLegRestartLabel: {
    color: dartsLegColors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  dartsLegExitBtn: {
    width: '90%',
    backgroundColor: dartsLegColors.card,
    borderWidth: 1.5,
    borderColor: dartsLegColors.cardMuted,
    borderRadius: dartsLegMetrics.buttonRadius,
    paddingVertical: 16,
    alignItems: 'center',
  },
  dartsLegExitLabel: {
    color: dartsLegColors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  dartsLegPressed: {
    opacity: 0.9,
  },
});
