// src/features/dashboard/components/shared/profil/ProfilMainContainer.tsx
'use client';

import React from 'react';

export interface ProfileRecordView {
  id: string;
  fullName?: string | null;
  username?: string | null;
  schoolName?: string | null;
  alamatSekolah?: string | null;
  avatarUrl?: string | null;
  role?: string | null;
}

export interface ProfilMainContainerProps {
  className?: string | undefined;
  profile: ProfileRecordView | null;
  isLoading?: boolean | undefined;
}

export function ProfilMainContainer({
  className = '',
  profile,
  isLoading = false,
}: ProfilMainContainerProps) {
  if (isLoading) {
    return (
      <section
        aria-label="Profil Pengguna"
        style={{ fontFamily: 'var(--neu-font-family)' }}
        className={`uni-font-scope neu-card w-full p-6 text-center text-sm font-normal text-slate-500 ${className}`.trim()}
      >
        Memuatkan profil...
      </section>
    );
  }

  const displayName = profile?.username || profile?.fullName || 'Pengguna';

  return (
    <section
      aria-label="Profil Pengguna"
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card w-full p-6 font-normal ${className}`.trim()}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        {profile?.avatarUrl ? (
          <img
            src={profile.avatarUrl}
            alt={`Avatar ${displayName}`}
            className="h-20 w-20 shrink-0 rounded-full border border-slate-200 object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-xl font-normal text-slate-600"
          >
            {displayName.charAt(0).toUpperCase()}
          </div>
        )}

        <dl className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-slate-500">Username</dt>
            <dd className="m-0 text-sm text-slate-900">
              {profile?.username || '-'}
            </dd>
          </div>

          <div>
            <dt className="text-xs text-slate-500">Nama Sekolah</dt>
            <dd className="m-0 text-sm text-slate-900">
              {profile?.schoolName || '-'}
            </dd>
          </div>

          <div className="sm:col-span-2">
            <dt className="text-xs text-slate-500">Alamat Sekolah</dt>
            <dd className="m-0 text-sm text-slate-900">
              {profile?.alamatSekolah || '-'}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export default ProfilMainContainer;