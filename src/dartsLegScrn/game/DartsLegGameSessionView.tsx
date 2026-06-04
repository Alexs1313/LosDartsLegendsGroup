import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  Animated,
  Image,
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {DartsLegQuizLeaveModal} from '../../dartsLegCpnnts/DartsLegQuizLeaveModal';
import {DartsLegScreenHeader} from '../../dartsLegCpnnts/DartsLegScreenHeader';
import type {DartsLegHallOfFameLegend} from '../../dartsLegData/DartsLegHallOfFameLegends';
import {dartsLegColors, dartsLegMetrics} from '../../dartsLegThm/DartsLegTheme';
import {
  getObjectiveForScore,
  isLegendInObjective,
  pickSpawnLegend,
  pickSpawnX,
} from '../../dartsLegUtil/DartsLegTapGameHelpers';

const ICON_SIZE = 72;
const SPAWN_INTERVAL_MS = 1300;
const FALL_DURATION_MS = 4200;
const FIELD_PADDING = 12;

type FallingIcon = {
  key: string;
  legend: DartsLegHallOfFameLegend;
  x: number;
  translateY: Animated.Value;
};

type DartsLegGameSessionViewProps = {
  sessionKey: number;
  onGameOver: () => void;
  onExit: () => void;
};

export function DartsLegGameSessionView({
  sessionKey,
  onGameOver,
  onExit,
}: DartsLegGameSessionViewProps) {
  const [score, setScore] = useState(0);
  const [icons, setIcons] = useState<FallingIcon[]>([]);
  const [fieldSize, setFieldSize] = useState({width: 0, height: 0});
  const [showLeaveModal, setShowLeaveModal] = useState(false);

  const scoreRef = useRef(0);
  const endedRef = useRef(false);
  const spawnCounterRef = useRef(0);

  scoreRef.current = score;
  const objective = getObjectiveForScore(score);

  const endGame = useCallback(() => {
    if (endedRef.current) {
      return;
    }
    endedRef.current = true;
    onGameOver();
  }, [onGameOver]);

  const removeIcon = useCallback((key: string) => {
    setIcons(prev => prev.filter(icon => icon.key !== key));
  }, []);

  const handleMissedTarget = useCallback(
    (legendId: string) => {
      const currentObjective = getObjectiveForScore(scoreRef.current);
      if (isLegendInObjective(legendId, currentObjective)) {
        endGame();
      }
    },
    [endGame],
  );

  const handleTap = useCallback(
    (icon: FallingIcon) => {
      if (endedRef.current) {
        return;
      }

      icon.translateY.stopAnimation();
      removeIcon(icon.key);

      const currentObjective = getObjectiveForScore(scoreRef.current);
      if (isLegendInObjective(icon.legend.id, currentObjective)) {
        setScore(prev => prev + 1);
        return;
      }

      endGame();
    },
    [endGame, removeIcon],
  );

  const spawnIcon = useCallback(() => {
    if (endedRef.current || fieldSize.height <= 0) {
      return;
    }

    const legend = pickSpawnLegend();
    const x = pickSpawnX(fieldSize.width, ICON_SIZE, FIELD_PADDING);
    const translateY = new Animated.Value(-ICON_SIZE);
    const key = `falling-${sessionKey}-${spawnCounterRef.current++}`;

    setIcons(prev => [...prev, {key, legend, x, translateY}]);

    Animated.timing(translateY, {
      toValue: fieldSize.height + ICON_SIZE,
      duration: FALL_DURATION_MS,
      useNativeDriver: true,
    }).start(({finished}) => {
      if (!finished || endedRef.current) {
        return;
      }
      removeIcon(key);
      handleMissedTarget(legend.id);
    });
  }, [
    fieldSize.height,
    fieldSize.width,
    handleMissedTarget,
    removeIcon,
    sessionKey,
  ]);

  useEffect(() => {
    endedRef.current = false;
    setScore(0);
    setIcons([]);
    spawnCounterRef.current = 0;
  }, [sessionKey]);

  useEffect(() => {
    if (fieldSize.height <= 0) {
      return;
    }

    spawnIcon();
    const interval = setInterval(spawnIcon, SPAWN_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [fieldSize.height, sessionKey, spawnIcon]);

  const onFieldLayout = (event: LayoutChangeEvent) => {
    const {width, height} = event.nativeEvent.layout;
    setFieldSize({width, height});
  };

  return (
    <View style={styles.dartsLegRoot}>
      <DartsLegScreenHeader style={styles.dartsLegHeader}>
        <Text style={styles.dartsLegHeaderTitle}>Tap Challenge</Text>
        <Pressable onPress={() => setShowLeaveModal(true)} hitSlop={10}>
          <Text style={styles.dartsLegClose}>✕</Text>
        </Pressable>
      </DartsLegScreenHeader>

      <Text style={styles.dartsLegScore}>Score: {score}</Text>

      <View style={styles.dartsLegObjectiveCard}>
        <Text style={styles.dartsLegObjectiveLabel}>OBJECTIVE</Text>
        <Text style={styles.dartsLegObjectiveText}>{objective.label}</Text>
      </View>

      <View style={styles.dartsLegField} onLayout={onFieldLayout}>
        {icons.map(icon => (
          <Animated.View
            key={icon.key}
            style={[
              styles.dartsLegIconWrap,
              {
                left: icon.x,
                transform: [{translateY: icon.translateY}],
              },
            ]}>
            <Pressable
              onPress={() => handleTap(icon)}
              style={({pressed}) => [
                styles.dartsLegIconPressable,
                pressed && styles.dartsLegIconPressed,
              ]}>
              <Image
                source={icon.legend.image}
                style={styles.dartsLegIconImage}
                resizeMode="cover"
              />
            </Pressable>
          </Animated.View>
        ))}
      </View>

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
  dartsLegHeaderTitle: {
    color: dartsLegColors.text,
    fontSize: 17,
    fontWeight: '600',
  },
  dartsLegClose: {
    color: dartsLegColors.text,
    fontSize: 22,
    fontWeight: '600',
  },
  dartsLegScore: {
    color: dartsLegColors.text,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 14,
    marginBottom: 10,
  },
  dartsLegObjectiveCard: {
    marginHorizontal: dartsLegMetrics.listPadding,
    backgroundColor: dartsLegColors.card,
    borderRadius: dartsLegMetrics.cardRadius,
    borderWidth: 1.5,
    borderColor: dartsLegColors.cardMuted,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 4,
  },
  dartsLegObjectiveLabel: {
    color: dartsLegColors.gold,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  dartsLegObjectiveText: {
    color: dartsLegColors.text,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  dartsLegField: {
    flex: 1,
    marginTop: 12,
    overflow: 'hidden',
  },
  dartsLegIconWrap: {
    position: 'absolute',
    top: 0,
    width: ICON_SIZE,
    height: ICON_SIZE,
  },
  dartsLegIconPressable: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    borderRadius: ICON_SIZE / 2,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: dartsLegColors.cardMuted,
  },
  dartsLegIconPressed: {
    opacity: 0.85,
  },
  dartsLegIconImage: {
    width: '100%',
    height: '100%',
  },
});
