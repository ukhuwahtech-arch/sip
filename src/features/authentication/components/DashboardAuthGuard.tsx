// src/features/authentication/components/DashboardAuthGuard.tsx
import React from 'react';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';

interface DashboardAuthGuardProps {
  children: React.ReactNode;
}

interface ProfileVerificationRow {
  is_verified: boolean;
}

export async function DashboardAuthGuard({
  children,
}: DashboardAuthGuardProps): Promise<React.ReactElement> {
  const supabase = createServerSupabaseClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/login?error=unauthenticated');
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('is_verified')
    .eq('id', user.id)
    .maybeSingle<ProfileVerificationRow>();

  // If the profile row was deleted from the table, block access and clear the session
  if (profileError || !profile) {
    await supabase.auth.signOut();
    redirect('/login?error=account_not_found');
  }

  const isVerified = Boolean(user.email_confirmed_at) || profile.is_verified === true;

  if (!isVerified) {
    redirect('/verify-email');
  }

  if (user.email_confirmed_at && !profile.is_verified) {
    await supabase
      .from('profiles')
      .update({
        is_verified: true,
        verified_at: user.email_confirmed_at,
      } as never)
      .eq('id', user.id);
  }

  return <>{children}</>;
}