import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from 'react-native';
import {useDartsLegFavorites} from '../dartsLegCtx/DartsLegFavoritesContext';
import {dartsLegColors, dartsLegMetrics} from '../dartsLegThm/DartsLegTheme';
import {DartsLegIconButton} from './DartsLegIconButton';

export type DartsLegContentCardItem = {
  id: string;
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
};

type DartsLegContentCardProps = {
  item: DartsLegContentCardItem;
  onPress: () => void;
  onShare: () => void;
};

export function DartsLegContentCard({item, onPress, onShare}: DartsLegContentCardProps) {
  const {isFavorite, toggleFavorite} = useDartsLegFavorites();
  const favorited = isFavorite(item.id);

  return (
    <Pressable
      style={({pressed}) => [styles.dartsLegCard, pressed && styles.dartsLegCardPressed]}
      onPress={onPress}>
      <Image source={item.image} style={styles.dartsLegImage} />
      <View style={styles.dartsLegFooter}>
        <View style={styles.dartsLegTextBlock}>
          <Text style={styles.dartsLegTitle}>{item.title}</Text>
          <Text style={styles.dartsLegSubtitle}>{item.subtitle}</Text>
        </View>
        <View style={styles.dartsLegActions}>
          <DartsLegIconButton
            label={favorited ? '★' : '☆'}
            active={favorited}
            onPress={() => toggleFavorite(item.id)}
          />
          <DartsLegIconButton label="↗" onPress={onShare} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  dartsLegCard: {
    backgroundColor: dartsLegColors.card,
    borderWidth: 1.5,
    borderColor: dartsLegColors.cardMuted,
    borderRadius: dartsLegMetrics.cardRadius,
    padding: 15.5,
    gap: 12,
  },
  dartsLegCardPressed: {
    opacity: 0.92,
  },
  dartsLegImage: {
    width: '100%',
    height: 110,
    borderRadius: dartsLegMetrics.imageRadius,
  },
  dartsLegFooter: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 8,
  },
  dartsLegTextBlock: {
    flex: 1,
    gap: 3,
  },
  dartsLegTitle: {
    color: dartsLegColors.text,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 21,
  },
  dartsLegSubtitle: {
    color: dartsLegColors.textMuted,
    fontSize: 12,
    lineHeight: 18,
  },
  dartsLegActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
