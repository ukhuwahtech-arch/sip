// src/app/page.tsx
'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import type { BotNavTabKey } from '@/components/layout/BotNavBar';
import { JadualMainContainer } from '@/features/dashboard/components/shared/jadual/JadualMainContainer';
import { KelasMainContainer } from '@/features/dashboard/components/shared/kelas/KelasMainContainer';
import { MuridMainContainer } from '@/features/dashboard/components/shared/murid/MuridMainContainer';
import { RpMainContainer } from '@/features/dashboard/components/shared/rp/RpMainContainer';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<BotNavTabKey>('home');

  return (
    <div
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className="text-[1rem]"
    >
      <AppShell
        activeTab={activeTab}
        pageSubtitle="Sistem Integrasi Pengajaran"
        pageTitle="eRPH Online"
        roleLabel="Tetamu"
        onSelectTab={setActiveTab}
      >
        {activeTab === 'home' ? <RpMainContainer /> : null}
        {activeTab === 'jadual' ? <JadualMainContainer /> : null}
        {activeTab === 'kelas' ? <KelasMainContainer /> : null}
        {activeTab === 'murid' ? <MuridMainContainer /> : null}
      </AppShell>
    </div>
  );
}
