// src/components/auth/GuestTabLockNotice.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { GUEST_LOCK_MESSAGE } from './guestLock';

export interface GuestTabLockNoticeProps {
  tabLabel: string;
  loginHref?: string;
  onDismiss?: () => void;
}

export function GuestTabLockNotice({
  tabLabel,
  loginHref = '/login',
  onDismiss,
}: GuestTabLockNoticeProps) {
  return (
    <div
      role="alert"
      aria-label={`${tabLabel} dikunci`}
      className="neu-card flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs font-medium text-rose-700 sm:text-sm"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span>{GUEST_LOCK_MESSAGE}</span>
        <Link
          href={loginHref}
          className="underline decoration-rose-600/60 underline-offset-2 hover:text-rose-800"
        >
          Log masuk / Daftar
        </Link>
      </div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-[var(--neu-border-radius-sm)] border border-rose-300 bg-white px-2 py-0.5 text-xs text-rose-700 hover:bg-rose-50"
        >
          Tutup
        </button>
      ) : null}
    </div>
  );
}

export default GuestTabLockNotice;