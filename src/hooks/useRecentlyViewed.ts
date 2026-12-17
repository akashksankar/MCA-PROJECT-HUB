import { useState, useCallback, useEffect } from 'react';

const RECENT_KEY = 'mca_hub_recently_viewed_v1';
const MAX_RECENT = 8;

export function useRecentlyViewed() {
  const [recentIds, setRecentIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recentIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentIds]);

  const markViewed = useCallback((id: string) => {
    setRecentIds((prev) => [id, ...prev.filter((item) => item !== id)].slice(0, MAX_RECENT));
  }, []);

  const clearRecent = useCallback(() => setRecentIds([]), []);

  return {
    recentIds,
    markViewed,
    clearRecent,
  };
}
