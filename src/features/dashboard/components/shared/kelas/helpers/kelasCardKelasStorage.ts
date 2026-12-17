// src/features/dashboard/components/shared/kelas/helpers/kelasCardKelasStorage.ts
import type { KelasCardData } from '../KelasCard';

export const KELAS_STORAGE_KEY = 'erph:kelas:list:v1';

export function loadKelasFromStorage(
  fallback: readonly KelasCardData[] = [],
): KelasCardData[] {
  if (typeof window === 'undefined') {
    return [...fallback];
  }
  try {
    const raw = window.localStorage.getItem(KELAS_STORAGE_KEY);
    if (!raw) {
      return [...fallback];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [...fallback];
    }
    return parsed as KelasCardData[];
  } catch {
    return [...fallback];
  }
}

export function saveKelasToStorage(list: readonly KelasCardData[]): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(KELAS_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota or private mode errors cleanly
  }
}