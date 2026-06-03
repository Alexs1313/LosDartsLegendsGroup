import React, {useMemo, useState} from 'react';
import {MainGradientLayout} from '../components/MainGradientLayout';
import {QuizCompleteView} from './quiz/QuizCompleteView';
import {QuizSessionView} from './quiz/QuizSessionView';
import {QuizSetupView} from './quiz/QuizSetupView';
import {
  buildQuizSession,
  type QuizMode,
  type QuizQuestion,
  type QuizQuestionCount,
} from '../utils/quizHelpers';
import {ScrollView} from 'react-native';

type QuizPhase = 'setup' | 'session' | 'complete';

export function QuizScreen() {
  const [phase, setPhase] = useState<QuizPhase>('setup');
  const [mode, setMode] = useState<QuizMode>('history');
  const [count, setCount] = useState<QuizQuestionCount>(5);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);

  const sessionQuestions = useMemo(() => questions, [questions]);

  const startSession = (nextMode: QuizMode, nextCount: QuizQuestionCount) => {
    setMode(nextMode);
    setCount(nextCount);
    setQuestions(buildQuizSession(nextMode, nextCount));
    setPhase('session');
  };

  const restartSession = () => {
    setQuestions(buildQuizSession(mode, count));
    setPhase('session');
  };

  const exitToSetup = () => {
    setQuestions([]);
    setPhase('setup');
  };

  return (
    <MainGradientLayout>
      {phase === 'setup' ? <QuizSetupView onStart={startSession} /> : null}
      {phase === 'session' ? (
        <QuizSessionView
          questions={sessionQuestions}
          onComplete={() => setPhase('complete')}
          onExit={exitToSetup}
        />
      ) : null}
      {phase === 'complete' ? (
        <QuizCompleteView onRestart={restartSession} onExit={exitToSetup} />
      ) : null}
    </MainGradientLayout>
  );
}
