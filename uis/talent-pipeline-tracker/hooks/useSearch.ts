'use client';

import { useState, useEffect, useCallback } from 'react';

export function useSearch(initialValue = '', delay = 300) {
  const [searchTerm, setSearchTerm] = useState(initialValue);
  const [debouncedTerm, setDebouncedTerm] = useState(initialValue);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, delay);

    return () => clearTimeout(timer);
  }, [searchTerm, delay]);

  const reset = useCallback(() => {
    setSearchTerm('');
    setDebouncedTerm('');
  }, []);

  return { searchTerm, setSearchTerm, debouncedTerm, reset };
}
