// src/components/layout/AppShell.tsx
'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { AppMainContainer } from '@/components/layout/AppMainContainer';
import {
  BotNavBar,
  type BotNavTabItem,
  type BotNavTabKey,
} from '@/components/layout/BotNavBar';
import {
  SettingsMenu,
  type SettingsActionKey,
} from '@/components/layout/SettingsMenu';
import { SideNavBar } from '@/components/layout/SideNavBar';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { JadualMainContainer } from '@/features/dashboard/components/shared/jadual/JadualMainContainer';
import { KelasMainContainer } from '@/features/dashboard/components/shared/kelas/KelasMainContainer';
import { MuridMainContainer } from '@/features/dashboard/components/shared/murid/MuridMainContainer';
import { RpMainContainer } from '@/features/dashboard/components/shared/rp/RpMainContainer';

export interface AppShellProps {
  children?: ReactNode;
  activeTab?: BotNavTabKey;
  onSelectTab?: (tab: BotNavTabKey) => void;
  navTabs?: readonly BotNavTabItem[];
  showBotNav?: boolean;
  pageTitle?: string;
  pageSubtitle?: string;
  userEmail?: string | null;
  roleLabel?: string;
  isSigningOut?: boolean;
  onSettingsAction?: (action: SettingsActionKey) => void | Promise<void>;
  isSettingsOpen?: boolean;
  onToggleSettings?: () => void;
  onCloseSettings?: () => void;
  className?: string;
}

function renderActiveMainContainer(activeTab: BotNavTabKey): ReactNode {
  switch (activeTab) {
    case 'home':
      return <RpMainContainer />;
    case 'jadual':
      return <JadualMainContainer />;
    case 'kelas':
      return <KelasMainContainer />;
    case 'murid':
      return <MuridMainContainer />;
  }
}

export function AppShell({
  children,
  activeTab: controlledActiveTab,
  onSelectTab,
  navTabs,
  showBotNav = true,
  pageTitle,
  pageSubtitle,
  userEmail = null,
  roleLabel = 'Tetamu',
  isSigningOut = false,
  onSettingsAction,
  isSettingsOpen: controlledIsSettingsOpen,
  onToggleSettings,
  onCloseSettings,
  className = '',
}: AppShellProps) {
  const [internalActiveTab, setInternalActiveTab] = useState<BotNavTabKey>('home');
  const [internalSettingsOpen, setInternalSettingsOpen] = useState(false);

  const isTabControlled = typeof controlledActiveTab === 'string';
  const activeTab = isTabControlled ? controlledActiveTab : internalActiveTab;

  const isSettingsControlled = typeof controlledIsSettingsOpen === 'boolean';
  const isSettingsOpen = isSettingsControlled
    ? controlledIsSettingsOpen
    : internalSettingsOpen;

  const handleTabSelect = (tab: BotNavTabKey) => {
    if (!isTabControlled) {
      setInternalActiveTab(tab);
    }
    onSelectTab?.(tab);
  };

  const handleToggleSettings = () => {
    if (onToggleSettings) {
      onToggleSettings();
    }
    if (!isSettingsControlled) {
      setInternalSettingsOpen((prev) => !prev);
    }
  };

  const handleCloseSettings = () => {
    if (onCloseSettings) {
      onCloseSettings();
    }
    if (!isSettingsControlled) {
      setInternalSettingsOpen(false);
    }
  };

  const handleSettingsSelectAction = async (action: SettingsActionKey) => {
    if (isSigningOut) {
      return;
    }

    await onSettingsAction?.(action);

    if (action !== 'sign-out') {
      handleCloseSettings();
    }
  };

  return (
    <div
      className={`uni-font-scope neu-flat flex min-h-dvh flex-col font-normal ${className}`.trim()}
      style={{
        fontFamily: 'var(--neu-font-family)',
        backgroundColor: 'var(--neu-bg-base)',
        color: 'var(--neu-text-primary)',
      }}
    >
      <div className="mx-auto mt-4 w-full max-w-6xl px-1.5 sm:px-[1rem]">
        <SiteHeader
          activeTab={activeTab}
          {...(navTabs !== undefined ? { navTabs } : {})}
          {...(pageTitle !== undefined ? { title: pageTitle } : {})}
          {...(pageSubtitle !== undefined ? { subtitle: pageSubtitle } : {})}
          onOpenSettings={handleToggleSettings}
          onSelectTab={handleTabSelect}
        />
      </div>

      {isSettingsOpen ? (
        <SettingsMenu
          isSigningOut={isSigningOut}
          roleLabel={roleLabel}
          userEmail={userEmail}
          onClose={handleCloseSettings}
          onSelectAction={(action) => {
            void handleSettingsSelectAction(action);
          }}
        />
      ) : null}

      <div className="flex flex-1 flex-col">
        <div className="mx-auto mt-[1rem] flex w-full max-w-6xl flex-1 px-1.5 sm:px-[1rem]">
          <AppMainContainer className="flex flex-1 items-start gap-0 !px-0.5 !py-5 sm:!px-0 sm:!py-[1rem]">
            {showBotNav ? (
              <SideNavBar
                activeTab={activeTab}
                {...(navTabs !== undefined ? { tabs: navTabs } : {})}
                onSelectTab={handleTabSelect}
                className="!ml-0 !rounded-none lg:!border-0 lg:!bg-transparent lg:!p-0 lg:!shadow-none"
              />
            ) : null}

            <main
              className={`min-w-0 flex-1 !pr-0 font-normal lg:!pl-[1rem] ${
                showBotNav
                  ? 'pb-[4.5rem] lg:!pb-0'
                  : 'pb-[3.5rem] sm:pb-[2.5rem] lg:!pb-0'
              }`}
            >
              {children ?? renderActiveMainContainer(activeTab)}
            </main>
          </AppMainContainer>
        </div>

        {showBotNav ? (
          <BotNavBar
            activeTab={activeTab}
            {...(navTabs !== undefined ? { tabs: navTabs } : {})}
            onSelectTab={handleTabSelect}
          />
        ) : null}
      </div>

      <SiteFooter />
    </div>
  );
}

export default AppShell;