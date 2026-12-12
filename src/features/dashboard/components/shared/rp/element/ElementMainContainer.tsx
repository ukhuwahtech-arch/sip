// src/features/dashboard/components/shared/rp/element/ElementMainContainer.tsx
'use client';

import React, { useState } from 'react';

export type ElementGroupKey = 'emk' | 'pak21' | 'kbat';

export interface ElementPresetItem {
  id: string;
  group: ElementGroupKey;
  code: string;
  label: string;
  description: string;
}

export interface ElementMainContainerProps {
  className?: string | undefined;
  items?: readonly ElementPresetItem[] | undefined;
}

const DEFAULT_ELEMENT_ITEMS: readonly ElementPresetItem[] = [
  {
    id: 'emk-1',
    group: 'emk',
    code: 'EMK-01',
    label: 'Bahasa',
    description: 'Penggunaan laras bahasa dan istilah yang tepat dalam PdPc.',
  },
  {
    id: 'emk-2',
    group: 'emk',
    code: 'EMK-02',
    label: 'Kelestarian Alam Sekitar',
    description: 'Kesedaran menjaga alam sekitar dan penggunaan sumber secara lestari.',
  },
  {
    id: 'pak21-1',
    group: 'pak21',
    code: 'PAK21-01',
    label: 'Komunikasi & Kolaboratif',
    description: 'Perbincangan berkumpulan, pembentangan dan maklum balas rakan sebaya.',
  },
  {
    id: 'kbat-1',
    group: 'kbat',
    code: 'KBAT-01',
    label: 'Menganalisis & Menilai',
    description: 'Menyelesaikan tugasan berstruktur menggunakan peta pemikiran atau soalan aras tinggi.',
  },
] as const;

export function ElementMainContainer({
  className = '',
  items = DEFAULT_ELEMENT_ITEMS,
}: ElementMainContainerProps) {
  const [activeGroup, setActiveGroup] = useState<'all' | ElementGroupKey>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>(['emk-1', 'pak21-1']);

  const visibleItems =
    activeGroup === 'all'
      ? items
      : items.filter((item) => item.group === activeGroup);

  const toggleItem = (id: string): void => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section
      aria-label="Elemen Rancangan Pengajaran"
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card -mx-4 flex w-[calc(100%+2rem)] min-w-0 flex-col gap-4 rounded-none bg-white p-1.5 font-normal sm:mx-auto sm:w-[210mm] sm:max-w-full sm:shrink-0 sm:p-[1.5rem] ${className}`.trim()}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-normal text-slate-900">
            Elemen PdPc (EMK, PAK-21 & KBAT)
          </h3>
          <p className="font-normal text-slate-600">
            Pilih elemen sokongan yang diterapkan dalam rancangan pengajaran ({selectedIds.length} dipilih).
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { key: 'all', label: 'Semua' },
              { key: 'emk', label: 'EMK' },
              { key: 'pak21', label: 'PAK-21' },
              { key: 'kbat', label: 'KBAT' },
            ] as const
          ).map((tab) => {
            const isActive = activeGroup === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveGroup(tab.key)}
                className={`rounded-lg border px-3 py-1 font-normal transition ${
                  isActive
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {visibleItems.map((item) => {
          const checked = selectedIds.includes(item.id);
          return (
            <label
              key={item.id}
              className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 font-normal transition ${
                checked
                  ? 'border-slate-600 bg-slate-50'
                  : 'border-slate-300 bg-white hover:bg-slate-50/70'
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleItem(item.id)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-slate-900"
              />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-slate-200 px-1.5 py-0.5 font-mono font-normal text-slate-800">
                    {item.code}
                  </span>
                  <span className="font-normal text-slate-900">
                    {item.label}
                  </span>
                </div>
                <p className="font-normal text-slate-600">
                  {item.description}
                </p>
              </div>
            </label>
          );
        })}
      </div>
    </section>
  );
}

export default ElementMainContainer;