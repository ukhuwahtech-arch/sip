// src/features/dashboard/components/shared/rp/element/ElementMainContainer.tsx
'use client';

import React, { useMemo, useState } from 'react';
import emkAllElements from './emk-all-elements.json';
import pak21AllActivities from './pak21-all-activities.json';
import kbatAllMethods from './kbat-all-methods.json';

export type ElementGroupKey = 'emk' | 'pak21' | 'kbat';

export interface ElementEntryItem {
  id: string;
  group: ElementGroupKey;
  category: string;
  name: string;
  description: string;
}

export interface ElementMainContainerProps {
  className?: string | undefined;
  items?: readonly ElementEntryItem[] | undefined;
}

interface GroupThemeStyle {
  tabInactive: string;
  tabActive: string;
  rowBg: string;
  categoryText: string;
}

const GROUP_STYLES: Record<ElementGroupKey, GroupThemeStyle> = {
  emk: {
    tabInactive:
      'border-sky-300 bg-sky-50/70 text-sky-900 hover:bg-sky-100/80',
    tabActive: 'border-sky-700 bg-sky-700 text-white',
    rowBg: 'bg-sky-50/50',
    categoryText: 'text-sky-900',
  },
  pak21: {
    tabInactive:
      'border-amber-300 bg-amber-50/80 text-amber-950 hover:bg-amber-100/80',
    tabActive: 'border-amber-600 bg-amber-600 text-white',
    rowBg: 'bg-amber-50/60',
    categoryText: 'text-amber-950',
  },
  kbat: {
    tabInactive:
      'border-emerald-300 bg-emerald-50/70 text-emerald-900 hover:bg-emerald-100/80',
    tabActive: 'border-emerald-700 bg-emerald-700 text-white',
    rowBg: 'bg-emerald-50/50',
    categoryText: 'text-emerald-900',
  },
};

type RawObject = Record<string, unknown>;

interface ElementSourceConfig {
  rawData: unknown;
  group: ElementGroupKey;
  defaultCategory: string;
}

const ELEMENT_SOURCES: readonly ElementSourceConfig[] = [
  { rawData: emkAllElements, group: 'emk', defaultCategory: 'EMK' },
  { rawData: pak21AllActivities, group: 'pak21', defaultCategory: 'PAK-21' },
  { rawData: kbatAllMethods, group: 'kbat', defaultCategory: 'KBAT' },
] as const;

function toCleanText(value: unknown): string {
  if (typeof value === 'string' || typeof value === 'number') {
    return String(value).replace(/\s+/g, ' ').trim();
  }
  if (Array.isArray(value)) {
    return value
      .map((entry) => toCleanText(entry))
      .filter(Boolean)
      .join(', ');
  }
  return '';
}

function pickField(obj: RawObject, keys: readonly string[]): string {
  for (const key of keys) {
    const value = toCleanText(obj[key]);
    if (value) {
      return value;
    }
  }
  return '';
}

function extractEntries(rawData: unknown): RawObject[] {
  if (Array.isArray(rawData)) {
    return rawData.filter(
      (entry): entry is RawObject => Boolean(entry) && typeof entry === 'object',
    );
  }

  if (rawData && typeof rawData === 'object') {
    const record = rawData as RawObject;
    const containerKeys = [
      'items',
      'elements',
      'activities',
      'methods',
      'records',
      'data',
      'entries',
    ];
    for (const key of containerKeys) {
      const candidate = record[key];
      if (Array.isArray(candidate)) {
        return candidate.filter(
          (entry): entry is RawObject =>
            Boolean(entry) && typeof entry === 'object',
        );
      }
    }
  }

  return [];
}

function buildElementEntries(): ElementEntryItem[] {
  const results: ElementEntryItem[] = [];
  const seen = new Set<string>();

  ELEMENT_SOURCES.forEach((source, srcIdx) => {
    const entries = extractEntries(source.rawData);

    entries.forEach((entry, idx) => {
      const category =
        pickField(entry, [
          'category',
          'kategori',
          'group',
          'type',
          'jenis',
          'domain',
        ]) || source.defaultCategory;

      const name =
        pickField(entry, [
          'name',
          'nama',
          'title',
          'tajuk',
          'label',
          'activity',
          'aktiviti',
          'method',
          'kaedah',
        ]) || '-';

      const description =
        pickField(entry, [
          'description',
          'deskripsi',
          'desc',
          'details',
          'keterangan',
          'summary',
          'ringkasan',
        ]) || '-';

      const dedupeKey = [
        source.group,
        category,
        name,
        description,
      ].join('||');

      if (seen.has(dedupeKey)) {
        return;
      }
      seen.add(dedupeKey);

      const rawId = pickField(entry, ['id', 'code', 'kod']);
      results.push({
        id: rawId ? `${source.group}-${rawId}-${idx}` : `${source.group}-${srcIdx}-${idx}`,
        group: source.group,
        category,
        name,
        description,
      });
    });
  });

  return results;
}

const ALL_ELEMENT_ENTRIES: readonly ElementEntryItem[] = buildElementEntries();

export function ElementMainContainer({
  className = '',
  items,
}: ElementMainContainerProps) {
  const sourceItems = items ?? ALL_ELEMENT_ENTRIES;
  const [activeGroup, setActiveGroup] = useState<'all' | ElementGroupKey>('all');

  const visibleItems = useMemo(() => {
    if (activeGroup === 'all') {
      return sourceItems;
    }
    return sourceItems.filter((item) => item.group === activeGroup);
  }, [sourceItems, activeGroup]);

  return (
    <section
      aria-label="Elemen Rancangan Pengajaran"
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card -mx-4 flex w-[calc(100%+2rem)] min-w-0 flex-col gap-4 rounded-none bg-white p-1.5 font-normal sm:mx-auto sm:w-[210mm] sm:max-w-full sm:shrink-0 sm:p-[1.5rem] ${className}`.trim()}
    >
      <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto">
        {(
          [
            { key: 'all', label: 'Semua' },
            { key: 'emk', label: 'EMK' },
            { key: 'pak21', label: 'PAK-21' },
            { key: 'kbat', label: 'KBAT' },
          ] as const
        ).map((tab) => {
          const isActive = activeGroup === tab.key;
          const groupStyle =
            tab.key === 'all' ? undefined : GROUP_STYLES[tab.key];

          const buttonClass = isActive
            ? groupStyle
              ? groupStyle.tabActive
              : 'border-slate-900 bg-slate-900 text-white'
            : groupStyle
              ? groupStyle.tabInactive
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50';

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveGroup(tab.key)}
              className={`shrink-0 whitespace-nowrap rounded-lg border px-3 py-1 font-normal transition ${buttonClass}`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse border border-slate-300 bg-white text-left font-normal text-slate-900">
          <thead>
            <tr className="bg-slate-100">
              <th className="w-40 border border-slate-300 px-3 py-2 font-normal">
                Kategori
              </th>
              <th className="w-56 border border-slate-300 px-3 py-2 font-normal">
                Nama
              </th>
              <th className="border border-slate-300 px-3 py-2 font-normal">
                Penerangan
              </th>
            </tr>
          </thead>
          <tbody>
            {visibleItems.length > 0 ? (
              visibleItems.map((item) => {
                const style = GROUP_STYLES[item.group];
                return (
                  <tr
                    key={item.id}
                    className={`align-top ${style.rowBg}`}
                  >
                    <td
                      className={`border border-slate-300 px-3 py-2 font-normal ${style.categoryText}`}
                    >
                      {item.category}
                    </td>
                    <td className="border border-slate-300 px-3 py-2 font-normal">
                      {item.name}
                    </td>
                    <td className="border border-slate-300 px-3 py-2 font-normal text-slate-700">
                      {item.description}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={3}
                  className="border border-slate-300 px-3 py-6 text-center font-normal text-slate-500"
                >
                  Tiada rekod dijumpai.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ElementMainContainer;