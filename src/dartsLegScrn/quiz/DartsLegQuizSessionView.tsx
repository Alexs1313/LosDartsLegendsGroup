import React, {useState} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {DartsLegQuizLeaveModal} from '../../dartsLegCpnnts/DartsLegQuizLeaveModal';
import {DartsLegScreenHeader} from '../../dartsLegCpnnts/DartsLegScreenHeader';
import {dartsLegColors, dartsLegMetrics} from '../../dartsLegThm/DartsLegTheme';
import type {DartsLegQuizQuestion} from '../../dartsLegUtil/DartsLegQuizHelpers';
import {
  dartsLegIsScrollableScreenHeader,
  dartsLegScrollableHeaderStyles,
} from '../../dartsLegUtil/DartsLegScrollableHeader';

type DartsLegQuizSessionViewProps = {
  questions: DartsLegQuizQuestion[];
  onComplete: () => void;
  onExit: () => void;
};

export function DartsLegQuizSessionView({
  questions,
  onComplete,
  onExit,
}: DartsLegQuizSessionViewProps) {
  const [index, setIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showLeaveModal, setShowLeaveModal] = useState(false);

  const question = questions[index];
  const isLast = index >= questions.length - 1;
  const answered = selectedIndex !== null;

  if (!question) {
    return null;
  }

  const handleNext = () => {
    if (!answered) {
      return;
    }
    if (isLast) {
      onComplete();
      return;
    }
    setIndex(prev => prev + 1);
    setSelectedIndex(null);
  };

  const getOptionStyle = (optionIndex: number) => {
    if (!answered) {
      return styles.dartsLegOptionIdle;
    }
    if (optionIndex === question.correctIndex) {
      return styles.dartsLegOptionCorrect;
    }
    if (optionIndex === selectedIndex && selectedIndex !== question.correctIndex) {
      return styles.dartsLegOptionWrong;
    }
    return styles.dartsLegOptionIdle;
  };

  const header = (
    <DartsLegScreenHeader style={styles.dartsLegHeader}>
      <Text style={styles.dartsLegProgress}>
        Question {index + 1} / {questions.length}
      </Text>
      <Pressable onPress={() => setShowLeaveModal(true)} hitSlop={10}>
        <Text style={styles.dartsLegClose}>✕</Text>
      </Pressable>
    </DartsLegScreenHeader>
  );

  return (
    <View style={styles.dartsLegRoot}>
      {!dartsLegIsScrollableScreenHeader && header}

      <ScrollView
        style={styles.dartsLegScroll}
        contentContainerStyle={
          dartsLegIsScrollableScreenHeader
            ? styles.dartsLegScrollContentWithHeader
            : styles.dartsLegScrollContent
        }
        showsVerticalScrollIndicator={false}>
        {dartsLegIsScrollableScreenHeader && header}
        <View
          style={
            dartsLegIsScrollableScreenHeader
              ? dartsLegScrollableHeaderStyles.dartsLegScrollBodyGap
              : styles.dartsLegScrollContent
          }>
          <Image
            source={question.image}
            style={styles.dartsLegImage}
            resizeMode="cover"
          />
          <Text style={styles.dartsLegPrompt}>{question.prompt}</Text>

          <View style={styles.dartsLegOptions}>
            {question.options.map((option, optionIndex) => (
              <Pressable
                key={`${question.id}-${optionIndex}`}
                disabled={answered}
                onPress={() => setSelectedIndex(optionIndex)}
                style={({pressed}) => [
                  styles.dartsLegOption,
                  getOptionStyle(optionIndex),
                  !answered && pressed && styles.dartsLegOptionPressed,
                ]}>
                <Text style={styles.dartsLegOptionLabel}>{option}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

      {answered ? (
        <View style={styles.dartsLegFooter}>
          <Pressable
            style={({pressed}) => [styles.dartsLegNextBtn, pressed && styles.dartsLegPressed]}
            onPress={handleNext}>
            <Text style={styles.dartsLegNextLabel}>{isLast ? 'Finish' : 'Next'}</Text>
          </Pressable>
        </View>
      ) : null}

      <DartsLegQuizLeaveModal
        visible={showLeaveModal}
        onStay={() => setShowLeaveModal(false)}
        onExit={() => {
          setShowLeaveModal(false);
          onExit();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  dartsLegRoot: {
    flex: 1,
  },
  dartsLegHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dartsLegProgress: {
    color: dartsLegColors.text,
    fontSize: 17,
    fontWeight: '600',
  },
  dartsLegClose: {
    color: dartsLegColors.text,
    fontSize: 22,
    fontWeight: '600',
  },
  dartsLegScroll: {
    flex: 1,
  },
  dartsLegScrollContent: {
    paddingHorizontal: dartsLegMetrics.listPadding,
    paddingTop: 14,
    paddingBottom: 16,
    gap: 14,
  },
  dartsLegScrollContentWithHeader: {
    paddingBottom: 16,
  },
  dartsLegImage: {
    width: '100%',
    height: 200,
    borderRadius: dartsLegMetrics.imageRadius,
    backgroundColor: dartsLegColors.cardMuted,
  },
  dartsLegPrompt: {
    color: dartsLegColors.text,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
  },
  dartsLegOptions: {
    gap: 10,
  },
  dartsLegOption: {
    borderRadius: dartsLegMetrics.buttonRadius,
    paddingVertical: 16,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderWidth: 1.5,
  },
  dartsLegOptionIdle: {
    backgroundColor: dartsLegColors.card,
    borderColor: dartsLegColors.cardMuted,
  },
  dartsLegOptionCorrect: {
    backgroundColor: dartsLegColors.quizCorrect,
    borderColor: dartsLegColors.quizCorrect,
  },
  dartsLegOptionWrong: {
    backgroundColor: dartsLegColors.quizWrong,
    borderColor: dartsLegColors.quizWrong,
  },
  dartsLegOptionPressed: {
    opacity: 0.9,
  },
  dartsLegOptionLabel: {
    color: dartsLegColors.text,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  dartsLegFooter: {
    paddingHorizontal: dartsLegMetrics.listPadding,
    paddingBottom: 12,
  },
  dartsLegNextBtn: {
    backgroundColor: dartsLegColors.primary,
    borderRadius: dartsLegMetrics.buttonRadius,
    paddingVertical: 16,
    alignItems: 'center',
  },
  dartsLegNextLabel: {
    color: dartsLegColors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  dartsLegPressed: {
    opacity: 0.9,
  },
});
