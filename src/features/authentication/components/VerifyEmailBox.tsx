// src/features/authentication/components/VerifyEmailBox.tsx
'use client';

import React from 'react';
import { formatMaskedEmail } from '@/features/authentication/helpers/authenticationMaskEmail';
import { ResendVerifyButton } from '@/features/authentication/components/ResendVerifyButton';

export interface VerifyEmailBoxProps {
  email?: string | undefined;
  className?: string | undefined;
}

export function VerifyEmailBox({
  email = '',
  className = '',
}: VerifyEmailBoxProps) {
  const masked = formatMaskedEmail(email);

  return (
    <div
      className={`uni-font-scope neu-card space-y-4 font-normal ${className}`.trim()}
      style={{ fontFamily: 'var(--neu-font-family)' }}
    >
      <div className="space-y-1">
        <h1 className="m-0 text-lg font-normal" style={{ color: 'var(--neu-text-primary)' }}>
          Sahkan Alamat Emel Anda
        </h1>
        <p className="m-0 text-sm font-normal" style={{ color: 'var(--neu-text-secondary)' }}>
          {masked
            ? `Kami telah menghantar pautan pengesahan ke ${masked}. Selepas disahkan, anda akan dibawa ke Dashboard.`
            : 'Kami telah menghantar pautan pengesahan ke peti masuk emel anda. Selepas disahkan, anda akan dibawa ke Dashboard.'}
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

export default VerifyEmailBox;