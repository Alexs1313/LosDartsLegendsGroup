import React, {useMemo} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {ContentCard} from '../components/ContentCard';
import {MainGradientLayout} from '../components/MainGradientLayout';
import {useFavorites} from '../context/FavoritesContext';
import {getHallOfFameLegend} from '../data/hallOfFameLegends';
import {getHistoryArticle} from '../data/historyArticles';
import {useMainNavigation} from '../navigation/hooks';
import type {MainTabParamList} from '../navigation/types';
import {colors, metrics} from '../theme/theme';
import {shareContent} from '../utils/shareContent';
import {FavoritesEmptyView} from './favorites/FavoritesEmptyView';
import type {ContentCardItem} from '../components/ContentCard';

type FavoriteEntry = {
  id: string;
  kind: 'history' | 'hof';
  item: ContentCardItem;
};

export function FavoritesScreen() {
  const {favoriteIds} = useFavorites();
  const navigation = useMainNavigation();
  const tabNavigation =
    useNavigation<BottomTabNavigationProp<MainTabParamList>>();

  const favorites = useMemo(() => {
    const entries: FavoriteEntry[] = [];

    for (const id of favoriteIds) {
      const article = getHistoryArticle(id);
      if (article) {
        entries.push({
          id,
          kind: 'history',
          item: {
            id: article.id,
            title: article.title,
            subtitle: article.subtitle,
            image: article.image,
          },
        });
        continue;
      }

      const legend = getHallOfFameLegend(id);
      if (legend) {
        entries.push({
          id,
          kind: 'hof',
          item: {
            id: legend.id,
            title: legend.title,
            subtitle: legend.badge,
            image: legend.image,
          },
        });
      }
    }

    return entries;
  }, [favoriteIds]);

  return (
    <MainGradientLayout>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favorites</Text>
      </View>

      {favorites.length === 0 ? (
        <FavoritesEmptyView
          onExplore={() => tabNavigation.navigate('History')}
        />
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={entry => entry.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({item: entry}) => (
            <ContentCard
              item={entry.item}
              onPress={() => {
                if (entry.kind === 'history') {
                  navigation.navigate('HistoryArticle', {
                    articleId: entry.id,
                  });
                  return;
                }
                navigation.navigate('HallOfFameLegend', {legendId: entry.id});
              }}
              onShare={() => {
                const article = getHistoryArticle(entry.id);
                if (article) {
                  shareContent(article);
                  return;
                }
                const legend = getHallOfFameLegend(entry.id);
                if (legend) {
                  shareContent(legend);
                }
              }}
            />
          )}
        />
      )}
    </MainGradientLayout>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: metrics.listPadding,
    paddingTop: 14,
    paddingBottom: 13.5,
    borderBottomWidth: 1.5,
    borderBottomColor: colors.cardMuted,
    backgroundColor: colors.black,
  },
  headerTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: metrics.listPadding,
    paddingTop: 14,
    paddingBottom: 24,
  },
  separator: {
    height: 18,
  },
});
