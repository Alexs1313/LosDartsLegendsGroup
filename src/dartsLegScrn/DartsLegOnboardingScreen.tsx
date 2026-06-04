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
import {DartsLegOnboardingDots} from '../dartsLegCpnnts/DartsLegOnboardingDots';
import {dartsLegOnboardingSlides} from '../dartsLegData/DartsLegOnboardingSlides';
import {dartsLegColors, dartsLegMetrics} from '../dartsLegThm/DartsLegTheme';
import {DartsLegRootStackParamList} from '../dartsLegNav/DartsLegTypes';

export function DartsLegOnboardingScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<DartsLegRootStackParamList>>();
  const insets = useSafeAreaInsets();
  const [slideIndex, setSlideIndex] = useState(0);

  const slide = dartsLegOnboardingSlides[slideIndex];
  const isLastSlide = slideIndex >= dartsLegOnboardingSlides.length - 1;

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
    <View style={styles.dartsLegRoot}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}
        bounces={false}>
        <ImageBackground
          source={slide.image}
          style={styles.dartsLegBackground}
          resizeMode="cover">
          <View
            style={[
              styles.dartsLegFooter,
              {paddingBottom: Math.max(insets.bottom, 65)},
            ]}>
            <Text style={styles.dartsLegTitle}>{slide.title}</Text>
            <Text style={styles.dartsLegSubtitle}>{slide.subtitle}</Text>

            <DartsLegOnboardingDots
              count={dartsLegOnboardingSlides.length}
              activeIndex={slideIndex}
            />

            <Pressable
              style={({pressed}) => [
                styles.dartsLegButton,
                pressed && styles.dartsLegButtonPressed,
              ]}
              onPress={onPrimaryPress}>
              <Text style={styles.dartsLegButtonLabel}>{slide.ctaLabel}</Text>
            </Pressable>
          </View>
        </ImageBackground>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  dartsLegRoot: {
    flex: 1,
    backgroundColor: dartsLegColors.black,
  },
  dartsLegBackground: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  dartsLegFooter: {
    paddingHorizontal: dartsLegMetrics.screenPadding,
    paddingTop: 24,
    gap: 22,
    alignItems: 'center',
  },
  dartsLegTitle: {
    color: dartsLegColors.text,
    fontSize: 21,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 31.5,
  },
  dartsLegSubtitle: {
    color: dartsLegColors.textMuted,
    fontSize: 15,
    fontWeight: '400',
    textAlign: 'center',
    lineHeight: 24.75,
    maxWidth: 320,
  },
  dartsLegButton: {
    width: '98%',

    height: 48,
    borderRadius: dartsLegMetrics.buttonRadius,
    backgroundColor: dartsLegColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  dartsLegButtonPressed: {
    opacity: 0.88,
  },
  dartsLegButtonLabel: {
    color: dartsLegColors.text,
    fontSize: 15,
    fontWeight: '600',
  },
});
