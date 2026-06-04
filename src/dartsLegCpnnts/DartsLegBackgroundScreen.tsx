import type {ReactNode} from 'react';
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {dartsLegColors} from '../dartsLegThm/DartsLegTheme';

type DartsLegBackgroundScreenProps = {
  children: ReactNode;
  scroll?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

export function DartsLegBackgroundScreen({children}: DartsLegBackgroundScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <ImageBackground
      source={require('../dartsLegAssts/background.png')}
      style={styles.dartsLegRoot}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentInsetAdjustmentBehavior="never"
        automaticallyAdjustContentInsets={false}
        style={styles.dartsLegFlex}
        contentContainerStyle={styles.dartsLegScrollContent}
        showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  dartsLegRoot: {
    flex: 1,
    backgroundColor: dartsLegColors.background,
  },
  dartsLegScrollContent: {
    flexGrow: 1,
  },
  dartsLegContent: {
    flexGrow: 1,
  },
  dartsLegFlex: {
    flex: 1,
  },
});
