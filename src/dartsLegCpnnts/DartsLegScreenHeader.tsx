import type {ReactNode} from 'react';
import {StyleSheet, Text, View, type StyleProp, type ViewStyle} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {dartsLegColors, dartsLegMetrics} from '../dartsLegThm/DartsLegTheme';
import {dartsLegIsScrollableScreenHeader, dartsLegScrollableHeaderStyles} from '../dartsLegUtil/DartsLegScrollableHeader';

type DartsLegScreenHeaderProps = {
  title?: string;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function DartsLegScreenHeader({title, children, style}: DartsLegScreenHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.dartsLegHeader,
        {paddingTop: insets.top + 14},
        dartsLegIsScrollableScreenHeader && dartsLegScrollableHeaderStyles.dartsLegFullWidth,
        dartsLegIsScrollableScreenHeader && dartsLegScrollableHeaderStyles.dartsLegHeaderSpacing,
        style,
      ]}>
      {children ??
        (title ? <Text style={styles.dartsLegTitle}>{title}</Text> : null)}
    </View>
  );
}

const styles = StyleSheet.create({
  dartsLegHeader: {
    paddingHorizontal: dartsLegMetrics.listPadding,
    paddingBottom: 13.5,
    borderBottomWidth: 1.5,
    borderBottomColor: dartsLegColors.cardMuted,
    backgroundColor: dartsLegColors.black,
  },
  dartsLegTitle: {
    color: dartsLegColors.text,
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 25.5,
  },
});
