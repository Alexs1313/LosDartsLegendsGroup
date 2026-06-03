import type {ReactNode} from 'react';
import {StyleSheet, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {colors} from '../theme/theme';

type MainGradientLayoutProps = {
  children: ReactNode;
  edges?: ('top' | 'bottom')[];
};

export function MainGradientLayout({
  children,
  edges = ['top'],
}: MainGradientLayoutProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[colors.black, colors.gradientEnd]}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={[
          styles.content,
          edges.includes('top') && {paddingTop: insets.top},
          edges.includes('bottom') && {paddingBottom: insets.bottom},
        ]}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.black,
  },
  content: {
    flex: 1,
  },
});
