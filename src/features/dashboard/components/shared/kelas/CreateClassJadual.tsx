// src/features/dashboard/components/shared/kelas/CreateClassJadual.tsx
'use client';

import React from 'react';
import {
  formatSubjekShort,
  JADUAL_HARI_LIST,
  type JadualSubjekSlot,
} from './JadualSubjek';
import {
  KELAS_CARD_THEMES,
  type KelasCardTheme,
} from './KelasCard';

export interface OccupiedSlotInfo {
  kelasId: string;
  namaKelas: string;
  tahunLabel: string;
  subjek: string;
  masa: string;
  hingga?: string;
  colorHex: string;
  surfaceHex: string;
}

export interface CreateClassJadualProps {
  className?: string | undefined;
  selectedPeriods: Record<string, boolean>;
  occupiedSlotsByKey?: Record<string, OccupiedSlotInfo> | undefined;
  onTogglePeriod: (
    hari: (typeof JADUAL_HARI_LIST)[number],
    periodId: string,
  ) => void;
  onToggleMergedSegment: (
    hari: (typeof JADUAL_HARI_LIST)[number],
    startIndex: number,
    endIndex: number,
  ) => void;
  subjectBadgeCode: string;
  dayHeaderDarkHex: string;
  emptyCellLightHex: string;
  pickedExactHex: string;
}

interface PeriodSlotDef {
  id: string;
  startLabel: string;
  endLabel: string;
  masa: string;
  hingga: string;
  formattedRange: string;
}

export interface MergedPeriodSegment {
  key: string;
  startIndex: number;
  endIndex: number;
  span: number;
  startLabel: string;
  endLabel: string;
  masa: string;
  hingga: string;
  formattedMasa: string;
}

interface OccupiedMergedSegment {
  key: string;
  startIndex: number;
  endIndex: number;
  span: number;
  info: OccupiedSlotInfo;
}

function formatHhMmFromRaw(raw: string): string {
  const digits = raw.replace(/\D/g, '').padStart(4, '0');
  return `${digits.slice(0, 2)}:${digits.slice(2, 4)}`;
}

export const CREATE_CLASS_PERIOD_SLOTS: readonly PeriodSlotDef[] = [
  { id: '0730-0800', startLabel: '0730', endLabel: '0800', masa: '07:30', hingga: '08:00', formattedRange: '07:30 - 08:00' },
  { id: '0800-0830', startLabel: '0800', endLabel: '0830', masa: '08:00', hingga: '08:30', formattedRange: '08:00 - 08:30' },
  { id: '0830-0900', startLabel: '0830', endLabel: '0900', masa: '08:30', hingga: '09:00', formattedRange: '08:30 - 09:00' },
  { id: '0900-0930', startLabel: '0900', endLabel: '0930', masa: '09:00', hingga: '09:30', formattedRange: '09:00 - 09:30' },
  { id: '0930-1000', startLabel: '0930', endLabel: '1000', masa: '09:30', hingga: '10:00', formattedRange: '09:30 - 10:00' },
  { id: '1000-1030', startLabel: '1000', endLabel: '1030', masa: '10:00', hingga: '10:30', formattedRange: '10:00 - 10:30' },
  { id: '1030-1100', startLabel: '1030', endLabel: '1100', masa: '10:30', hingga: '11:00', formattedRange: '10:30 - 11:00' },
  { id: '1100-1130', startLabel: '1100', endLabel: '1130', masa: '11:00', hingga: '11:30', formattedRange: '11:00 - 11:30' },
  { id: '1130-1200', startLabel: '1130', endLabel: '1200', masa: '11:30', hingga: '12:00', formattedRange: '11:30 - 12:00' },
  { id: '1200-1230', startLabel: '1200', endLabel: '1230', masa: '12:00', hingga: '12:30', formattedRange: '12:00 - 12:30' },
  { id: '1230-1300', startLabel: '1230', endLabel: '1300', masa: '12:30', hingga: '13:00', formattedRange: '12:30 - 13:00' },
  { id: '1300-1330', startLabel: '1300', endLabel: '1330', masa: '13:00', hingga: '13:30', formattedRange: '13:00 - 13:30' },
] as const;

function compactTime(value: string): string {
  return value.replace(/\s+/g, '').replace(/[–—]/g, '-').replace(/:/g, '');
}

function parseMinutes(hhmm: string): number | null {
  const padded = hhmm.padStart(4, '0');
  if (!/^\d{4}$/.test(padded)) {
    return null;
  }
  const h = Number.parseInt(padded.slice(0, 2), 10);
  const m = Number.parseInt(padded.slice(2, 4), 10);
  if (Number.isNaN(h) || Number.isNaN(m)) {
    return null;
  }
  return h * 60 + m;
}

function formatTahunShort(tahun: string | number): string {
  const raw = String(tahun).trim();
  if (!raw) {
    return '';
  }
  const match = raw.match(/\d+/);
  return match ? match[0] : raw;
}

function splitClassNameLines(namaKelas: string): string[] {
  const words = namaKelas.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) {
    return words;
  }
  const [firstWord, ...restWords] = words;
  return [firstWord!, restWords.join(' ')];
}

export function canAddPeriodToDayWithoutSplitting(
  hari: (typeof JADUAL_HARI_LIST)[number],
  targetIndex: number,
  selectedMap: Record<string, boolean>,
  occupiedMap: Record<string, OccupiedSlotInfo> = {},
): boolean {
  const targetSlot = CREATE_CLASS_PERIOD_SLOTS[targetIndex];
  if (!targetSlot) {
    return false;
  }
  if (occupiedMap[`${hari}__${targetSlot.id}`]) {
    return false;
  }

  const selectedIndices: number[] = [];
  CREATE_CLASS_PERIOD_SLOTS.forEach((slot, idx) => {
    const key = `${hari}__${slot.id}`;
    if (Boolean(selectedMap[key]) && !occupiedMap[key]) {
      selectedIndices.push(idx);
    }
  });

  if (selectedIndices.length === 0) {
    return true;
  }

  const minIdx = Math.min(...selectedIndices);
  const maxIdx = Math.max(...selectedIndices);

  return targetIndex === minIdx - 1 || targetIndex === maxIdx + 1;
}

export function buildOccupiedSlotMap(
  classes: readonly {
    id: string;
    namaKelas: string;
    tahun?: string | number | undefined;
    subjek: string;
    jadual?: readonly JadualSubjekSlot[] | undefined;
    theme?: KelasCardTheme | undefined;
  }[],
): Record<string, OccupiedSlotInfo> {
  const occupied: Record<string, OccupiedSlotInfo> = {};

  classes.forEach((kelas, classIdx) => {
    const fallbackTheme =
      KELAS_CARD_THEMES[classIdx % KELAS_CARD_THEMES.length] ??
      KELAS_CARD_THEMES[0]!;
    const colorHex = kelas.theme?.headerHex || fallbackTheme.headerHex;
    const surfaceHex = kelas.theme?.surfaceHex || fallbackTheme.surfaceHex;
    const tahunLabel = formatTahunShort(kelas.tahun ?? '');

    for (const slot of kelas.jadual ?? []) {
      const matchingHari = JADUAL_HARI_LIST.find(
        (h) => h.toLowerCase() === slot.hari.trim().toLowerCase(),
      );
      if (!matchingHari) {
        continue;
      }

      const normalizedMasa = compactTime(slot.masa);
      const [rawStart, rawEnd] = normalizedMasa.split('-');
      const slotStart = rawStart ? parseMinutes(rawStart) : null;
      const slotEnd = rawEnd ? parseMinutes(rawEnd) : null;

      for (const period of CREATE_CLASS_PERIOD_SLOTS) {
        const [pStartStr, pEndStr] = period.id.split('-');
        const pStart = pStartStr ? parseMinutes(pStartStr) : null;
        const pEnd = pEndStr ? parseMinutes(pEndStr) : null;

        const isMatch =
          normalizedMasa === period.id ||
          (slotStart !== null &&
            slotEnd !== null &&
            pStart !== null &&
            pEnd !== null &&
            slotStart <= pStart &&
            slotEnd >= pEnd);

        if (isMatch) {
          occupied[`${matchingHari}__${period.id}`] = {
            kelasId: kelas.id,
            namaKelas: kelas.namaKelas,
            tahunLabel,
            subjek: slot.subjek || kelas.subjek,
            masa: slot.masa,
            ...(rawEnd ? { hingga: formatHhMmFromRaw(rawEnd) } : {}),
            colorHex,
            surfaceHex,
          };
        }
      }
    }
  });

  return occupied;
}

export function buildOccupiedMergedSegments(
  hari: (typeof JADUAL_HARI_LIST)[number],
  occupiedMap: Record<string, OccupiedSlotInfo>,
): OccupiedMergedSegment[] {
  const segments: OccupiedMergedSegment[] = [];
  let runStartIndex: number | null = null;
  let runEndIndex: number | null = null;
  let activeInfo: OccupiedSlotInfo | null = null;

  const flushRun = () => {
    if (runStartIndex === null || runEndIndex === null || !activeInfo) {
      return;
    }
    const startSlot = CREATE_CLASS_PERIOD_SLOTS[runStartIndex]!;
    const endSlot = CREATE_CLASS_PERIOD_SLOTS[runEndIndex]!;
    segments.push({
      key: `occ__${hari}__${startSlot.id}__${endSlot.id}`,
      startIndex: runStartIndex,
      endIndex: runEndIndex,
      span: runEndIndex - runStartIndex + 1,
      info: {
        ...activeInfo,
        masa: startSlot.masa,
        hingga: endSlot.hingga,
      },
    });
    runStartIndex = null;
    runEndIndex = null;
    activeInfo = null;
  };

  CREATE_CLASS_PERIOD_SLOTS.forEach((slot, idx) => {
    const info = occupiedMap[`${hari}__${slot.id}`] ?? null;
    if (
      info &&
      activeInfo &&
      info.kelasId === activeInfo.kelasId &&
      runEndIndex === idx - 1
    ) {
      runEndIndex = idx;
    } else {
      flushRun();
      if (info) {
        runStartIndex = idx;
        runEndIndex = idx;
        activeInfo = info;
      }
    }
  });

  flushRun();
  return segments;
}

export function buildDayMergedSegments(
  hari: (typeof JADUAL_HARI_LIST)[number],
  selectedMap: Record<string, boolean>,
  occupiedMap: Record<string, OccupiedSlotInfo> = {},
): MergedPeriodSegment[] {
  const segments: MergedPeriodSegment[] = [];
  let runStartIndex: number | null = null;
  let runEndIndex: number | null = null;

  const flushRun = () => {
    if (runStartIndex === null || runEndIndex === null) {
      return;
    }
    const startSlot = CREATE_CLASS_PERIOD_SLOTS[runStartIndex]!;
    const endSlot = CREATE_CLASS_PERIOD_SLOTS[runEndIndex]!;
    const masa = startSlot.masa;
    const hingga = endSlot.hingga;

    segments.push({
      key: `${hari}__${startSlot.id}__${endSlot.id}`,
      startIndex: runStartIndex,
      endIndex: runEndIndex,
      span: runEndIndex - runStartIndex + 1,
      startLabel: startSlot.startLabel,
      endLabel: endSlot.endLabel,
      masa,
      hingga,
      formattedMasa: `${masa} - ${hingga}`,
    });

    runStartIndex = null;
    runEndIndex = null;
  };

  CREATE_CLASS_PERIOD_SLOTS.forEach((slot, idx) => {
    const key = `${hari}__${slot.id}`;
    const isSelected = Boolean(selectedMap[key]) && !occupiedMap[key];
    if (isSelected) {
      if (runStartIndex === null) {
        runStartIndex = idx;
      }
      runEndIndex = idx;
    } else if (runStartIndex !== null) {
      flushRun();
    }
  });

  if (runStartIndex !== null) {
    flushRun();
  }

  return segments;
}

export function buildJadualSlotsFromSelection(
  selectedMap: Record<string, boolean>,
  subjek: string,
  kumpulan: string,
  occupiedMap: Record<string, OccupiedSlotInfo> = {},
): JadualSubjekSlot[] {
  const slots: JadualSubjekSlot[] = [];

  for (const hari of JADUAL_HARI_LIST) {
    const mergedSegments = buildDayMergedSegments(
      hari,
      selectedMap,
      occupiedMap,
    );
    const singleDaySegment = mergedSegments[0];
    if (singleDaySegment) {
      slots.push({
        id: `slot-${hari.toLowerCase()}-0-${Date.now()}`,
        hari,
        masa: singleDaySegment.formattedMasa,
        subjek,
        ...(kumpulan ? { catatan: kumpulan } : {}),
      });
    }
  }

  return slots;
}

export function CreateClassJadual({
  className = '',
  selectedPeriods,
  occupiedSlotsByKey = {},
  onTogglePeriod,
  onToggleMergedSegment,
  subjectBadgeCode,
  dayHeaderDarkHex,
  emptyCellLightHex,
  pickedExactHex,
}: CreateClassJadualProps) {
  return (
    <div
      style={{
        fontFamily: 'var(--neu-font-family)',
        borderRadius: 'var(--neu-border-radius-md)',
      }}
      className={`uni-font-scope w-full min-w-0 overflow-hidden rounded-[var(--neu-border-radius-md)] border border-slate-300 bg-white font-normal ${className}`.trim()}
    >
      <table
        aria-label="Jadual Slot Kelas Baru"
        className="max-sm:uni-font-tiny w-full table-fixed border-separate border-spacing-0 bg-white text-center font-normal leading-tight text-slate-900"
      >
        <colgroup>
          <col className="w-16 sm:w-20" />
          {CREATE_CLASS_PERIOD_SLOTS.map((slot) => (
            <col key={slot.id} />
          ))}
        </colgroup>
        <thead>
          <tr
            style={{ backgroundColor: dayHeaderDarkHex }}
            className="text-white"
          >
            <th className="h-8 whitespace-nowrap rounded-tl-[calc(var(--neu-border-radius-md)-1px)] border-b border-r border-slate-300 px-1.5 py-1 font-normal leading-tight sm:h-11 sm:px-2 sm:py-1.5">
              <span className="block">Hari/</span>
              <span className="block">Masa</span>
            </th>
            {CREATE_CLASS_PERIOD_SLOTS.map((slot, slotIdx) => {
              const isLastCol = slotIdx === CREATE_CLASS_PERIOD_SLOTS.length - 1;
              return (
                <th
                  key={slot.id}
                  className={`h-8 break-words border-b border-slate-300 px-0.5 py-1 font-normal leading-tight tabular-nums sm:h-11 sm:py-1.5 ${
                    isLastCol
                      ? 'rounded-tr-[calc(var(--neu-border-radius-md)-1px)]'
                      : 'border-r'
                  }`}
                >
                  <div>{slot.startLabel}</div>
                  <div>{slot.endLabel}</div>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {JADUAL_HARI_LIST.map((hari, dayIdx) => {
            const isLastRow = dayIdx === JADUAL_HARI_LIST.length - 1;
            const mergedSegments = buildDayMergedSegments(
              hari,
              selectedPeriods,
              occupiedSlotsByKey,
            );
            const occupiedSegments = buildOccupiedMergedSegments(
              hari,
              occupiedSlotsByKey,
            );
            const hasDaySelection = mergedSegments.length > 0;
            const cells: React.ReactNode[] = [];
            let cursor = 0;

            while (cursor < CREATE_CLASS_PERIOD_SLOTS.length) {
              const matchingSelected = mergedSegments.find(
                (seg) => seg.startIndex === cursor,
              );
              const matchingOccupied = occupiedSegments.find(
                (seg) => seg.startIndex === cursor,
              );

              if (matchingOccupied) {
                const isLastCellInRow =
                  matchingOccupied.endIndex ===
                  CREATE_CLASS_PERIOD_SLOTS.length - 1;
                const shortCode =
                  formatSubjekShort(matchingOccupied.info.subjek) || 'TERISI';
                const classNameLines = splitClassNameLines(
                  matchingOccupied.info.namaKelas,
                );
                cells.push(
                  <td
                    key={matchingOccupied.key}
                    colSpan={matchingOccupied.span}
                    aria-disabled="true"
                    title={`Slot telah diambil oleh ${matchingOccupied.info.namaKelas}${
                      matchingOccupied.info.tahunLabel
                        ? ` (Tahun ${matchingOccupied.info.tahunLabel})`
                        : ''
                    } · ${matchingOccupied.info.subjek} · ${matchingOccupied.info.masa}${
                      matchingOccupied.info.hingga
                        ? ` - ${matchingOccupied.info.hingga}`
                        : ''
                    }`}
                    style={{ backgroundColor: matchingOccupied.info.colorHex }}
                    className={`h-8 min-w-0 cursor-not-allowed select-none break-words border-slate-300 p-0 text-center align-middle text-slate-950 sm:h-11 sm:p-0.5 ${
                      isLastRow ? '' : 'border-b'
                    } ${
                      isLastCellInRow
                        ? isLastRow
                          ? 'rounded-br-[calc(var(--neu-border-radius-md)-1px)]'
                          : ''
                        : 'border-r'
                    }`}
                  >
                    <div className="flex h-full w-full flex-col items-center justify-center overflow-hidden text-center leading-[1.15]">
                      <span className="max-w-full truncate font-normal">
                        {shortCode}
                      </span>
                      {matchingOccupied.info.tahunLabel ? (
                        <span className="max-sm:uni-font-tiny max-w-full truncate font-normal tabular-nums text-slate-900 sm:text-[0.6rem]">
                          {matchingOccupied.info.tahunLabel}
                        </span>
                      ) : null}
                      {classNameLines.map((line, lineIdx) => (
                        <span
                          key={`${matchingOccupied.key}-line-${lineIdx}`}
                          className="max-sm:uni-font-tiny max-w-full truncate font-normal text-slate-900/90 sm:text-[0.6rem]"
                        >
                          {line}
                        </span>
                      ))}
                    </div>
                  </td>,
                );
                cursor = matchingOccupied.endIndex + 1;
              } else if (matchingSelected) {
                const isLastCellInRow =
                  matchingSelected.endIndex ===
                  CREATE_CLASS_PERIOD_SLOTS.length - 1;
                cells.push(
                  <td
                    key={matchingSelected.key}
                    colSpan={matchingSelected.span}
                    onClick={() =>
                      onToggleMergedSegment(
                        hari,
                        matchingSelected.startIndex,
                        matchingSelected.endIndex,
                      )
                    }
                    role="button"
                    tabIndex={0}
                    aria-pressed={true}
                    aria-label={`${hari} ${matchingSelected.masa} hingga ${matchingSelected.hingga}`}
                    title={`${hari}: ${matchingSelected.masa} hingga ${matchingSelected.hingga}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onToggleMergedSegment(
                          hari,
                          matchingSelected.startIndex,
                          matchingSelected.endIndex,
                        );
                      }
                    }}
                    style={{ backgroundColor: pickedExactHex }}
                    className={`h-8 min-w-0 cursor-pointer break-words border-slate-300 p-0 text-center align-middle hover:brightness-95 focus:outline-none sm:h-11 sm:p-0.5 ${
                      isLastRow ? '' : 'border-b'
                    } ${
                      isLastCellInRow
                        ? isLastRow
                          ? 'rounded-br-[calc(var(--neu-border-radius-md)-1px)]'
                          : ''
                        : 'border-r'
                    }`}
                  >
                    <div className="flex h-full w-full items-center justify-center text-center leading-tight text-slate-950">
                      <span className="font-normal">{subjectBadgeCode}</span>
                    </div>
                  </td>,
                );
                cursor = matchingSelected.endIndex + 1;
              } else {
                const slot = CREATE_CLASS_PERIOD_SLOTS[cursor]!;
                const isLastCellInRow =
                  cursor === CREATE_CLASS_PERIOD_SLOTS.length - 1;
                const cellKey = `${hari}__${slot.id}`;
                const isAllowed = canAddPeriodToDayWithoutSplitting(
                  hari,
                  cursor,
                  selectedPeriods,
                  occupiedSlotsByKey,
                );
                const isBlockedSecondSlot = hasDaySelection && !isAllowed;

                cells.push(
                  <td
                    key={cellKey}
                    onClick={() => onTogglePeriod(hari, slot.id)}
                    role="button"
                    tabIndex={0}
                    aria-pressed={false}
                    aria-disabled={isBlockedSecondSlot}
                    aria-label={`${hari} ${slot.startLabel}-${slot.endLabel}`}
                    title={
                      isBlockedSecondSlot
                        ? `Kelas ini tidak boleh ada 2 slot berasingan pada hari ${hari}. Cantumkan slot bersebelahan atau ubah slot sedia ada.`
                        : `${hari}: ${slot.masa} hingga ${slot.hingga}`
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onTogglePeriod(hari, slot.id);
                      }
                    }}
                    style={{ backgroundColor: emptyCellLightHex }}
                    className={`h-8 min-w-0 break-words border-slate-300 p-0 text-center align-middle focus:outline-none sm:h-11 sm:p-0.5 ${
                      isLastRow ? '' : 'border-b'
                    } ${
                      isLastCellInRow
                        ? isLastRow
                          ? 'rounded-br-[calc(var(--neu-border-radius-md)-1px)]'
                          : ''
                        : 'border-r'
                    } ${
                      isBlockedSecondSlot
                        ? 'cursor-not-allowed opacity-50'
                        : 'cursor-pointer hover:brightness-95'
                    }`}
                  >
                    <div className="h-full w-full" />
                  </td>,
                );
                cursor += 1;
              }
            }

            return (
              <tr key={hari}>
                <td
                  style={{ backgroundColor: dayHeaderDarkHex }}
                  className={`h-8 whitespace-nowrap border-r border-slate-300 px-1.5 py-1 text-left font-normal leading-tight text-white sm:h-11 sm:px-2 sm:py-1.5 ${
                    isLastRow
                      ? 'rounded-bl-[calc(var(--neu-border-radius-md)-1px)]'
                      : 'border-b'
                  }`}
                >
                  {hari}
                </td>
                {cells}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default CreateClassJadual;