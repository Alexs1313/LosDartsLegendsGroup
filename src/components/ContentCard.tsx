import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from 'react-native';
import {useFavorites} from '../context/FavoritesContext';
import {colors, metrics} from '../theme/theme';
import {IconButton} from './IconButton';

export type ContentCardItem = {
  id: string;
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
};

type ContentCardProps = {
  item: ContentCardItem;
  onPress: () => void;
  onShare: () => void;
};

export function ContentCard({item, onPress, onShare}: ContentCardProps) {
  const {isFavorite, toggleFavorite} = useFavorites();
  const favorited = isFavorite(item.id);

  return (
    <Pressable
      style={({pressed}) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}>
      <Image source={item.image} style={styles.image} />
      <View style={styles.footer}>
        <View style={styles.textBlock}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        </View>
        <View style={styles.actions}>
          <IconButton
            label={favorited ? '★' : '☆'}
            active={favorited}
            onPress={() => toggleFavorite(item.id)}
          />
          <IconButton label="↗" onPress={onShare} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.cardMuted,
    borderRadius: metrics.cardRadius,
    padding: 15.5,
    gap: 12,
  },
  cardPressed: {
    opacity: 0.92,
  },
  image: {
    width: '100%',
    height: 110,
    borderRadius: metrics.imageRadius,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 8,
  },
  textBlock: {
    flex: 1,
    gap: 3,
  },
  title: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 21,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 12,
    lineHeight: 18,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
