import React, {useState} from 'react';
import {
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {OnboardingDots} from '../components/OnboardingDots';
import {onboardingSlides} from '../data/onboardingSlides';
import {colors, metrics} from '../theme/theme';
import {RootStackParamList} from '../navigation/types';

export function OnboardingScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const [slideIndex, setSlideIndex] = useState(0);

  const slide = onboardingSlides[slideIndex];
  const isLastSlide = slideIndex >= onboardingSlides.length - 1;

  const finish = () => {
    navigation.replace('Main');
  };

  const onPrimaryPress = () => {
    if (isLastSlide) {
      finish();
      return;
    }
    setSlideIndex(prev => prev + 1);
  };

  if (!slide) {
    return null;
  }

  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}
        bounces={false}>
        <ImageBackground
          source={slide.image}
          style={styles.background}
          resizeMode="cover">
          <View
            style={[
              styles.footer,
              {paddingBottom: Math.max(insets.bottom, 65)},
            ]}>
            <Text style={styles.title}>{slide.title}</Text>
            <Text style={styles.subtitle}>{slide.subtitle}</Text>

            <OnboardingDots
              count={onboardingSlides.length}
              activeIndex={slideIndex}
            />

            <Pressable
              style={({pressed}) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
              onPress={onPrimaryPress}>
              <Text style={styles.buttonLabel}>{slide.ctaLabel}</Text>
            </Pressable>
          </View>
        </ImageBackground>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.black,
  },
  background: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  footer: {
    paddingHorizontal: metrics.screenPadding,
    paddingTop: 24,
    gap: 22,
    alignItems: 'center',
  },
  title: {
    color: colors.text,
    fontSize: 21,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 31.5,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 15,
    fontWeight: '400',
    textAlign: 'center',
    lineHeight: 24.75,
    maxWidth: 320,
  },
  button: {
    width: '98%',

    height: 48,
    borderRadius: metrics.buttonRadius,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  buttonPressed: {
    opacity: 0.88,
  },
  buttonLabel: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
});
