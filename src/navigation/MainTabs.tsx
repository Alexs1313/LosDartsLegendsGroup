import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {images} from '../assets';
import {FavoritesScreen} from '../screens/FavoritesScreen';
import {GameScreen} from '../screens/GameScreen';
import {HallOfFameScreen} from '../screens/HallOfFameScreen';
import {HistoryListScreen} from '../screens/HistoryListScreen';
import {QuizScreen} from '../screens/QuizScreen';
import {TimelineScreen} from '../screens/TimelineScreen';
import {colors, metrics} from '../theme/theme';
import {MainTabParamList} from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const makeTabIcon =
  (source: ImageSourcePropType, label: string) =>
  ({focused}: {focused: boolean}) =>
    (
      <View style={styles.tabItem}>
        <Image
          source={source}
          style={[
            styles.icon,
            {tintColor: focused ? colors.primary : colors.textMuted},
          ]}
          resizeMode="contain"
        />
        <Text
          style={[
            styles.tabLabel,
            {color: focused ? colors.primary : colors.textMuted},
          ]}>
          {label}
        </Text>
      </View>
    );

const historyTabIcon = makeTabIcon(images.tabHistory, 'History');
const hallOfFameTabIcon = makeTabIcon(images.tabHallOfFame, 'Hall of Fame');
const timelineTabIcon = makeTabIcon(images.tabTimeline, 'Timeline');
const quizTabIcon = makeTabIcon(images.tabQuiz, 'Quiz');
const gameTabIcon = makeTabIcon(images.tabGame, 'Game');
const favoritesTabIcon = makeTabIcon(images.tabFavorites, 'Favorites');

export function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="History"
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
      }}>
      <Tab.Screen
        name="History"
        component={HistoryListScreen}
        options={{tabBarIcon: historyTabIcon}}
      />
      <Tab.Screen
        name="HallOfFame"
        component={HallOfFameScreen}
        options={{tabBarIcon: hallOfFameTabIcon}}
      />
      <Tab.Screen
        name="Timeline"
        component={TimelineScreen}
        options={{tabBarIcon: timelineTabIcon}}
      />
      <Tab.Screen
        name="Quiz"
        component={QuizScreen}
        options={{tabBarIcon: quizTabIcon}}
      />
      <Tab.Screen
        name="Game"
        component={GameScreen}
        options={{tabBarIcon: gameTabIcon}}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{tabBarIcon: favoritesTabIcon}}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.tabBar,
    borderTopWidth: 1.5,
    borderTopColor: colors.cardMuted,
    height: metrics.tabHeight,
    paddingTop: 12,
    paddingBottom: 18,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    minWidth: 62,
  },
  icon: {
    width: 19,
    height: 19,
  },
  tabLabel: {
    fontSize: 8.5,
    fontWeight: '500',
    textAlign: 'center',
  },
});
