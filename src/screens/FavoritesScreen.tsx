import React, {useMemo} from 'react';
import {FlatList, ScrollView, StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {ContentCard} from '../components/ContentCard';
import {MainGradientLayout} from '../components/MainGradientLayout';
import {ScreenHeader} from '../components/ScreenHeader';
import {useFavorites} from '../context/FavoritesContext';
import {getHallOfFameLegend} from '../data/hallOfFameLegends';
import {getHistoryArticle} from '../data/historyArticles';
import {useMainNavigation} from '../navigation/hooks';
import type {MainTabParamList} from '../navigation/types';
import {metrics} from '../theme/theme';
import {shareContent} from '../utils/shareContent';
import {
  isScrollableScreenHeader,
  scrollableHeaderStyles,
} from '../utils/scrollableHeader';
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

  const header = <ScreenHeader title="Favorites" />;

  return (
    <MainGradientLayout>
      {!isScrollableScreenHeader && header}

      {favorites.length === 0 ? (
        isScrollableScreenHeader ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.emptyScroll}>
            {header}
            <FavoritesEmptyView
              onExplore={() => tabNavigation.navigate('History')}
            />
          </ScrollView>
        ) : (
          <FavoritesEmptyView
            onExplore={() => tabNavigation.navigate('History')}
          />
        )
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={entry => entry.id}
          ListHeaderComponent={isScrollableScreenHeader ? header : undefined}
          contentContainerStyle={
            isScrollableScreenHeader
              ? scrollableHeaderStyles.listContent
              : styles.list
          }
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({item: entry}) => (
            <View
              style={
                isScrollableScreenHeader
                  ? scrollableHeaderStyles.listItem
                  : undefined
              }>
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
            </View>
          )}
        />
      )}
    </MainGradientLayout>
  );
}

const styles = StyleSheet.create({
  emptyScroll: {
    flexGrow: 1,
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
