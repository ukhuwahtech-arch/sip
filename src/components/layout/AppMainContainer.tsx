// src/components/layout/AppMainContainer.tsx
'use client';

import type { ReactNode } from 'react';

export interface AppMainContainerProps {
  children: ReactNode;
  className?: string;
}

export function AppMainContainer({
  children,
  className = '',
}: AppMainContainerProps) {
  return (
    <div
      className={`uni-font-scope w-full max-w-6xl rounded-none px-1 py-2 font-normal sm:px-0 sm:py-0 ${className}`.trim()}
      style={{ fontFamily: 'var(--neu-font-family)' }}
    >
      {children}
    </div>
  );
}

export default AppMainContainer;
