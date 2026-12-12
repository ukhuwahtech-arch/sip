// src/components/layout/SettingsMenu.tsx
'use client';

import type { ReactNode } from 'react';

export type SettingsActionKey = 'profile' | 'subscription' | 'sign-out';

export interface SettingsMenuProps {
  onClose?: () => void;
  onSelectAction?: (action: SettingsActionKey) => void;
  userEmail?: string | null;
  roleLabel?: string;
  isSigningOut?: boolean;
  className?: string;
}

function renderActionIcon(action: SettingsActionKey): ReactNode {
  switch (action) {
    case 'profile':
      return (
        <svg
          aria-hidden="true"
          className="h-4 w-4 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          viewBox="0 0 24 24"
        >
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    case 'subscription':
      return (
        <svg
          aria-hidden="true"
          className="h-4 w-4 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          viewBox="0 0 24 24"
        >
          <rect height="14" rx="2" width="20" x="2" y="5" />
          <path d="M2 10h20" />
        </svg>
      );
    case 'sign-out':
      return (
        <svg
          aria-hidden="true"
          className="h-4 w-4 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          viewBox="0 0 24 24"
        >
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" x2="9" y1="12" y2="12" />
        </svg>
      );
  }
}

export function SettingsMenu({
  onClose,
  onSelectAction,
  userEmail = null,
  roleLabel = 'Tetamu',
  isSigningOut = false,
  className = '',
}: SettingsMenuProps) {
  const handleAction = (action: SettingsActionKey) => {
    if (isSigningOut) {
      return;
    }
    onSelectAction?.(action);
  };

  return (
    <aside
      aria-label="Menu Tetapan"
      className={`uni-font-scope neu-flat neu-emboss px-4 py-3 font-normal ${className}`.trim()}
      style={{
        fontFamily: 'var(--neu-font-family)',
        borderBottom: 'var(--neu-section-divider)',
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p
            className="mb-0 truncate font-normal"
            style={{ color: 'var(--neu-text-primary)' }}
          >
            {userEmail ? userEmail : 'Mod Workspace Aktif'}
          </p>
          <p
            className="mb-0 truncate font-normal"
            style={{ color: 'var(--neu-text-secondary)' }}
          >
            Peranan: {roleLabel}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {userEmail ? (
            <>
              <button
                className="neu-button neu-button-secondary min-h-9 gap-1.5 px-3 py-1.5 font-normal"
                disabled={isSigningOut}
                type="button"
                onClick={() => {
                  handleAction('profile');
                }}
              >
                {renderActionIcon('profile')}
                <span>Profil</span>
              </button>

              <button
                className="neu-button neu-button-secondary min-h-9 gap-1.5 px-3 py-1.5 font-normal"
                disabled={isSigningOut}
                type="button"
                onClick={() => {
                  handleAction('subscription');
                }}
              >
                {renderActionIcon('subscription')}
                <span>Langganan</span>
              </button>

              <button
                className="neu-button neu-button-danger min-h-9 gap-1.5 px-3 py-1.5 font-normal"
                disabled={isSigningOut}
                type="button"
                onClick={() => {
                  handleAction('sign-out');
                }}
              >
                {renderActionIcon('sign-out')}
                <span>{isSigningOut ? 'Keluar...' : 'Log Keluar'}</span>
              </button>
            </>
          ) : (
            <a
              className="neu-button neu-button-primary min-h-9 px-3.5 py-1.5 font-normal"
              href="/login"
            >
              Log Masuk
            </a>
          )}

          {onClose ? (
            <button
              aria-label="Tutup Menu Tetapan"
              className="neu-button neu-button-secondary min-h-9 px-3 py-1.5 font-normal"
              disabled={isSigningOut}
              type="button"
              onClick={onClose}
            >
              Tutup
            </button>
          ) : null}
        </div>
      </div>
    </aside>
  );
}

export default SettingsMenu;
