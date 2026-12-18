// src/features/dashboard/components/shared/kelas/KelasCard.tsx
'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  extractSlotFullYearAndKelasParts,
  formatSlotYearAndKelas,
  formatSubjekShort,
  JadualSubjek,
  type JadualSubjekSlot,
  type JadualSubjekSlotTheme,
} from './JadualSubjek';
import {
  KELAS_CARD_THEMES,
  KelasCardEdit,
  type KelasCardTheme,
} from './KelasCardEdit';
import { KelasCardMuridSection } from './KelasCardMuridSection';
import { KelasCardRpmSection } from './KelasCardRpmSection';
import type { MuridTableLayoutConfig } from '../murid/MuridTable';
import {
  loadKelasFromStorage,
  saveKelasToStorage,
} from './helpers/kelasCardKelasStorage';

export { KELAS_CARD_THEMES, type KelasCardTheme } from './KelasCardEdit';

export interface KelasRpmEntry {
  id: string;
  rptId?: string | undefined;
  minggu: string;
  tema?: string | undefined;
  tajuk: string;
  standardKandungan?: string | undefined;
  standardPembelajaran?: string | undefined;
  rujukan?: string | undefined;
  fokus: string;
  status?: string | undefined;
}

export interface KelasMuridEntry {
  id: string;
  nama: string;
  markah?: number | string | undefined;
  noKadPengenalanOrId?: string | undefined;
  tahapPenguasaan?: string | undefined;
  catatan?: string | undefined;
  customFields?: Record<string, string> | undefined;
}

export interface KelasCardData {
  id: string;
  rptId?: string | undefined;
  namaKelas: string;
  tahun: number | string;
  subjek: string;
  jadual?: readonly JadualSubjekSlot[] | undefined;
  rpmList?: readonly KelasRpmEntry[] | undefined;
  muridList?: readonly KelasMuridEntry[] | undefined;
  theme?: KelasCardTheme | undefined;
  tableLayout?: MuridTableLayoutConfig | undefined;
}

export interface KelasCardProps {
  className?: string | undefined;
  kelas: KelasCardData;
  siblingKelas?: readonly KelasCardData[] | undefined;
  colorIndex?: number | undefined;
  defaultExpanded?: boolean | undefined;
  headingMode?: 'year-kelas' | 'kelas-year' | undefined;
  onSelectKelas?: ((kelas: KelasCardData) => void) | undefined;
  onEditKelas?: ((updatedKelas: KelasCardData) => void) | undefined;
  onDeleteKelas?: ((kelasId: string) => void) | undefined;
}

interface NormalizableJadualSlot {
  id?: string | undefined;
  hari: string;
  masa: string;
  subjek?: string | undefined;
  catatan?: string | undefined;
  tahun?: number | string | undefined;
  namaKelas?: string | undefined;
  fullNamaKelas?: string | undefined;
  singkatan?: string | undefined;
  kelasId?: string | undefined;
  class_name?: string | undefined;
  cohort_label?: string | undefined;
  kumpulan?: string | undefined;
  colorHex?: string | undefined;
  color_hex?: string | undefined;
  theme?: JadualSubjekSlotTheme | undefined;
}

const ELLIPSIS_ICON_SRC = '/icons/ellipsis-vertical.svg';
const KELAS_UPDATED_EVENT = 'erph:kelas:updated';

const FOOTER_MATCHED_BASE_BUTTON =
  '!h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.75em] !py-[0.45em] font-normal leading-none sm:!px-[1.25em] sm:!py-[0.65em]';

function extractYearDigits(tahun: number | string | undefined): string {
  const rawTahun = String(tahun ?? '').trim();
  if (!rawTahun) {
    return '';
  }
  return rawTahun.match(/\d+/)?.[0] ?? rawTahun;
}

export function formatKelasHeadingLabel(
  tahun: number | string | undefined,
  namaKelas: string,
  mode: 'year-kelas' | 'kelas-year' = 'year-kelas',
): string {
  const trimmedName = namaKelas.trim();
  const tahunDigits = extractYearDigits(tahun);
  if (!tahunDigits) {
    return trimmedName;
  }
  if (!trimmedName) {
    return tahunDigits;
  }

  const startsWithSameTahun = new RegExp(
    `^(?:tahun\\s*)?${tahunDigits}(?:\\s+|$)`,
    'i',
  ).test(trimmedName);

  const cleanName = startsWithSameTahun
    ? trimmedName
        .replace(new RegExp(`^(?:tahun\\s*)?${tahunDigits}\\s*`, 'i'), '')
        .trim() || trimmedName
    : trimmedName;

  if (mode === 'kelas-year') {
    return `${cleanName} ${tahunDigits}`;
  }

  return `${tahunDigits} ${cleanName}`;
}

function findMatchingKelasForSlot(
  slot: JadualSubjekSlot | null,
  siblingKelas: readonly KelasCardData[],
  fallbackKelas: KelasCardData,
): KelasCardData {
  if (!slot) {
    return fallbackKelas;
  }

  const slotMeta = slot as NormalizableJadualSlot;
  const candidate = (slot.namaKelas ?? slot.singkatan ?? '')
    .trim()
    .toLowerCase();

  const matched =
    (slotMeta.kelasId
      ? siblingKelas.find((item) => item.id === slotMeta.kelasId)
      : undefined) ??
    siblingKelas.find((item) => {
      const rec = item as unknown as Record<string, unknown>;
      const itemSingkatan =
        typeof rec.singkatan === 'string' ? rec.singkatan.trim().toLowerCase() : '';
      return (
        (itemSingkatan && candidate && itemSingkatan === candidate) ||
        item.namaKelas.trim().toLowerCase() === candidate
      );
    }) ??
    siblingKelas.find(
      (item) =>
        item.namaKelas.trim().toLowerCase() ===
        fallbackKelas.namaKelas.trim().toLowerCase(),
    );

  if (matched) {
    return matched;
  }

  const slotParts = extractSlotFullYearAndKelasParts(slot);
  return {
    ...fallbackKelas,
    ...(slotMeta.kelasId ? { id: slotMeta.kelasId } : {}),
    namaKelas:
      (typeof slotMeta.fullNamaKelas === 'string' &&
        slotMeta.fullNamaKelas.trim()) ||
      slotParts.kelasName ||
      fallbackKelas.namaKelas,
    tahun: slotParts.year || slot.tahun || fallbackKelas.tahun,
    subjek: slot.subjek || fallbackKelas.subjek,
  };
}

function resolveFullHeadingFromSlot(
  slot: JadualSubjekSlot,
  siblingKelas: readonly KelasCardData[],
  fallbackKelas: KelasCardData,
  headingMode: 'year-kelas' | 'kelas-year',
): string | null {
  const slotMeta = slot as NormalizableJadualSlot;
  const matchedKelas = findMatchingKelasForSlot(
    slot,
    siblingKelas,
    fallbackKelas,
  );
  const slotParts = extractSlotFullYearAndKelasParts(slot);

  const fullName =
    (typeof slotMeta.fullNamaKelas === 'string' &&
      slotMeta.fullNamaKelas.trim()) ||
    matchedKelas.namaKelas.trim() ||
    slotParts.kelasName ||
    fallbackKelas.namaKelas.trim();

  const yearValue =
    slotParts.year ||
    slot.tahun ||
    matchedKelas.tahun ||
    fallbackKelas.tahun;

  const formatted = formatKelasHeadingLabel(yearValue, fullName, headingMode);
  return formatted || null;
}

function normalizeCompactRange(masa: string): {
  startStr: string;
  endStr: string;
  startMin: number;
  endMin: number;
} {
  const cleaned = masa
    .replace(/\s+/g, '')
    .replace(/[–—]/g, '-')
    .replace(/:/g, '');
  const match = cleaned.match(/^(\d{3,4})-(\d{3,4})$/);
  if (!match?.[1] || !match?.[2]) {
    return { startStr: '', endStr: '', startMin: -1, endMin: -1 };
  }

  const startStr = match[1].padStart(4, '0');
  const endStr = match[2].padStart(4, '0');

  const sh = Number.parseInt(startStr.slice(0, 2), 10);
  const sm = Number.parseInt(startStr.slice(2, 4), 10);
  const eh = Number.parseInt(endStr.slice(0, 2), 10);
  const em = Number.parseInt(endStr.slice(2, 4), 10);

  if (
    Number.isNaN(sh) ||
    Number.isNaN(sm) ||
    Number.isNaN(eh) ||
    Number.isNaN(em) ||
    sm >= 60 ||
    em >= 60
  ) {
    return { startStr, endStr, startMin: -1, endMin: -1 };
  }

  return {
    startStr,
    endStr,
    startMin: sh * 60 + sm,
    endMin: eh * 60 + em,
  };
}

function getSubjectCompareKey(
  subjek: string | undefined,
  fallback: string,
): string {
  const raw =
    typeof subjek === 'string' && subjek.trim().length > 0
      ? subjek.trim()
      : fallback.trim();
  const shortCode = formatSubjekShort(raw);
  return (shortCode || raw).toLowerCase();
}

function getSlotColorCompareKey(slot: NormalizableJadualSlot): string {
  const hex =
    slot.theme?.headerHex ??
    slot.theme?.badgeHex ??
    slot.colorHex ??
    slot.color_hex ??
    '';
  return hex.trim().toLowerCase();
}

function getSlotClassCompareKey(slot: NormalizableJadualSlot): string {
  return formatSlotYearAndKelas(slot as JadualSubjekSlot).toLowerCase();
}

export function mergeAdjacentSameSubjekSlots(
  slots: readonly JadualSubjekSlot[] | undefined,
  defaultSubjek: string,
): JadualSubjekSlot[] {
  const rawList: readonly unknown[] = Array.isArray(slots) ? slots : [];
  if (rawList.length === 0) {
    return [];
  }

  const validSlots: NormalizableJadualSlot[] = [];
  for (const [idx, item] of rawList.entries()) {
    if (typeof item !== 'object' || item === null) {
      continue;
    }
    const rec = item as Record<string, unknown>;
    const rawHari = typeof rec.hari === 'string' ? rec.hari.trim() : '';
    const rawMasa = typeof rec.masa === 'string' ? rec.masa.trim() : '';
    if (!rawHari || !rawMasa) {
      continue;
    }
    const rawId =
      typeof rec.id === 'string' && rec.id.trim()
        ? rec.id.trim()
        : `${rawHari}-${rawMasa}-${String(idx)}`;
    const rawSubjek = typeof rec.subjek === 'string' ? rec.subjek : undefined;
    const rawCatatan =
      typeof rec.catatan === 'string' ? rec.catatan : undefined;
    const rawTahun =
      typeof rec.tahun === 'string' || typeof rec.tahun === 'number'
        ? rec.tahun
        : undefined;
    const rawNamaKelas =
      typeof rec.namaKelas === 'string' ? rec.namaKelas : undefined;
    const rawFullNamaKelas =
      typeof rec.fullNamaKelas === 'string' ? rec.fullNamaKelas : undefined;
    const rawSingkatan =
      typeof rec.singkatan === 'string' ? rec.singkatan : undefined;
    const rawKelasId =
      typeof rec.kelasId === 'string' ? rec.kelasId : undefined;
    const rawClassName =
      typeof rec.class_name === 'string' ? rec.class_name : undefined;
    const rawCohortLabel =
      typeof rec.cohort_label === 'string' ? rec.cohort_label : undefined;
    const rawKumpulan =
      typeof rec.kumpulan === 'string' ? rec.kumpulan : undefined;
    const rawColorHex =
      typeof rec.colorHex === 'string' ? rec.colorHex : undefined;
    const rawColorSnake =
      typeof rec.color_hex === 'string' ? rec.color_hex : undefined;
    const rawTheme =
      typeof rec.theme === 'object' && rec.theme !== null
        ? (rec.theme as JadualSubjekSlotTheme)
        : undefined;

    validSlots.push({
      id: rawId,
      hari: rawHari,
      masa: rawMasa,
      ...(rawSubjek !== undefined ? { subjek: rawSubjek } : {}),
      ...(rawCatatan !== undefined ? { catatan: rawCatatan } : {}),
      ...(rawTahun !== undefined ? { tahun: rawTahun } : {}),
      ...(rawNamaKelas !== undefined ? { namaKelas: rawNamaKelas } : {}),
      ...(rawFullNamaKelas !== undefined
        ? { fullNamaKelas: rawFullNamaKelas }
        : {}),
      ...(rawSingkatan !== undefined ? { singkatan: rawSingkatan } : {}),
      ...(rawKelasId !== undefined ? { kelasId: rawKelasId } : {}),
      ...(rawClassName !== undefined ? { class_name: rawClassName } : {}),
      ...(rawCohortLabel !== undefined ? { cohort_label: rawCohortLabel } : {}),
      ...(rawKumpulan !== undefined ? { kumpulan: rawKumpulan } : {}),
      ...(rawColorHex !== undefined ? { colorHex: rawColorHex } : {}),
      ...(rawColorSnake !== undefined ? { color_hex: rawColorSnake } : {}),
      ...(rawTheme !== undefined ? { theme: rawTheme } : {}),
    });
  }

  if (validSlots.length <= 1) {
    return validSlots as JadualSubjekSlot[];
  }

  const byDay = new Map<string, NormalizableJadualSlot[]>();
  for (const slot of validSlots) {
    const dayKey = slot.hari;
    const list = byDay.get(dayKey) ?? [];
    list.push(slot);
    byDay.set(dayKey, list);
  }

  const mergedResult: NormalizableJadualSlot[] = [];

  for (const daySlots of byDay.values()) {
    const sorted = [...daySlots].sort((a, b) => {
      const aRange = normalizeCompactRange(a.masa);
      const bRange = normalizeCompactRange(b.masa);
      if (
        aRange.startMin >= 0 &&
        bRange.startMin >= 0 &&
        aRange.startMin !== bRange.startMin
      ) {
        return aRange.startMin - bRange.startMin;
      }
      return a.masa.localeCompare(b.masa);
    });

    let current: NormalizableJadualSlot | null = null;
    let currentRange = { startStr: '', endStr: '', startMin: -1, endMin: -1 };

    for (const slot of sorted) {
      const slotRange = normalizeCompactRange(slot.masa);
      if (!current) {
        current = { ...slot };
        currentRange = slotRange;
        continue;
      }

      const sameSubject =
        getSubjectCompareKey(current.subjek, defaultSubjek) ===
        getSubjectCompareKey(slot.subjek, defaultSubjek);
      const sameColor =
        getSlotColorCompareKey(current) === getSlotColorCompareKey(slot);
      const sameClass =
        getSlotClassCompareKey(current) === getSlotClassCompareKey(slot);

      const isAdjacent =
        currentRange.endMin >= 0 &&
        slotRange.startMin >= 0 &&
        slotRange.startMin <= currentRange.endMin;

      if (sameSubject && sameColor && sameClass && isAdjacent) {
        const nextEndStr =
          slotRange.endMin > currentRange.endMin
            ? slotRange.endStr
            : currentRange.endStr;
        const nextEndMin = Math.max(currentRange.endMin, slotRange.endMin);
        const nextStartStr = currentRange.startStr || slotRange.startStr;

        current = {
          ...current,
          masa:
            nextStartStr && nextEndStr
              ? `${nextStartStr}-${nextEndStr}`
              : current.masa,
        };
        currentRange = {
          startStr: nextStartStr,
          endStr: nextEndStr,
          startMin: currentRange.startMin,
          endMin: nextEndMin,
        };
      } else {
        mergedResult.push(current);
        current = { ...slot };
        currentRange = slotRange;
      }
    }

    if (current) {
      mergedResult.push(current);
    }
  }

  return mergedResult as JadualSubjekSlot[];
}

function getSlotSurfaceHex(surfaceHex: string): string {
  const normalized = surfaceHex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    return '#ffffff';
  }
  const r = Number.parseInt(normalized.slice(0, 2), 16);
  const g = Number.parseInt(normalized.slice(2, 4), 16);
  const b = Number.parseInt(normalized.slice(4, 6), 16);
  const blend = (channel: number) => Math.round(channel * 0.45 + 255 * 0.55);
  return `rgb(${blend(r)}, ${blend(g)}, ${blend(b)})`;
}

function EllipsisVerticalIcon() {
  return (
    <span
      aria-hidden="true"
      style={{
        WebkitMaskImage: `url(${ELLIPSIS_ICON_SRC})`,
        maskImage: `url(${ELLIPSIS_ICON_SRC})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
      }}
      className="inline-block h-4 w-4 shrink-0 bg-current"
    />
  );
}

interface DeleteKelasConfirmPopupProps {
  namaKelas: string;
  subjek: string;
  onCancel: () => void;
  onConfirm: () => void;
}

function DeleteKelasConfirmPopup({
  namaKelas,
  subjek,
  onCancel,
  onConfirm,
}: DeleteKelasConfirmPopupProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-kelas-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 text-left shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h4
          id="delete-kelas-popup-title"
          className="m-0 text-base font-medium text-slate-900"
        >
          Are you sure you want to delete this data?
        </h4>
        <p className="mt-2 mb-0 text-xs text-slate-600">
          Kelas:{' '}
          <span className="font-medium text-slate-900">
            {namaKelas} ({subjek})
          </span>
        </p>

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg border border-rose-600 bg-rose-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-rose-700 focus:outline-none"
          >
            Padam
          </button>
        </div>
      </div>
    </div>
  );
}

function persistEditedKelasToStorage(updatedKelas: KelasCardData): void {
  const existing = loadKelasFromStorage([]);
  const next = existing.map((item) =>
    item.id === updatedKelas.id ? { ...item, ...updatedKelas } : item,
  );
  saveKelasToStorage(next);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(KELAS_UPDATED_EVENT));
  }
}

export function KelasCard({
  className = '',
  kelas,
  siblingKelas = [],
  colorIndex = 0,
  defaultExpanded = false,
  headingMode = 'year-kelas',
  onSelectKelas,
  onEditKelas,
  onDeleteKelas,
}: KelasCardProps) {
  const [localKelas, setLocalKelas] = useState<KelasCardData>(kelas);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [isEditingCard, setIsEditingCard] = useState<boolean>(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState<boolean>(false);
  const [activeHeaderColor, setActiveHeaderColor] = useState<string | null>(
    null,
  );
  const [selectedSlot, setSelectedSlot] = useState<JadualSubjekSlot | null>(
    null,
  );

  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setLocalKelas(kelas);
    setActiveHeaderColor(null);
    setSelectedSlot((prev) => {
      if (!prev) {
        return null;
      }
      const prevMeta = prev as NormalizableJadualSlot;
      const refreshed = (kelas.jadual ?? []).find((s) => {
        const sMeta = s as NormalizableJadualSlot;
        return (
          s.id === prev.id ||
          (prevMeta.kelasId && sMeta.kelasId === prevMeta.kelasId)
        );
      });
      return refreshed ?? prev;
    });
  }, [kelas]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [menuOpen]);

  const targetActionKelas = useMemo<KelasCardData>(
    () => findMatchingKelasForSlot(selectedSlot, siblingKelas, localKelas),
    [selectedSlot, siblingKelas, localKelas],
  );

  const fallbackTheme =
    KELAS_CARD_THEMES[Math.abs(colorIndex) % KELAS_CARD_THEMES.length] ??
    KELAS_CARD_THEMES[0]!;
  const activeTheme = targetActionKelas.theme ?? localKelas.theme ?? fallbackTheme;
  const rpmEntries = targetActionKelas.rpmList ?? localKelas.rpmList ?? [];
  const muridEntries =
    targetActionKelas.muridList ?? localKelas.muridList ?? [];

  const defaultKelasHeadingLabel = useMemo(
    () =>
      formatKelasHeadingLabel(
        localKelas.tahun,
        localKelas.namaKelas,
        headingMode,
      ),
    [localKelas.tahun, localKelas.namaKelas, headingMode],
  );

  const selectedSlotHeadingLabel = useMemo(() => {
    if (!selectedSlot) {
      return null;
    }
    return resolveFullHeadingFromSlot(
      selectedSlot,
      siblingKelas,
      localKelas,
      headingMode,
    );
  }, [selectedSlot, siblingKelas, localKelas, headingMode]);

  const kelasHeadingLabel =
    selectedSlotHeadingLabel ?? defaultKelasHeadingLabel;

  const mergedJadualSlots = useMemo(
    () => mergeAdjacentSameSubjekSlots(localKelas.jadual, localKelas.subjek),
    [localKelas.jadual, localKelas.subjek],
  );

  const slotSurfaceHex = useMemo(
    () => getSlotSurfaceHex(activeTheme.surfaceHex),
    [activeTheme.surfaceHex],
  );

  const resolvedTableHeaderBg = activeHeaderColor ?? activeTheme.headerHex;
  const displayedSubjek =
    selectedSlot?.subjek || targetActionKelas.subjek || localKelas.subjek;

  const handleSelectSlot = (
    slot: JadualSubjekSlot,
    slotColor: string,
  ): void => {
    setSelectedSlot(slot);

    if (slotColor) {
      setActiveHeaderColor(slotColor);
    }

    if (typeof window !== 'undefined') {
      const slotMeta = slot as NormalizableJadualSlot;
      window.dispatchEvent(
        new CustomEvent('erph:jadual:slot-selected', {
          detail: {
            subjek: slot.subjek || localKelas.subjek,
            kelasId: slotMeta.kelasId,
            slot,
          },
        }),
      );
    }
  };

  const handleSaveEditedKelas = (updated: KelasCardData): void => {
    const normalizedUpdated: KelasCardData = {
      ...updated,
      id: updated.id || targetActionKelas.id,
      jadual: mergeAdjacentSameSubjekSlots(updated.jadual, updated.subjek),
    };

    if (normalizedUpdated.id === localKelas.id) {
      setLocalKelas(normalizedUpdated);
    } else {
      setLocalKelas((prev) => ({
        ...prev,
        jadual: (prev.jadual ?? []).map((slot) => {
          const slotMeta = slot as NormalizableJadualSlot;
          if (slotMeta.kelasId === normalizedUpdated.id) {
            return {
              ...slot,
              subjek: normalizedUpdated.subjek,
              namaKelas: normalizedUpdated.namaKelas,
              fullNamaKelas: normalizedUpdated.namaKelas,
              tahun: normalizedUpdated.tahun,
              ...(normalizedUpdated.theme?.headerHex
                ? {
                    colorHex: normalizedUpdated.theme.headerHex,
                    color_hex: normalizedUpdated.theme.headerHex,
                    theme: {
                      ...slotMeta.theme,
                      headerHex: normalizedUpdated.theme.headerHex,
                      badgeHex: normalizedUpdated.theme.headerHex,
                      accentHex: normalizedUpdated.theme.headerHex,
                    },
                  }
                : {}),
            };
          }
          return slot;
        }),
      }));
    }

    setSelectedSlot(null);
    setIsEditingCard(false);
    persistEditedKelasToStorage(normalizedUpdated);
    onEditKelas?.(normalizedUpdated);
  };

  const handleConfirmDelete = (): void => {
    const idToDelete = targetActionKelas.id;
    setConfirmDeleteOpen(false);
    setSelectedSlot(null);

    if (idToDelete !== localKelas.id) {
      setLocalKelas((prev) => ({
        ...prev,
        jadual: (prev.jadual ?? []).filter(
          (slot) => (slot as NormalizableJadualSlot).kelasId !== idToDelete,
        ),
      }));
    }

    onDeleteKelas?.(idToDelete);
  };

  if (isEditingCard) {
    return (
      <KelasCardEdit
        className={className}
        kelas={targetActionKelas}
        siblingKelas={siblingKelas}
        initialTheme={activeTheme}
        onCancel={() => setIsEditingCard(false)}
        onSave={handleSaveEditedKelas}
      />
    );
  }

  return (
    <article
      aria-label={`Kelas ${kelasHeadingLabel}`}
      style={{
        fontFamily: 'var(--neu-font-family)',
        backgroundColor: activeTheme.surfaceHex,
      }}
      className={`uni-font-scope neu-card -ml-4 -mr-4 flex w-[calc(100%+2rem)] min-w-0 flex-col justify-between gap-2 rounded-[var(--neu-border-radius-md)] border border-slate-300 p-1.5 font-normal sm:mx-0 sm:w-full sm:max-w-full sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <div className="min-w-0 space-y-4">
        {/* Top bar: Class + Year on left, Subjek + 3-dot menu on top right */}
        <div className="flex min-w-0 items-center justify-between gap-2 border-b border-slate-300/70 pb-3">
          <h3 className="m-0 min-w-0 truncate font-normal text-slate-900">
            {kelasHeadingLabel}
          </h3>

          <div className="flex shrink-0 items-center gap-1.5">
            <span
              className={`rounded-[var(--neu-border-radius-sm)] border px-3 py-1 font-normal shadow-[2px_2px_6px_rgba(15,23,42,0.08),-2px_-2px_6px_rgba(255,255,255,0.85)] ${activeTheme.badgeClass}`}
            >
              {displayedSubjek}
            </span>

            <div ref={menuContainerRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                aria-label={`Pilihan tindakan ${kelasHeadingLabel}`}
                title="Tindakan"
                style={{ borderColor: activeTheme.headerHex }}
                className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--neu-border-radius-sm)] border bg-white/95 text-slate-700 shadow-[2px_2px_6px_rgba(15,23,42,0.08),-2px_-2px_6px_rgba(255,255,255,0.9)] transition hover:bg-white active:shadow-inner focus:outline-none"
              >
                <EllipsisVerticalIcon />
              </button>

              {menuOpen ? (
                <div
                  role="menu"
                  className="absolute right-0 z-30 mt-1.5 w-32 overflow-hidden rounded-[var(--neu-border-radius-sm)] border border-slate-200 bg-white py-1 text-left shadow-lg"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setIsEditingCard(true);
                    }}
                    className="flex w-full items-center px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    Edit
                  </button>

                  {onDeleteKelas ? (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMenuOpen(false);
                        setConfirmDeleteOpen(true);
                      }}
                      className="flex w-full items-center px-3 py-1.5 text-xs font-medium text-rose-600 transition hover:bg-rose-50"
                    >
                      Padam
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* JadualSubjek shown directly without label or visibility toggle */}
        <JadualSubjek
          className="max-sm:uni-font-tiny"
          slots={mergedJadualSlots}
          headerBgColor={resolvedTableHeaderBg}
          slotBgColor={activeTheme.headerHex}
          emptySlotBgColor={slotSurfaceHex}
          onSelectSlot={handleSelectSlot}
        />

        {/* Rancangan Pengajaran Mingguan section */}
        <KelasCardRpmSection
          classId={targetActionKelas.id}
          rptId={targetActionKelas.rptId ?? targetActionKelas.id}
          namaKelas={targetActionKelas.namaKelas}
          tahun={targetActionKelas.tahun}
          subjek={targetActionKelas.subjek}
          rpmEntries={rpmEntries}
          accentHex={activeTheme.headerHex}
          defaultExpanded={defaultExpanded}
        />

        {/* Murid section */}
        <KelasCardMuridSection
          namaKelas={targetActionKelas.namaKelas}
          muridEntries={muridEntries}
          accentHex={resolvedTableHeaderBg}
          defaultExpanded={defaultExpanded}
          {...(targetActionKelas.tableLayout !== undefined
            ? { tableLayout: targetActionKelas.tableLayout }
            : {})}
          onAddMuridRow={() => setIsEditingCard(true)}
        />
      </div>

      {onSelectKelas ? (
        <div className="flex items-center justify-end gap-[0.75rem] pt-1 sm:gap-[1rem]">
          <button
            type="button"
            onClick={() => onSelectKelas(targetActionKelas)}
            className={`neu-button neu-button-primary ${FOOTER_MATCHED_BASE_BUTTON}`}
          >
            Pilih Kelas
          </button>
        </div>
      ) : null}

      {confirmDeleteOpen ? (
        <DeleteKelasConfirmPopup
          namaKelas={formatKelasHeadingLabel(
            targetActionKelas.tahun,
            targetActionKelas.namaKelas,
            headingMode,
          )}
          subjek={targetActionKelas.subjek}
          onCancel={() => setConfirmDeleteOpen(false)}
          onConfirm={handleConfirmDelete}
        />
      ) : null}
    </article>
  );
}

export default KelasCard;