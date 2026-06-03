import React, {useEffect, useRef} from 'react';
import {Animated, Easing, StyleSheet, View} from 'react-native';
import {colors} from '../theme/theme';

const SIZE = 100;
const BORDER = 8;

export function LooperLoader() {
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
    <View style={styles.wrap}>
      <Animated.View
        style={[
          styles.loader,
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
  wrap: {
    width: SIZE,
    height: SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loader: {
    width: SIZE,
    height: SIZE,
    borderTopWidth: BORDER,
    borderBottomWidth: BORDER,
    borderLeftWidth: BORDER,
    borderRightWidth: BORDER,
    borderTopColor: colors.accentPink,
    borderBottomColor: colors.accentCoral,
    borderLeftColor: colors.accentBlue,
    borderRightColor: colors.accentGreen,
  },
});
