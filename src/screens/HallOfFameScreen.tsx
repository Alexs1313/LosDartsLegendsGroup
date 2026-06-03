import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {ContentCard} from '../components/ContentCard';
import {MainGradientLayout} from '../components/MainGradientLayout';
import {ScreenHeader} from '../components/ScreenHeader';
import {hallOfFameLegends} from '../data/hallOfFameLegends';
import {useMainNavigation} from '../navigation/hooks';
import {metrics} from '../theme/theme';
import {shareContent} from '../utils/shareContent';
import {
  isScrollableScreenHeader,
  scrollableHeaderStyles,
} from '../utils/scrollableHeader';

export function HallOfFameScreen() {
  const navigation = useMainNavigation();
  const header = <ScreenHeader title="Hall of Fame" />;

  return (
    <MainGradientLayout>
      {!isScrollableScreenHeader && header}

      <FlatList
        data={hallOfFameLegends}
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
            <ContentCard
              item={item}
              onPress={() =>
                navigation.navigate('HallOfFameLegend', {legendId: item.id})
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
