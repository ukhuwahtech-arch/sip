// src/app/(auth)/reset-password/page.tsx
import React from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { ResetPasswordForm } from '@/features/authentication/components/ResetPasswordForm';

export default function ResetPasswordPage() {
  return (
    <AppShell
      showBotNav={false}
      pageSubtitle="Sistem Integrasi Pengajaran"
      pageTitle="Set Semula Kata Laluan"
      roleLabel="Guru"
    >
      <div className="mx-auto flex min-h-[65dvh] w-full max-w-md items-center justify-center py-4">
        <ResetPasswordForm className="w-full" />
      </div>
    </AppShell>
  );
}