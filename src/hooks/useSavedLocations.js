import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'flenjo-saved-locations';
const DEFAULT_KEY = 'flenjo-default-location';

export function useSavedLocations() {
  const [locations, setLocations] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch { return []; }
  });

  const [defaultId, setDefaultId] = useState(() => {
    return localStorage.getItem(DEFAULT_KEY) || null;
  });

  // Persist whenever locations change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(locations));
  }, [locations]);

  useEffect(() => {
    if (defaultId) localStorage.setItem(DEFAULT_KEY, defaultId);
    else localStorage.removeItem(DEFAULT_KEY);
  }, [defaultId]);

  const saveLocation = useCallback((loc) => {
    setLocations(prev => {
      if (prev.find(l => l.id === loc.id)) return prev; // deduplicate
      return [...prev, { ...loc, savedAt: new Date().toISOString() }];
    });
  }, []);

  const removeLocation = useCallback((id) => {
    setLocations(prev => prev.filter(l => l.id !== id));
    setDefaultId(prev => (prev === id ? null : prev));
  }, []);

  const setDefault = useCallback((id) => {
    setDefaultId(prev => (prev === id ? null : id)); // toggle
  }, []);

  const isDefault  = (id) => defaultId === id;
  const isSaved    = (id) => locations.some(l => l.id === id);
  const getDefault = () => locations.find(l => l.id === defaultId) || null;

  return { locations, defaultId, saveLocation, removeLocation, setDefault, isDefault, isSaved, getDefault };
}
