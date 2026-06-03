import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {HistoryCard} from '../components/HistoryCard';
import {MainGradientLayout} from '../components/MainGradientLayout';
import {ScreenHeader} from '../components/ScreenHeader';
import {historyArticles} from '../data/historyArticles';
import {useMainNavigation} from '../navigation/hooks';
import {metrics} from '../theme/theme';
import {shareContent} from '../utils/shareContent';
import {
  isScrollableScreenHeader,
  scrollableHeaderStyles,
} from '../utils/scrollableHeader';

export function HistoryListScreen() {
  const navigation = useMainNavigation();
  const header = <ScreenHeader title="Darts History" />;

  return (
    <MainGradientLayout>
      {!isScrollableScreenHeader && header}

      <FlatList
        data={historyArticles}
        keyExtractor={item => item.id}
        ListHeaderComponent={isScrollableScreenHeader ? header : undefined}
        contentContainerStyle={
          isScrollableScreenHeader
            ? scrollableHeaderStyles.listContent
            : styles.list
        }
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({item}) => (
          <View
            style={
              isScrollableScreenHeader
                ? scrollableHeaderStyles.listItem
                : undefined
            }>
            <HistoryCard
              article={item}
              onPress={() =>
                navigation.navigate('HistoryArticle', {articleId: item.id})
              }
              onShare={() => shareContent(item)}
            />
          </View>
        )}
      />
    </MainGradientLayout>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: metrics.listPadding,
    paddingTop: 14,
    paddingBottom: 24,
  },
  separator: {
    height: 12,
  },
});
