import React from 'react';
import {NavigationContainer, DarkTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {DartsLegOnboardingScreen} from '../dartsLegScrn/DartsLegOnboardingScreen';
import {DartsLegSplashScreen} from '../dartsLegScrn/DartsLegSplashScreen';
import {dartsLegColors} from '../dartsLegThm/DartsLegTheme';
import {DartsLegMainNavigator} from './DartsLegMainNavigator';
import {dartsLegNavigationRef} from './DartsLegRootNavigation';
import {DartsLegRootStackParamList} from './DartsLegTypes';

const Stack = createNativeStackNavigator<DartsLegRootStackParamList>();

const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: dartsLegColors.background,
    card: dartsLegColors.background,
    text: dartsLegColors.text,
    border: 'transparent',
    notification: dartsLegColors.accent,
  },
};

export function DartsLegRootNavigator() {
  return (
    <NavigationContainer ref={dartsLegNavigationRef} theme={theme}>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          contentStyle: {backgroundColor: 'transparent'},
        }}>
        <Stack.Screen name="Splash" component={DartsLegSplashScreen} />
        <Stack.Screen name="Onboarding" component={DartsLegOnboardingScreen} />
        <Stack.Screen name="Main" component={DartsLegMainNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
