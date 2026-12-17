// src/features/authentication/components/AccountNotFoundRefreshRedirect.tsx
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface AccountNotFoundRefreshRedirectProps {
  errorCode: string | undefined;
}

export function AccountNotFoundRefreshRedirect({
  errorCode,
}: AccountNotFoundRefreshRedirectProps): null {
  const router = useRouter();

  useEffect(() => {
    if (errorCode !== 'account_not_found') {
      return;
    }

    const navEntries = performance.getEntriesByType('navigation');
    const isReload =
      navEntries.length > 0 &&
      (navEntries[0] as PerformanceNavigationTiming).type === 'reload';

    if (isReload) {
      router.replace('/');
    }
  }, [errorCode, router]);

  return null;
}