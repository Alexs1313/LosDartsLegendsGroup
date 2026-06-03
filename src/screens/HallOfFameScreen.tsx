import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {ContentCard} from '../components/ContentCard';
import {MainGradientLayout} from '../components/MainGradientLayout';
import {hallOfFameLegends} from '../data/hallOfFameLegends';
import {useMainNavigation} from '../navigation/hooks';
import {colors, metrics} from '../theme/theme';
import {shareContent} from '../utils/shareContent';

export function HallOfFameScreen() {
  const navigation = useMainNavigation();

  return (
    <MainGradientLayout>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Hall of Fame</Text>
      </View>

      <FlatList
        data={hallOfFameLegends}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({item}) => (
          <ContentCard
            item={item}
            onPress={() =>
              navigation.navigate('HallOfFameLegend', {legendId: item.id})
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
