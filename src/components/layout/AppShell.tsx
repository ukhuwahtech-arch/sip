// src/components/layout/AppShell.tsx
'use client';

import type { ReactNode } from 'react';
import { useState, useTransition } from 'react';
import { usePathname, useRouter } from 'next/navigation';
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
import { ProfilMainContainer } from '@/features/dashboard/components/shared/profil/ProfilMainContainer';
import { RpMainContainer } from '@/features/dashboard/components/shared/rp/RpMainContainer';
import { signOutAction } from '@/features/authentication/actions/authenticationSessionActions';

export interface AppShellProps {
  children?: ReactNode;
  activeTab?: BotNavTabKey;
  onSelectTab?: (tab: BotNavTabKey) => void;
  navTabs?: readonly BotNavTabItem[];
  showBotNav?: boolean;
  pageTitle?: string;
  pageSubtitle?: string;
  userName?: string | null;
  userEmail?: string | null;
  userAvatarUrl?: string | null;
  isAuthenticated?: boolean;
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
    case 'profil':
      return <ProfilMainContainer profile={null} />;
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
  userName = null,
  userEmail = null,
  userAvatarUrl = null,
  isAuthenticated: controlledIsAuthenticated,
  roleLabel = 'Tetamu',
  isSigningOut: controlledIsSigningOut = false,
  onSettingsAction,
  isSettingsOpen: controlledIsSettingsOpen,
  onToggleSettings,
  onCloseSettings,
  className = '',
}: AppShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isDashboardRoute =
    pathname === '/dashboard' || pathname.startsWith('/dashboard/');

  const [internalActiveTab, setInternalActiveTab] = useState<BotNavTabKey>('home');
  const [internalSettingsOpen, setInternalSettingsOpen] = useState(false);
  const [isPendingSignOut, startSignOutTransition] = useTransition();

  const resolvedAuthenticated =
    typeof controlledIsAuthenticated === 'boolean'
      ? controlledIsAuthenticated
      : Boolean(userEmail);

  const isSigningOut = controlledIsSigningOut || isPendingSignOut;

  const isTabControlled = typeof controlledActiveTab === 'string';
  const activeTab = isTabControlled ? controlledActiveTab : internalActiveTab;

  const isSettingsControlled = typeof controlledIsSettingsOpen === 'boolean';
  const isSettingsOpen =
    resolvedAuthenticated &&
    (isSettingsControlled ? controlledIsSettingsOpen : internalSettingsOpen);

  const handleTabSelect = (tab: BotNavTabKey) => {
    if (!isTabControlled) {
      setInternalActiveTab(tab);
    }
    onSelectTab?.(tab);
  };

  const handleToggleSettings = () => {
    if (!resolvedAuthenticated) {
      return;
    }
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

  const handleSignOut = async () => {
    if (isSigningOut) {
      return;
    }

    if (onSettingsAction) {
      await onSettingsAction('sign-out');
      return;
    }

    startSignOutTransition(async () => {
      const result = await signOutAction();
      handleCloseSettings();
      router.push(result.ok && result.redirectTo ? result.redirectTo : '/login');
      router.refresh();
    });
  };

  const handleSettingsSelectAction = async (action: SettingsActionKey) => {
    if (isSigningOut) {
      return;
    }

    if (onSettingsAction) {
      await onSettingsAction(action);
      if (action !== 'sign-out') {
        handleCloseSettings();
      }
      return;
    }

    if (action === 'sign-out') {
      await handleSignOut();
      return;
    }

    if (action === 'profile') {
      handleTabSelect('profil');
    }

    handleCloseSettings();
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
          userName={userName}
          userAvatarUrl={userAvatarUrl}
          isAuthenticated={resolvedAuthenticated}
          isSigningOut={isSigningOut}
          onOpenSettings={handleToggleSettings}
          onLogout={handleSignOut}
          onSelectTab={handleTabSelect}
        />
      </div>

      {!isDashboardRoute && isSettingsOpen ? (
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