import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {DartsLegHistoryCard} from '../dartsLegCpnnts/DartsLegHistoryCard';
import {DartsLegMainGradientLayout} from '../dartsLegCpnnts/DartsLegMainGradientLayout';
import {DartsLegScreenHeader} from '../dartsLegCpnnts/DartsLegScreenHeader';
import {dartsLegHistoryArticles} from '../dartsLegData/DartsLegHistoryArticles';
import {useDartsLegMainNavigation} from '../dartsLegNav/DartsLegHooks';
import {dartsLegMetrics} from '../dartsLegThm/DartsLegTheme';
import {dartsLegShareContent} from '../dartsLegUtil/DartsLegShareContent';
import {
  dartsLegIsScrollableScreenHeader,
  dartsLegScrollableHeaderStyles,
} from '../dartsLegUtil/DartsLegScrollableHeader';

export function DartsLegHistoryListScreen() {
  const navigation = useDartsLegMainNavigation();
  const header = <DartsLegScreenHeader title="Darts History" />;

  return (
    <DartsLegMainGradientLayout>
      {!dartsLegIsScrollableScreenHeader && header}

      <FlatList
        data={dartsLegHistoryArticles}
        keyExtractor={item => item.id}
        ListHeaderComponent={dartsLegIsScrollableScreenHeader ? header : undefined}
        contentContainerStyle={
          dartsLegIsScrollableScreenHeader
            ? dartsLegScrollableHeaderStyles.dartsLegListContent
            : styles.dartsLegList
        }
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.dartsLegSeparator} />}
        renderItem={({item}) => (
          <View
            style={
              dartsLegIsScrollableScreenHeader
                ? dartsLegScrollableHeaderStyles.dartsLegListItem
                : undefined
            }>
            <DartsLegHistoryCard
              article={item}
              onPress={() =>
                navigation.navigate('HistoryArticle', {articleId: item.id})
              }
              onShare={() => dartsLegShareContent(item)}
            />
          </View>
        )}
      />
    </DartsLegMainGradientLayout>
  );
}

const styles = StyleSheet.create({
  dartsLegList: {
    paddingHorizontal: dartsLegMetrics.listPadding,
    paddingTop: 14,
    paddingBottom: 24,
  },
  dartsLegSeparator: {
    height: 12,
  },
});
