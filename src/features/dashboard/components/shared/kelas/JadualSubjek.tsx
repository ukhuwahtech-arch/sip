// src/features/dashboard/components/shared/kelas/JadualSubjek.tsx
'use client';

import React, { useMemo } from 'react';

export interface JadualSubjekSlot {
  id: string;
  hari: string;
  masa: string;
  subjek: string;
  catatan?: string | undefined;
}

export interface JadualSubjekProps {
  className?: string | undefined;
  slots?: readonly JadualSubjekSlot[] | undefined;
  timeBlocks?: readonly string[] | undefined;
  headerBgColor?: string | undefined;
  emptyText?: string | undefined;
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

export function JadualSubjek({
  className = '',
  slots = [],
  timeBlocks = DEFAULT_30MIN_TIME_BLOCKS,
  headerBgColor = '#f1f5f9',
}: JadualSubjekProps) {
  const blocks = useMemo(
    () => (timeBlocks.length > 0 ? timeBlocks : DEFAULT_30MIN_TIME_BLOCKS),
    [timeBlocks],
  );

  return (
    <div className={`w-full ${className}`.trim()}>
      <table
        aria-label="Jadual Subjek Kelas"
        className="w-full table-fixed border-collapse border border-slate-300 bg-white text-left text-[10px] leading-tight text-slate-900 sm:text-[11px]"
      >
        <colgroup>
          <col className="w-14 sm:w-16" />
          {blocks.map((block) => (
            <col key={block} />
          ))}
        </colgroup>
        <thead>
          <tr style={{ backgroundColor: headerBgColor }}>
            <th className="border border-slate-300 px-1 py-1.5 text-center font-medium break-words">
              Hari/Masa
            </th>
            {blocks.map((block) => {
              const [startTime, endTime] = splitTimeBlock(block);
              return (
                <th
                  key={block}
                  className="border border-slate-300 px-0.5 py-1 text-center font-medium tabular-nums"
                >
                  <span className="block">{startTime}</span>
                  {endTime ? <span className="block">{endTime}</span> : null}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {JADUAL_HARI_LIST.map((hari) => {
            const daySlots = slots.filter(
              (slot) => slot.hari.trim().toLowerCase() === hari.toLowerCase(),
            );

            return (
              <tr key={hari} className="align-top">
                <td className="border border-slate-300 bg-slate-50 px-1 py-1.5 font-medium text-slate-900 break-words">
                  {hari}
                </td>
                {blocks.map((block) => {
                  const matchedSlots = daySlots.filter((slot) =>
                    slotMatchesBlock(slot.masa, block),
                  );

                  return (
                    <td
                      key={`${hari}-${block}`}
                      className="h-11 border border-slate-300 p-0.5 text-center break-words"
                    >
                      {matchedSlots.length > 0 ? (
                        <div className="space-y-0.5">
                          {matchedSlots.map((slot) => {
                            const shortSubjek = formatSubjekShort(slot.subjek);
                            const tooltipText = slot.catatan
                              ? `${slot.subjek} (${shortSubjek}) — ${slot.catatan}`
                              : `${slot.subjek} (${shortSubjek})`;

                            return (
                              <div
                                key={slot.id}
                                title={tooltipText}
                                className="rounded bg-slate-100/90 px-0.5 py-0.5 text-center"
                              >
                                <div className="font-medium text-slate-900 break-words">
                                  {shortSubjek}
                                </div>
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
