// src/features/authentication/components/SignupForm.tsx
'use client';

import React, { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { signupWithEmailAction } from '@/features/authentication/actions/authenticationSessionActions';

export interface SignupFormProps {
  className?: string | undefined;
}

export function SignupForm({ className = '' }: SignupFormProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    startTransition(async () => {
      const result = await signupWithEmailAction({
        fullName,
        schoolName: schoolName.trim() ? schoolName.trim() : undefined,
        email,
        password,
        role: 'teacher',
      });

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
          Daftar Akaun Guru
        </h1>
        <p className="m-0 text-sm font-normal" style={{ color: 'var(--neu-text-secondary)' }}>
          Cipta akaun guru untuk membuka Dashboard eRPH anda.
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
          htmlFor="signup-school"
          className="block text-sm font-normal"
          style={{ color: 'var(--neu-text-primary)' }}
        >
          Nama Sekolah (Pilihan)
        </label>
        <input
          id="signup-school"
          name="schoolName"
          type="text"
          value={schoolName}
          onChange={(e) => setSchoolName(e.target.value)}
          placeholder="SK / SMK ..."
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