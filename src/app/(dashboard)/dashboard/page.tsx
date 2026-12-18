// src/app/(dashboard)/dashboard/page.tsx
import React from 'react';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import TeacherDashboard from '@/features/dashboard/components/teacher/TeacherDashboard';
import { supabaseUserRepository } from '@/repositories/supabaseUserRepository';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const supabase = createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const profile = user
    ? await supabaseUserRepository.getCurrentUserProfile()
    : null;

  const metaFullName: unknown = user?.user_metadata?.full_name;
  const fallbackMetaName =
    typeof metaFullName === 'string' && metaFullName.trim().length > 0
      ? metaFullName.trim()
      : null;

  const resolvedUserName = profile?.fullName?.trim() || fallbackMetaName;

  const resolvedUserEmail =
    typeof user?.email === 'string' && user.email.trim().length > 0
      ? user.email.trim()
      : profile?.email?.trim() || null;

  return (
    <TeacherDashboard
      userId={user?.id ?? null}
      userName={resolvedUserName}
      userEmail={resolvedUserEmail}
      isAuthenticated={Boolean(user)}
      profile={profile}
    />
  );
}