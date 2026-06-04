import {
  createNavigationContainerRef,
  StackActions,
} from '@react-navigation/native';

import type {DartsLegRootStackParamList} from './DartsLegTypes';

export const dartsLegNavigationRef =
  createNavigationContainerRef<DartsLegRootStackParamList>();

export function navigateRootScreen<
  RouteName extends keyof DartsLegRootStackParamList,
>(screen: RouteName, params?: DartsLegRootStackParamList[RouteName]) {
  if (!dartsLegNavigationRef.isReady()) {
    return;
  }

  dartsLegNavigationRef.navigate(screen as never, params as never);
}

export function replaceRootScreen<
  RouteName extends keyof DartsLegRootStackParamList,
>(screen: RouteName, params?: DartsLegRootStackParamList[RouteName]) {
  if (!dartsLegNavigationRef.isReady()) {
    return;
  }

  dartsLegNavigationRef.dispatch(StackActions.replace(screen, params));
}

export function resetToMain() {
  if (!dartsLegNavigationRef.isReady()) {
    return;
  }

  dartsLegNavigationRef.reset({
    index: 0,
    routes: [{name: 'Main'}],
  });
}
