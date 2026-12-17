// src/app/(auth)/signup/page.tsx
import React from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { SignupForm } from '@/features/authentication/components/SignupForm';

export default function SignupPage() {
  return (
    <AppShell
      showBotNav={false}
      pageSubtitle="Sistem Integrasi Pengajaran"
      pageTitle="Daftar Guru"
      roleLabel="Tetamu"
    >
      <div className="mx-auto flex min-h-[65dvh] w-full max-w-md items-center justify-center py-4">
        <SignupForm className="w-full" />
      </div>
    </AppShell>
  );
}