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
import {DartsLegArticleHeader} from '../dartsLegCpnnts/DartsLegArticleHeader';
import {DartsLegMainGradientLayout} from '../dartsLegCpnnts/DartsLegMainGradientLayout';
import {useDartsLegFavorites} from '../dartsLegCtx/DartsLegFavoritesContext';
import {dartsLegGetHistoryArticle} from '../dartsLegData/DartsLegHistoryArticles';
import {dartsLegColors, dartsLegMetrics} from '../dartsLegThm/DartsLegTheme';
import {DartsLegMainStackParamList} from '../dartsLegNav/DartsLegTypes';
import {dartsLegShareContent} from '../dartsLegUtil/DartsLegShareContent';
import {
  dartsLegIsScrollableScreenHeader,
  dartsLegScrollableHeaderStyles,
} from '../dartsLegUtil/DartsLegScrollableHeader';

export function DartsLegHistoryArticleScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<DartsLegMainStackParamList>>();
  const route = useRoute<RouteProp<DartsLegMainStackParamList, 'HistoryArticle'>>();
  const {isFavorite, toggleFavorite} = useDartsLegFavorites();

  const article = dartsLegGetHistoryArticle(route.params.articleId);

  if (!article) {
    return null;
  }

  const favorited = isFavorite(article.id);

  const header = (
    <DartsLegArticleHeader
      title={article.title}
      onBack={() => navigation.goBack()}
      favorited={favorited}
      onToggleFavorite={() => toggleFavorite(article.id)}
      onShare={() => dartsLegShareContent(article)}
    />
  );

  return (
    <DartsLegMainGradientLayout>
      {!dartsLegIsScrollableScreenHeader && header}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          dartsLegIsScrollableScreenHeader ? styles.dartsLegScrollWithHeader : styles.dartsLegScroll
        }>
        {dartsLegIsScrollableScreenHeader && header}
        <View
          style={
            dartsLegIsScrollableScreenHeader
              ? dartsLegScrollableHeaderStyles.dartsLegScrollBody
              : undefined
          }>
          <Image
            source={article.image}
            style={styles.dartsLegHero}
            resizeMode="cover"
          />
          {article.paragraphs.map((paragraph, index) => (
            <Text
              key={`${article.id}-p-${index}`}
              style={index === 0 ? styles.dartsLegLead : styles.dartsLegBody}>
              {paragraph}
            </Text>
          ))}
          <View style={styles.dartsLegBottomSpacer} />
        </View>
      </ScrollView>
    </DartsLegMainGradientLayout>
  );
}

const styles = StyleSheet.create({
  dartsLegScroll: {
    paddingHorizontal: dartsLegMetrics.listPadding,
    paddingTop: 14,
    paddingBottom: 32,
  },
  dartsLegScrollWithHeader: {
    paddingBottom: 32,
  },
  dartsLegHero: {
    width: '100%',
    height: 200,
    borderRadius: dartsLegMetrics.imageRadius,
    backgroundColor: dartsLegColors.cardMuted,
    marginBottom: 14,
  },
  dartsLegLead: {
    color: dartsLegColors.text,
    fontSize: 14,
    lineHeight: 23.8,
    marginBottom: 12,
  },
  dartsLegBody: {
    color: dartsLegColors.textMuted,
    fontSize: 13,
    lineHeight: 22.1,
    marginBottom: 12,
  },
  dartsLegBottomSpacer: {
    height: 24,
  },
});
