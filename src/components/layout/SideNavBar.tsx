// src/components/layout/SideNavBar.tsx
'use client';

import {
  DEFAULT_BOT_NAV_TABS,
  renderBotNavIcon,
  type BotNavTabItem,
  type BotNavTabKey,
} from '@/components/layout/BotNavBar';

export interface SideNavBarProps {
  activeTab: BotNavTabKey;
  onSelectTab: (tab: BotNavTabKey) => void;
  tabs?: readonly BotNavTabItem[];
  className?: string;
}

export function SideNavBar({
  activeTab,
  onSelectTab,
  tabs = DEFAULT_BOT_NAV_TABS,
  className = '',
}: SideNavBarProps) {
  return (
    <aside
      aria-label="Navigasi Sisi eRPH"
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope hidden w-[14rem] shrink-0 font-normal lg:block ${className}`.trim()}
    >
      <div className="sticky top-[5.5rem] flex flex-col gap-[0.5rem]">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const isDisabled = Boolean(tab.disabled);

          return (
            <button
              key={tab.key}
              aria-selected={isActive}
              disabled={isDisabled}
              className={`neu-button w-full justify-start gap-[0.625rem] px-[0.75rem] py-[0.5rem] font-normal ${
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
              {typeof tab.badgeCount === 'number' && tab.badgeCount > 0 ? (
                <span
                  aria-label={`${tab.badgeCount} item`}
                  className="neu-button-primary ml-auto inline-flex min-w-4 items-center justify-center rounded-full px-1 leading-4 font-normal"
                >
                  {tab.badgeCount > 99 ? '99+' : tab.badgeCount}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </aside>
  );
}

export default SideNavBar;