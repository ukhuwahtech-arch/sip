// src/components/layout/SiteFooter.tsx
'use client';

export interface SiteFooterProps {
  brandName?: string;
  className?: string;
}

export function SiteFooter({
  brandName = 'Hikam Digital',
  className = '',
}: SiteFooterProps) {
  return (
    <footer
      className={`uni-font-scope neu-flat mt-auto px-4 py-6 font-normal ${className}`.trim()}
      style={{
        fontFamily: 'var(--neu-font-family)',
        borderTop: 'var(--neu-section-divider)',
        color: 'var(--neu-text-secondary)',
      }}
    >
      <div className="mx-auto max-w-6xl space-y-0.5">
        <p className="mb-0 font-normal" style={{ color: 'var(--neu-text-primary)' }}>
          {brandName}
        </p>
        <p className="mb-0 font-normal">eRPH Online — Sistem Integrasi Pengajaran</p>
      </div>
    </footer>
  );
}

export default SiteFooter;