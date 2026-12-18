'use client';

import { useEffect, useState } from 'react';
import { GuestTableGate } from '@/components/auth/GuestTableGate';
import { AppShell } from '@/components/layout/AppShell';
import type { BotNavTabKey } from '@/components/layout/BotNavBar';
import { JadualMainContainer } from '@/features/dashboard/components/shared/jadual/JadualMainContainer';
import { KelasMainContainer } from '@/features/dashboard/components/shared/kelas/KelasMainContainer';
import { MuridMainContainer } from '@/features/dashboard/components/shared/murid/MuridMainContainer';
import { RpMainContainer } from '@/features/dashboard/components/shared/rp/RpMainContainer';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<BotNavTabKey>('home');
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    let active = true;

    const loadSession = async () => {
      try {
        const supabase = getSupabaseBrowserClient();
        const { data } = await supabase.auth.getUser();
        if (!active) return;
        setUserId(data.user?.id ?? null);
        setUserEmail(data.user?.email ?? null);
      } catch {
        if (!active) return;
        setUserId(null);
        setUserEmail(null);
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

  return (
    <div
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className="text-[1rem]"
    >
      <AppShell
        activeTab={activeTab}
        isAuthenticated={Boolean(userId)}
        userEmail={userEmail}
        pageSubtitle="Sistem Integrasi Pengajaran"
        pageTitle="eRPH Online"
        roleLabel={userId ? 'Guru' : 'Tetamu'}
        onSelectTab={setActiveTab}
      >
        {activeTab === 'home' ? (
          <RpMainContainer isGuest={isGuest} />
        ) : null}

        {activeTab === 'jadual' ? (
          <GuestTableGate isGuest={isGuest} label="Jadual">
            <JadualMainContainer />
          </GuestTableGate>
        ) : null}

        {activeTab === 'kelas' ? (
          <GuestTableGate isGuest={isGuest} label="Kelas">
            <KelasMainContainer />
          </GuestTableGate>
        ) : null}

        {activeTab === 'murid' ? (
          <GuestTableGate isGuest={isGuest} label="Murid">
            <MuridMainContainer />
          </GuestTableGate>
        ) : null}
      </AppShell>
    </div>
  );
}