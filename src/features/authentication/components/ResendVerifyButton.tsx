// src/features/authentication/components/ResendVerifyButton.tsx
'use client';

import React, { useEffect, useState, useTransition } from 'react';
import { resendVerificationEmailAction } from '@/features/authentication/actions/authenticationVerificationActions';

export interface ResendVerifyButtonProps {
  email?: string | undefined;
  cooldownSeconds?: number;
  className?: string | undefined;
}

export function ResendVerifyButton({
  email = '',
  cooldownSeconds = 60,
  className = '',
}: ResendVerifyButtonProps) {
  const [editableEmail, setEditableEmail] = useState(email);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (email && !editableEmail) {
      setEditableEmail(email);
    }
  }, [email, editableEmail]);

  useEffect(() => {
    if (remainingSeconds <= 0) {
      return;
    }

    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, [remainingSeconds]);

  function handleResend() {
    setStatusMessage(null);
    setErrorMessage(null);

    const targetEmail = (editableEmail || email).trim();
    if (!targetEmail) {
      setErrorMessage('Sila masukkan alamat emel anda untuk menghantar semula pengesahan.');
      return;
    }

    startTransition(async () => {
      const result = await resendVerificationEmailAction({ email: targetEmail });

      if (!result.ok) {
        setErrorMessage(result.error.message);
        return;
      }

      setStatusMessage(
        'Pautan pengesahan baharu telah dihantar. Sila semak peti masuk atau folder Spam anda.'
      );
      setRemainingSeconds(cooldownSeconds);
    });
  }

  const targetEmail = (editableEmail || email).trim();
  const isDisabled = isPending || remainingSeconds > 0 || !targetEmail;

  return (
    <div className={`space-y-3 ${className}`.trim()}>
      {!email.trim() ? (
        <div className="space-y-1.5">
          <label
            htmlFor="resend-verify-email"
            className="block text-sm font-normal"
            style={{ color: 'var(--neu-text-primary)' }}
          >
            Alamat Emel
          </label>
          <input
            id="resend-verify-email"
            type="email"
            value={editableEmail}
            onChange={(e) => setEditableEmail(e.target.value)}
            placeholder="nama@sekolah.edu.my"
            className="neu-input font-normal"
            disabled={isPending}
          />
        </div>
      ) : null}

      <button
        type="button"
        disabled={isDisabled}
        onClick={handleResend}
        className="neu-button neu-button-secondary w-full font-normal"
      >
        {isPending
          ? 'Menghantar semula...'
          : remainingSeconds > 0
            ? `Hantar Semula Pautan (${remainingSeconds}s)`
            : 'Hantar Semula Emel Pengesahan'}
      </button>

      {statusMessage ? (
        <p
          role="status"
          className="mb-0 text-sm font-normal"
          style={{ color: 'var(--neu-text-primary)' }}
        >
          {statusMessage}
        </p>
      ) : null}

      {errorMessage ? (
        <p
          role="alert"
          className="mb-0 text-sm font-normal text-red-700"
        >
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}

export default ResendVerifyButton;