// src/features/dashboard/components/shared/rp/RpMainContainer.tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  RphForm,
  type RphFormProps,
} from '@/features/dashboard/components/shared/rp/rph/form/RphForm';
import { RpmMainContainer } from '@/features/dashboard/components/shared/rp/rpm/RpmMainContainer';
import { RptMainContainer } from '@/features/dashboard/components/shared/rp/rpt/RptMainContainer';
import { DskpMainContainer } from '@/features/dashboard/components/shared/rp/dskp/DskpMainContainer';
import { ElementMainContainer } from '@/features/dashboard/components/shared/rp/element/ElementMainContainer';

export const RP_MAIN_MAINTAINER = 'RpMainContainer';
export const GUEST_ACCESS_MESSAGE = 'Anda perlukan akaun untuk akses ini';

export type RpCategoryKey = 'harian' | 'mingguan' | 'tahunan' | 'dskp' | 'element';

export interface RpCategoryOption {
  key: RpCategoryKey;
  label: string;
}

export const RP_CATEGORY_OPTIONS: readonly RpCategoryOption[] = [
  { key: 'harian', label: 'Harian' },
  { key: 'mingguan', label: 'Mingguan' },
  { key: 'tahunan', label: 'Tahunan' },
  { key: 'dskp', label: 'DSKP' },
  { key: 'element', label: 'Element' },
] as const;

const FALLBACK_CATEGORY_OPTION: RpCategoryOption = {
  key: 'harian',
  label: 'Harian',
};

export interface RpMainContainerProps {
  className?: string | undefined;
  defaultCategory?: RpCategoryKey | undefined;
  category?: RpCategoryKey | undefined;
  onCategoryChange?: ((category: RpCategoryKey) => void) | undefined;
  isGuest?: boolean | undefined;
  teacherName?: RphFormProps['teacherName'];
  minggu?: RphFormProps['minggu'];
  data?: RphFormProps['data'];
  pdfOptions?: RphFormProps['pdfOptions'];
  onDelete?: RphFormProps['onDelete'];
  deleteDisabled?: RphFormProps['deleteDisabled'];
  downloadDisabled?: RphFormProps['downloadDisabled'];
}

interface GuestLockBoxProps {
  isGuest: boolean;
  label: string;
  children: React.ReactNode;
}

function GuestLockBox({ isGuest, label, children }: GuestLockBoxProps) {
  const [showError, setShowError] = useState(false);

  if (!isGuest) {
    return <>{children}</>;
  }

  const blockAction = (event: React.SyntheticEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setShowError(true);
  };

  return (
    <div className="space-y-2">
      <div
        aria-disabled="true"
        aria-label={`${label} dikunci`}
        onClickCapture={blockAction}
        onKeyDownCapture={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            blockAction(event);
          }
        }}
        className="cursor-not-allowed select-none opacity-60 [&_a]:pointer-events-none [&_button]:pointer-events-none [&_input]:pointer-events-none [&_select]:pointer-events-none [&_textarea]:pointer-events-none"
      >
        {children}
      </div>

      {showError ? (
        <div
          role="alert"
          className="flex flex-wrap items-center gap-2 text-xs font-medium text-rose-600"
        >
          <span>{GUEST_ACCESS_MESSAGE}</span>
          <Link
            href="/login"
            className="underline decoration-rose-600/60 underline-offset-2 hover:text-rose-700"
          >
            Log masuk / Daftar
          </Link>
        </div>
      ) : null}
    </div>
  );
}

function renderResolvedComponent(
  Component: unknown,
  componentName: string,
  props?: Record<string, unknown>,
): React.ReactNode {
  if (typeof Component !== 'function' && typeof Component !== 'object') {
    return (
      <div
        role="alert"
        className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 font-normal text-amber-900"
      >
        Komponen <code className="font-mono font-normal">{componentName}</code>{' '}
        tidak ditemui atau gagal dimuatkan. Semak eksport bernama{' '}
        <code className="font-mono font-normal">{componentName}</code> dan import
        berkaitan.
      </div>
    );
  }

  const ValidComponent = Component as React.ComponentType<Record<string, unknown>>;
  return <ValidComponent {...(props ?? {})} />;
}

export function RpMainContainer({
  className = '',
  defaultCategory = 'harian',
  category,
  onCategoryChange,
  isGuest = false,
  teacherName,
  minggu,
  data,
  pdfOptions,
  onDelete,
  deleteDisabled,
  downloadDisabled,
}: RpMainContainerProps) {
  const [internalCategory, setInternalCategory] =
    useState<RpCategoryKey>(defaultCategory);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const activeCategory = category ?? internalCategory;
  const activeOption =
    RP_CATEGORY_OPTIONS.find((item) => item.key === activeCategory) ??
    RP_CATEGORY_OPTIONS[0] ??
    FALLBACK_CATEGORY_OPTION;

  const handleSelectCategory = (nextCategory: RpCategoryKey): void => {
    if (category === undefined) {
      setInternalCategory(nextCategory);
    }
    onCategoryChange?.(nextCategory);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    if (!isDropdownOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
      }
    };

    const handleMouseDown = (event: MouseEvent): void => {
      const target = event.target as Node | null;
      if (dropdownRef.current && target && !dropdownRef.current.contains(target)) {
        setIsDropdownOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleMouseDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, [isDropdownOpen]);

  const renderBody = (): React.ReactNode => {
    switch (activeCategory) {
      case 'harian':
        return (
          <div className="flex min-w-full justify-center">
            {renderResolvedComponent(RphForm, 'RphForm', {
              ...(minggu !== undefined ? { minggu } : {}),
              ...(data !== undefined ? { data } : {}),
              ...(pdfOptions !== undefined ? { pdfOptions } : {}),
              ...(teacherName !== undefined ? { teacherName } : {}),
              ...(onDelete !== undefined ? { onDelete } : {}),
              ...(deleteDisabled !== undefined ? { deleteDisabled } : {}),
              ...(downloadDisabled !== undefined ? { downloadDisabled } : {}),
              ...(isGuest ? { isGuest: true, disableDbSave: true } : {}),
            })}
          </div>
        );
      case 'mingguan':
        return (
          <GuestLockBox isGuest={isGuest} label="Rancangan Pengajaran Mingguan">
            {renderResolvedComponent(RpmMainContainer, 'RpmMainContainer')}
          </GuestLockBox>
        );
      case 'tahunan':
        return (
          <GuestLockBox isGuest={isGuest} label="Rancangan Pengajaran Tahunan">
            {renderResolvedComponent(RptMainContainer, 'RptMainContainer')}
          </GuestLockBox>
        );
      case 'dskp':
        return (
          <GuestLockBox isGuest={isGuest} label="DSKP">
            {renderResolvedComponent(DskpMainContainer, 'DskpMainContainer')}
          </GuestLockBox>
        );
      case 'element':
        return (
          <GuestLockBox isGuest={isGuest} label="Elemen">
            {renderResolvedComponent(
              ElementMainContainer,
              'ElementMainContainer',
            )}
          </GuestLockBox>
        );
    }
  };

  return (
    <section
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card !ml-0 !mr-0 w-full overflow-x-auto !px-0 font-normal ${className}`.trim()}
    >
      <div className="mb-4 flex w-full flex-row flex-wrap items-center justify-center gap-2 px-[1.5rem] text-center">
        <h2 className="m-0 whitespace-nowrap text-center font-normal text-slate-900">
          Rancangan Pengajaran
        </h2>

        <div ref={dropdownRef} className="relative inline-flex justify-center">
          <button
            type="button"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            aria-expanded={isDropdownOpen}
            aria-haspopup="listbox"
            aria-label="Pilih jenis Rancangan Pengajaran"
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-1 font-normal text-slate-900 shadow-2xs transition hover:bg-slate-50"
          >
            <span>{activeOption.label}</span>
            <span
              aria-hidden="true"
              className={`text-slate-600 transition-transform duration-150 ${
                isDropdownOpen ? 'rotate-180' : ''
              }`}
            >
              ▼
            </span>
          </button>

          {isDropdownOpen && (
            <div
              role="listbox"
              aria-label="Senarai jenis Rancangan Pengajaran"
              className="absolute top-full left-1/2 z-30 mt-1.5 min-w-44 -translate-x-1/2 rounded-lg border border-slate-300 bg-white py-1 shadow-lg"
            >
              {RP_CATEGORY_OPTIONS.map((option) => {
                const isSelected = option.key === activeCategory;
                return (
                  <button
                    key={option.key}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectCategory(option.key)}
                    className={`flex w-full items-center justify-between px-3.5 py-2 text-left font-normal transition ${
                      isSelected
                        ? 'bg-slate-100 text-slate-900'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{option.label}</span>
                    {isSelected && (
                      <span aria-hidden="true" className="text-slate-900">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="min-w-full px-[1.5rem]">{renderBody()}</div>
    </section>
  );
}

export default RpMainContainer;