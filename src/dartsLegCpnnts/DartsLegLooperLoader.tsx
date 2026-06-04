import React, {useEffect, useRef} from 'react';
import {Animated, Easing, StyleSheet, View} from 'react-native';
import {dartsLegColors} from '../dartsLegThm/DartsLegTheme';

const SIZE = 100;
const BORDER = 8;

export function DartsLegLooperLoader() {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: 5000,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: false,
      }),
    );

    animation.start();
    return () => animation.stop();
  }, [progress]);

  const rotate = progress.interpolate({
    inputRange: [0, 0.1, 0.5, 0.9, 1],
    outputRange: ['0deg', '150deg', '0deg', '360deg', '0deg'],
  });

  const borderRadius = progress.interpolate({
    inputRange: [0, 0.1, 0.2, 0.5, 0.9, 1],
    outputRange: [50, 4, 0, 0, 50, 50],
  });

  return (
    <View style={styles.dartsLegWrap}>
      <Animated.View
        style={[
          styles.dartsLegLoader,
          {
            borderRadius,
            transform: [{rotate}],
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  dartsLegWrap: {
    width: SIZE,
    height: SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dartsLegLoader: {
    width: SIZE,
    height: SIZE,
    borderTopWidth: BORDER,
    borderBottomWidth: BORDER,
    borderLeftWidth: BORDER,
    borderRightWidth: BORDER,
    borderTopColor: dartsLegColors.accentPink,
    borderBottomColor: dartsLegColors.accentCoral,
    borderLeftColor: dartsLegColors.accentBlue,
    borderRightColor: dartsLegColors.accentGreen,
  },
});
