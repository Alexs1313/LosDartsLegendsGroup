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
} from '../dartsLegStrg/DartsLegFavoritesStorage';

type DartsLegFavoritesContextValue = {
  favoriteIds: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  ready: boolean;
};

const DartsLegFavoritesContext = createContext<DartsLegFavoritesContextValue | null>(null);

export function DartsLegFavoritesProvider({children}: {children: React.ReactNode}) {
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
    <DartsLegFavoritesContext.Provider value={value}>
      {children}
    </DartsLegFavoritesContext.Provider>
  );
}

export function useDartsLegFavorites() {
  const context = useContext(DartsLegFavoritesContext);
  if (!context) {
    throw new Error('useDartsLegFavorites must be used within DartsLegFavoritesProvider');
  }
  return context;
}
