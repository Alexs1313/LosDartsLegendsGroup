import {
  createNavigationContainerRef,
  StackActions,
} from '@react-navigation/native';

import type {RootStackParamList} from './types';

export const navigationRef =
  createNavigationContainerRef<RootStackParamList>();

export function navigateRootScreen<
  RouteName extends keyof RootStackParamList,
>(screen: RouteName, params?: RootStackParamList[RouteName]) {
  if (!navigationRef.isReady()) {
    return;
  }

  navigationRef.navigate(screen as never, params as never);
}

export function replaceRootScreen<
  RouteName extends keyof RootStackParamList,
>(screen: RouteName, params?: RootStackParamList[RouteName]) {
  if (!navigationRef.isReady()) {
    return;
  }

  navigationRef.dispatch(StackActions.replace(screen, params));
}

export function resetToMain() {
  if (!navigationRef.isReady()) {
    return;
  }

  navigationRef.reset({
    index: 0,
    routes: [{name: 'Main'}],
  });
}
