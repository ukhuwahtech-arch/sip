// src/components/layout/SiteHeader.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { BotNavTabItem, BotNavTabKey } from '@/components/layout/BotNavBar';

export interface SiteHeaderProps {
  title?: string;
  subtitle?: string;
  userName?: string | null;
  userAvatarUrl?: string | null;
  activeTab?: BotNavTabKey;
  onSelectTab?: (tab: BotNavTabKey) => void;
  navTabs?: readonly BotNavTabItem[];
  isAuthenticated?: boolean;
  loginHref?: string;
  onOpenSettings?: () => void;
  onLogout?: () => void | Promise<void>;
  isSigningOut?: boolean;
  className?: string;
}

const JATA_KEDAH_SRC = '/images/jata-kedah.png';
const CIRCLE_USER_ICON_SRC = '/icons/circle-user.svg';
const SETTINGS_ICON_SRC = '/icons/settings.svg';
const DEFAULT_HEADER_LABEL = 'SISTEM INTEGRASI PENGAJARAN';

export function SiteHeader({
  subtitle = DEFAULT_HEADER_LABEL,
  userName = null,
  userAvatarUrl = null,
  isAuthenticated = false,
  loginHref = '/login',
  onOpenSettings,
  onLogout,
  isSigningOut = false,
  className = '',
}: SiteHeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isDashboardRoute =
    pathname === '/dashboard' || pathname.startsWith('/dashboard/');

  const [dashboardMenuOpen, setDashboardMenuOpen] = useState(false);
  const [avatarLoadFailed, setAvatarLoadFailed] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setAvatarLoadFailed(false);
  }, [userAvatarUrl]);

  useEffect(() => {
    if (!dashboardMenuOpen) {
      return;
    }

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setDashboardMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [dashboardMenuOpen]);

  const resolvedDashboardLabel =
    userName && userName.trim().length > 0 ? userName.trim() : 'Username';

  const trimmedAvatarUrl = userAvatarUrl?.trim() || '';
  const showCustomAvatar =
    isDashboardRoute && trimmedAvatarUrl.length > 0 && !avatarLoadFailed;

  const displayLabel = isDashboardRoute
    ? resolvedDashboardLabel
    : (subtitle || DEFAULT_HEADER_LABEL).toUpperCase();

  const handleHeaderActionClick = () => {
    if (isDashboardRoute) {
      setDashboardMenuOpen((prev) => !prev);
      return;
    }

    if (!isAuthenticated) {
      router.push(loginHref);
      return;
    }

    onOpenSettings?.();
  };

  const handleDashboardLogout = async () => {
    setDashboardMenuOpen(false);
    if (onLogout) {
      await onLogout();
      return;
    }
    onOpenSettings?.();
  };

  return (
    <header
      className={`uni-font-scope neu-flat neu-emboss sticky top-4 z-20 rounded-2xl font-normal ${className}`.trim()}
      style={{
        fontFamily: 'var(--neu-font-family)',
        borderBottom: 'var(--neu-section-divider)',
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3.5 sm:gap-[1rem] sm:px-[1rem] sm:py-[0.75rem]">
        <div className="flex min-w-0 items-center gap-3">
          {isDashboardRoute ? (
            <img
              src={showCustomAvatar ? trimmedAvatarUrl : CIRCLE_USER_ICON_SRC}
              alt={resolvedDashboardLabel}
              width={40}
              height={40}
              onError={() => {
                if (showCustomAvatar) {
                  setAvatarLoadFailed(true);
                }
              }}
              className={
                showCustomAvatar
                  ? 'h-11 w-11 shrink-0 rounded-full border border-slate-200 object-cover sm:h-10 sm:w-10'
                  : 'h-11 w-11 shrink-0 object-contain sm:h-10 sm:w-10'
              }
            />
          ) : (
            <Link
              href="/"
              aria-label="Kembali ke laman utama"
              title="Kembali ke laman utama"
              className="inline-flex shrink-0 items-center justify-center rounded-lg transition-transform hover:scale-105 focus:outline-none"
            >
              <img
                src={JATA_KEDAH_SRC}
                alt="Jata Negeri Kedah"
                width={40}
                height={40}
                className="h-11 w-11 shrink-0 object-contain sm:h-10 sm:w-10"
              />
            </Link>
          )}

          <p
            className={`mb-0 truncate leading-tight font-normal tracking-wide ${
              isDashboardRoute ? '' : 'uppercase'
            }`}
            style={{ color: 'var(--neu-text-primary)' }}
          >
            {displayLabel}
          </p>
        </div>

        <div ref={menuContainerRef} className="relative shrink-0">
          <button
            aria-label={
              isDashboardRoute
                ? 'Menu Tetapan Dashboard'
                : isAuthenticated
                  ? 'Buka Tetapan'
                  : 'Log Masuk'
            }
            aria-expanded={isDashboardRoute ? dashboardMenuOpen : undefined}
            className="inline-flex shrink-0 items-center justify-center bg-transparent p-1.5 font-normal transition-transform hover:scale-105 focus:outline-none sm:p-1"
            style={{ color: 'var(--neu-text-primary)' }}
            type="button"
            onClick={handleHeaderActionClick}
          >
            <img
              src={
                isDashboardRoute
                  ? SETTINGS_ICON_SRC
                  : isAuthenticated
                    ? SETTINGS_ICON_SRC
                    : CIRCLE_USER_ICON_SRC
              }
              alt=""
              width={!isDashboardRoute && !isAuthenticated ? 40 : 20}
              height={!isDashboardRoute && !isAuthenticated ? 40 : 20}
              aria-hidden="true"
              className={
                !isDashboardRoute && !isAuthenticated
                  ? 'h-11 w-11 shrink-0 object-contain sm:h-10 sm:w-10'
                  : 'h-6 w-6 shrink-0 object-contain sm:h-5 sm:w-5'
              }
            />
          </button>

          {isDashboardRoute && dashboardMenuOpen ? (
            <div
              role="menu"
              className="neu-flat neu-emboss absolute right-0 mt-2 w-44 rounded-xl p-1.5 z-30"
              style={{
                backgroundColor: 'var(--neu-bg-base)',
                border: 'var(--neu-section-divider)',
              }}
            >
              <button
                className="neu-button neu-button-danger w-full justify-start px-3 py-2 font-normal"
                disabled={isSigningOut}
                role="menuitem"
                type="button"
                onClick={() => {
                  void handleDashboardLogout();
                }}
              >
                <span>{isSigningOut ? 'Keluar...' : 'Logout'}</span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;