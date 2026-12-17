// src/features/dashboard/components/shared/kelas/kelasStorage.ts
import type { KelasCardData } from './KelasCard';

export const KELAS_STORAGE_KEY = 'erph:kelas:v1';

interface StoredKelasPayload {
  version: 1;
  updatedAt: string;
  items: KelasCardData[];
}

function isValidKelasCardData(item: unknown): item is KelasCardData {
  if (!item || typeof item !== 'object') {
    return false;
  }
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.namaKelas === 'string' &&
    (typeof candidate.tahun === 'string' || typeof candidate.tahun === 'number') &&
    typeof candidate.subjek === 'string'
  );
}

export function loadKelasFromStorage(
  fallbackItems: readonly KelasCardData[],
): KelasCardData[] {
  if (typeof window === 'undefined') {
    return [...fallbackItems];
  }

  try {
    const raw = window.localStorage.getItem(KELAS_STORAGE_KEY);
    if (!raw) {
      return [...fallbackItems];
    }

    const parsed: unknown = JSON.parse(raw);

    // Support either versioned payload or raw array
    if (Array.isArray(parsed)) {
      const valid = parsed.filter(isValidKelasCardData);
      return valid;
    }

    if (parsed && typeof parsed === 'object') {
      const payload = parsed as Partial<StoredKelasPayload>;
      if (Array.isArray(payload.items)) {
        return payload.items.filter(isValidKelasCardData);
      }
    }

    return [...fallbackItems];
  } catch {
    return [...fallbackItems];
  }
}

export function saveKelasToStorage(items: readonly KelasCardData[]): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    const payload: StoredKelasPayload = {
      version: 1,
      updatedAt: new Date().toISOString(),
      items: [...items],
    };
    window.localStorage.setItem(KELAS_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota or private-browsing storage errors
  }
}

export function deleteKelasFromList(
  items: readonly KelasCardData[],
  kelasId: string,
): KelasCardData[] {
  return items.filter((item) => item.id !== kelasId);
}