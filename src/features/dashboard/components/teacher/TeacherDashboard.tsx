// src/features/dashboard/components/teacher/TeacherDashboard.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import type { BotNavTabKey } from '@/components/layout/BotNavBar';
import { JadualMainContainer } from '@/features/dashboard/components/shared/jadual/JadualMainContainer';
import { KelasMainContainer } from '@/features/dashboard/components/shared/kelas/KelasMainContainer';
import { MuridMainContainer } from '@/features/dashboard/components/shared/murid/MuridMainContainer';
import {
  ProfileMainCard,
  type ProfileFullRecordView,
  type ProfileUpdatedPayload,
} from '@/features/dashboard/components/shared/profil/ProfileMainCard';
import { RpMainContainer } from '@/features/dashboard/components/shared/rp/RpMainContainer';

export interface TeacherDashboardProps {
  userId?: string | null;
  userName?: string | null;
  userEmail?: string | null;
  isAuthenticated?: boolean;
  profile?: ProfileFullRecordView | null;
  className?: string;
}

export function TeacherDashboard({
  userId = null,
  userName = null,
  userEmail = null,
  isAuthenticated = false,
  profile = null,
  className = '',
}: TeacherDashboardProps) {
  const [activeTab, setActiveTab] = useState<BotNavTabKey>('home');
  const [currentUserName, setCurrentUserName] = useState<string | null>(
    userName
  );
  const [currentProfile, setCurrentProfile] =
    useState<ProfileFullRecordView | null>(profile);

  useEffect(() => {
    setCurrentUserName(userName);
  }, [userName]);

  useEffect(() => {
    setCurrentProfile(profile);
  }, [profile]);

  const resolvedProfile: ProfileFullRecordView | null = currentProfile
    ? {
        ...currentProfile,
        fullName: currentProfile.fullName || currentUserName || null,
      }
    : currentUserName
      ? {
          id: userId ?? '',
          fullName: currentUserName,
          role: 'teacher',
        }
      : null;

  const resolvedTeacherName =
    currentProfile?.fullName?.trim() || currentUserName?.trim() || null;

  function handleProfileUpdated(updated: ProfileUpdatedPayload) {
    setCurrentUserName(updated.fullName);
    setCurrentProfile((prev) => ({
      id: prev?.id ?? userId ?? '',
      email: prev?.email ?? userEmail ?? null,
      role: prev?.role ?? 'teacher',
      username: prev?.username ?? null,
      isVerified: prev?.isVerified ?? null,
      verifiedAt: prev?.verifiedAt ?? null,
      createdAt: prev?.createdAt ?? null,
      updatedAt: new Date().toISOString(),
      fullName: updated.fullName,
      schoolName: updated.schoolName,
      alamatSekolah: updated.alamatSekolah,
      avatarUrl: updated.avatarUrl,
    }));
  }

  return (
    <AppShell
      activeTab={activeTab}
      pageSubtitle="Sistem Integrasi Pengajaran"
      pageTitle="eRPH Online"
      roleLabel="Guru"
      userName={currentUserName}
      userEmail={userEmail}
      userAvatarUrl={currentProfile?.avatarUrl ?? null}
      isAuthenticated={isAuthenticated}
      onSelectTab={setActiveTab}
    >
      <div
        data-user-id={userId ?? ''}
        style={{ fontFamily: 'var(--neu-font-family)' }}
        className={`uni-font-scope w-full min-w-0 font-normal ${className}`.trim()}
      >
        {activeTab === 'home' ? (
          <RpMainContainer teacherName={resolvedTeacherName} />
        ) : null}
        {activeTab === 'jadual' ? <JadualMainContainer /> : null}
        {activeTab === 'kelas' ? <KelasMainContainer /> : null}
        {activeTab === 'murid' ? <MuridMainContainer /> : null}
        {activeTab === 'profil' ? (
          <ProfileMainCard
            profile={resolvedProfile}
            email={userEmail}
            onProfileUpdated={handleProfileUpdated}
          />
        ) : null}
      </div>
    </AppShell>
  );
}

export default TeacherDashboard;