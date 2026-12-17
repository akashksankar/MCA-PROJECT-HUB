import { useState, useCallback } from 'react';

const MAX_COMPARE = 3;

export function useComparison() {
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const toggleCompare = useCallback((id: string): { added: boolean; limitReached: boolean } => {
    let result = { added: false, limitReached: false };
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        result = { added: false, limitReached: false };
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= MAX_COMPARE) {
        result = { added: false, limitReached: true };
        return prev;
      }
      result = { added: true, limitReached: false };
      return [...prev, id];
    });
    return result;
  }, []);

  const removeCompare = useCallback((id: string) => {
    setCompareIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const clearCompare = useCallback(() => setCompareIds([]), []);

  const isComparing = useCallback((id: string) => compareIds.includes(id), [compareIds]);

  return {
    compareIds,
    toggleCompare,
    removeCompare,
    clearCompare,
    isComparing,
    maxCompare: MAX_COMPARE,
  };
}
