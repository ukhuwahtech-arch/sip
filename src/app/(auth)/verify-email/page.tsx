// src/app/(auth)/verify-email/page.tsx
import React from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { UnverifiedEmailNotice } from '@/features/authentication/components/UnverifiedEmailNotice';
import { VerifyEmailBox } from '@/features/authentication/components/VerifyEmailBox';

export interface VerifyEmailPageProps {
  searchParams: Promise<{ email?: string; status?: string; reason?: string }>;
}

export default async function VerifyEmailPage({
  searchParams,
}: VerifyEmailPageProps) {
  const params = await searchParams;
  const email = typeof params.email === 'string' ? params.email.trim() : '';
  const isUnverifiedDuplicate =
    params.status === 'unverified' || params.reason === 'unverified';

  return (
    <AppShell
      showBotNav={false}
      pageSubtitle="Sistem Integrasi Pengajaran"
      pageTitle="Pengesahan Emel"
      roleLabel="Tetamu"
    >
      <div className="mx-auto flex min-h-[65dvh] w-full max-w-md items-center justify-center py-4">
        {isUnverifiedDuplicate ? (
          <UnverifiedEmailNotice email={email} className="w-full" />
        ) : (
          <VerifyEmailBox email={email} className="w-full" />
        )}
      </div>
    </AppShell>
  );
}