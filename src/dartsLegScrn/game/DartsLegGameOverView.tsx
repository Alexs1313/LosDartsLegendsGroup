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

type DartsLegGameOverViewProps = {
  onTryAgain: () => void;
  onBack: () => void;
  onExit: () => void;
};

export function DartsLegGameOverView({onTryAgain, onBack, onExit}: DartsLegGameOverViewProps) {
  return (
    <View style={styles.dartsLegRoot}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}>
        <View style={styles.dartsLegContent}>
          <Image
            source={dartsLegImages.gameOver}
            style={styles.dartsLegHero}
            resizeMode="cover"
          />
          <Text style={styles.dartsLegTitle}>Challenge Over</Text>
          <Text style={styles.dartsLegSubtitle}>Wrong selection made.</Text>

          <Pressable
            style={({pressed}) => [
              styles.dartsLegPrimaryBtn,
              pressed && styles.dartsLegPressed,
            ]}
            onPress={onTryAgain}>
            <Text style={styles.dartsLegPrimaryLabel}>Try Again</Text>
          </Pressable>
          <Pressable
            style={({pressed}) => [
              styles.dartsLegSecondaryBtn,
              pressed && styles.dartsLegPressed,
            ]}
            onPress={onBack}>
            <Text style={styles.dartsLegSecondaryLabel}>Back</Text>
          </Pressable>
          <Pressable
            style={({pressed}) => [styles.dartsLegExitLink, pressed && styles.dartsLegPressed]}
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
  dartsLegContent: {
    flex: 1,
    paddingHorizontal: dartsLegMetrics.listPadding,
    paddingTop: 14,
    paddingBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  dartsLegHero: {
    width: 300,
    height: 300,
    borderRadius: dartsLegMetrics.cardRadius,
  },
  dartsLegTitle: {
    color: dartsLegColors.text,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  dartsLegSubtitle: {
    color: dartsLegColors.textMuted,
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 4,
  },
  dartsLegPrimaryBtn: {
    width: '90%',
    backgroundColor: dartsLegColors.primary,
    borderRadius: dartsLegMetrics.buttonRadius,
    paddingVertical: 16,
    alignItems: 'center',
  },
  dartsLegPrimaryLabel: {
    color: dartsLegColors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  dartsLegSecondaryBtn: {
    width: '90%',
    backgroundColor: dartsLegColors.card,
    borderWidth: 1.5,
    borderColor: dartsLegColors.cardMuted,
    borderRadius: dartsLegMetrics.buttonRadius,
    paddingVertical: 16,
    alignItems: 'center',
  },
  dartsLegSecondaryLabel: {
    color: dartsLegColors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  dartsLegExitLink: {
    paddingVertical: 8,
  },
  dartsLegExitLabel: {
    color: dartsLegColors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  dartsLegPressed: {
    opacity: 0.9,
  },
});
