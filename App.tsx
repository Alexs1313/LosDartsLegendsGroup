import React from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {DartsLegRootNavigator} from './src/dartsLegNav/DartsLegRootNavigator';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <StatusBar
        translucent
        barStyle="light-content"
        backgroundColor="transparent"
      />
      <DartsLegRootNavigator />
    </SafeAreaProvider>
  );
}

export default App;
