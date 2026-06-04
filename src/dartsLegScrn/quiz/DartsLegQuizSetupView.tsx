import React, {useState} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {DartsLegQuizChip} from '../../dartsLegCpnnts/DartsLegQuizChip';
import {DartsLegScreenHeader} from '../../dartsLegCpnnts/DartsLegScreenHeader';
import {dartsLegImages} from '../../dartsLegAssts';
import {dartsLegColors, dartsLegMetrics} from '../../dartsLegThm/DartsLegTheme';
import type {DartsLegQuizMode, DartsLegQuizQuestionCount} from '../../dartsLegUtil/DartsLegQuizHelpers';
import {dartsLegIsScrollableScreenHeader} from '../../dartsLegUtil/DartsLegScrollableHeader';

type DartsLegQuizSetupViewProps = {
  onStart: (mode: DartsLegQuizMode, count: DartsLegQuizQuestionCount) => void;
};

export function DartsLegQuizSetupView({onStart}: DartsLegQuizSetupViewProps) {
  const [mode, setMode] = useState<DartsLegQuizMode>('history');
  const [count, setCount] = useState<DartsLegQuizQuestionCount>(5);

  const header = <DartsLegScreenHeader title="Quiz" />;

  return (
    <View style={styles.dartsLegRoot}>
      {!dartsLegIsScrollableScreenHeader && header}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}>
        {dartsLegIsScrollableScreenHeader && header}
        <View style={styles.dartsLegContent}>
          <Image
            source={dartsLegImages.quizIntro}
            style={styles.dartsLegHero}
            resizeMode="cover"
          />
          <Text style={styles.dartsLegSubtitle}>Test your darts knowledge</Text>

          <Text style={styles.dartsLegSectionLabel}>MODE</Text>
          <View style={styles.dartsLegRow}>
            <DartsLegQuizChip
              label="History"
              selected={mode === 'history'}
              onPress={() => setMode('history')}
              flex
            />
            <DartsLegQuizChip
              label="Legends"
              selected={mode === 'legends'}
              onPress={() => setMode('legends')}
              flex
            />
            <DartsLegQuizChip
              label="Mixed"
              selected={mode === 'mixed'}
              onPress={() => setMode('mixed')}
              flex
            />
          </View>

          <Text style={styles.dartsLegSectionLabel}>QUESTIONS</Text>
          <View style={styles.dartsLegRow}>
            <DartsLegQuizChip
              label="5 Questions"
              selected={count === 5}
              onPress={() => setCount(5)}
              flex
            />
            <DartsLegQuizChip
              label="10 Questions"
              selected={count === 10}
              onPress={() => setCount(10)}
              flex
            />
          </View>

          <Pressable
            style={({pressed}) => [styles.dartsLegStartBtn, pressed && styles.dartsLegPressed]}
            onPress={() => onStart(mode, count)}>
            <Text style={styles.dartsLegStartLabel}>Start Quiz</Text>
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
    gap: 14,
  },
  dartsLegHero: {
    alignSelf: 'center',
  },
  dartsLegSubtitle: {
    color: dartsLegColors.textMuted,
    fontSize: 15,
    textAlign: 'center',
  },
  dartsLegSectionLabel: {
    color: dartsLegColors.text,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
    marginTop: 4,
  },
  dartsLegRow: {
    flexDirection: 'row',
    gap: 10,
  },
  dartsLegStartBtn: {
    marginTop: 'auto',
    backgroundColor: dartsLegColors.primary,
    borderRadius: dartsLegMetrics.buttonRadius,
    paddingVertical: 16,
    alignItems: 'center',
  },
  dartsLegStartLabel: {
    color: dartsLegColors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  dartsLegPressed: {
    opacity: 0.9,
  },
});
