import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import type {RouteProp} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {ArticleHeader} from '../components/ArticleHeader';
import {MainGradientLayout} from '../components/MainGradientLayout';
import {useFavorites} from '../context/FavoritesContext';
import {getHistoryArticle} from '../data/historyArticles';
import {colors, metrics} from '../theme/theme';
import {MainStackParamList} from '../navigation/types';
import {shareContent} from '../utils/shareContent';
import {
  isScrollableScreenHeader,
  scrollableHeaderStyles,
} from '../utils/scrollableHeader';

export function HistoryArticleScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParamList>>();
  const route = useRoute<RouteProp<MainStackParamList, 'HistoryArticle'>>();
  const {isFavorite, toggleFavorite} = useFavorites();

  const article = getHistoryArticle(route.params.articleId);

  if (!article) {
    return null;
  }

  const favorited = isFavorite(article.id);

  const header = (
    <ArticleHeader
      title={article.title}
      onBack={() => navigation.goBack()}
      favorited={favorited}
      onToggleFavorite={() => toggleFavorite(article.id)}
      onShare={() => shareContent(article)}
    />
  );

  return (
    <MainGradientLayout>
      {!isScrollableScreenHeader && header}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          isScrollableScreenHeader ? styles.scrollWithHeader : styles.scroll
        }>
        {isScrollableScreenHeader && header}
        <View
          style={
            isScrollableScreenHeader
              ? scrollableHeaderStyles.scrollBody
              : undefined
          }>
          <Image
            source={article.image}
            style={styles.hero}
            resizeMode="cover"
          />
          {article.paragraphs.map((paragraph, index) => (
            <Text
              key={`${article.id}-p-${index}`}
              style={index === 0 ? styles.lead : styles.body}>
              {paragraph}
            </Text>
          ))}
          <View style={styles.bottomSpacer} />
        </View>
      </ScrollView>
    </MainGradientLayout>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: metrics.listPadding,
    paddingTop: 14,
    paddingBottom: 32,
  },
  scrollWithHeader: {
    paddingBottom: 32,
  },
  hero: {
    width: '100%',
    height: 200,
    borderRadius: metrics.imageRadius,
    backgroundColor: colors.cardMuted,
    marginBottom: 14,
  },
  lead: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 23.8,
    marginBottom: 12,
  },
  body: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 22.1,
    marginBottom: 12,
  },
  bottomSpacer: {
    height: 24,
  },
});
