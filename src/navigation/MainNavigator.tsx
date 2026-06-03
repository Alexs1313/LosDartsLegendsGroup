import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {FavoritesProvider} from '../context/FavoritesContext';
import {HallOfFameLegendScreen} from '../screens/HallOfFameLegendScreen';
import {HistoryArticleScreen} from '../screens/HistoryArticleScreen';
import {MainTabs} from './MainTabs';
import {MainStackParamList} from './types';

const Stack = createNativeStackNavigator<MainStackParamList>();

export function MainNavigator() {
  return (
    <FavoritesProvider>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}>
        <Stack.Screen name="Tabs" component={MainTabs} />
        <Stack.Screen name="HistoryArticle" component={HistoryArticleScreen} />
        <Stack.Screen
          name="HallOfFameLegend"
          component={HallOfFameLegendScreen}
        />
      </Stack.Navigator>
    </FavoritesProvider>
  );
}
