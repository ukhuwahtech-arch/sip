// src/features/authentication/components/ForgotPasswordForm.tsx
'use client';

import React, { useState, useTransition } from 'react';
import { requestPasswordResetAction } from '@/features/authentication/actions/authenticationPasswordActions';

export interface ForgotPasswordFormProps {
  className?: string | undefined;
}

export function ForgotPasswordForm({ className = '' }: ForgotPasswordFormProps) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setIsError(false);

    startTransition(async () => {
      const result = await requestPasswordResetAction({ email });
      if (!result.ok) {
        setIsError(true);
        setMessage(result.error.message);
        return;
      }

      setIsError(false);
      setMessage('Jika emel berdaftar, pautan set semula kata laluan telah dihantar.');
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
          Lupa Kata Laluan
        </h1>
        <p className="m-0 text-sm font-normal" style={{ color: 'var(--neu-text-secondary)' }}>
          Masukkan emel akaun anda untuk menerima pautan set semula kata laluan.
        </p>
      </div>

      {message ? (
        <div
          role={isError ? 'alert' : 'status'}
          className={`neu-deboss rounded-lg px-3.5 py-2.5 text-sm font-normal ${
            isError ? 'text-red-700' : 'text-emerald-700'
          }`}
        >
          {message}
        </div>
      ) : null}

      <div className="space-y-1.5">
        <label
          htmlFor="forgot-email"
          className="block text-sm font-normal"
          style={{ color: 'var(--neu-text-primary)' }}
        >
          Alamat Emel
        </label>
        <input
          id="forgot-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nama@sekolah.edu.my"
          className="neu-input font-normal"
          disabled={isPending}
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="neu-button neu-button-primary w-full font-normal"
      >
        {isPending ? 'Menghantar...' : 'Hantar Pautan Set Semula'}
      </button>

      <div className="pt-1 text-center">
        <a
          href="/login"
          className="text-sm font-normal underline underline-offset-2"
          style={{ color: 'var(--neu-text-secondary)' }}
        >
          Kembali ke Log Masuk
        </a>
      </div>
    </form>
  );
}

export default ForgotPasswordForm;