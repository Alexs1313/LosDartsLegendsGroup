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

type QuizCompleteViewProps = {
  onRestart: () => void;
  onExit: () => void;
};

export function QuizCompleteView({onRestart, onExit}: QuizCompleteViewProps) {
  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}>
        <View style={styles.content}>
          <Image
            source={images.quizResult}
            style={styles.hero}
            resizeMode="cover"
          />
          <Text style={styles.title}>Session Complete</Text>
          <Text style={styles.subtitle}>Thanks for completing the quiz.</Text>

          <Pressable
            style={({pressed}) => [
              styles.restartBtn,
              pressed && styles.pressed,
            ]}
            onPress={onRestart}>
            <Text style={styles.restartLabel}>Restart</Text>
          </Pressable>
          <Pressable
            style={({pressed}) => [styles.exitBtn, pressed && styles.pressed]}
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
  header: {
    paddingHorizontal: metrics.listPadding,
    paddingTop: 14,
    paddingBottom: 13.5,
    borderBottomWidth: 1.5,
    borderBottomColor: colors.cardMuted,
    backgroundColor: colors.black,
  },
  headerTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: metrics.listPadding,
    paddingTop: 14,
    paddingBottom: 16,
    alignItems: 'center',
    gap: 14,
    justifyContent: 'center',
  },
  hero: {},
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 50,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 8,
  },
  restartBtn: {
    width: '90%',

    backgroundColor: colors.primary,
    borderRadius: metrics.buttonRadius,
    paddingVertical: 16,
    alignItems: 'center',
  },
  restartLabel: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  exitBtn: {
    width: '90%',
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.cardMuted,
    borderRadius: metrics.buttonRadius,
    paddingVertical: 16,
    alignItems: 'center',
  },
  exitLabel: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.9,
  },
});
