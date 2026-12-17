// src/app/(auth)/login/page.tsx
import React from 'react';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { AppShell } from '@/components/layout/AppShell';
import { AccountNotFoundRefreshRedirect } from '@/features/authentication/components/AccountNotFoundRefreshRedirect';
import { LoginForm } from '@/features/authentication/components/LoginForm';
import { resolveAuthErrorMessage } from '@/features/authentication/helpers/authenticationErrors';
import { sanitizeRedirectPath } from '@/features/authentication/helpers/authenticationRedirect';

export interface LoginPageProps {
  searchParams: Promise<{ next?: string; error?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const nextPath = sanitizeRedirectPath(params.next, '/dashboard');
  const authErrorMessage = resolveAuthErrorMessage(params.error);

  const supabase = createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect('/dashboard');
  }

  return (
    <AppShell
      showBotNav={false}
      pageSubtitle="Sistem Integrasi Pengajaran"
      pageTitle="Log Masuk"
      roleLabel="Tetamu"
    >
      <AccountNotFoundRefreshRedirect errorCode={params.error} />
      <div className="mx-auto flex min-h-[65dvh] w-full max-w-md flex-col items-center justify-center py-4">
        <LoginForm
          nextPath={nextPath}
          initialErrorMessage={authErrorMessage}
          className="w-full"
        />
      </div>
    </AppShell>
  );
}