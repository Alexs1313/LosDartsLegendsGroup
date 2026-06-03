import React, {useCallback, useState} from 'react';
import {MainGradientLayout} from '../components/MainGradientLayout';
import {GameIntroView} from './game/GameIntroView';
import {GameOverView} from './game/GameOverView';
import {GameSessionView} from './game/GameSessionView';
import Orientation from 'react-native-orientation-locker';
import {useFocusEffect} from '@react-navigation/native';

type GamePhase = 'intro' | 'session' | 'over';

export function GameScreen() {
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
    <MainGradientLayout>
      {phase === 'intro' ? <GameIntroView onStart={startSession} /> : null}
      {phase === 'session' ? (
        <GameSessionView
          sessionKey={sessionKey}
          onGameOver={() => setPhase('over')}
          onExit={exitToIntro}
        />
      ) : null}
      {phase === 'over' ? (
        <GameOverView
          onTryAgain={restartSession}
          onBack={exitToIntro}
          onExit={exitToIntro}
        />
      ) : null}
    </MainGradientLayout>
  );
}
