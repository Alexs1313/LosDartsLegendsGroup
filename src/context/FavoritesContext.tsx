import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  loadFavoriteIds,
  saveFavoriteIds,
} from '../storage/favoritesStorage';

type FavoritesContextValue = {
  favoriteIds: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  ready: boolean;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({children}: {children: React.ReactNode}) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    loadFavoriteIds().then(ids => {
      if (!cancelled) {
        setFavoriteIds(ids);
        setReady(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const persist = useCallback((ids: string[]) => {
    setFavoriteIds(ids);
    saveFavoriteIds(ids);
  }, []);

  const isFavorite = useCallback(
    (id: string) => favoriteIds.includes(id),
    [favoriteIds],
  );

  const toggleFavorite = useCallback(
    (id: string) => {
      setFavoriteIds(prev => {
        const next = prev.includes(id)
          ? prev.filter(item => item !== id)
          : [...prev, id];
        saveFavoriteIds(next);
        return next;
      });
    },
    [],
  );

  const value = useMemo(
    () => ({
      favoriteIds,
      isFavorite,
      toggleFavorite,
      ready,
    }),
    [favoriteIds, isFavorite, toggleFavorite, ready],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return context;
}
