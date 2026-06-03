import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {images} from '../../assets';
import {colors, metrics} from '../../theme/theme';

type FavoritesEmptyViewProps = {
  onExplore: () => void;
};

export function FavoritesEmptyView({onExplore}: FavoritesEmptyViewProps) {
  return (
    <View style={styles.root}>
      <Image
        source={images.favoritesEmpty}
        style={styles.hero}
        resizeMode="contain"
      />
      <Text style={styles.title}>No Favorites Yet</Text>
      <Text style={styles.subtitle}>
        Save articles and profiles to find them quickly later.
      </Text>
      <Pressable
        style={({pressed}) => [styles.exploreBtn, pressed && styles.pressed]}
        onPress={onExplore}>
        <Text style={styles.exploreLabel}>Explore</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 44,
    gap: 18,
  },
  hero: {
    width: 300,
    height: 301,
    shadowColor: '#5b1b68',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.9,
    shadowRadius: 12,
    elevation: 8,
  },
  title: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 10,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 21.5,
    maxWidth: 280,
  },
  exploreBtn: {
    alignSelf: 'stretch',
    marginTop: 6,
    backgroundColor: colors.primary,
    borderRadius: metrics.buttonRadius,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  exploreLabel: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.9,
  },
});
