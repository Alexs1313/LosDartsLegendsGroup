import React, {useEffect} from 'react';
import {ImageBackground, StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {images} from '../assets';
import {LooperLoader} from '../components/LooperLoader';
import {colors} from '../theme/theme';
import {RootStackParamList} from '../navigation/types';

const SPLASH_DURATION_MS = 4000;

export function SplashScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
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
      source={images.loaderBackground}
      style={styles.root}
      resizeMode="cover">
      <View
        style={[styles.content, {paddingBottom: Math.max(insets.bottom, 24)}]}>
        <View style={styles.loaderArea}>
          <LooperLoader />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderArea: {
    marginTop: 80,
    position: 'absolute',
    bottom: 40,
  },
});
