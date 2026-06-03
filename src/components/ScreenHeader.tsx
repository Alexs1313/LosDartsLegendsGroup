import type {ReactNode} from 'react';
import {StyleSheet, Text, View, type StyleProp, type ViewStyle} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {colors, metrics} from '../theme/theme';
import {isScrollableScreenHeader, scrollableHeaderStyles} from '../utils/scrollableHeader';

type ScreenHeaderProps = {
  title?: string;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function ScreenHeader({title, children, style}: ScreenHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.header,
        {paddingTop: insets.top + 14},
        isScrollableScreenHeader && scrollableHeaderStyles.fullWidth,
        isScrollableScreenHeader && scrollableHeaderStyles.headerSpacing,
        style,
      ]}>
      {children ??
        (title ? <Text style={styles.title}>{title}</Text> : null)}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: metrics.listPadding,
    paddingBottom: 13.5,
    borderBottomWidth: 1.5,
    borderBottomColor: colors.cardMuted,
    backgroundColor: colors.black,
  },
  title: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 25.5,
  },
});
