// src/app/(dashboard)/dashboard/page.tsx
import React from 'react';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import TeacherDashboard from '@/features/dashboard/components/teacher/TeacherDashboard';

export default async function DashboardPage() {
  const supabase = createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const metaFullName: unknown = user?.user_metadata?.full_name;
  const resolvedUserName =
    typeof metaFullName === 'string' && metaFullName.trim().length > 0
      ? metaFullName.trim()
      : null;

  const resolvedUserEmail =
    typeof user?.email === 'string' && user.email.trim().length > 0
      ? user.email.trim()
      : null;

  return (
    <TeacherDashboard
      userId={user?.id ?? null}
      userName={resolvedUserName}
      userEmail={resolvedUserEmail}
      isAuthenticated={Boolean(user)}
    />
  );
}