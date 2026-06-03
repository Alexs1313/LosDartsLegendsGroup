import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {colors} from '../theme/theme';
import {isScrollableScreenHeader, scrollableHeaderStyles} from '../utils/scrollableHeader';
import {IconButton} from './IconButton';

type ArticleHeaderProps = {
  title: string;
  onBack: () => void;
  onShare: () => void;
  favorited: boolean;
  onToggleFavorite: () => void;
};

export function ArticleHeader({
  title,
  onBack,
  onShare,
  favorited,
  onToggleFavorite,
}: ArticleHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.header,
        {paddingTop: insets.top + 14},
        isScrollableScreenHeader && scrollableHeaderStyles.fullWidth,
        isScrollableScreenHeader && scrollableHeaderStyles.headerSpacing,
      ]}>
      <Pressable onPress={onBack} hitSlop={10} style={styles.backBtn}>
        <Text style={styles.backIcon}>‹</Text>
      </Pressable>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.actions}>
        <IconButton
          label={favorited ? '★' : '☆'}
          active={favorited}
          onPress={onToggleFavorite}
        />
        <IconButton label="↗" onPress={onShare} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingBottom: 13.5,
    borderBottomWidth: 1.5,
    borderBottomColor: colors.cardMuted,
    backgroundColor: colors.black,
  },
  backBtn: {
    padding: 6,
  },
  backIcon: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '600',
    lineHeight: 28,
    marginTop: -2,
  },
  title: {
    flex: 1,
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 22.5,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
