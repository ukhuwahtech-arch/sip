// src/features/authentication/components/ResetPasswordForm.tsx
'use client';

import React, { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { updatePasswordAction } from '@/features/authentication/actions/authenticationPasswordActions';

export interface ResetPasswordFormProps {
  className?: string | undefined;
}

export function ResetPasswordForm({ className = '' }: ResetPasswordFormProps) {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (password !== confirmPassword) {
      setErrorMessage('Pengesahan kata laluan tidak sepadan.');
      return;
    }

    startTransition(async () => {
      const result = await updatePasswordAction({ password });
      if (!result.ok) {
        setErrorMessage(result.error.message);
        return;
      }

      router.push(result.redirectTo ?? '/dashboard');
      router.refresh();
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`uni-font-scope neu-card space-y-4 font-normal ${className}`.trim()}
      style={{ fontFamily: 'var(--neu-font-family)' }}
      noValidate
    >
      <div className="space-y-1">
        <h1 className="m-0 text-lg font-normal" style={{ color: 'var(--neu-text-primary)' }}>
          Set Semula Kata Laluan
        </h1>
        <p className="m-0 text-sm font-normal" style={{ color: 'var(--neu-text-secondary)' }}>
          Masukkan kata laluan baharu anda (sekurang-kurangnya 8 aksara).
        </p>
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="neu-deboss rounded-lg px-3.5 py-2.5 text-sm font-normal text-red-700"
        >
          {errorMessage}
        </div>
      ) : null}

      <div className="space-y-1.5">
        <label
          htmlFor="reset-password"
          className="block text-sm font-normal"
          style={{ color: 'var(--neu-text-primary)' }}
        >
          Kata Laluan Baharu
        </label>
        <input
          id="reset-password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Sekurang-kurangnya 8 aksara"
          className="neu-input font-normal"
          disabled={isPending}
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="reset-confirm-password"
          className="block text-sm font-normal"
          style={{ color: 'var(--neu-text-primary)' }}
        >
          Sahkan Kata Laluan Baharu
        </label>
        <input
          id="reset-confirm-password"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Ulang kata laluan baharu"
          className="neu-input font-normal"
          disabled={isPending}
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="neu-button neu-button-primary w-full font-normal"
      >
        {isPending ? 'Menyimpan...' : 'Kemaskini Kata Laluan'}
      </button>
    </form>
  );
}

export default ResetPasswordForm;