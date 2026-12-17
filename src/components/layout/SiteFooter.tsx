// src/components/layout/SiteFooter.tsx
'use client';

export interface SiteFooterProps {
  brandName?: string;
  websiteUrl?: string;
  websiteLabel?: string;
  year?: number;
  className?: string;
}

export function SiteFooter({
  brandName = 'Hikam Digital',
  websiteUrl = 'https://www.hikamdigital.com',
  websiteLabel = 'www.hikamdigital.com',
  year = 2026,
  className = '',
}: SiteFooterProps) {
  return (
    <footer
      className={`uni-font-scope neu-flat mt-auto w-full min-w-0 max-w-full overflow-x-clip px-4 py-6 font-normal ${className}`.trim()}
      style={{
        fontFamily: 'var(--neu-font-family)',
        borderTop: 'var(--neu-section-divider)',
        color: 'var(--neu-text-secondary)',
      }}
    >
      <div className="mx-auto flex w-full min-w-0 max-w-6xl flex-col gap-1.5 text-sm sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div className="min-w-0 space-y-0.5">
          <p className="mb-0 break-words font-normal">
            Visit us at{' '}
            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-current/40 underline-offset-2 transition-opacity hover:opacity-80"
              style={{ color: 'var(--neu-text-primary)' }}
            >
              {websiteLabel}
            </a>
          </p>
        </div>

        <p className="mb-0 shrink-0 font-normal text-xs sm:text-right">
          © {year} {brandName}™. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default SiteFooter;