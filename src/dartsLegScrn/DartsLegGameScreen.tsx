import React, {useCallback, useState} from 'react';
import {DartsLegMainGradientLayout} from '../dartsLegCpnnts/DartsLegMainGradientLayout';
import {DartsLegGameIntroView} from './game/DartsLegGameIntroView';
import {DartsLegGameOverView} from './game/DartsLegGameOverView';
import {DartsLegGameSessionView} from './game/DartsLegGameSessionView';
import Orientation from 'react-native-orientation-locker';
import {useFocusEffect} from '@react-navigation/native';

type GamePhase = 'intro' | 'session' | 'over';

export function DartsLegGameScreen() {
  const [phase, setPhase] = useState<GamePhase>('intro');
  const [sessionKey, setSessionKey] = useState(0);

  useFocusEffect(
    useCallback(() => {
      Orientation.lockToPortrait();
      return () => {
        Orientation.unlockAllOrientations();
      };
    }, []),
  );

  const startSession = () => {
    setSessionKey(prev => prev + 1);
    setPhase('session');
  };

  const restartSession = () => {
    setSessionKey(prev => prev + 1);
    setPhase('session');
  };

  const exitToIntro = () => {
    setPhase('intro');
  };

  return (
    <DartsLegMainGradientLayout>
      {phase === 'intro' ? <DartsLegGameIntroView onStart={startSession} /> : null}
      {phase === 'session' ? (
        <DartsLegGameSessionView
          sessionKey={sessionKey}
          onGameOver={() => setPhase('over')}
          onExit={exitToIntro}
        />
      ) : null}
      {phase === 'over' ? (
        <DartsLegGameOverView
          onTryAgain={restartSession}
          onBack={exitToIntro}
          onExit={exitToIntro}
        />
      ) : null}
    </DartsLegMainGradientLayout>
  );
}
