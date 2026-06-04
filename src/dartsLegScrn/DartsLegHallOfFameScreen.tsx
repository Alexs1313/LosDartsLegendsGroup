import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {DartsLegContentCard} from '../dartsLegCpnnts/DartsLegContentCard';
import {DartsLegMainGradientLayout} from '../dartsLegCpnnts/DartsLegMainGradientLayout';
import {DartsLegScreenHeader} from '../dartsLegCpnnts/DartsLegScreenHeader';
import {dartsLegHallOfFameLegends} from '../dartsLegData/DartsLegHallOfFameLegends';
import {useDartsLegMainNavigation} from '../dartsLegNav/DartsLegHooks';
import {dartsLegMetrics} from '../dartsLegThm/DartsLegTheme';
import {dartsLegShareContent} from '../dartsLegUtil/DartsLegShareContent';
import {
  dartsLegIsScrollableScreenHeader,
  dartsLegScrollableHeaderStyles,
} from '../dartsLegUtil/DartsLegScrollableHeader';

export function DartsLegHallOfFameScreen() {
  const navigation = useDartsLegMainNavigation();
  const header = <DartsLegScreenHeader title="Hall of Fame" />;

  return (
    <DartsLegMainGradientLayout>
      {!dartsLegIsScrollableScreenHeader && header}

      <FlatList
        data={dartsLegHallOfFameLegends}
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
            <DartsLegContentCard
              item={item}
              onPress={() =>
                navigation.navigate('HallOfFameLegend', {legendId: item.id})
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
