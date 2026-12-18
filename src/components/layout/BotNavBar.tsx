// src/components/layout/BotNavBar.tsx
'use client';

import type { ReactNode } from 'react';

export type BotNavTabKey = 'home' | 'jadual' | 'kelas' | 'murid' | 'profil';

export interface BotNavTabItem {
  key: BotNavTabKey;
  label: string;
  badgeCount?: number;
  disabled?: boolean;
}

export interface BotNavBarProps {
  activeTab: BotNavTabKey;
  onSelectTab: (tab: BotNavTabKey) => void;
  tabs?: readonly BotNavTabItem[];
  className?: string;
}

export const DEFAULT_BOT_NAV_TABS: readonly BotNavTabItem[] = [
  { key: 'home', label: 'Laman Utama' },
  { key: 'jadual', label: 'Jadual' },
  { key: 'kelas', label: 'Kelas' },
  { key: 'murid', label: 'Murid' },
  { key: 'profil', label: 'Profil' },
];

export function renderBotNavIcon(tab: BotNavTabKey, isActive: boolean): ReactNode {
  const strokeWidth = isActive ? 2.1 : 1.75;

  switch (tab) {
    case 'home':
      return (
        <svg
          aria-hidden="true"
          className="h-5 w-5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={strokeWidth}
          viewBox="0 0 24 24"
        >
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5.5 9.5V20h13V9.5" />
          <path d="M9.5 20v-6h5v6" />
        </svg>
      );
    case 'jadual':
      return (
        <svg
          aria-hidden="true"
          className="h-5 w-5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={strokeWidth}
          viewBox="0 0 24 24"
        >
          <rect height="16" rx="2.5" width="18" x="3" y="4" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      );
    case 'kelas':
      return (
        <svg
          aria-hidden="true"
          className="h-5 w-5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={strokeWidth}
          viewBox="0 0 24 24"
        >
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      );
    case 'murid':
      return (
        <svg
          aria-hidden="true"
          className="h-5 w-5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={strokeWidth}
          viewBox="0 0 24 24"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'profil':
      return (
        <svg
          aria-hidden="true"
          className="h-5 w-5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={strokeWidth}
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20a8 8 0 0 1 16 0" />
        </svg>
      );
  }
}

export function BotNavBar({
  activeTab,
  onSelectTab,
  tabs = DEFAULT_BOT_NAV_TABS,
  className = '',
}: BotNavBarProps) {
  return (
    <nav
      aria-label="Navigasi Utama eRPH"
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope pointer-events-none sticky bottom-[0.5rem] z-30 w-full px-[0.75rem] pb-[0.25rem] font-normal lg:hidden ${className}`.trim()}
    >
      <div
        className="neu-flat neu-emboss pointer-events-auto mx-auto grid w-full max-w-2xl grid-cols-5 items-center justify-items-center gap-[0.375rem] rounded-full p-[0.375rem]"
        role="tablist"
        aria-label="Tab Workspace"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const isDisabled = Boolean(tab.disabled);

          return (
            <button
              key={tab.key}
              aria-label={tab.label}
              aria-selected={isActive}
              disabled={isDisabled}
              className={`neu-button relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full !p-0 font-normal ${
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
              <span className="relative inline-flex items-center justify-center">
                {renderBotNavIcon(tab.key, isActive)}
                {typeof tab.badgeCount === 'number' && tab.badgeCount > 0 ? (
                  <span
                    aria-label={`${tab.badgeCount} item`}
                    className="neu-button-primary absolute -top-1.5 -right-2 inline-flex min-w-4 items-center justify-center rounded-full px-1 leading-4 font-normal"
                  >
                    {tab.badgeCount > 99 ? '99+' : tab.badgeCount}
                  </span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default BotNavBar;