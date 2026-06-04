import React, {useMemo} from 'react';
import {FlatList, ScrollView, StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {DartsLegContentCard} from '../dartsLegCpnnts/DartsLegContentCard';
import {DartsLegMainGradientLayout} from '../dartsLegCpnnts/DartsLegMainGradientLayout';
import {DartsLegScreenHeader} from '../dartsLegCpnnts/DartsLegScreenHeader';
import {useDartsLegFavorites} from '../dartsLegCtx/DartsLegFavoritesContext';
import {dartsLegGetHallOfFameLegend} from '../dartsLegData/DartsLegHallOfFameLegends';
import {dartsLegGetHistoryArticle} from '../dartsLegData/DartsLegHistoryArticles';
import {useDartsLegMainNavigation} from '../dartsLegNav/DartsLegHooks';
import type {DartsLegMainTabParamList} from '../dartsLegNav/DartsLegTypes';
import {dartsLegMetrics} from '../dartsLegThm/DartsLegTheme';
import {dartsLegShareContent} from '../dartsLegUtil/DartsLegShareContent';
import {
  dartsLegIsScrollableScreenHeader,
  dartsLegScrollableHeaderStyles,
} from '../dartsLegUtil/DartsLegScrollableHeader';
import {DartsLegFavoritesEmptyView} from './favorites/DartsLegFavoritesEmptyView';
import type {DartsLegContentCardItem} from '../dartsLegCpnnts/DartsLegContentCard';

type FavoriteEntry = {
  id: string;
  kind: 'history' | 'hof';
  item: DartsLegContentCardItem;
};

export function DartsLegFavoritesScreen() {
  const {favoriteIds} = useDartsLegFavorites();
  const navigation = useDartsLegMainNavigation();
  const tabNavigation =
    useNavigation<BottomTabNavigationProp<DartsLegMainTabParamList>>();

  const favorites = useMemo(() => {
    const entries: FavoriteEntry[] = [];

    for (const id of favoriteIds) {
      const article = dartsLegGetHistoryArticle(id);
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

      const legend = dartsLegGetHallOfFameLegend(id);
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

  const header = <DartsLegScreenHeader title="Favorites" />;

  return (
    <DartsLegMainGradientLayout>
      {!dartsLegIsScrollableScreenHeader && header}

      {favorites.length === 0 ? (
        dartsLegIsScrollableScreenHeader ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.dartsLegEmptyScroll}>
            {header}
            <DartsLegFavoritesEmptyView
              onExplore={() => tabNavigation.navigate('History')}
            />
          </ScrollView>
        ) : (
          <DartsLegFavoritesEmptyView
            onExplore={() => tabNavigation.navigate('History')}
          />
        )
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={entry => entry.id}
          ListHeaderComponent={dartsLegIsScrollableScreenHeader ? header : undefined}
          contentContainerStyle={
            dartsLegIsScrollableScreenHeader
              ? dartsLegScrollableHeaderStyles.dartsLegListContent
              : styles.dartsLegList
          }
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.dartsLegSeparator} />}
          renderItem={({item: entry}) => (
            <View
              style={
                dartsLegIsScrollableScreenHeader
                  ? dartsLegScrollableHeaderStyles.dartsLegListItem
                  : undefined
              }>
              <DartsLegContentCard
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
                const article = dartsLegGetHistoryArticle(entry.id);
                if (article) {
                  dartsLegShareContent(article);
                  return;
                }
                const legend = dartsLegGetHallOfFameLegend(entry.id);
                if (legend) {
                  dartsLegShareContent(legend);
                }
              }}
              />
            </View>
          )}
        />
      )}
    </DartsLegMainGradientLayout>
  );
}

const styles = StyleSheet.create({
  dartsLegEmptyScroll: {
    flexGrow: 1,
  },
  dartsLegList: {
    paddingHorizontal: dartsLegMetrics.listPadding,
    paddingTop: 14,
    paddingBottom: 24,
  },
  dartsLegSeparator: {
    height: 18,
  },
});
