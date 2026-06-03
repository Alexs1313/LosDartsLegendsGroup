import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {images} from '../../assets';
import {colors, metrics} from '../../theme/theme';

type GameOverViewProps = {
  onTryAgain: () => void;
  onBack: () => void;
  onExit: () => void;
};

export function GameOverView({onTryAgain, onBack, onExit}: GameOverViewProps) {
  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}>
        <View style={styles.content}>
          <Image
            source={images.gameOver}
            style={styles.hero}
            resizeMode="cover"
          />
          <Text style={styles.title}>Challenge Over</Text>
          <Text style={styles.subtitle}>Wrong selection made.</Text>

          <Pressable
            style={({pressed}) => [
              styles.primaryBtn,
              pressed && styles.pressed,
            ]}
            onPress={onTryAgain}>
            <Text style={styles.primaryLabel}>Try Again</Text>
          </Pressable>
          <Pressable
            style={({pressed}) => [
              styles.secondaryBtn,
              pressed && styles.pressed,
            ]}
            onPress={onBack}>
            <Text style={styles.secondaryLabel}>Back</Text>
          </Pressable>
          <Pressable
            style={({pressed}) => [styles.exitLink, pressed && styles.pressed]}
            onPress={onExit}>
            <Text style={styles.exitLabel}>Exit</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: metrics.listPadding,
    paddingTop: 14,
    paddingBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  hero: {
    width: 300,
    height: 300,
    borderRadius: metrics.cardRadius,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 4,
  },
  primaryBtn: {
    width: '90%',
    backgroundColor: colors.primary,
    borderRadius: metrics.buttonRadius,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryLabel: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryBtn: {
    width: '90%',
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.cardMuted,
    borderRadius: metrics.buttonRadius,
    paddingVertical: 16,
    alignItems: 'center',
  },
  secondaryLabel: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  exitLink: {
    paddingVertical: 8,
  },
  exitLabel: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.9,
  },
});
