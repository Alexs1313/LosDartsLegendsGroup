import {Platform, StyleSheet} from 'react-native';
import {dartsLegMetrics} from '../dartsLegThm/DartsLegTheme';

/** On Android the screen header scrolls away with list/scroll content. */
export const dartsLegIsScrollableScreenHeader = Platform.OS === 'android';

export const dartsLegScrollableHeaderStyles = StyleSheet.create({
  dartsLegFullWidth: {
    alignSelf: 'stretch',
    width: '100%',
  },
  dartsLegHeaderSpacing: {
    marginBottom: 15,
  },
  dartsLegListContent: {
    paddingBottom: 24,
  },
  dartsLegListItem: {
    paddingHorizontal: dartsLegMetrics.listPadding,
  },
  dartsLegScrollBody: {
    paddingHorizontal: dartsLegMetrics.listPadding,
  },
  dartsLegScrollBodyGap: {
    paddingHorizontal: dartsLegMetrics.listPadding,
    paddingBottom: 16,
    gap: 14,
  },
});
