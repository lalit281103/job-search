import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'job-search-saved-jobs';

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveToStorage(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.warn('Failed to save to localStorage', e);
  }
}

export function useSavedJobs() {
  const [savedIds, setSavedIds] = useState(loadSaved);

  useEffect(() => {
    saveToStorage(savedIds);
  }, [savedIds]);

  const isSaved = useCallback(
    (id) => savedIds.some((s) => (typeof s === 'object' ? s.id === id : s === id)),
    [savedIds]
  );

  const toggleSaved = useCallback((job) => {
    const id = job?.id ?? job;
    setSavedIds((prev) => {
      const has = prev.some((s) => (typeof s === 'object' ? s.id === id : s === id));
      if (has) return prev.filter((s) => (typeof s === 'object' ? s.id !== id : s !== id));
      return [...prev, typeof job === 'object' && job !== null ? job : { id }];
    });
  }, []);

  const getSavedJobs = useCallback(() => {
    const raw = loadSaved();
    return Array.isArray(raw) ? raw : [];
  }, []);

  const savedJobsList = savedIds.filter(
    (s) => typeof s === 'object' && s !== null && s.id && s.title
  );

  return { savedIds, savedJobsList, isSaved, toggleSaved, getSavedJobs };
}
