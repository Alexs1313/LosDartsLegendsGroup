import type {ReactNode} from 'react';
import {StyleSheet, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {dartsLegColors} from '../dartsLegThm/DartsLegTheme';

type DartsLegMainGradientLayoutProps = {
  children: ReactNode;
  edges?: ('top' | 'bottom')[];
};

export function DartsLegMainGradientLayout({
  children,
  edges = [],
}: DartsLegMainGradientLayoutProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.dartsLegRoot}>
      <LinearGradient
        colors={[dartsLegColors.black, dartsLegColors.gradientEnd]}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={[
          styles.dartsLegContent,
          edges.includes('top') && {paddingTop: insets.top},
          edges.includes('bottom') && {paddingBottom: insets.bottom},
        ]}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dartsLegRoot: {
    flex: 1,
    backgroundColor: dartsLegColors.black,
  },
  dartsLegContent: {
    flex: 1,
  },
});
