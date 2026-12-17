// src/features/dashboard/components/shared/kelas/KelasCardEdit.tsx
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  mergeAdjacentSameSubjekSlots,
  type KelasCardData,
  type KelasMuridEntry,
} from './KelasCard';
import type { JADUAL_HARI_LIST, JadualSubjekSlot } from './JadualSubjek';
import {
  buildJadualSlotsFromSelection,
  buildOccupiedSlotMap,
  CREATE_CLASS_PERIOD_SLOTS,
  CreateClassJadual,
} from './CreateClassJadual';
import {
  type ColorToneSet,
  CreateClassColorPick,
  DEFAULT_GREEN_COLOR_INDEX,
  resolveColorToneSet,
} from './CreateClassColorPick';

export interface KelasCardTheme {
  surfaceHex: string;
  headerHex: string;
  badgeClass: string;
}

export const KELAS_CARD_THEMES: readonly KelasCardTheme[] = [
  {
    surfaceHex: '#eff6ff',
    headerHex: '#dbeafe',
    badgeClass: 'border-blue-300 bg-blue-100/80 text-blue-900',
  },
  {
    surfaceHex: '#ecfdf5',
    headerHex: '#d1fae5',
    badgeClass: 'border-emerald-300 bg-emerald-100/80 text-emerald-900',
  },
  {
    surfaceHex: '#fffbeb',
    headerHex: '#fef3c7',
    badgeClass: 'border-amber-300 bg-amber-100/80 text-amber-900',
  },
  {
    surfaceHex: '#fdf2f8',
    headerHex: '#fce7f3',
    badgeClass: 'border-pink-300 bg-pink-100/80 text-pink-900',
  },
  {
    surfaceHex: '#f5f3ff',
    headerHex: '#ede9fe',
    badgeClass: 'border-violet-300 bg-violet-100/80 text-violet-900',
  },
  {
    surfaceHex: '#ecfeff',
    headerHex: '#cffafe',
    badgeClass: 'border-cyan-300 bg-cyan-100/80 text-cyan-900',
  },
] as const;

export interface KelasCardEditProps {
  className?: string | undefined;
  kelas: KelasCardData;
  siblingKelas?: readonly KelasCardData[] | undefined;
  initialTheme: KelasCardTheme;
  onCancel: () => void;
  onSave: (updated: KelasCardData) => void;
}

const TAHUN_OPTIONS = [
  'Tahun 1',
  'Tahun 2',
  'Tahun 3',
  'Tahun 4',
  'Tahun 5',
  'Tahun 6',
] as const;

const SUBJECT_OPTIONS = [
  { value: 'Bahasa Melayu', label: 'B. Melayu' },
  { value: 'Bahasa Inggeris', label: 'B. Inggeris' },
  { value: 'Matematik', label: 'Matematik' },
  { value: 'Sejarah', label: 'Sejarah' },
  { value: 'Sains', label: 'Sains' },
] as const;

const FOOTER_MATCHED_BASE_BUTTON =
  'inline-flex items-center justify-center !h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.75em] !py-[0.45em] !text-xs font-normal leading-none sm:!px-[1.25em] sm:!py-[0.65em] sm:!text-sm';

function DropdownChevronIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      fill="currentColor"
      className="pointer-events-none h-2.5 w-2.5 shrink-0 text-slate-600 sm:h-3 sm:w-3"
    >
      <path d="M2.25 4.25L6 8.5L9.75 4.25H2.25Z" />
    </svg>
  );
}

function getSubjectCode(subjek: string): string {
  switch (subjek) {
    case 'Bahasa Melayu':
      return 'BM';
    case 'Bahasa Inggeris':
      return 'BI';
    case 'Matematik':
      return 'MT';
    case 'Sejarah':
      return 'SJ';
    case 'Sains':
      return 'SN';
    default:
      return subjek.slice(0, 2).toUpperCase() || 'SUB';
  }
}

function buildSuggestedSingkatan(tahun: string, namaKelas: string): string {
  const yearDigit = tahun.match(/\d+/)?.[0] ?? '';
  const words = namaKelas
    .trim()
    .split(/\s+/)
    .map((w) => w.replace(/[^a-zA-Z0-9]/g, ''))
    .filter(Boolean);

  if (words.length === 0) {
    return yearDigit;
  }

  const classCode =
    words.length === 1
      ? (words[0]?.charAt(0).toUpperCase() ?? '')
      : words
          .map((w) => w.charAt(0).toUpperCase())
          .join('')
          .slice(0, 3);

  return `${yearDigit}${classCode}`;
}

function asUnknownRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function isLegacyKumpulanLabel(value: string): boolean {
  return /^kumpulan\s*\d+$/i.test(value.trim());
}

function extractInitialSingkatan(kelas: KelasCardData): string {
  const rec = asUnknownRecord(kelas);
  const directSingkatan =
    typeof rec.singkatan === 'string' ? rec.singkatan.trim() : '';
  if (directSingkatan && !isLegacyKumpulanLabel(directSingkatan)) {
    return directSingkatan;
  }

  const slotCatatan =
    kelas.jadual?.find((s) => typeof s.catatan === 'string' && s.catatan.trim())
      ?.catatan?.trim() ?? '';
  if (slotCatatan && !isLegacyKumpulanLabel(slotCatatan)) {
    return slotCatatan;
  }

  return buildSuggestedSingkatan(
    String(kelas.tahun ?? ''),
    kelas.namaKelas ?? '',
  );
}

export function parseMinutesFromTime(value: unknown): number {
  if (typeof value !== 'string') {
    return -1;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return -1;
  }

  const colonMatch = trimmed.match(/^(\d{1,2})[:.](\d{2})$/);
  if (colonMatch?.[1] && colonMatch?.[2]) {
    const hours = Number.parseInt(colonMatch[1], 10);
    const mins = Number.parseInt(colonMatch[2], 10);
    if (Number.isFinite(hours) && Number.isFinite(mins) && mins < 60) {
      return hours * 60 + mins;
    }
  }

  const compactMatch = trimmed.match(/^(\d{3,4})$/);
  if (compactMatch?.[1]) {
    const padded = compactMatch[1].padStart(4, '0');
    const hours = Number.parseInt(padded.slice(0, 2), 10);
    const mins = Number.parseInt(padded.slice(2, 4), 10);
    if (Number.isFinite(hours) && Number.isFinite(mins) && mins < 60) {
      return hours * 60 + mins;
    }
  }

  return -1;
}

function parseTimeRangeString(value: unknown): {
  startMinutes: number;
  endMinutes: number;
} {
  if (typeof value !== 'string') {
    return { startMinutes: -1, endMinutes: -1 };
  }

  const rangeMatch = value
    .trim()
    .match(
      /(\d{1,2}[:.]?\d{2})\s*(?:-|–|—|\s+|to|hingga|sampai)\s*(\d{1,2}[:.]?\d{2})/i,
    );
  if (rangeMatch?.[1] && rangeMatch?.[2]) {
    const startMinutes = parseMinutesFromTime(rangeMatch[1]);
    const endMinutes = parseMinutesFromTime(rangeMatch[2]);
    if (startMinutes >= 0 && endMinutes > startMinutes) {
      return { startMinutes, endMinutes };
    }
  }

  return { startMinutes: -1, endMinutes: -1 };
}

function extractPeriodTimeRange(period: unknown): {
  startMinutes: number;
  endMinutes: number;
} {
  if (typeof period === 'string') {
    const parsedStr = parseTimeRangeString(period);
    if (
      parsedStr.startMinutes >= 0 &&
      parsedStr.endMinutes > parsedStr.startMinutes
    ) {
      return parsedStr;
    }
    const single = parseMinutesFromTime(period);
    if (single >= 0) {
      return { startMinutes: single, endMinutes: single + 30 };
    }
    return { startMinutes: -1, endMinutes: -1 };
  }

  const record = asUnknownRecord(period);
  if (Object.keys(record).length === 0) {
    return { startMinutes: -1, endMinutes: -1 };
  }

  const directStart =
    record.start ??
    record.mula ??
    record.dari ??
    record.jamMula ??
    record.startMinutes;
  const directEnd =
    record.end ??
    record.tamat ??
    record.hingga ??
    record.jamTamat ??
    record.endMinutes;

  const sMin =
    typeof directStart === 'number'
      ? directStart
      : parseMinutesFromTime(directStart);
  const eMin =
    typeof directEnd === 'number'
      ? directEnd
      : parseMinutesFromTime(directEnd);

  if (sMin >= 0 && eMin > sMin) {
    return { startMinutes: sMin, endMinutes: eMin };
  }

  for (const candidate of [
    record.masa,
    record.label,
    record.time,
    record.range,
    record.slot,
    record.id,
  ]) {
    const parsed = parseTimeRangeString(candidate);
    if (parsed.startMinutes >= 0 && parsed.endMinutes > parsed.startMinutes) {
      return parsed;
    }
  }

  for (const candidate of [record.label, record.id]) {
    const singleStart = parseMinutesFromTime(candidate);
    if (singleStart >= 0) {
      return { startMinutes: singleStart, endMinutes: singleStart + 30 };
    }
  }

  return { startMinutes: -1, endMinutes: -1 };
}

function extractSlotTimeRange(slot: JadualSubjekSlot): {
  startMinutes: number;
  endMinutes: number;
} {
  const record = asUnknownRecord(slot);
  const directStart = parseMinutesFromTime(
    record.mula ?? record.start ?? record.dari ?? record.jamMula,
  );
  const directEnd = parseMinutesFromTime(
    record.tamat ?? record.end ?? record.hingga ?? record.jamTamat,
  );

  if (directStart >= 0 && directEnd > directStart) {
    return { startMinutes: directStart, endMinutes: directEnd };
  }

  for (const candidate of [
    slot.masa,
    record.time,
    record.range,
    record.slot,
    record.id,
  ]) {
    const parsed = parseTimeRangeString(candidate);
    if (parsed.startMinutes >= 0 && parsed.endMinutes > parsed.startMinutes) {
      return parsed;
    }
  }

  if (directStart >= 0) {
    return { startMinutes: directStart, endMinutes: directStart + 30 };
  }

  return { startMinutes: -1, endMinutes: -1 };
}

export function buildInitialSelectedPeriods(
  jadual: readonly JadualSubjekSlot[] | undefined,
): Record<string, boolean> {
  const selected: Record<string, boolean> = {};
  if (!Array.isArray(jadual) || jadual.length === 0) {
    return selected;
  }

  const rawPeriods: readonly unknown[] = Array.isArray(CREATE_CLASS_PERIOD_SLOTS)
    ? CREATE_CLASS_PERIOD_SLOTS
    : [];

  const periodRanges = rawPeriods.map((period, idx) => {
    const rec = asUnknownRecord(period);
    const rawId = typeof rec.id === 'string' ? rec.id.trim() : '';
    const rawLabel = typeof rec.label === 'string' ? rec.label.trim() : '';
    const periodId = rawId || rawLabel || `period-${String(idx)}`;
    return {
      id: periodId,
      idx,
      ...extractPeriodTimeRange(period),
    };
  });

  for (const slot of jadual) {
    const slotRec = asUnknownRecord(slot);
    const rawHari = typeof slotRec.hari === 'string' ? slotRec.hari.trim() : '';
    if (!rawHari) {
      continue;
    }

    const typedSlot: JadualSubjekSlot = {
      ...(slot as JadualSubjekSlot),
      hari: rawHari,
      masa: typeof slotRec.masa === 'string' ? slotRec.masa : '',
    };

    const { startMinutes: slotStart, endMinutes: slotEnd } =
      extractSlotTimeRange(typedSlot);

    let matchedAny = false;

    if (slotStart >= 0 && slotEnd > slotStart) {
      for (const period of periodRanges) {
        if (
          period.startMinutes >= 0 &&
          period.endMinutes > period.startMinutes &&
          period.startMinutes >= slotStart &&
          period.endMinutes <= slotEnd
        ) {
          selected[`${rawHari}__${period.id}`] = true;
          matchedAny = true;
        }
      }

      if (!matchedAny) {
        for (const period of periodRanges) {
          if (
            period.startMinutes >= 0 &&
            period.endMinutes > period.startMinutes &&
            Math.max(slotStart, period.startMinutes) <
              Math.min(slotEnd, period.endMinutes)
          ) {
            selected[`${rawHari}__${period.id}`] = true;
            matchedAny = true;
          }
        }
      }
    }

    if (!matchedAny) {
      const explicitPeriodId =
        typeof slotRec.periodId === 'string' && slotRec.periodId.trim()
          ? slotRec.periodId.trim()
          : typeof slotRec.slotId === 'string' && slotRec.slotId.trim()
            ? slotRec.slotId.trim()
            : '';
      if (explicitPeriodId) {
        const idMatch = periodRanges.find(
          (p) => p.id === explicitPeriodId || String(p.idx) === explicitPeriodId,
        );
        if (idMatch) {
          selected[`${rawHari}__${idMatch.id}`] = true;
          matchedAny = true;
        }
      }
    }

    if (!matchedAny && slotStart < 0 && periodRanges[0]) {
      selected[`${rawHari}__${periodRanges[0].id}`] = true;
    }
  }

  return selected;
}

export function KelasCardEdit({
  className = '',
  kelas,
  siblingKelas = [],
  initialTheme,
  onCancel,
  onSave,
}: KelasCardEditProps) {
  const initialTahun = String(kelas.tahun ?? '');
  const initialNamaKelas = kelas.namaKelas ?? '';
  const initialSingkatan = extractInitialSingkatan(kelas);
  const initialSubjek = kelas.subjek ?? '';
  const initialJumlahMurid = String(kelas.muridList?.length ?? 0);

  const [tahun, setTahun] = useState<string>(initialTahun);
  const [namaKelas, setNamaKelas] = useState<string>(initialNamaKelas);
  const [singkatan, setSingkatan] = useState<string>(initialSingkatan);
  const [isSingkatanManual, setIsSingkatanManual] = useState<boolean>(false);
  const [subjek, setSubjek] = useState<string>(initialSubjek);
  const [jumlahMurid, setJumlahMurid] = useState<string>(initialJumlahMurid);

  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(() => {
    const matchedIdx = KELAS_CARD_THEMES.findIndex(
      (t) =>
        t.surfaceHex.toLowerCase() === initialTheme.surfaceHex.toLowerCase(),
    );
    return matchedIdx >= 0 ? matchedIdx : DEFAULT_GREEN_COLOR_INDEX;
  });
  const [customHex, setCustomHex] = useState<string>(initialTheme.surfaceHex);
  const [isCustomColor, setIsCustomColor] = useState<boolean>(() => {
    return !KELAS_CARD_THEMES.some(
      (t) =>
        t.surfaceHex.toLowerCase() === initialTheme.surfaceHex.toLowerCase(),
    );
  });
  const [hasChangedColor, setHasChangedColor] = useState<boolean>(false);

  const [selectedPeriods, setSelectedPeriods] = useState<Record<string, boolean>>(
    () => buildInitialSelectedPeriods(kelas.jadual),
  );
  const [hasChangedSchedule, setHasChangedSchedule] = useState<boolean>(false);
  const [formError, setFormError] = useState<string>('');

  useEffect(() => {
    const nextTahun = String(kelas.tahun ?? '');
    const nextNamaKelas = kelas.namaKelas ?? '';
    setTahun(nextTahun);
    setNamaKelas(nextNamaKelas);
    setSingkatan(extractInitialSingkatan(kelas));
    setIsSingkatanManual(false);
    setSubjek(kelas.subjek ?? '');
    setJumlahMurid(String(kelas.muridList?.length ?? 0));
    setSelectedPeriods(buildInitialSelectedPeriods(kelas.jadual));
    setHasChangedSchedule(false);
    setHasChangedColor(false);
    setCustomHex(initialTheme.surfaceHex);
    const matchedIdx = KELAS_CARD_THEMES.findIndex(
      (t) =>
        t.surfaceHex.toLowerCase() === initialTheme.surfaceHex.toLowerCase(),
    );
    setSelectedColorIndex(matchedIdx >= 0 ? matchedIdx : DEFAULT_GREEN_COLOR_INDEX);
    setIsCustomColor(matchedIdx < 0);
    setFormError('');
  }, [kelas, initialTheme]);

  const occupiedSlotsByKey = useMemo(() => {
    const others = siblingKelas.filter((item) => item.id !== kelas.id);
    return buildOccupiedSlotMap(others);
  }, [siblingKelas, kelas.id]);

  const resolvedToneSet: ColorToneSet = useMemo(
    () => resolveColorToneSet(isCustomColor, customHex, selectedColorIndex),
    [isCustomColor, customHex, selectedColorIndex],
  );

  const activeBackgroundHex = hasChangedColor
    ? resolvedToneSet.cardLightHex
    : initialTheme.surfaceHex;
  const activeDayHeaderHex = hasChangedColor
    ? resolvedToneSet.dayHeaderDarkHex
    : initialTheme.headerHex;
  const activeEmptyCellHex = hasChangedColor
    ? resolvedToneSet.emptyCellLightHex
    : initialTheme.surfaceHex;

  const subjectBadgeCode = useMemo(() => getSubjectCode(subjek), [subjek]);

  const handleTahunChange = (nextTahun: string): void => {
    setTahun(nextTahun);
    const suggested = buildSuggestedSingkatan(nextTahun, namaKelas);
    if (!isSingkatanManual || isLegacyKumpulanLabel(singkatan)) {
      setSingkatan(suggested);
      setIsSingkatanManual(false);
    }
    if (formError) {
      setFormError('');
    }
  };

  const handleNamaKelasChange = (nextNamaKelas: string): void => {
    setNamaKelas(nextNamaKelas);
    const suggested = buildSuggestedSingkatan(tahun, nextNamaKelas);
    if (!isSingkatanManual || isLegacyKumpulanLabel(singkatan)) {
      setSingkatan(suggested);
      setIsSingkatanManual(false);
    }
    if (formError) {
      setFormError('');
    }
  };

  const handleSingkatanChange = (nextSingkatan: string): void => {
    setSingkatan(nextSingkatan);
    const trimmed = nextSingkatan.trim();
    const currentSuggested = buildSuggestedSingkatan(tahun, namaKelas);
    setIsSingkatanManual(
      trimmed.length > 0 &&
        !isLegacyKumpulanLabel(trimmed) &&
        trimmed !== currentSuggested,
    );
    if (formError) {
      setFormError('');
    }
  };

  const handleTogglePeriod = (
    hari: (typeof JADUAL_HARI_LIST)[number],
    periodId: string,
  ): void => {
    const key = `${hari}__${periodId}`;
    const clashEntry = occupiedSlotsByKey[key];
    if (clashEntry) {
      setFormError(
        `Slot ${hari} (${periodId}) sudah digunakan oleh kelas ${clashEntry.namaKelas}.`,
      );
      return;
    }
    setHasChangedSchedule(true);
    setSelectedPeriods((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    if (formError) {
      setFormError('');
    }
  };

  const handleToggleMergedSegment = (
    hari: (typeof JADUAL_HARI_LIST)[number],
    startIndex: number,
    endIndex: number,
  ): void => {
    setHasChangedSchedule(true);
    setSelectedPeriods((prev) => {
      const next = { ...prev };
      for (let i = startIndex; i <= endIndex; i += 1) {
        const slot = CREATE_CLASS_PERIOD_SLOTS[i];
        if (slot) {
          next[`${hari}__${slot.id}`] = false;
        }
      }
      return next;
    });
    if (formError) {
      setFormError('');
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    const resolvedTahunRaw = tahun.trim() || String(kelas.tahun ?? '').trim();
    if (!resolvedTahunRaw) {
      setFormError('Sila pilih Tahun.');
      return;
    }

    const trimmedNamaKelas = namaKelas.trim() || kelas.namaKelas.trim();
    if (!trimmedNamaKelas) {
      setFormError('Sila isi Nama Kelas.');
      return;
    }

    const trimmedSingkatan = singkatan.trim();
    if (!trimmedSingkatan) {
      setFormError('Sila isi nama singkatan bagi kelas.');
      return;
    }

    const trimmedSubjek = subjek.trim() || kelas.subjek.trim();
    if (!trimmedSubjek) {
      setFormError('Sila pilih Subjek.');
      return;
    }

    const parsedCount = Number.parseInt(jumlahMurid, 10);
    const existingMurid = [...(kelas.muridList ?? [])];
    const targetCount =
      Number.isFinite(parsedCount) && parsedCount >= 0
        ? Math.min(parsedCount, 200)
        : existingMurid.length;

    const hasClash = Object.entries(selectedPeriods).some(
      ([key, isPicked]) => isPicked && Boolean(occupiedSlotsByKey[key]),
    );
    if (hasClash) {
      setFormError(
        'Terdapat pertindihan masa dengan kelas sedia ada. Sila pilih slot kosong.',
      );
      return;
    }

    let nextJadual: readonly JadualSubjekSlot[] = kelas.jadual ?? [];
    if (hasChangedSchedule) {
      const rebuiltSlots = buildJadualSlotsFromSelection(
        selectedPeriods,
        trimmedSubjek,
        trimmedSingkatan,
        occupiedSlotsByKey,
      );
      nextJadual = mergeAdjacentSameSubjekSlots(rebuiltSlots, trimmedSubjek);
    } else if ((kelas.jadual?.length ?? 0) > 0) {
      const updatedSlots = (kelas.jadual ?? []).map((slot) => ({
        ...slot,
        subjek: trimmedSubjek,
        catatan: trimmedSingkatan,
      }));
      nextJadual = mergeAdjacentSameSubjekSlots(updatedSlots, trimmedSubjek);
    } else {
      nextJadual = mergeAdjacentSameSubjekSlots(nextJadual, trimmedSubjek);
    }

    let nextMuridList: KelasMuridEntry[] = existingMurid;
    if (targetCount < existingMurid.length) {
      nextMuridList = existingMurid.slice(0, targetCount);
    } else if (targetCount > existingMurid.length) {
      const additions: KelasMuridEntry[] = [];
      for (let idx = existingMurid.length; idx < targetCount; idx += 1) {
        additions.push({
          id: `murid-${kelas.id}-${Date.now()}-${idx + 1}`,
          nama: `Murid ${idx + 1}`,
        });
      }
      nextMuridList = [...existingMurid, ...additions];
    }

    const numericTahun = Number(resolvedTahunRaw);
    const resolvedTahun: number | string =
      /^\d+$/.test(resolvedTahunRaw) && Number.isFinite(numericTahun)
        ? numericTahun
        : resolvedTahunRaw;

    const nextTheme: KelasCardTheme = hasChangedColor
      ? resolvedToneSet.cardTheme
      : (kelas.theme ?? initialTheme);

    const updatedKelas: KelasCardData & { singkatan: string } = {
      ...kelas,
      tahun: resolvedTahun,
      namaKelas: trimmedNamaKelas,
      singkatan: trimmedSingkatan,
      subjek: trimmedSubjek,
      jadual: nextJadual,
      muridList: nextMuridList,
      rpmList: kelas.rpmList ?? [],
      theme: nextTheme,
    };

    onSave(updatedKelas);
  };

  const isPresetTahun = TAHUN_OPTIONS.includes(
    tahun as (typeof TAHUN_OPTIONS)[number],
  );
  const isPresetSubject = SUBJECT_OPTIONS.some((opt) => opt.value === subjek);

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      style={{
        fontFamily: 'var(--neu-font-family)',
        backgroundColor: activeBackgroundHex,
      }}
      className={`uni-font-scope neu-card -ml-4 -mr-4 flex w-[calc(100%+2rem)] min-w-0 flex-col justify-between gap-2 overflow-visible rounded-[var(--neu-border-radius-md)] border border-slate-300 p-1.5 font-normal text-slate-900 sm:mx-0 sm:w-full sm:max-w-full sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <style>{`
        .no-spinner::-webkit-outer-spin-button,
        .no-spinner::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        .no-spinner {
          -moz-appearance: textfield;
        }
      `}</style>

      <div className="grid w-full min-w-0 grid-cols-[minmax(0,0.8fr)_minmax(0,1.15fr)_minmax(0,0.85fr)_minmax(0,1.1fr)_auto_minmax(0,0.7fr)] items-end gap-1 sm:grid-cols-[minmax(3.6rem,0.65fr)_minmax(5.5rem,1.25fr)_minmax(4.2rem,0.8fr)_minmax(5.5rem,1.1fr)_auto_minmax(3.8rem,0.7fr)] sm:gap-2">
        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Tahun*</span>
          <div className="relative flex w-full min-w-0 items-center">
            <select
              value={isPresetTahun ? tahun : ''}
              onChange={(e) => handleTahunChange(e.target.value)}
              className="h-7 w-full min-w-0 appearance-none rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white py-0.5 pr-4 pl-1 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:py-1.5 sm:pr-7 sm:pl-2"
            >
              <option value="">
                {!isPresetTahun && tahun.trim() ? tahun : 'Pilih'}
              </option>
              {TAHUN_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-1 flex items-center sm:right-2">
              <DropdownChevronIcon />
            </span>
          </div>
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">
            Nama Kelas*
          </span>
          <input
            type="text"
            value={namaKelas}
            onChange={(e) => handleNamaKelasChange(e.target.value)}
            placeholder="Bestari"
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-1 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2.5 sm:py-1.5"
          />
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Singkatan*</span>
          <input
            type="text"
            required
            value={singkatan}
            onChange={(e) => handleSingkatanChange(e.target.value)}
            placeholder="Contoh: 1A"
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-1 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2.5 sm:py-1.5"
          />
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Subjek*</span>
          <div className="relative flex w-full min-w-0 items-center">
            <select
              value={isPresetSubject ? subjek : ''}
              onChange={(e) => {
                setSubjek(e.target.value);
                if (formError) setFormError('');
              }}
              className="h-7 w-full min-w-0 appearance-none rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white py-0.5 pr-4 pl-1 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:py-1.5 sm:pr-7 sm:pl-2"
            >
              <option value="">
                {!isPresetSubject && subjek.trim() ? subjek : 'Pilih'}
              </option>
              {SUBJECT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-1 flex items-center sm:right-2">
              <DropdownChevronIcon />
            </span>
          </div>
        </label>

        <CreateClassColorPick
          selectedColorIndex={selectedColorIndex}
          customHex={customHex}
          isCustomColor={isCustomColor}
          pickedExactHex={
            hasChangedColor
              ? resolvedToneSet.pickedExactHex
              : initialTheme.headerHex
          }
          onSelectPresetColor={(idx) => {
            setIsCustomColor(false);
            setSelectedColorIndex(idx);
            setHasChangedColor(true);
            if (formError) setFormError('');
          }}
          onSelectCustomColor={(hex) => {
            setCustomHex(hex);
            setIsCustomColor(true);
            setHasChangedColor(true);
            if (formError) setFormError('');
          }}
        />

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">
            <span className="sm:hidden">Murid*</span>
            <span className="max-sm:hidden">Jumlah Murid*</span>
          </span>
          <input
            type="number"
            min={0}
            max={200}
            value={jumlahMurid}
            onChange={(e) => {
              setJumlahMurid(e.target.value);
              if (formError) setFormError('');
            }}
            className="no-spinner h-7 w-full min-w-0 appearance-none rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 tabular-nums focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          />
        </label>
      </div>

      <CreateClassJadual
        selectedPeriods={selectedPeriods}
        occupiedSlotsByKey={occupiedSlotsByKey}
        onTogglePeriod={handleTogglePeriod}
        onToggleMergedSegment={handleToggleMergedSegment}
        subjectBadgeCode={subjectBadgeCode}
        dayHeaderDarkHex={activeDayHeaderHex}
        emptyCellLightHex={activeEmptyCellHex}
        pickedExactHex={activeDayHeaderHex}
      />

      {formError ? (
        <p className="m-0 font-normal text-red-600">{formError}</p>
      ) : null}

      <div className="flex items-center justify-end gap-[0.75rem] pt-1 sm:gap-[1rem]">
        <button
          type="button"
          onClick={onCancel}
          className={`neu-button neu-button-secondary ${FOOTER_MATCHED_BASE_BUTTON}`}
        >
          Batal
        </button>
        <button
          type="submit"
          className={`neu-button neu-button-primary ${FOOTER_MATCHED_BASE_BUTTON}`}
        >
          Simpan
        </button>
      </div>
    </form>
  );
}

export default KelasCardEdit;