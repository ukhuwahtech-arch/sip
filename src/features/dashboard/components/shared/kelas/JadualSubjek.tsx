// src/features/dashboard/components/shared/kelas/JadualSubjek.tsx
'use client';

import React, { useMemo } from 'react';

export interface JadualSubjekSlotTheme {
  surfaceHex?: string | undefined;
  headerHex?: string | undefined;
  badgeHex?: string | undefined;
  accentHex?: string | undefined;
}

export interface JadualSubjekSlot {
  id: string;
  hari: string;
  masa: string;
  subjek: string;
  catatan?: string | undefined;
  tahun?: number | string | undefined;
  namaKelas?: string | undefined;
  fullNamaKelas?: string | undefined;
  singkatan?: string | undefined;
  kelasId?: string | undefined;
  class_name?: string | undefined;
  cohort_label?: string | undefined;
  colorHex?: string | undefined;
  color_hex?: string | undefined;
  theme?: JadualSubjekSlotTheme | undefined;
}

export interface JadualSubjekProps {
  className?: string | undefined;
  slots?: readonly JadualSubjekSlot[] | undefined;
  timeBlocks?: readonly string[] | undefined;
  headerBgColor?: string | undefined;
  slotBgColor?: string | undefined;
  emptySlotBgColor?: string | undefined;
  emptyText?: string | undefined;
  onSelectSlot?: ((slot: JadualSubjekSlot, slotColor: string) => void) | undefined;
}

export const JADUAL_HARI_LIST = [
  'Ahad',
  'Isnin',
  'Selasa',
  'Rabu',
  'Khamis',
] as const;

/**
 * 30-minute school timetable blocks from 0730-0800 up to 1300-1330 (0130).
 */
export const DEFAULT_30MIN_TIME_BLOCKS = [
  '0730-0800',
  '0800-0830',
  '0830-0900',
  '0900-0930',
  '0930-1000',
  '1000-1030',
  '1030-1100',
  '1100-1130',
  '1130-1200',
  '1200-1230',
  '1230-1300',
  '1300-1330',
] as const;

const SUBJEK_SHORT_MAP: Record<string, string> = {
  'bahasa melayu': 'BM',
  bm: 'BM',
  'bahasa inggeris': 'BI',
  bi: 'BI',
  matematik: 'MAT',
  mat: 'MAT',
  sejarah: 'SEJ',
  sej: 'SEJ',
  sains: 'SN',
  sn: 'SN',
};

export function formatSubjekShort(subjek: string): string {
  const trimmed = subjek.trim();
  if (!trimmed) {
    return '';
  }
  const mapped = SUBJEK_SHORT_MAP[trimmed.toLowerCase()];
  return mapped ?? trimmed;
}

export interface SlotYearAndKelasParts {
  year: string;
  kelasName: string;
}

export function extractSlotYearAndKelasParts(
  slot: JadualSubjekSlot,
): SlotYearAndKelasParts {
  const rec = slot as unknown as Record<string, unknown>;
  const rawClassName =
    typeof slot.namaKelas === 'string' && slot.namaKelas.trim()
      ? slot.namaKelas.trim()
      : typeof slot.class_name === 'string' && slot.class_name.trim()
        ? slot.class_name.trim()
        : typeof rec.className === 'string' && rec.className.trim()
          ? rec.className.trim()
          : '';

  const rawYear =
    slot.tahun !== undefined && String(slot.tahun).trim()
      ? String(slot.tahun).trim()
      : typeof slot.cohort_label === 'string' && slot.cohort_label.trim()
        ? slot.cohort_label.trim()
        : typeof rec.cohortLabel === 'string' && rec.cohortLabel.trim()
          ? rec.cohortLabel.trim()
          : '';

  const yearFromCohort = rawYear
    ? (rawYear.match(/\d+/)?.[0] ?? rawYear)
    : '';

  const leadingYearMatch = rawClassName.match(/^(?:tahun\s*)?(\d+)\s+(.+)$/i);
  if (leadingYearMatch?.[1] && leadingYearMatch[2]) {
    return {
      year: yearFromCohort || leadingYearMatch[1],
      kelasName: leadingYearMatch[2].trim(),
    };
  }

  return {
    year: yearFromCohort,
    kelasName: rawClassName,
  };
}

export function extractSlotFullYearAndKelasParts(
  slot: JadualSubjekSlot,
): SlotYearAndKelasParts {
  const rec = slot as unknown as Record<string, unknown>;
  const rawFullName =
    typeof slot.fullNamaKelas === 'string' && slot.fullNamaKelas.trim()
      ? slot.fullNamaKelas.trim()
      : typeof rec.full_nama_kelas === 'string' && rec.full_nama_kelas.trim()
        ? rec.full_nama_kelas.trim()
        : '';

  if (rawFullName) {
    const rawYear =
      slot.tahun !== undefined && String(slot.tahun).trim()
        ? String(slot.tahun).trim()
        : typeof slot.cohort_label === 'string' && slot.cohort_label.trim()
          ? slot.cohort_label.trim()
          : '';
    const yearFromCohort = rawYear
      ? (rawYear.match(/\d+/)?.[0] ?? rawYear)
      : '';
    const leadingYearMatch = rawFullName.match(/^(?:tahun\s*)?(\d+)\s+(.+)$/i);
    if (leadingYearMatch?.[1] && leadingYearMatch[2]) {
      return {
        year: yearFromCohort || leadingYearMatch[1],
        kelasName: leadingYearMatch[2].trim(),
      };
    }
    return {
      year: yearFromCohort,
      kelasName: rawFullName,
    };
  }

  return extractSlotYearAndKelasParts(slot);
}

export function formatSlotYearAndKelas(slot: JadualSubjekSlot): string {
  const { year, kelasName } = extractSlotFullYearAndKelasParts(slot);
  if (year && kelasName) {
    return `${year} ${kelasName}`;
  }
  return kelasName || year;
}

function normalizeCssColor(rawColor: unknown): string | undefined {
  if (typeof rawColor !== 'string') {
    return undefined;
  }
  const trimmed = rawColor.trim();
  if (!trimmed) {
    return undefined;
  }
  if (/^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/.test(trimmed)) {
    return trimmed;
  }
  if (/^[0-9a-fA-F]{6}$/.test(trimmed)) {
    return `#${trimmed}`;
  }
  if (/^(rgb|rgba|hsl|hsla)\(/i.test(trimmed)) {
    return trimmed;
  }
  return undefined;
}

export function resolveSlotColor(
  slot: JadualSubjekSlot,
  fallbackColor: string,
): string {
  const rec = slot as unknown as Record<string, unknown>;
  return (
    normalizeCssColor(slot.theme?.headerHex) ??
    normalizeCssColor(slot.theme?.badgeHex) ??
    normalizeCssColor(slot.theme?.accentHex) ??
    normalizeCssColor(slot.colorHex) ??
    normalizeCssColor(slot.color_hex) ??
    normalizeCssColor(rec.color) ??
    fallbackColor
  );
}

function normalizeTimeRange(value: string): string {
  const cleaned = value
    .replace(/\s+/g, '')
    .replace(/[–—]/g, '-')
    .replace(/:/g, '');

  const match = cleaned.match(/^(\d{3,4})-(\d{3,4})$/);
  if (!match) {
    return cleaned;
  }

  const start = match[1]!.padStart(4, '0');
  const end = match[2]!.padStart(4, '0');
  return `${start}-${end}`;
}

function splitTimeBlock(block: string): [string, string] {
  const normalized = normalizeTimeRange(block);
  const parts = normalized.split('-');
  if (parts.length === 2 && parts[0] && parts[1]) {
    return [parts[0], parts[1]];
  }
  return [block, ''];
}

function parseStartMinutes(block: string): number | null {
  const normalized = normalizeTimeRange(block);
  const startPart = normalized.split('-')[0];
  if (!startPart || !/^\d{4}$/.test(startPart)) {
    return null;
  }

  const hours = Number.parseInt(startPart.slice(0, 2), 10);
  const minutes = Number.parseInt(startPart.slice(2, 4), 10);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return null;
  }

  return hours * 60 + minutes;
}

function parseEndMinutes(block: string): number | null {
  const normalized = normalizeTimeRange(block);
  const endPart = normalized.split('-')[1];
  if (!endPart || !/^\d{4}$/.test(endPart)) {
    return null;
  }

  const hours = Number.parseInt(endPart.slice(0, 2), 10);
  const minutes = Number.parseInt(endPart.slice(2, 4), 10);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return null;
  }

  return hours * 60 + minutes;
}

function slotMatchesBlock(slotMasa: string, block: string): boolean {
  const normalizedSlot = normalizeTimeRange(slotMasa);
  const normalizedBlock = normalizeTimeRange(block);

  if (normalizedSlot === normalizedBlock) {
    return true;
  }

  const blockStart = parseStartMinutes(normalizedBlock);
  const blockEnd = parseEndMinutes(normalizedBlock);
  const slotStart = parseStartMinutes(normalizedSlot);
  const slotEnd = parseEndMinutes(normalizedSlot);

  if (
    blockStart !== null &&
    blockEnd !== null &&
    slotStart !== null &&
    slotEnd !== null
  ) {
    return slotStart <= blockStart && slotEnd >= blockEnd;
  }

  return false;
}

interface RawBlockCell {
  block: string;
  matchedSlots: JadualSubjekSlot[];
  mergeKey: string;
}

interface MergedBlockCell {
  key: string;
  colSpan: number;
  matchedSlots: JadualSubjekSlot[];
}

function buildMergeKey(
  matchedSlots: readonly JadualSubjekSlot[],
  fallbackColor: string,
): string {
  if (matchedSlots.length === 0) {
    return '';
  }
  return matchedSlots
    .map((slot) => {
      const shortCode = formatSubjekShort(slot.subjek).toLowerCase();
      const yearAndKelas = formatSlotYearAndKelas(slot).toLowerCase();
      const color = resolveSlotColor(slot, fallbackColor).toLowerCase();
      return `${shortCode || slot.subjek.trim().toLowerCase()}::${yearAndKelas}@${color}`;
    })
    .filter(Boolean)
    .sort()
    .join('|');
}

function mergeAdjacentCells(
  cells: readonly RawBlockCell[],
  fallbackColor: string,
): MergedBlockCell[] {
  const merged: MergedBlockCell[] = [];
  let i = 0;

  while (i < cells.length) {
    const current = cells[i]!;
    if (current.matchedSlots.length === 0) {
      merged.push({
        key: current.block,
        colSpan: 1,
        matchedSlots: [],
      });
      i += 1;
      continue;
    }

    let span = 1;
    while (
      i + span < cells.length &&
      cells[i + span]!.matchedSlots.length > 0 &&
      cells[i + span]!.mergeKey === current.mergeKey
    ) {
      span += 1;
    }

    const dedupedSlots: JadualSubjekSlot[] = [];
    const seenKeys = new Set<string>();
    for (let offset = 0; offset < span; offset += 1) {
      for (const slot of cells[i + offset]!.matchedSlots) {
        const yearAndKelas = formatSlotYearAndKelas(slot).toLowerCase();
        const slotColor = resolveSlotColor(slot, fallbackColor).toLowerCase();
        const key = `${formatSubjekShort(slot.subjek).toLowerCase()}::${yearAndKelas}::${slot.catatan ?? ''}::${slotColor}`;
        if (!seenKeys.has(key)) {
          seenKeys.add(key);
          dedupedSlots.push(slot);
        }
      }
    }

    merged.push({
      key: `${current.block}-span-${span}`,
      colSpan: span,
      matchedSlots: dedupedSlots.length > 0 ? dedupedSlots : current.matchedSlots,
    });

    i += span;
  }

  return merged;
}

export function JadualSubjek({
  className = '',
  slots = [],
  timeBlocks = DEFAULT_30MIN_TIME_BLOCKS,
  headerBgColor = '#f1f5f9',
  slotBgColor,
  emptySlotBgColor = '#ffffff',
  onSelectSlot,
}: JadualSubjekProps) {
  const blocks = useMemo(
    () => (timeBlocks.length > 0 ? timeBlocks : DEFAULT_30MIN_TIME_BLOCKS),
    [timeBlocks],
  );

  const activeSlotBg = slotBgColor ?? headerBgColor;

  return (
    <div
      style={{
        fontFamily: 'var(--neu-font-family)',
        borderRadius: 'var(--neu-border-radius-md)',
      }}
      className={`uni-font-scope w-full min-w-0 overflow-hidden rounded-[var(--neu-border-radius-md)] border border-slate-300 bg-white font-normal ${className}`.trim()}
    >
      <table
        aria-label="Jadual Subjek Kelas"
        className="max-sm:uni-font-tiny w-full table-fixed border-separate border-spacing-0 bg-white text-center font-normal leading-tight text-slate-900"
      >
        <colgroup>
          <col className="w-16 sm:w-20" />
          {blocks.map((block) => (
            <col key={block} />
          ))}
        </colgroup>
        <thead>
          <tr
            style={{ backgroundColor: headerBgColor }}
            className="transition-colors"
          >
            <th className="h-8 whitespace-nowrap rounded-tl-[calc(var(--neu-border-radius-md)-1px)] border-b border-r border-slate-300 px-1.5 py-1 font-normal leading-tight sm:h-11 sm:px-2 sm:py-1.5">
              <span className="block">Hari/</span>
              <span className="block">Masa</span>
            </th>
            {blocks.map((block, blockIdx) => {
              const [startTime, endTime] = splitTimeBlock(block);
              const isLastCol = blockIdx === blocks.length - 1;
              return (
                <th
                  key={block}
                  className={`h-8 break-words border-b border-slate-300 px-0.5 py-1 font-normal leading-tight tabular-nums sm:h-11 sm:py-1.5 ${
                    isLastCol
                      ? 'rounded-tr-[calc(var(--neu-border-radius-md)-1px)]'
                      : 'border-r'
                  }`}
                >
                  <span className="block">{startTime}</span>
                  {endTime ? <span className="block">{endTime}</span> : null}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {JADUAL_HARI_LIST.map((hari, dayIdx) => {
            const isLastRow = dayIdx === JADUAL_HARI_LIST.length - 1;
            const daySlots = slots.filter(
              (slot) => slot.hari.trim().toLowerCase() === hari.toLowerCase(),
            );

            const rawCells: RawBlockCell[] = blocks.map((block) => {
              const matchedSlots = daySlots.filter((slot) =>
                slotMatchesBlock(slot.masa, block),
              );
              return {
                block,
                matchedSlots,
                mergeKey: buildMergeKey(matchedSlots, activeSlotBg),
              };
            });

            const mergedCells = mergeAdjacentCells(rawCells, activeSlotBg);
            let runningColStart = 0;

            return (
              <tr key={hari}>
                <td
                  style={{ backgroundColor: emptySlotBgColor }}
                  className={`h-8 whitespace-nowrap border-r border-slate-300 px-1.5 py-1 text-left font-normal leading-tight text-slate-900 sm:h-11 sm:px-2 sm:py-1.5 ${
                    isLastRow
                      ? 'rounded-bl-[calc(var(--neu-border-radius-md)-1px)]'
                      : 'border-b'
                  }`}
                >
                  {hari}
                </td>
                {mergedCells.map((cell) => {
                  const hasMatchedSlot = cell.matchedSlots.length > 0;
                  const firstSlot = cell.matchedSlots[0];
                  const cellBgColor =
                    hasMatchedSlot && firstSlot
                      ? resolveSlotColor(firstSlot, activeSlotBg)
                      : emptySlotBgColor;
                  const isLastCellInRow =
                    runningColStart + cell.colSpan === blocks.length;
                  runningColStart += cell.colSpan;

                  return (
                    <td
                      key={`${hari}-${cell.key}`}
                      colSpan={cell.colSpan}
                      onClick={() => {
                        if (hasMatchedSlot && firstSlot && onSelectSlot) {
                          onSelectSlot(firstSlot, cellBgColor);
                        }
                      }}
                      style={{
                        backgroundColor:
                          cell.matchedSlots.length === 1
                            ? cellBgColor
                            : hasMatchedSlot
                              ? emptySlotBgColor
                              : emptySlotBgColor,
                      }}
                      className={`h-8 min-w-0 break-words border-slate-300 p-0 text-center align-middle sm:h-11 sm:p-0.5 ${
                        isLastRow ? '' : 'border-b'
                      } ${
                        isLastCellInRow
                          ? isLastRow
                            ? 'rounded-br-[calc(var(--neu-border-radius-md)-1px)]'
                            : ''
                          : 'border-r'
                      } ${
                        hasMatchedSlot && onSelectSlot
                          ? 'cursor-pointer transition hover:brightness-95'
                          : ''
                      }`}
                    >
                      {hasMatchedSlot ? (
                        <div className="flex h-full w-full min-w-0 flex-col items-stretch justify-center gap-0.5 px-0.5 py-0.5">
                          {cell.matchedSlots.map((slot) => {
                            const shortSubjek = formatSubjekShort(slot.subjek);
                            const { kelasName } =
                              extractSlotYearAndKelasParts(slot);
                            const slotColor = resolveSlotColor(
                              slot,
                              activeSlotBg,
                            );
                            const tooltipText = [
                              slot.subjek,
                              formatSlotYearAndKelas(slot),
                              slot.catatan,
                            ]
                              .filter(Boolean)
                              .join(' · ');

                            return (
                              <div
                                key={slot.id}
                                title={tooltipText}
                                onClick={(e) => {
                                  if (onSelectSlot) {
                                    e.stopPropagation();
                                    onSelectSlot(slot, slotColor);
                                  }
                                }}
                                style={{
                                  backgroundColor:
                                    cell.matchedSlots.length > 1
                                      ? slotColor
                                      : 'transparent',
                                }}
                                className="flex w-full min-w-0 flex-col items-center justify-center rounded-[2px] px-0.5 text-center leading-tight text-slate-950"
                              >
                                <span className="w-full truncate font-normal">
                                  {shortSubjek}
                                </span>
                                {kelasName ? (
                                  <span className="w-full break-all text-[0.72em] font-normal leading-tight text-slate-900">
                                    {kelasName}
                                  </span>
                                ) : null}
                              </div>
                            );
                          })}
                        </div>
                      ) : null}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default JadualSubjek;