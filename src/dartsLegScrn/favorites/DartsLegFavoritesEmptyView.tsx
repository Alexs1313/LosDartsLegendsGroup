import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {dartsLegImages} from '../../dartsLegAssts';
import {dartsLegColors, dartsLegMetrics} from '../../dartsLegThm/DartsLegTheme';

type DartsLegFavoritesEmptyViewProps = {
  onExplore: () => void;
};

export function DartsLegFavoritesEmptyView({onExplore}: DartsLegFavoritesEmptyViewProps) {
  return (
    <View style={styles.dartsLegRoot}>
      <Image
        source={dartsLegImages.favoritesEmpty}
        style={styles.dartsLegHero}
        resizeMode="contain"
      />
      <Text style={styles.dartsLegTitle}>No Favorites Yet</Text>
      <Text style={styles.dartsLegSubtitle}>
        Save articles and profiles to find them quickly later.
      </Text>
      <Pressable
        style={({pressed}) => [styles.dartsLegExploreBtn, pressed && styles.dartsLegPressed]}
        onPress={onExplore}>
        <Text style={styles.dartsLegExploreLabel}>Explore</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  dartsLegRoot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 44,
    gap: 18,
  },
  dartsLegHero: {
    width: 300,
    height: 301,
    shadowColor: '#5b1b68',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.9,
    shadowRadius: 12,
    elevation: 8,
  },
  dartsLegTitle: {
    color: dartsLegColors.text,
    fontSize: 17,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 10,
  },
  dartsLegSubtitle: {
    color: dartsLegColors.textMuted,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 21.5,
    maxWidth: 280,
  },
  dartsLegExploreBtn: {
    alignSelf: 'stretch',
    marginTop: 6,
    backgroundColor: dartsLegColors.primary,
    borderRadius: dartsLegMetrics.buttonRadius,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  dartsLegExploreLabel: {
    color: dartsLegColors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  dartsLegPressed: {
    opacity: 0.9,
  },
});
