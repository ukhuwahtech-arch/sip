// src/app/(auth)/forgot-password/page.tsx
import React from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { ForgotPasswordForm } from '@/features/authentication/components/ForgotPasswordForm';

export default function ForgotPasswordPage() {
  return (
    <AppShell
      showBotNav={false}
      pageSubtitle="Sistem Integrasi Pengajaran"
      pageTitle="Lupa Kata Laluan"
      roleLabel="Tetamu"
    >
      <div className="mx-auto flex min-h-[65dvh] w-full max-w-md items-center justify-center py-4">
        <ForgotPasswordForm className="w-full" />
      </div>
    </AppShell>
  );
}