import { useState, useEffect } from "react";
import type { FilterState, SavedFilter } from "~/types/product";

const STORAGE_KEY = "product-catalog-saved-filters";

function loadFromStorage(): SavedFilter[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SavedFilter[]) : [];
  } catch {
    return [];
  }
}

function persistToStorage(filters: SavedFilter[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
}

export function useSavedFilters() {
  const [savedFilters, setSavedFilters] = useState<SavedFilter[]>([]);

  useEffect(() => {
    setSavedFilters(loadFromStorage());
  }, []);

  function saveFilter(name: string, filters: FilterState) {
    const newEntry: SavedFilter = {
      id: crypto.randomUUID(),
      name: name.trim(),
      filters,
      createdAt: Date.now(),
    };
    setSavedFilters((prev) => {
      const updated = [newEntry, ...prev];
      persistToStorage(updated);
      return updated;
    });
  }

  function deleteFilter(id: string) {
    setSavedFilters((prev) => {
      const updated = prev.filter((f) => f.id !== id);
      persistToStorage(updated);
      return updated;
    });
  }

  return { savedFilters, saveFilter, deleteFilter };
}
