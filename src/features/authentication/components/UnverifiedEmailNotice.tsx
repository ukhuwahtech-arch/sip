// src/features/authentication/components/UnverifiedEmailNotice.tsx
'use client';

import React from 'react';
import { formatMaskedEmail } from '@/features/authentication/helpers/authenticationMaskEmail';
import { ResendVerifyButton } from '@/features/authentication/components/ResendVerifyButton';

export interface UnverifiedEmailNoticeProps {
  email: string;
  className?: string | undefined;
}

export function UnverifiedEmailNotice({
  email,
  className = '',
}: UnverifiedEmailNoticeProps) {
  const masked = formatMaskedEmail(email);

  return (
    <div
      className={`uni-font-scope neu-card space-y-4 font-normal ${className}`.trim()}
      style={{ fontFamily: 'var(--neu-font-family)' }}
    >
      <div className="space-y-1">
        <h1 className="m-0 text-lg font-normal" style={{ color: 'var(--neu-text-primary)' }}>
          Emel Belum Disahkan
        </h1>
        <p className="m-0 text-sm font-normal" style={{ color: 'var(--neu-text-secondary)' }}>
          {masked
            ? `Alamat emel ${masked} sudah digunakan untuk pendaftaran tetapi belum disahkan. Hantar semula pautan pengesahan untuk meneruskan.`
            : 'Alamat emel ini sudah digunakan untuk pendaftaran tetapi belum disahkan. Hantar semula pautan pengesahan untuk meneruskan.'}
        </p>
      </div>

      <ResendVerifyButton email={email} />

      <div className="pt-1 text-center">
        <a
          href="/login"
          className="text-sm font-normal underline underline-offset-2"
          style={{ color: 'var(--neu-text-primary)' }}
        >
          Kembali ke Log Masuk
        </a>
      </div>
    </div>
  );
}

export default UnverifiedEmailNotice;