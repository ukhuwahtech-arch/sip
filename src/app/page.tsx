// src/app/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { GuestTabLockNotice } from '@/components/auth/GuestTabLockNotice';
import { AppShell } from '@/components/layout/AppShell';
import type { BotNavTabKey } from '@/components/layout/BotNavBar';
import { JadualMainContainer } from '@/features/dashboard/components/shared/jadual/JadualMainContainer';
import { KelasMainContainer } from '@/features/dashboard/components/shared/kelas/KelasMainContainer';
import { MuridMainContainer } from '@/features/dashboard/components/shared/murid/MuridMainContainer';
import {
  ProfilMainContainer,
  type ProfileRecordView,
} from '@/features/dashboard/components/shared/profil/ProfilMainContainer';
import { RpMainContainer } from '@/features/dashboard/components/shared/rp/RpMainContainer';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

interface ProfileRow {
  id: string;
  full_name: string | null;
  username: string | null;
  school_name: string | null;
  alamat_sekolah: string | null;
  avatar_url: string | null;
  role: string | null;
}

const TAB_LABELS: Record<BotNavTabKey, string> = {
  home: 'Laman Utama',
  jadual: 'Jadual',
  kelas: 'Kelas',
  murid: 'Murid',
  profil: 'Profil',
};

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<BotNavTabKey>('home');
  const [lockedTabLabel, setLockedTabLabel] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [profile, setProfile] = useState<ProfileRecordView | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    let active = true;

    const loadSession = async () => {
      try {
        const supabase = getSupabaseBrowserClient();
        const { data } = await supabase.auth.getUser();
        if (!active) return;

        const uid = data.user?.id ?? null;
        setUserId(uid);
        setUserEmail(data.user?.email ?? null);

        if (uid) {
          const { data: profileData } = await supabase
            .from('profiles')
            .select(
              'id, full_name, username, school_name, alamat_sekolah, avatar_url, role',
            )
            .eq('id', uid)
            .maybeSingle();

          const row = profileData as ProfileRow | null;

          if (active && row) {
            setProfile({
              id: row.id,
              fullName: row.full_name,
              username: row.username,
              schoolName: row.school_name,
              alamatSekolah: row.alamat_sekolah,
              avatarUrl: row.avatar_url,
              role: row.role,
            });
          }
        } else if (active) {
          setProfile(null);
        }
      } catch {
        if (!active) return;
        setUserId(null);
        setUserEmail(null);
        setProfile(null);
      } finally {
        if (active) setAuthChecked(true);
      }
    };

    void loadSession();
    return () => {
      active = false;
    };
  }, []);

  const isGuest = authChecked && !userId;

  const handleSelectTab = (tab: BotNavTabKey) => {
    if (tab !== 'home' && !userId) {
      setActiveTab('home');
      setLockedTabLabel(TAB_LABELS[tab]);
      return;
    }

    setLockedTabLabel(null);
    setActiveTab(tab);
  };

  return (
    <div
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className="text-[1rem]"
    >
      <AppShell
        activeTab={activeTab}
        isAuthenticated={Boolean(userId)}
        userName={profile?.username || profile?.fullName || null}
        userEmail={userEmail}
        pageSubtitle="Sistem Integrasi Pengajaran"
        pageTitle="eRPH Online"
        roleLabel={userId ? 'Guru' : 'Tetamu'}
        onSelectTab={handleSelectTab}
      >
        <div className="space-y-4">
          {lockedTabLabel ? (
            <GuestTabLockNotice
              tabLabel={lockedTabLabel}
              onDismiss={() => setLockedTabLabel(null)}
            />
          ) : null}

          {activeTab === 'home' ? <RpMainContainer isGuest={isGuest} /> : null}
          {activeTab === 'jadual' && userId ? <JadualMainContainer /> : null}
          {activeTab === 'kelas' && userId ? <KelasMainContainer /> : null}
          {activeTab === 'murid' && userId ? <MuridMainContainer /> : null}
          {activeTab === 'profil' && userId ? (
            <ProfilMainContainer profile={profile} isLoading={!authChecked} />
          ) : null}
        </div>
      </AppShell>
    </div>
  );
}