// src/features/dashboard/components/shared/jadual/JadualCard.tsx
'use client';

import React, { useMemo } from 'react';
import {
  KELAS_CARD_THEMES,
  type KelasCardData,
  type KelasCardTheme,
} from '../kelas/KelasCard';
import {
  DEFAULT_30MIN_TIME_BLOCKS,
  JADUAL_HARI_LIST,
  formatSubjekShort,
  type JadualSubjekSlot,
} from '../kelas/JadualSubjek';

export interface JadualCardProps {
  className?: string | undefined;
  kelasList: readonly KelasCardData[];
  selectedKelasId?: string | null | undefined;
  onSelectKelas?: ((kelas: KelasCardData) => void) | undefined;
  timeBlocks?: readonly string[] | undefined;
  headerBgColor?: string | undefined;
}

interface CombinedSlotEntry {
  slot: JadualSubjekSlot;
  kelas: KelasCardData;
  theme: KelasCardTheme;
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

function parseMinutes(part: string | undefined): number | null {
  if (!part || !/^\d{4}$/.test(part)) {
    return null;
  }

  const hours = Number.parseInt(part.slice(0, 2), 10);
  const minutes = Number.parseInt(part.slice(2, 4), 10);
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

  const [blockStartStr, blockEndStr] = normalizedBlock.split('-');
  const [slotStartStr, slotEndStr] = normalizedSlot.split('-');

  const blockStart = parseMinutes(blockStartStr);
  const blockEnd = parseMinutes(blockEndStr);
  const slotStart = parseMinutes(slotStartStr);
  const slotEnd = parseMinutes(slotEndStr);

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

export function JadualCard({
  className = '',
  kelasList,
  selectedKelasId = null,
  onSelectKelas,
  timeBlocks = DEFAULT_30MIN_TIME_BLOCKS,
  headerBgColor = '#f1f5f9',
}: JadualCardProps) {
  const blocks = useMemo(
    () => (timeBlocks.length > 0 ? timeBlocks : DEFAULT_30MIN_TIME_BLOCKS),
    [timeBlocks],
  );

  const combinedEntries = useMemo<CombinedSlotEntry[]>(() => {
    const entries: CombinedSlotEntry[] = [];

    kelasList.forEach((kelas, index) => {
      const fallbackTheme =
        KELAS_CARD_THEMES[index % KELAS_CARD_THEMES.length] ??
        KELAS_CARD_THEMES[0]!;
      const theme = kelas.theme ?? fallbackTheme;

      (kelas.jadual ?? []).forEach((slot) => {
        entries.push({
          slot: {
            ...slot,
            subjek: slot.subjek || kelas.subjek,
          },
          kelas,
          theme,
        });
      });
    });

    return entries;
  }, [kelasList]);

  return (
    <div className={`w-full ${className}`.trim()}>
      <table
        aria-label="Jadual Gabungan Semua Kelas"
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
            const dayEntries = combinedEntries.filter(
              (entry) =>
                entry.slot.hari.trim().toLowerCase() === hari.toLowerCase(),
            );

            return (
              <tr key={hari} className="align-top">
                <td className="border border-slate-300 bg-slate-50 px-1 py-1.5 font-medium text-slate-900 break-words">
                  {hari}
                </td>
                {blocks.map((block) => {
                  const matchedEntries = dayEntries.filter((entry) =>
                    slotMatchesBlock(entry.slot.masa, block),
                  );

                  return (
                    <td
                      key={`${hari}-${block}`}
                      className="h-12 border border-slate-300 p-0.5 text-center break-words"
                    >
                      {matchedEntries.length > 0 ? (
                        <div className="space-y-0.5">
                          {matchedEntries.map(({ slot, kelas, theme }) => {
                            const shortSubjek = formatSubjekShort(slot.subjek);
                            const isSelected = selectedKelasId === kelas.id;
                            const tooltipText = slot.catatan
                              ? `${shortSubjek} — ${kelas.namaKelas} (${slot.catatan})`
                              : `${shortSubjek} — ${kelas.namaKelas}`;

                            return (
                              <button
                                key={`${kelas.id}-${slot.id}`}
                                type="button"
                                title={tooltipText}
                                onClick={() => {
                                  if (onSelectKelas) {
                                    onSelectKelas(kelas);
                                  }
                                }}
                                style={{ backgroundColor: theme.headerHex }}
                                className={`block w-full rounded border px-0.5 py-0.5 text-center transition ${
                                  onSelectKelas ? 'cursor-pointer' : ''
                                } ${
                                  isSelected
                                    ? 'border-slate-900 ring-1 ring-slate-900'
                                    : 'border-slate-300/80 hover:opacity-90'
                                }`}
                              >
                                <span className="block font-semibold text-slate-950 break-words">
                                  {shortSubjek}
                                </span>
                                <span className="block text-[9px] font-medium text-slate-700 break-words sm:text-[10px]">
                                  {kelas.namaKelas}
                                </span>
                              </button>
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

export default JadualCard;