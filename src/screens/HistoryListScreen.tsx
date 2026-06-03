import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {HistoryCard} from '../components/HistoryCard';
import {MainGradientLayout} from '../components/MainGradientLayout';
import {historyArticles} from '../data/historyArticles';
import {useMainNavigation} from '../navigation/hooks';
import {colors, metrics} from '../theme/theme';
import {shareContent} from '../utils/shareContent';

export function HistoryListScreen() {
  const navigation = useMainNavigation();

  return (
    <MainGradientLayout>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Darts History</Text>
      </View>

      <FlatList
        data={historyArticles}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({item}) => (
          <HistoryCard
            article={item}
            onPress={() =>
              navigation.navigate('HistoryArticle', {articleId: item.id})
            }
            onShare={() => shareContent(item)}
          />
        )}
      />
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
    lineHeight: 25.5,
  },
  list: {
    paddingHorizontal: metrics.listPadding,
    paddingTop: 14,
    paddingBottom: 24,
  },
  separator: {
    height: 12,
  },
});
