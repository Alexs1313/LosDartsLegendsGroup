import {Platform, StyleSheet} from 'react-native';
import {metrics} from '../theme/theme';

/** On Android the screen header scrolls away with list/scroll content. */
export const isScrollableScreenHeader = Platform.OS === 'android';

export const scrollableHeaderStyles = StyleSheet.create({
  fullWidth: {
    alignSelf: 'stretch',
    width: '100%',
  },
  headerSpacing: {
    marginBottom: 15,
  },
  listContent: {
    paddingBottom: 24,
  },
  listItem: {
    paddingHorizontal: metrics.listPadding,
  },
  scrollBody: {
    paddingHorizontal: metrics.listPadding,
  },
  scrollBodyGap: {
    paddingHorizontal: metrics.listPadding,
    paddingBottom: 16,
    gap: 14,
  },
});
