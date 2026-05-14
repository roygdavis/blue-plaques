import type { PlaqueData } from '../types';

const STORAGE_KEY = 'mundane-milestones-gallery';

function loadFromStorage(): PlaqueData[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as PlaqueData[];
  } catch {
    return [];
  }
}

function saveToStorage(plaques: PlaqueData[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plaques));
}

export function getGallery(): PlaqueData[] {
  return loadFromStorage();
}

export function addToGallery(plaque: PlaqueData): PlaqueData[] {
  const current = loadFromStorage();
  const updated = [plaque, ...current];
  saveToStorage(updated);
  return updated;
}

export function removeFromGallery(id: string): PlaqueData[] {
  const current = loadFromStorage();
  const updated = current.filter((p) => p.id !== id);
  saveToStorage(updated);
  return updated;
}

export function clearGallery(): void {
  localStorage.removeItem(STORAGE_KEY);
}
