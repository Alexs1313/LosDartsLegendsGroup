import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {DartsLegFavoritesProvider} from '../dartsLegCtx/DartsLegFavoritesContext';
import {DartsLegHallOfFameLegendScreen} from '../dartsLegScrn/DartsLegHallOfFameLegendScreen';
import {DartsLegHistoryArticleScreen} from '../dartsLegScrn/DartsLegHistoryArticleScreen';
import {DartsLegMainTabs} from './DartsLegMainTabs';
import {DartsLegMainStackParamList} from './DartsLegTypes';

const Stack = createNativeStackNavigator<DartsLegMainStackParamList>();

export function DartsLegMainNavigator() {
  return (
    <DartsLegFavoritesProvider>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}>
        <Stack.Screen name="Tabs" component={DartsLegMainTabs} />
        <Stack.Screen name="HistoryArticle" component={DartsLegHistoryArticleScreen} />
        <Stack.Screen
          name="HallOfFameLegend"
          component={DartsLegHallOfFameLegendScreen}
        />
      </Stack.Navigator>
    </DartsLegFavoritesProvider>
  );
}
