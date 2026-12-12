// src/components/layout/SiteHeader.tsx
'use client';

import type { BotNavTabItem, BotNavTabKey } from '@/components/layout/BotNavBar';

export interface SiteHeaderProps {
  title?: string;
  subtitle?: string;
  activeTab?: BotNavTabKey;
  onSelectTab?: (tab: BotNavTabKey) => void;
  navTabs?: readonly BotNavTabItem[];
  onOpenSettings?: () => void;
  className?: string;
}

const JATA_KEDAH_SRC = '/images/jata-kedah.png';
const SETTINGS_ICON_SRC = '/icons/settings.svg';
const DEFAULT_HEADER_LABEL = 'SISTEM INTEGRASI PENGAJARAN';

export function SiteHeader({
  subtitle = DEFAULT_HEADER_LABEL,
  onOpenSettings,
  className = '',
}: SiteHeaderProps) {
  const displayLabel = (subtitle || DEFAULT_HEADER_LABEL).toUpperCase();

  return (
    <header
      className={`neu-flat neu-emboss sticky top-4 z-20 rounded-2xl text-[1rem] ${className}`.trim()}
      style={{
        fontFamily: 'var(--neu-font-family)',
        borderBottom: 'var(--neu-section-divider)',
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3.5 sm:gap-[1rem] sm:px-[1rem] sm:py-[0.75rem]">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={JATA_KEDAH_SRC}
            alt="Jata Negeri Kedah"
            width={40}
            height={40}
            className="h-11 w-11 shrink-0 object-contain sm:h-10 sm:w-10"
          />
          <p
            className="mb-0 truncate text-[1rem] leading-tight font-bold tracking-wide uppercase sm:text-[1rem]"
            style={{ color: 'var(--neu-text-primary)' }}
          >
            {displayLabel}
          </p>
        </div>

        {onOpenSettings ? (
          <button
            aria-label="Buka Tetapan"
            className="inline-flex shrink-0 items-center justify-center bg-transparent p-1.5 text-[1rem] transition-transform hover:scale-105 focus:outline-none sm:p-1"
            style={{ color: 'var(--neu-text-primary)' }}
            type="button"
            onClick={onOpenSettings}
          >
            <img
              src={SETTINGS_ICON_SRC}
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
              className="h-6 w-6 shrink-0 object-contain sm:h-5 sm:w-5"
            />
          </button>
        ) : null}
      </div>
    </header>
  );
}

export default SiteHeader;
