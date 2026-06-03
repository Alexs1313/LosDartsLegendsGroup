import React, {useState} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {QuizChip} from '../../components/QuizChip';
import {images} from '../../assets';
import {colors, metrics} from '../../theme/theme';
import type {QuizMode, QuizQuestionCount} from '../../utils/quizHelpers';

type QuizSetupViewProps = {
  onStart: (mode: QuizMode, count: QuizQuestionCount) => void;
};

export function QuizSetupView({onStart}: QuizSetupViewProps) {
  const [mode, setMode] = useState<QuizMode>('history');
  const [count, setCount] = useState<QuizQuestionCount>(5);

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Quiz</Text>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}>
        <View style={styles.content}>
          <Image
            source={images.quizIntro}
            style={styles.hero}
            resizeMode="cover"
          />
          <Text style={styles.subtitle}>Test your darts knowledge</Text>

          <Text style={styles.sectionLabel}>MODE</Text>
          <View style={styles.row}>
            <QuizChip
              label="History"
              selected={mode === 'history'}
              onPress={() => setMode('history')}
              flex
            />
            <QuizChip
              label="Legends"
              selected={mode === 'legends'}
              onPress={() => setMode('legends')}
              flex
            />
            <QuizChip
              label="Mixed"
              selected={mode === 'mixed'}
              onPress={() => setMode('mixed')}
              flex
            />
          </View>

          <Text style={styles.sectionLabel}>QUESTIONS</Text>
          <View style={styles.row}>
            <QuizChip
              label="5 Questions"
              selected={count === 5}
              onPress={() => setCount(5)}
              flex
            />
            <QuizChip
              label="10 Questions"
              selected={count === 10}
              onPress={() => setCount(10)}
              flex
            />
          </View>

          <Pressable
            style={({pressed}) => [styles.startBtn, pressed && styles.pressed]}
            onPress={() => onStart(mode, count)}>
            <Text style={styles.startLabel}>Start Quiz</Text>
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
    gap: 14,
  },
  hero: {
    alignSelf: 'center',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 15,
    textAlign: 'center',
  },
  sectionLabel: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  startBtn: {
    marginTop: 'auto',
    backgroundColor: colors.primary,
    borderRadius: metrics.buttonRadius,
    paddingVertical: 16,
    alignItems: 'center',
  },
  startLabel: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.9,
  },
});
