// src/app/(auth)/verify-email/page.tsx
import React from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { VerifyEmailBox } from '@/features/authentication/components/VerifyEmailBox';

export interface VerifyEmailPageProps {
  searchParams: Promise<{ email?: string }>;
}

export default async function VerifyEmailPage({
  searchParams,
}: VerifyEmailPageProps) {
  const params = await searchParams;
  const email = typeof params.email === 'string' ? params.email.trim() : '';

  return (
    <AppShell
      showBotNav={false}
      pageSubtitle="Sistem Integrasi Pengajaran"
      pageTitle="Pengesahan Emel"
      roleLabel="Tetamu"
    >
      <div className="mx-auto flex min-h-[65dvh] w-full max-w-md items-center justify-center py-4">
        <VerifyEmailBox email={email} className="w-full" />
      </div>
    </AppShell>
  );
}