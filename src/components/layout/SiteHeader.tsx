// src/components/layout/SiteHeader.tsx
'use client';

import {
  DEFAULT_BOT_NAV_TABS,
  renderBotNavIcon,
  type BotNavTabItem,
  type BotNavTabKey,
} from '@/components/layout/BotNavBar';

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
  activeTab = 'home',
  onSelectTab,
  navTabs = DEFAULT_BOT_NAV_TABS,
  onOpenSettings,
  className = '',
}: SiteHeaderProps) {
  const displayLabel = (subtitle || DEFAULT_HEADER_LABEL).toUpperCase();

  return (
    <header
      className={`neu-flat neu-emboss sticky top-4 z-20 rounded-2xl ${className}`.trim()}
      style={{ borderBottom: 'var(--neu-section-divider)' }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-[1rem] px-[1rem] py-[0.75rem]">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={JATA_KEDAH_SRC}
            alt="Jata Negeri Kedah"
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 object-contain"
          />
          <p
            className="mb-0 truncate text-base leading-tight font-bold tracking-wide uppercase sm:text-[1.4375rem]"
            style={{ color: 'var(--neu-text-primary)' }}
          >
            {displayLabel}
          </p>
        </div>

        {onSelectTab ? (
          <nav
            aria-label="Navigasi Header eRPH"
            className="hidden items-center gap-[0.375rem] md:flex lg:hidden"
            role="tablist"
          >
            {navTabs.map((tab) => {
              const isActive = activeTab === tab.key;
              const isDisabled = Boolean(tab.disabled);

              return (
                <button
                  key={tab.key}
                  aria-selected={isActive}
                  disabled={isDisabled}
                  className={`neu-button gap-[0.375rem] px-[0.625rem] py-[0.375rem] text-[0.9375rem] ${
                    isActive ? 'neu-button-pressed' : 'neu-button-secondary'
                  }`}
                  role="tab"
                  type="button"
                  onClick={() => {
                    if (!isDisabled) {
                      onSelectTab(tab.key);
                    }
                  }}
                >
                  {renderBotNavIcon(tab.key, isActive)}
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        ) : null}

        {onOpenSettings ? (
          <button
            aria-label="Buka Tetapan"
            className="inline-flex shrink-0 items-center justify-center bg-transparent p-1 transition-transform hover:scale-105 focus:outline-none"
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
              className="h-5 w-5 shrink-0 object-contain"
            />
          </button>
        ) : null}
      </div>
    </header>
  );
}

export default SiteHeader;