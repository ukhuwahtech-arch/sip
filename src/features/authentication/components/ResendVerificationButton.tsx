// src/features/authentication/components/ResendVerifyButton.tsx
'use client';

import React, { useEffect, useState, useTransition } from 'react';
import { resendVerificationEmail } from '@/features/authentication/actions/resendVerificationEmail';

export interface ResendVerifyButtonProps {
  email?: string | undefined;
}

const COOLDOWN_SECONDS = 60;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ResendVerifyButton({
  email = '',
}: ResendVerifyButtonProps): React.ReactElement {
  const [inputEmail, setInputEmail] = useState<string>(email);
  const [cooldown, setCooldown] = useState<number>(0);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState<boolean>(false);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (email && !inputEmail) {
      setInputEmail(email);
    }
  }, [email, inputEmail]);

  useEffect(() => {
    if (cooldown <= 0) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const effectiveEmail = (email || inputEmail).trim();
  const hasValidEmail = EMAIL_PATTERN.test(effectiveEmail);

  const handleResend = (): void => {
    setStatusMessage(null);

    if (!hasValidEmail) {
      setIsError(true);
      setStatusMessage('Sila masukkan alamat emel yang sah terlebih dahulu.');
      return;
    }

    setIsError(false);

    startTransition(async () => {
      const result = await resendVerificationEmail(effectiveEmail);
      setIsError(!result.ok);
      setStatusMessage(result.message);

      if (result.ok) {
        setCooldown(COOLDOWN_SECONDS);
      }
    });
  };

  const isDisabled = isPending || cooldown > 0 || (!email && !hasValidEmail);

  return (
    <div className="space-y-2 pt-1 text-center">
      {!email ? (
        <input
          type="email"
          value={inputEmail}
          onChange={(event) => {
            setInputEmail(event.target.value);
            if (isError) {
              setIsError(false);
              setStatusMessage(null);
            }
          }}
          placeholder="Masukkan alamat emel anda"
          aria-label="Alamat emel untuk pengesahan"
          className="neu-input w-full rounded-xl px-3 py-2 text-sm font-normal outline-none"
          style={{ color: 'var(--neu-text-primary)' }}
        />
      ) : null}

      <button
        type="button"
        onClick={handleResend}
        disabled={isDisabled}
        className="neu-btn w-full rounded-xl px-4 py-2 text-sm font-normal transition disabled:cursor-not-allowed disabled:opacity-50"
        style={{ color: 'var(--neu-text-primary)' }}
      >
        {isPending
          ? 'Menghantar...'
          : cooldown > 0
            ? `Hantar Semula (${cooldown}s)`
            : 'Hantar Semula Emel Pengesahan'}
      </button>

      {statusMessage ? (
        <p
          role="status"
          className="m-0 text-xs font-normal"
          style={{ color: isError ? '#dc2626' : '#15803d' }}
        >
          {statusMessage}
        </p>
      ) : null}
    </div>
  );
}

export default ResendVerifyButton;