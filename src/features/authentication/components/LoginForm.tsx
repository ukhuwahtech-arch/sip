// src/features/authentication/components/LoginForm.tsx
'use client';

import React, { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { loginWithEmailAction } from '@/features/authentication/actions/authenticationSessionActions';
import { resolveAuthErrorMessage } from '@/features/authentication/helpers/authenticationErrors';

export interface LoginFormProps {
  nextPath?: string | undefined;
  initialErrorMessage?: string | null | undefined;
  className?: string | undefined;
}

export function LoginForm({
  nextPath,
  initialErrorMessage = null,
  className = '',
}: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(
    initialErrorMessage ?? null
  );
  const [isPending, startTransition] = useTransition();

  function clearErrorOnInput(): void {
    setErrorMessage(null);

    if (typeof window !== 'undefined' && window.location.search.includes('error=')) {
      const url = new URL(window.location.href);
      url.searchParams.delete('error');
      const nextSearch = url.searchParams.toString();
      const cleanUrl = `${url.pathname}${nextSearch ? `?${nextSearch}` : ''}${url.hash}`;
      window.history.replaceState(null, '', cleanUrl);
    }
  }

  function handleEmailChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setEmail(event.target.value);
    clearErrorOnInput();
  }

  function handlePasswordChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setPassword(event.target.value);
    clearErrorOnInput();
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) {
      return;
    }

    setErrorMessage(null);

    startTransition(async () => {
      const result = await loginWithEmailAction({
        email,
        password,
        ...(nextPath ? { next: nextPath } : {}),
      });

      if (!result.ok) {
        const mappedMessage =
          result.error.code === 'account_not_found'
            ? (resolveAuthErrorMessage('account_not_found') ?? result.error.message)
            : result.error.message;
        setErrorMessage(mappedMessage);
        return;
      }

      router.replace(result.redirectTo ?? '/dashboard');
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
          Log Masuk Guru
        </h1>
        <p className="m-0 text-sm font-normal" style={{ color: 'var(--neu-text-secondary)' }}>
          Akses workspace eRPH, jadual, kelas, dan senarai murid anda.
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
          htmlFor="login-email"
          className="block text-sm font-normal"
          style={{ color: 'var(--neu-text-primary)' }}
        >
          Alamat Emel
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={handleEmailChange}
          placeholder="nama@sekolah.edu.my"
          className="neu-input font-normal"
          disabled={isPending}
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="login-password"
            className="block text-sm font-normal"
            style={{ color: 'var(--neu-text-primary)' }}
          >
            Kata Laluan
          </label>
          <a
            href="/forgot-password"
            className="text-xs font-normal underline underline-offset-2"
            style={{ color: 'var(--neu-text-secondary)' }}
          >
            Lupa kata laluan?
          </a>
        </div>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={handlePasswordChange}
          placeholder="Masukkan kata laluan"
          className="neu-input font-normal"
          disabled={isPending}
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="neu-button neu-button-primary w-full font-normal"
      >
        {isPending ? 'Sedang log masuk...' : 'Log Masuk'}
      </button>

      <p className="mb-0 pt-1 text-center text-sm font-normal" style={{ color: 'var(--neu-text-secondary)' }}>
        Belum mempunyai akaun?{' '}
        <a
          href="/signup"
          className="font-normal underline underline-offset-2"
          style={{ color: 'var(--neu-text-primary)' }}
        >
          Daftar Guru
        </a>
      </p>
    </form>
  );
}

export default LoginForm;