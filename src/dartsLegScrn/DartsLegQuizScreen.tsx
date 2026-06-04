import React, {useMemo, useState} from 'react';
import {DartsLegMainGradientLayout} from '../dartsLegCpnnts/DartsLegMainGradientLayout';
import {DartsLegQuizCompleteView} from './quiz/DartsLegQuizCompleteView';
import {DartsLegQuizSessionView} from './quiz/DartsLegQuizSessionView';
import {DartsLegQuizSetupView} from './quiz/DartsLegQuizSetupView';
import {
  buildQuizSession,
  type DartsLegQuizMode,
  type DartsLegQuizQuestion,
  type DartsLegQuizQuestionCount,
} from '../dartsLegUtil/DartsLegQuizHelpers';
import {ScrollView} from 'react-native';

type QuizPhase = 'setup' | 'session' | 'complete';

export function DartsLegQuizScreen() {
  const [phase, setPhase] = useState<QuizPhase>('setup');
  const [mode, setMode] = useState<DartsLegQuizMode>('history');
  const [count, setCount] = useState<DartsLegQuizQuestionCount>(5);
  const [questions, setQuestions] = useState<DartsLegQuizQuestion[]>([]);

  const sessionQuestions = useMemo(() => questions, [questions]);

  const startSession = (nextMode: DartsLegQuizMode, nextCount: DartsLegQuizQuestionCount) => {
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
    <DartsLegMainGradientLayout>
      {phase === 'setup' ? <DartsLegQuizSetupView onStart={startSession} /> : null}
      {phase === 'session' ? (
        <DartsLegQuizSessionView
          questions={sessionQuestions}
          onComplete={() => setPhase('complete')}
          onExit={exitToSetup}
        />
      ) : null}
      {phase === 'complete' ? (
        <DartsLegQuizCompleteView onRestart={restartSession} onExit={exitToSetup} />
      ) : null}
    </DartsLegMainGradientLayout>
  );
}
