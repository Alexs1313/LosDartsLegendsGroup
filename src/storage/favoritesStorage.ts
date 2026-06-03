import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = 'darts:favorites';
const LEGACY_FAVORITES_KEY = 'darts:history-favorites';

export async function loadFavoriteIds(): Promise<string[]> {
  let raw = await AsyncStorage.getItem(FAVORITES_KEY);

  if (!raw) {
    raw = await AsyncStorage.getItem(LEGACY_FAVORITES_KEY);
    if (raw) {
      await AsyncStorage.setItem(FAVORITES_KEY, raw);
      await AsyncStorage.removeItem(LEGACY_FAVORITES_KEY);
    }
  }

  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveFavoriteIds(ids: string[]): Promise<void> {
  await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
}
