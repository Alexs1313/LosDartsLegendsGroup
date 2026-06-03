export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Main: undefined;
};

export type MainStackParamList = {
  Tabs: undefined;
  HistoryArticle: {articleId: string};
  HallOfFameLegend: {legendId: string};
};

export type MainTabParamList = {
  History: undefined;
  HallOfFame: undefined;
  Timeline: undefined;
  Quiz: undefined;
  Game: undefined;
  Favorites: undefined;
};
