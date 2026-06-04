import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {dartsLegImages} from '../../dartsLegAssts';
import {DartsLegScreenHeader} from '../../dartsLegCpnnts/DartsLegScreenHeader';
import {dartsLegColors, dartsLegMetrics} from '../../dartsLegThm/DartsLegTheme';
import {dartsLegIsScrollableScreenHeader} from '../../dartsLegUtil/DartsLegScrollableHeader';

type DartsLegGameIntroViewProps = {
  onStart: () => void;
};

export function DartsLegGameIntroView({onStart}: DartsLegGameIntroViewProps) {
  const header = <DartsLegScreenHeader title="Game" />;

  return (
    <View style={styles.dartsLegRoot}>
      {!dartsLegIsScrollableScreenHeader && header}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}>
        {dartsLegIsScrollableScreenHeader && header}
        <View style={styles.dartsLegContent}>
          <Image source={dartsLegImages.gameIntro} resizeMode="cover" />
          <Text style={styles.dartsLegTitle}>Tap Challenge</Text>
          <Text style={styles.dartsLegSubtitle}>
            Tap only legends matching the objective.
          </Text>

          <Pressable
            style={({pressed}) => [styles.dartsLegStartBtn, pressed && styles.dartsLegPressed]}
            onPress={onStart}>
            <Text style={styles.dartsLegStartLabel}>Start</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  dartsLegRoot: {
    flex: 1,
  },
  dartsLegContent: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 14,
    paddingBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  dartsLegHero: {
    width: 300,
    height: 300,
    borderRadius: dartsLegMetrics.cardRadius,
    shadowColor: '#5b1b68',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.9,
    shadowRadius: 12,
    elevation: 8,
  },
  dartsLegTitle: {
    color: dartsLegColors.text,
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 30,
  },
  dartsLegSubtitle: {
    color: dartsLegColors.textMuted,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 23,
  },
  dartsLegStartBtn: {
    marginTop: 8,
    alignSelf: 'stretch',
    backgroundColor: dartsLegColors.primary,
    borderRadius: dartsLegMetrics.buttonRadius,
    paddingVertical: 16,
    alignItems: 'center',
  },
  dartsLegStartLabel: {
    color: dartsLegColors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  dartsLegPressed: {
    opacity: 0.9,
  },
});
