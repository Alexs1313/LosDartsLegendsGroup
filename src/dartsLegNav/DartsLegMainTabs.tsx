import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {dartsLegImages} from '../dartsLegAssts';
import {DartsLegFavoritesScreen} from '../dartsLegScrn/DartsLegFavoritesScreen';
import {DartsLegGameScreen} from '../dartsLegScrn/DartsLegGameScreen';
import {DartsLegHallOfFameScreen} from '../dartsLegScrn/DartsLegHallOfFameScreen';
import {DartsLegHistoryListScreen} from '../dartsLegScrn/DartsLegHistoryListScreen';
import {DartsLegQuizScreen} from '../dartsLegScrn/DartsLegQuizScreen';
import {DartsLegTimelineScreen} from '../dartsLegScrn/DartsLegTimelineScreen';
import {dartsLegColors, dartsLegMetrics} from '../dartsLegThm/DartsLegTheme';
import {DartsLegMainTabParamList} from './DartsLegTypes';

const Tab = createBottomTabNavigator<DartsLegMainTabParamList>();

const makeTabIcon =
  (source: ImageSourcePropType, label: string) =>
  ({focused}: {focused: boolean}) =>
    (
      <View style={styles.dartsLegTabItem}>
        <Image
          source={source}
          style={[
            styles.dartsLegIcon,
            {tintColor: focused ? dartsLegColors.primary : dartsLegColors.textMuted},
          ]}
          resizeMode="contain"
        />
        <Text
          style={[
            styles.dartsLegTabLabel,
            {color: focused ? dartsLegColors.primary : dartsLegColors.textMuted},
          ]}>
          {label}
        </Text>
      </View>
    );

const historyTabIcon = makeTabIcon(dartsLegImages.tabHistory, 'History');
const hallOfFameTabIcon = makeTabIcon(dartsLegImages.tabHallOfFame, 'Hall of Fame');
const timelineTabIcon = makeTabIcon(dartsLegImages.tabTimeline, 'Timeline');
const quizTabIcon = makeTabIcon(dartsLegImages.tabQuiz, 'Quiz');
const gameTabIcon = makeTabIcon(dartsLegImages.tabGame, 'Game');
const favoritesTabIcon = makeTabIcon(dartsLegImages.tabFavorites, 'Favorites');

export function DartsLegMainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="History"
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.dartsLegTabBar,
        tabBarActiveTintColor: dartsLegColors.primary,
        tabBarInactiveTintColor: dartsLegColors.textMuted,
      }}>
      <Tab.Screen
        name="History"
        component={DartsLegHistoryListScreen}
        options={{tabBarIcon: historyTabIcon}}
      />
      <Tab.Screen
        name="HallOfFame"
        component={DartsLegHallOfFameScreen}
        options={{tabBarIcon: hallOfFameTabIcon}}
      />
      <Tab.Screen
        name="Timeline"
        component={DartsLegTimelineScreen}
        options={{tabBarIcon: timelineTabIcon}}
      />
      <Tab.Screen
        name="Quiz"
        component={DartsLegQuizScreen}
        options={{tabBarIcon: quizTabIcon}}
      />
      <Tab.Screen
        name="Game"
        component={DartsLegGameScreen}
        options={{tabBarIcon: gameTabIcon}}
      />
      <Tab.Screen
        name="Favorites"
        component={DartsLegFavoritesScreen}
        options={{tabBarIcon: favoritesTabIcon}}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  dartsLegTabBar: {
    backgroundColor: dartsLegColors.tabBar,
    borderTopWidth: 1.5,
    borderTopColor: dartsLegColors.cardMuted,
    height: dartsLegMetrics.tabHeight,
    paddingTop: 12,
    paddingBottom: 18,
  },
  dartsLegTabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    minWidth: 62,
  },
  dartsLegIcon: {
    width: 19,
    height: 19,
  },
  dartsLegTabLabel: {
    fontSize: 8.5,
    fontWeight: '500',
    textAlign: 'center',
  },
});
