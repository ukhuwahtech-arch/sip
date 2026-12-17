// src/features/dashboard/components/teacher/TeacherDashboard.tsx
'use client';

import React, { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import type { BotNavTabKey } from '@/components/layout/BotNavBar';
import { JadualMainContainer } from '@/features/dashboard/components/shared/jadual/JadualMainContainer';
import { KelasMainContainer } from '@/features/dashboard/components/shared/kelas/KelasMainContainer';
import { MuridMainContainer } from '@/features/dashboard/components/shared/murid/MuridMainContainer';
import { RpMainContainer } from '@/features/dashboard/components/shared/rp/RpMainContainer';

export interface TeacherDashboardProps {
  userId?: string | null;
  userName?: string | null;
  userEmail?: string | null;
  isAuthenticated?: boolean;
  className?: string;
}

export function TeacherDashboard({
  userId = null,
  userName = null,
  userEmail = null,
  isAuthenticated = false,
  className = '',
}: TeacherDashboardProps) {
  const [activeTab, setActiveTab] = useState<BotNavTabKey>('home');

  return (
    <AppShell
      activeTab={activeTab}
      pageSubtitle="Sistem Integrasi Pengajaran"
      pageTitle="eRPH Online"
      roleLabel="Guru"
      userName={userName}
      userEmail={userEmail}
      isAuthenticated={isAuthenticated}
      onSelectTab={setActiveTab}
    >
      <div
        data-user-id={userId ?? ''}
        style={{ fontFamily: 'var(--neu-font-family)' }}
        className={`uni-font-scope w-full min-w-0 font-normal ${className}`.trim()}
      >
        {activeTab === 'home' ? <RpMainContainer /> : null}
        {activeTab === 'jadual' ? <JadualMainContainer /> : null}
        {activeTab === 'kelas' ? <KelasMainContainer /> : null}
        {activeTab === 'murid' ? <MuridMainContainer /> : null}
      </div>
    </AppShell>
  );
}

export default TeacherDashboard;