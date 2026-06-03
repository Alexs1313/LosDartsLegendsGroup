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
import {QuizLeaveModal} from '../../components/QuizLeaveModal';
import type {HallOfFameLegend} from '../../data/hallOfFameLegends';
import {colors, metrics} from '../../theme/theme';
import {
  getObjectiveForScore,
  isLegendInObjective,
  pickSpawnLegend,
  pickSpawnX,
} from '../../utils/tapGameHelpers';

const ICON_SIZE = 72;
const SPAWN_INTERVAL_MS = 1300;
const FALL_DURATION_MS = 4200;
const FIELD_PADDING = 12;

type FallingIcon = {
  key: string;
  legend: HallOfFameLegend;
  x: number;
  translateY: Animated.Value;
};

type GameSessionViewProps = {
  sessionKey: number;
  onGameOver: () => void;
  onExit: () => void;
};

export function GameSessionView({
  sessionKey,
  onGameOver,
  onExit,
}: GameSessionViewProps) {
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
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tap Challenge</Text>
        <Pressable onPress={() => setShowLeaveModal(true)} hitSlop={10}>
          <Text style={styles.close}>✕</Text>
        </Pressable>
      </View>

      <Text style={styles.score}>Score: {score}</Text>

      <View style={styles.objectiveCard}>
        <Text style={styles.objectiveLabel}>OBJECTIVE</Text>
        <Text style={styles.objectiveText}>{objective.label}</Text>
      </View>

      <View style={styles.field} onLayout={onFieldLayout}>
        {icons.map(icon => (
          <Animated.View
            key={icon.key}
            style={[
              styles.iconWrap,
              {
                left: icon.x,
                transform: [{translateY: icon.translateY}],
              },
            ]}>
            <Pressable
              onPress={() => handleTap(icon)}
              style={({pressed}) => [
                styles.iconPressable,
                pressed && styles.iconPressed,
              ]}>
              <Image
                source={icon.legend.image}
                style={styles.iconImage}
                resizeMode="cover"
              />
            </Pressable>
          </Animated.View>
        ))}
      </View>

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
  close: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '600',
  },
  score: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 14,
    marginBottom: 10,
  },
  objectiveCard: {
    marginHorizontal: metrics.listPadding,
    backgroundColor: colors.card,
    borderRadius: metrics.cardRadius,
    borderWidth: 1.5,
    borderColor: colors.cardMuted,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 4,
  },
  objectiveLabel: {
    color: colors.gold,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  objectiveText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  field: {
    flex: 1,
    marginTop: 12,
    overflow: 'hidden',
  },
  iconWrap: {
    position: 'absolute',
    top: 0,
    width: ICON_SIZE,
    height: ICON_SIZE,
  },
  iconPressable: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    borderRadius: ICON_SIZE / 2,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.cardMuted,
  },
  iconPressed: {
    opacity: 0.85,
  },
  iconImage: {
    width: '100%',
    height: '100%',
  },
});
