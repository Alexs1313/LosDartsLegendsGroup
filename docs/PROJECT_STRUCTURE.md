# Los Darts Legends Group — структура проекта

Этот репозиторий следует тем же соглашениям, что **KindaSuspiciousIdeas** и **StackSpeechMasterLab**.

## Дерево `src/`

```
src/
├── assets/           # images/index.ts — все require() картинок
├── components/       # переиспользуемый UI (BackgroundScreen, …)
├── context/          # React Context для фич с общим состоянием
├── data/             # статика, утилиты домена (без AsyncStorage)
├── navigation/       # RootNavigator, MainTabs, types, rootNavigation
├── screens/          # один экран = один файл *Screen.tsx
├── storage/          # AsyncStorage: ключи + load/save
├── theme/            # colors, metrics, responsive
└── utils/            # чистые функции без UI
```

## Именование

| Что | Паттерн | Пример |
|-----|---------|--------|
| Экран | `PascalCase` + `Screen` | `SplashScreen.tsx` |
| Компонент | `PascalCase` | `BackgroundScreen.tsx` |
| Storage | `camelCase` + `Storage` | `onboardingStorage.ts` |
| Навигация | `RootNavigator`, `MainTabs`, `types.ts` | |
| Экспорт экрана | `export function SplashScreen()` | |
| Props | `ComponentNameProps` | `BackgroundScreenProps` |
| Параметры стека | `RootStackParamList`, `MainTabParamList` | |
| Ключи storage | `app:feature` или `app.feature.v1` | `darts:onboarding-complete` |
| Тема | `colors`, `metrics` / `spacing`, `layout` | `src/theme/theme.ts` |
| Стили | `StyleSheet` внизу файла, `styles.root` | |

## App.tsx

Только оболочка: `SafeAreaProvider`, `StatusBar`, `<RootNavigator />`.

## Два стиля навигации (эталоны)

- **KindaSuspiciousIdeas** — `@react-navigation` (stack + tabs), `navigationRef`, провайдеры в `RootNavigator`.
- **StackSpeechMasterLab** — локальный `AppNavigator` со стадиями `splash | onboarding | main` и кастомный `BottomNavigation` (без react-navigation).

**Los Darts** использует вариант Kinda (React Navigation).

## Зависимости (базовый набор)

- `@react-navigation/native`, `native-stack`, `bottom-tabs`
- `react-native-screens`, `react-native-safe-area-context`
- `@react-native-async-storage/async-storage`

Добавляйте `react-native-linear-gradient`, шрифты и т.д. по мере появления дизайна.
