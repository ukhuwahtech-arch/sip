// src/components/auth/GuestTableGate.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { GUEST_LOCK_MESSAGE } from './guestLock';

export { GUEST_LOCK_MESSAGE };

export interface GuestTableGateProps {
  isGuest: boolean;
  label: string;
  loginHref?: string;
  children: React.ReactNode;
}

export function GuestTableGate({
  isGuest,
  label,
  loginHref = '/login',
  children,
}: GuestTableGateProps) {
  const [showLockedMessage, setShowLockedMessage] = useState(false);

  if (!isGuest) {
    return <>{children}</>;
  }

  const handleBlockedInteraction = (event: React.SyntheticEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setShowLockedMessage(true);
  };

  return (
    <div className="space-y-2">
      <div
        aria-disabled="true"
        aria-label={`${label} dikunci`}
        onClickCapture={handleBlockedInteraction}
        onKeyDownCapture={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            handleBlockedInteraction(event);
          }
        }}
        className="cursor-not-allowed select-none opacity-60 [&_a]:pointer-events-none [&_button]:pointer-events-none [&_input]:pointer-events-none [&_select]:pointer-events-none [&_textarea]:pointer-events-none"
      >
        {children}
      </div>

      {showLockedMessage ? (
        <div
          role="alert"
          className="flex flex-wrap items-center gap-2 text-xs font-medium text-rose-600"
        >
          <span>{GUEST_LOCK_MESSAGE}</span>
          <Link
            href={loginHref}
            className="underline decoration-rose-600/60 underline-offset-2 hover:text-rose-700"
          >
            Log masuk / Daftar
          </Link>
        </div>
      ) : null}
    </div>
  );
}

export default GuestTableGate;