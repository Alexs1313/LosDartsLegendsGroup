import React, {useState} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {QuizLeaveModal} from '../../components/QuizLeaveModal';
import {ScreenHeader} from '../../components/ScreenHeader';
import {colors, metrics} from '../../theme/theme';
import type {QuizQuestion} from '../../utils/quizHelpers';
import {
  isScrollableScreenHeader,
  scrollableHeaderStyles,
} from '../../utils/scrollableHeader';

type QuizSessionViewProps = {
  questions: QuizQuestion[];
  onComplete: () => void;
  onExit: () => void;
};

export function QuizSessionView({
  questions,
  onComplete,
  onExit,
}: QuizSessionViewProps) {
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
      return styles.optionIdle;
    }
    if (optionIndex === question.correctIndex) {
      return styles.optionCorrect;
    }
    if (optionIndex === selectedIndex && selectedIndex !== question.correctIndex) {
      return styles.optionWrong;
    }
    return styles.optionIdle;
  };

  const header = (
    <ScreenHeader style={styles.header}>
      <Text style={styles.progress}>
        Question {index + 1} / {questions.length}
      </Text>
      <Pressable onPress={() => setShowLeaveModal(true)} hitSlop={10}>
        <Text style={styles.close}>✕</Text>
      </Pressable>
    </ScreenHeader>
  );

  return (
    <View style={styles.root}>
      {!isScrollableScreenHeader && header}

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={
          isScrollableScreenHeader
            ? styles.scrollContentWithHeader
            : styles.scrollContent
        }
        showsVerticalScrollIndicator={false}>
        {isScrollableScreenHeader && header}
        <View
          style={
            isScrollableScreenHeader
              ? scrollableHeaderStyles.scrollBodyGap
              : styles.scrollContent
          }>
          <Image
            source={question.image}
            style={styles.image}
            resizeMode="cover"
          />
          <Text style={styles.prompt}>{question.prompt}</Text>

          <View style={styles.options}>
            {question.options.map((option, optionIndex) => (
              <Pressable
                key={`${question.id}-${optionIndex}`}
                disabled={answered}
                onPress={() => setSelectedIndex(optionIndex)}
                style={({pressed}) => [
                  styles.option,
                  getOptionStyle(optionIndex),
                  !answered && pressed && styles.optionPressed,
                ]}>
                <Text style={styles.optionLabel}>{option}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

      {answered ? (
        <View style={styles.footer}>
          <Pressable
            style={({pressed}) => [styles.nextBtn, pressed && styles.pressed]}
            onPress={handleNext}>
            <Text style={styles.nextLabel}>{isLast ? 'Finish' : 'Next'}</Text>
          </Pressable>
        </View>
      ) : null}

      <QuizLeaveModal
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
  root: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progress: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '600',
  },
  close: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '600',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: metrics.listPadding,
    paddingTop: 14,
    paddingBottom: 16,
    gap: 14,
  },
  scrollContentWithHeader: {
    paddingBottom: 16,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: metrics.imageRadius,
    backgroundColor: colors.cardMuted,
  },
  prompt: {
    color: colors.text,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
  },
  options: {
    gap: 10,
  },
  option: {
    borderRadius: metrics.buttonRadius,
    paddingVertical: 16,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderWidth: 1.5,
  },
  optionIdle: {
    backgroundColor: colors.card,
    borderColor: colors.cardMuted,
  },
  optionCorrect: {
    backgroundColor: colors.quizCorrect,
    borderColor: colors.quizCorrect,
  },
  optionWrong: {
    backgroundColor: colors.quizWrong,
    borderColor: colors.quizWrong,
  },
  optionPressed: {
    opacity: 0.9,
  },
  optionLabel: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: metrics.listPadding,
    paddingBottom: 12,
  },
  nextBtn: {
    backgroundColor: colors.primary,
    borderRadius: metrics.buttonRadius,
    paddingVertical: 16,
    alignItems: 'center',
  },
  nextLabel: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.9,
  },
});
