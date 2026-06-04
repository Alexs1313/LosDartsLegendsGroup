import React, {useEffect} from 'react';
import {ImageBackground, StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {dartsLegImages} from '../dartsLegAssts';
import {DartsLegLooperLoader} from '../dartsLegCpnnts/DartsLegLooperLoader';
import {dartsLegColors} from '../dartsLegThm/DartsLegTheme';
import {DartsLegRootStackParamList} from '../dartsLegNav/DartsLegTypes';

const SPLASH_DURATION_MS = 4000;

export function DartsLegSplashScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<DartsLegRootStackParamList>>();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    let cancelled = false;

    const timeout = setTimeout(() => {
      if (cancelled) {
        return;
      }
      navigation.replace('Onboarding');
    }, SPLASH_DURATION_MS);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [navigation]);

  return (
    <ImageBackground
      source={dartsLegImages.loaderBackground}
      style={styles.dartsLegRoot}
      resizeMode="cover">
      <View
        style={[styles.dartsLegContent, {paddingBottom: Math.max(insets.bottom, 24)}]}>
        <View style={styles.dartsLegLoaderArea}>
          <DartsLegLooperLoader />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  dartsLegRoot: {
    flex: 1,
    backgroundColor: dartsLegColors.background,
  },
  dartsLegContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dartsLegLoaderArea: {
    marginTop: 80,
    position: 'absolute',
    bottom: 40,
  },
});
