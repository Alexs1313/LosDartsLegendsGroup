import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {images} from '../../assets';
import {ScreenHeader} from '../../components/ScreenHeader';
import {colors, metrics} from '../../theme/theme';
import {isScrollableScreenHeader} from '../../utils/scrollableHeader';

type GameIntroViewProps = {
  onStart: () => void;
};

export function GameIntroView({onStart}: GameIntroViewProps) {
  const header = <ScreenHeader title="Game" />;

  return (
    <View style={styles.root}>
      {!isScrollableScreenHeader && header}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}>
        {isScrollableScreenHeader && header}
        <View style={styles.content}>
          <Image source={images.gameIntro} resizeMode="cover" />
          <Text style={styles.title}>Tap Challenge</Text>
          <Text style={styles.subtitle}>
            Tap only legends matching the objective.
          </Text>

          <Pressable
            style={({pressed}) => [styles.startBtn, pressed && styles.pressed]}
            onPress={onStart}>
            <Text style={styles.startLabel}>Start</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 14,
    paddingBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  hero: {
    width: 300,
    height: 300,
    borderRadius: metrics.cardRadius,
    shadowColor: '#5b1b68',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.9,
    shadowRadius: 12,
    elevation: 8,
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 30,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 23,
  },
  startBtn: {
    marginTop: 8,
    alignSelf: 'stretch',
    backgroundColor: colors.primary,
    borderRadius: metrics.buttonRadius,
    paddingVertical: 16,
    alignItems: 'center',
  },
  startLabel: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.9,
  },
});
