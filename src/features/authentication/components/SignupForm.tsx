// src/features/authentication/components/SignupForm.tsx
'use client';

import React, { useMemo, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { signupWithEmailAction } from '@/features/authentication/actions/authenticationSessionActions';
import { UnverifiedEmailNotice } from '@/features/authentication/components/UnverifiedEmailNotice';

export interface SignupFormProps {
  className?: string | undefined;
}

interface PasswordStrength {
  score: number; // 0 to 4
  label: string;
  barClass: string;
  textClass: string;
  widthPercent: number;
}

function evaluatePasswordStrength(password: string): PasswordStrength {
  if (!password) {
    return {
      score: 0,
      label: 'Belum diisi',
      barClass: 'bg-slate-300',
      textClass: 'text-slate-500',
      widthPercent: 0,
    };
  }

  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) {
    return {
      score: 1,
      label: 'Lemah',
      barClass: 'bg-red-500',
      textClass: 'text-red-700',
      widthPercent: 25,
    };
  }

  if (score === 2) {
    return {
      score: 2,
      label: 'Sederhana',
      barClass: 'bg-amber-500',
      textClass: 'text-amber-700',
      widthPercent: 50,
    };
  }

  if (score === 3) {
    return {
      score: 3,
      label: 'Kuat',
      barClass: 'bg-emerald-500',
      textClass: 'text-emerald-700',
      widthPercent: 75,
    };
  }

  return {
    score: 4,
    label: 'Sangat Kuat',
    barClass: 'bg-teal-600',
    textClass: 'text-teal-700',
    widthPercent: 100,
  };
}

export function SignupForm({ className = '' }: SignupFormProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const strength = useMemo(() => evaluatePasswordStrength(password), [password]);
  const passwordsMatch =
    confirmPassword.length === 0 ? true : password === confirmPassword;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setUnverifiedEmail(null);

    if (password.length < 8) {
      setErrorMessage('Kata laluan mestilah sekurang-kurangnya 8 aksara.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Pengesahan kata laluan tidak sepadan.');
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    startTransition(async () => {
      const result = await signupWithEmailAction({
        fullName,
        email: normalizedEmail,
        password,
        role: 'teacher',
      });

      if (!result.ok) {
        const code = String(result.error.code ?? '');
        if (
          code === 'EMAIL_UNVERIFIED' ||
          code === 'EMAIL_ALREADY_EXISTS' ||
          code === 'USER_ALREADY_EXISTS'
        ) {
          setUnverifiedEmail(normalizedEmail);
          return;
        }

        setErrorMessage(result.error.message);
        return;
      }

      router.push(result.redirectTo ?? '/dashboard');
      router.refresh();
    });
  }

  if (unverifiedEmail) {
    return (
      <div className={`space-y-3 ${className}`.trim()}>
        <UnverifiedEmailNotice email={unverifiedEmail} />
        <div className="text-center">
          <button
            type="button"
            onClick={() => {
              setUnverifiedEmail(null);
              setErrorMessage(null);
            }}
            className="text-sm font-normal underline underline-offset-2"
            style={{ color: 'var(--neu-text-secondary)' }}
          >
            Gunakan alamat emel lain
          </button>
        </div>
      </div>
    );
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
          Daftar Akaun
        </h1>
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
          htmlFor="signup-fullname"
          className="block text-sm font-normal"
          style={{ color: 'var(--neu-text-primary)' }}
        >
          Nama Penuh
        </label>
        <input
          id="signup-fullname"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Cikgu Ahmad bin Ali"
          className="neu-input font-normal"
          disabled={isPending}
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="signup-email"
          className="block text-sm font-normal"
          style={{ color: 'var(--neu-text-primary)' }}
        >
          Alamat Emel
        </label>
        <input
          id="signup-email"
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

      <div className="space-y-1.5">
        <label
          htmlFor="signup-password"
          className="block text-sm font-normal"
          style={{ color: 'var(--neu-text-primary)' }}
        >
          Kata Laluan (Min. 8 aksara)
        </label>
        <input
          id="signup-password"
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

        <div className="space-y-1 pt-1" aria-live="polite">
          <div className="neu-deboss h-2 w-full overflow-hidden rounded-full p-0.5">
            <div
              className={`h-full rounded-full transition-all duration-300 ease-out ${strength.barClass}`}
              style={{ width: `${strength.widthPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className={strength.textClass}>
              Kekuatan kata laluan: {strength.label}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="signup-confirm-password"
          className="block text-sm font-normal"
          style={{ color: 'var(--neu-text-primary)' }}
        >
          Sahkan Kata Laluan
        </label>
        <input
          id="signup-confirm-password"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Masukkan semula kata laluan"
          className="neu-input font-normal"
          disabled={isPending}
        />
        {!passwordsMatch ? (
          <p className="m-0 text-xs text-red-700">
            Kata laluan tidak sepadan.
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="neu-button neu-button-primary w-full font-normal"
      >
        {isPending ? 'Sedang mendaftar...' : 'Daftar & Teruskan'}
      </button>

      <p className="mb-0 pt-1 text-center text-sm font-normal" style={{ color: 'var(--neu-text-secondary)' }}>
        Sudah mempunyai akaun?{' '}
        <a
          href="/login"
          className="font-normal underline underline-offset-2"
          style={{ color: 'var(--neu-text-primary)' }}
        >
          Log Masuk
        </a>
      </p>
    </form>
  );
}

export default SignupForm;