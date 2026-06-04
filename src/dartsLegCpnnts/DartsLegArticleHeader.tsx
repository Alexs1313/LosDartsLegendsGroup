import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {dartsLegColors} from '../dartsLegThm/DartsLegTheme';
import {dartsLegIsScrollableScreenHeader, dartsLegScrollableHeaderStyles} from '../dartsLegUtil/DartsLegScrollableHeader';
import {DartsLegIconButton} from './DartsLegIconButton';

type DartsLegArticleHeaderProps = {
  title: string;
  onBack: () => void;
  onShare: () => void;
  favorited: boolean;
  onToggleFavorite: () => void;
};

export function DartsLegArticleHeader({
  title,
  onBack,
  onShare,
  favorited,
  onToggleFavorite,
}: DartsLegArticleHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.dartsLegHeader,
        {paddingTop: insets.top + 14},
        dartsLegIsScrollableScreenHeader && dartsLegScrollableHeaderStyles.dartsLegFullWidth,
        dartsLegIsScrollableScreenHeader && dartsLegScrollableHeaderStyles.dartsLegHeaderSpacing,
      ]}>
      <Pressable onPress={onBack} hitSlop={10} style={styles.dartsLegBackBtn}>
        <Text style={styles.dartsLegBackIcon}>‹</Text>
      </Pressable>
      <Text style={styles.dartsLegTitle} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.dartsLegActions}>
        <DartsLegIconButton
          label={favorited ? '★' : '☆'}
          active={favorited}
          onPress={onToggleFavorite}
        />
        <DartsLegIconButton label="↗" onPress={onShare} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dartsLegHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingBottom: 13.5,
    borderBottomWidth: 1.5,
    borderBottomColor: dartsLegColors.cardMuted,
    backgroundColor: dartsLegColors.black,
  },
  dartsLegBackBtn: {
    padding: 6,
  },
  dartsLegBackIcon: {
    color: dartsLegColors.text,
    fontSize: 28,
    fontWeight: '600',
    lineHeight: 28,
    marginTop: -2,
  },
  dartsLegTitle: {
    flex: 1,
    color: dartsLegColors.text,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 22.5,
  },
  dartsLegActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
